"""Optional Tavort identity, deliberately separate from QuickDL visitor and billing cookies."""
import base64
import hashlib
import html
import re
import secrets
from urllib.parse import urlencode
import requests
from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse, RedirectResponse

router = APIRouter()
HOST = "https://quickdl.site"
ISSUER = "https://www.numelixa.com/tavort"
FLOW, SESSION = "__Host-tav-flow", "__Host-tav-access"
HEADERS = {"Cache-Control": "private, no-store", "Referrer-Policy": "strict-origin",
           "X-Robots-Tag": "noindex", "X-Frame-Options": "DENY",
           "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self' https://www.numelixa.com"}


def valid(s):
    return isinstance(s, str) and re.fullmatch(r'[A-Za-z0-9_-]{43}', s) is not None


def back(op, key, **extra):
    if not valid(key):
        return {}
    try:
        res = requests.post(ISSUER, json=dict(app="quickdl", op=op, key=key, **extra),
                            timeout=6, allow_redirects=False)
        if res.status_code == 403:
            return {}
        if res.status_code == 200:
            data = res.json()
            if isinstance(data, dict):
                return data
    except (requests.RequestException, ValueError):
        pass
    return None


def cookie(out, name, value, age):
    out.set_cookie(name, value, max_age=age, path="/", secure=True, httponly=True, samesite="lax")
    return out


def redirect(path):
    return RedirectResponse(path, 303, headers=HEADERS)


def local(req):
    return req.headers.get("host") == "quickdl.site" and req.headers.get("origin") == HOST


@router.post("/tavort/start")
def start(request: Request):
    if not local(request):
        return HTMLResponse("Open QuickDL to continue.", 403, headers=HEADERS)
    state, verifier = secrets.token_urlsafe(32), secrets.token_urlsafe(32)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).decode().rstrip("=")
    query = urlencode(dict(app="quickdl", state=state, challenge=challenge))
    return cookie(redirect(ISSUER + "?" + query), FLOW, state + "." + verifier, 600)


@router.get("/tavort/callback")
def callback(request: Request, state: str = "", code: str = ""):
    expected, _, verifier = request.cookies.get(FLOW, "").partition(".")
    if (request.headers.get("host") != "quickdl.site" or not valid(state) or not valid(code)
            or not valid(expected) or not valid(verifier) or not secrets.compare_digest(expected, state)):
        return redirect("/tavort?retry=1")
    result = back("exchange", code, verifier=verifier)
    if not result or not valid(result.get("key")):
        return cookie(redirect("/tavort?retry=1"), FLOW, "", 0)
    out = cookie(redirect("/tavort"), FLOW, "", 0)
    return cookie(out, SESSION, result["key"], 86400)


@router.post("/tavort/logout")
def logout(request: Request):
    if not local(request):
        return HTMLResponse("Open QuickDL to continue.", 403, headers=HEADERS)
    back("logout", request.cookies.get(SESSION))
    return cookie(cookie(redirect("/tavort"), SESSION, "", 0), FLOW, "", 0)


@router.get("/tavort")
def account(request: Request):
    if request.headers.get("host") != "quickdl.site":
        return redirect(HOST + "/tavort")
    data = back("me", request.cookies.get(SESSION))
    if data is None:
        content = '<p>Profile temporarily unavailable.</p><a href="/tavort">Retry</a><form method="post" action="/tavort/logout"><button>Sign out</button></form>'
    elif data.get("id"):
        name, tid = html.escape(str(data["name"])), html.escape(str(data["id"]))
        content = f'<h1 dir="auto">{name}</h1><code>{tid}</code><p>Your Tavort profile is active in QuickDL. History, files and credits stay in QuickDL.</p><a href="/#history">My downloads</a> · <a href="/#favorites">Favorites</a><form method="post" action="/tavort/logout"><button>Sign out of Tavort</button></form>'
    else:
        error = '<p>Sign-in expired or was cancelled. Start again.</p>' if 'retry' in request.query_params else ''
        content = f'<h1>Continue with Tavort</h1>{error}<p>Show your Tavort name and ID in QuickDL for one day. Sign in through Numelixa. This does not transfer credits or download history.</p><form method="post" action="/tavort/start"><button>Continue with Tavort ↗</button></form>'
    return HTMLResponse(f"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tavort ID · QuickDL</title><style>body{{background:radial-gradient(ellipse at top,#153341,#060f17 75%);color:white;min-height:100svh;display:grid;place-items:center;margin:0;font:16px/1.6 system-ui}}main{{margin:20px;max-width:430px;border-radius:30px;padding:clamp(22px,6vw,44px);background:#101d29;border:1px solid #31404d;overflow-wrap:anywhere}}h1{{letter-spacing:-.04em;line-height:1.1}}code{{user-select:all;font-size:16px}}a{{color:#62eacf;text-decoration:none}}p{{color:#ccd6e6}}button{{cursor:pointer;border:none;border-radius:32px;background:#6df2ce;color:#08242b;padding:16px 22px;font-weight:700;font-size:16px}}form{{margin:26px 0}}</style><main><a href="/">← QuickDL</a> &nbsp; / &nbsp; Tavort ID{content}<p><a href="{ISSUER}">Manage Tavort Account ↗</a></p><a href="/">Back to QuickDL</a></main></html>""", headers=HEADERS)
