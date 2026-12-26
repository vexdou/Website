"""QuickDL public web and media integration.

Use 'uvicorn studio:app'. Reuse the existing FastAPI application so visitor
cookies, Android access rules, maintenance, and the worker lifespan are shared.
"""
from datetime import datetime, timezone
import mimetypes
import uuid

from fastapi import APIRouter, Cookie, HTTPException, Request
from fastapi.responses import FileResponse, JSONResponse
from sqlalchemy import select, update

import app as core
from photos import PhotoError, download_photo

app = core.app
public = APIRouter()
JOB_PROGRESS = {}


@public.get("/android")
@public.get("/android/")
@public.get("/download/android")
def android_page():
    return FileResponse(core.BASE / "templates" / "android.html", headers={"Cache-Control": "no-store"})


@public.get("/")
def home(request: Request):
    if request.url.hostname == "app.quickdl.site":
        return android_page()
    return core.home(request)


@public.get("/static/{path:path}")
def static_file(path: str):
    root = (core.BASE / "static").resolve()
    target = (root / path).resolve()
    if not target.is_relative_to(root) or not target.is_file():
        raise HTTPException(404, "Asset not found")
    return FileResponse(target)


@public.get("/api/public-config")
def config():
    return {**core.public_config(), "owner_name": "Tavort", "owner_title": "Owner of QuickDL and DL-Tavort"}


@public.post("/api/download")
def download(req: core.DownloadRequest, request: Request, vexdou_visitor: str | None = Cookie(None)):
    if req.kind.strip().lower() != "photo":
        return core.create_download(req, request, vexdou_visitor)
    if core.setting_bool("maintenance"):
        raise HTTPException(503, core.setting_get("maintenance_message"))
    if not core.free_mode_enabled():
        raise HTTPException(503, "Photos are currently unavailable.")
    url = str(req.url)
    if not url.startswith("https://") or not core.allowed(url):
        raise HTTPException(400, "Use a public HTTPS image link.")
    visitor = core._visitor_from(request, vexdou_visitor)
    job = uuid.uuid4().hex
    with core.Session.begin() as db:
        db.add(core.Download(job_id=job, visitor_id=visitor, url=url,
                             title="Photo", status="queued", kind="photo"))
    response = JSONResponse({"ok": True, "job_id": job, "status": "queued",
                             "platform": core.platform(url), "kind": "photo"})
    return core._set_visitor_cookie(response, visitor)


@public.delete("/api/history")
def clear_history(request: Request, vexdou_visitor: str | None = Cookie(None)):
    visitor = core._visitor_from(request, vexdou_visitor)
    with core.Session.begin() as db:
        rows = db.scalars(select(core.Download).where(
            core.Download.visitor_id == visitor, core.Download.status.in_(["completed", "failed"])
        )).all()
        for row in rows:
            core.cleanup_job(row.job_id)
            db.delete(row)
    return {"ok": True}


def install_routes():
    """Replace only matching public methods, keeping the original middleware stack."""
    routes = app.router.routes
    for endpoint in public.routes:
        for index, route in enumerate(routes):
            if getattr(route, "path", None) == endpoint.path and getattr(route, "methods", None) == endpoint.methods:
                routes[index] = endpoint
                break
        else:
            raise RuntimeError(f"Missing public route {endpoint.path}")


def progress(job, event):
    total = event.get("total_bytes") or event.get("total_bytes_estimate")
    if event.get("status") == "downloading" and total and total > 0:
        JOB_PROGRESS[job] = min(99, max(0, int(100 * (event.get("downloaded_bytes") or 0) / total)))
    else:
        JOB_PROGRESS.pop(job, None)


def process_photo(job):
    core.cleanup_job(job)
    with core.Session() as db:
        url = db.scalar(select(core.Download.url).where(core.Download.job_id == job))
    if not url:
        return
    cap = min(25, int(core.setting_get("max_file_mb") or core.MAX_FILE_MB)) * 1024 * 1024
    info = download_photo(url, core.WORK, job, cap, lambda pct: JOB_PROGRESS.update({job: pct}))
    file = next(core.WORK.glob(f"{job}.*"))
    with core.Session.begin() as db:
        result = db.execute(update(core.Download).where(core.Download.job_id == job).values(
            title=" ".join(info["title"].split())[:180], filename=file.name,
            content_type=mimetypes.guess_type(file.name)[0], status="completed", error=None))
        if not result.rowcount:
            core.cleanup_job(job)
            return
    core.WORKER_HEARTBEAT["jobs_completed"] += 1


def install_media_handlers():
    """The single Uvicorn worker shares transfer counters with the polling API."""
    original_process = core.process
    original_options = core.ytdlp_options
    original_serialize = core.serialize

    def options(job, kind, *args, **kwargs):
        opts = original_options(job, kind, *args, **kwargs)
        opts.setdefault("progress_hooks", []).append(lambda event: progress(job, event))
        return opts

    def process(job, kind):
        try:
            if kind != "photo":
                return original_process(job, kind)
            try:
                process_photo(job)
            except Exception as exc:
                core.mark_failed(job, exc)
                core.cleanup_job(job)
                if isinstance(exc, PhotoError):
                    with core.Session.begin() as db:
                        db.execute(update(core.Download).where(core.Download.job_id == job).values(error=str(exc)))
        finally:
            JOB_PROGRESS.pop(job, None)

    def serialize(row):
        data = original_serialize(row)
        data["progress"] = JOB_PROGRESS.get(row.job_id)
        if data["status"] == "completed":
            try:
                data["size_bytes"] = (core.WORK / row.filename).stat().st_size
                data["progress"] = 100
            except FileNotFoundError:
                data.update(status="expired", preview_url=None, download_url=None)
        return data

    core.process = process
    core.ytdlp_options = options
    core.serialize = serialize


def register_android_release():
    """Promote the verified release once. Preserve any higher or manually pinned later version."""
    key = "app_manifest_1_3_0_synced"
    values = {
        "app_version_code": "18",
        "app_version_name": "1.3.0",
        "app_release_notes": "Try Auto download, paste and save, and connect Numelixa on this phone. You can skip linking or disconnect in Settings.",
        "app_download_url": "https://quickdl.site/download/DL-Tavort.apk",
    }
    try:
        with core.Session.begin() as db:
            if db.get(core.AdminSetting, key):
                return
            current = db.get(core.AdminSetting, "app_version_code")
            if current and int(current.value) >= int(values["app_version_code"]):
                return
            for name, value in values.items():
                row = db.get(core.AdminSetting, name)
                if row:
                    row.value = value
                    row.updated_at = datetime.now(timezone.utc)
                else:
                    db.add(core.AdminSetting(key=name, value=value))
            db.add(core.AdminSetting(key=key, value="true"))
    except Exception:
        core.log.exception("Android release manifest sync failed")


install_routes()
install_media_handlers()
register_android_release()

from tavort_profile import router as tavort_router
app.include_router(tavort_router)
