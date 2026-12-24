"""Offline regression tests. Run with python -m unittest test_quickdl."""
import base64
from email.message import Message
import io
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient

temporary = tempfile.TemporaryDirectory()
folder = Path(temporary.name)
os.environ.update(DATABASE_URL=f"sqlite:///{folder}/test.db", WORK_DIR=str(folder/"media"))
import studio
import app
import photos

PIXEL = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="
)

class Response(io.BytesIO):
    def __init__(self, data, mime="image/png", location=None):
        super().__init__(data)
        self.headers = Message()
        self.headers["Content-Type"] = mime
        self.headers["Content-Length"] = str(len(data))
        self.status = 200
        if location:
            self.status = 302
            self.headers["Location"] = location
    def getheader(self, key):
        return self.headers.get(key)

def resolve(host, *_args, **_kwargs):
    address = "127.0.0.1" if host == "localhost" else "93.184.216.34"
    return [(2, 1, 6, "", (address, 443))]

class QuickDLTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app.app,base_url="https://testserver")
        self.client.headers.update({"x-quickdl-visitor":app.uuid.uuid4().hex})

    def test_pages(self):
        for path in ("/","/android","/static/studio.css","/static/studio.js","/manifest.json","/sw.js",
                     "/privacy","/about","/contact","/api/app/update","/api/public-config"):
            self.assertEqual(self.client.get(path).status_code,200,path)
        self.assertIn("DL-Tavort.apk", self.client.get("/",headers={"host":"app.quickdl.site"}).text)

    @patch("photos.socket.getaddrinfo",resolve)
    @patch("photos.PublicConnection")
    def test_cover_download(self, fetch):
        fetch.return_value.getresponse.side_effect = [
            Response(b'<meta content="My post" property="og:title"><meta property="og:image" content="/p.png">',"text/html"),
            Response(PIXEL),
        ]
        job = self.client.post("/api/download",json={"url":"https://example.org/test","kind":"photo"}).json()["job_id"]
        self.assertEqual(self.client.get("/api/download/"+job).json()["status"],"queued")
        self.assertEqual(app.claim_one(),(job,"photo"))
        app.process(job,"photo")
        row = self.client.get("/api/download/"+job).json()
        self.assertEqual(row["title"],"My post")
        self.assertEqual(row["progress"],100)
        self.assertEqual(row["size_bytes"],len(PIXEL))
        self.assertEqual(row["content_type"],"image/png")
        self.assertEqual(self.client.get(row["preview_url"]).content,PIXEL)
        self.assertEqual(self.client.get(row["download_url"]).content,PIXEL)
        self.assertEqual(self.client.get("/api/history").json()["items"][0]["job_id"],job)
        other = TestClient(app.app)
        self.assertEqual(other.get(row["download_url"]).status_code,404)
        self.assertEqual(other.get(row["preview_url"]).status_code,404)
        self.assertEqual(self.client.delete("/api/history").status_code,200)
        self.assertEqual(self.client.get("/api/history").json()["items"],[])
        self.assertFalse((folder/"media"/f"{job}.png").exists())

    @patch("photos.socket.getaddrinfo",resolve)
    @patch("photos.PublicConnection")
    def test_redirect_and_limits(self,fetch):
        for response in [Response(b"",location="https://localhost/x"),
                         Response(PIXEL*12),Response(b"<svg></svg>","image/svg+xml")]:
            fetch.return_value.getresponse.return_value = response
            with self.assertRaises(photos.PhotoError):
                photos.download_photo("https://example.org/test",folder,"test",100,lambda pct:None)
        self.assertEqual(fetch.call_count,3)
        for url in ("http://example.org/p.png","https://localhost/a.png","https://name@host.org/p.png"):
            with self.assertRaises(photos.PhotoError):
                photos.destination(url)

    def test_distribution_and_ownership(self):
        update = self.client.get("/api/app/update").json()
        self.assertEqual((update["version_name"],update["version_code"]),("1.2.0",13))
        self.assertEqual(self.client.get("/api/public-config").json()["owner_name"],"Tavort")
        self.assertIn("studio.js", self.client.get("/").text)
        self.assertIn("studio.js", self.client.get("/android").text)
        self.assertIn("studio.js", self.client.get("/",headers={"host":"app.quickdl.site"}).text)

    def test_progress_hooks(self):
        hook = app.ytdlp_options("job","video")["progress_hooks"][0]
        hook({"status":"downloading","downloaded_bytes":141})
        self.assertNotIn("job",studio.JOB_PROGRESS)
        hook({"status":"downloading","downloaded_bytes":141,"total_bytes":300})
        self.assertEqual(studio.JOB_PROGRESS["job"],47)
        hook({"status":"finished"})
        self.assertNotIn("job",studio.JOB_PROGRESS)

    @patch("photos.socket.getaddrinfo",resolve)
    def test_existing_formats(self):
        for kind in ["video","audio"]:
            result = self.client.post("/api/download",json={"url":"https://example.org/x","kind":kind})
            self.assertEqual(result.json()["kind"],kind)
            self.assertEqual(app.claim_one(),(result.json()["job_id"],kind))
        self.assertEqual(self.client.post("/api/download",json={"url":"https://example.org/x","kind":"script"}).status_code,400)
