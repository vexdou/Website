"""Bounded, public HTTPS photo and social cover fetches. No cookies or credentials."""
import http.client
import ipaddress
import socket
import ssl
import time
import tempfile
import zipfile
import hashlib
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, quote

class PhotoError(ValueError):
    pass

class Cover(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {}
        self.images = []

    def handle_starttag(self, tag, attrs):
        if tag != "meta":
            return
        attr = dict(attrs)
        name = (attr.get("property") or attr.get("name") or "").lower()
        if name in ("og:title", "og:image", "og:image:url", "og:image:secure_url", "twitter:image"):
            value = (attr.get("content") or "").strip()
            self.fields.setdefault(name, value)
            if name in ("og:image", "og:image:url", "og:image:secure_url") and value and value not in self.images:
                self.images.append(value)

    @property
    def image(self):
        return next((self.fields.get(k) for k in ("og:image:secure_url", "og:image", "og:image:url", "twitter:image")
                     if self.fields.get(k)), None)

def destination(url):
    parts = urlsplit(url)
    if (parts.scheme != "https" or not parts.hostname or parts.port not in (None, 443)
            or parts.username is not None or parts.password is not None or "\\" in parts.netloc):
        raise PhotoError("Use a public HTTPS image link.")
    domain = parts.hostname.encode("idna").decode("ascii")
    results = socket.getaddrinfo(domain, 443, type=socket.SOCK_STREAM)
    for result in results:
        addr = ipaddress.ip_address(result[4][0])
        if not addr.is_global or addr.is_multicast or addr.is_reserved:
            raise PhotoError("Only public images are supported.")
    if not results:
        raise PhotoError("Image host unavailable.")
    path = quote((parts.path or "/") + ("?" + parts.query if parts.query else ""),
                 safe="/%?&=.:,+!$'()*;@~-_")
    return domain, results[0][4][0], path

class PublicConnection(http.client.HTTPSConnection):
    def __init__(self, domain, address):
        super().__init__(domain, 443, timeout=12, context=ssl.create_default_context())
        self.address = address

    def connect(self):
        # Connect to the validated numeric address, preserving SNI and certificate checks.
        raw = socket.create_connection((self.address,443), timeout=self.timeout)
        try:
            self.sock = self._context.wrap_socket(raw, server_hostname=self.host)
        except Exception:
            raw.close()
            raise

def photo_ext(header):
    if header.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if header.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if header.startswith((b"GIF87a", b"GIF89a")):
        return "gif"
    if header[:4] == b"RIFF" and header[8:12] == b"WEBP":
        return "webp"
    raise PhotoError("Use a JPEG, PNG, GIF or WebP image.")

def download_photo(url, folder, job, limit, report, allow_album=True):
    title = "Photo"
    followed_cover = False
    deadline = time.monotonic() + 45
    for _ in range(6):
        domain, addr, path = destination(url)
        conn = PublicConnection(domain, addr)
        try:
            conn.request("GET",path, headers={"User-Agent":"QuickDL/1.0", "Accept":"image/*,text/html;q=0.8"})
            with conn.getresponse() as response:
                if response.status in (301,302,303,307,308) and response.getheader("Location"):
                    url = urljoin(url,response.getheader("Location"))
                    continue
                if response.status != 200:
                    raise PhotoError("The source did not return a public image.")
                mime = response.headers.get_content_type()
                if mime == "text/html" and not followed_cover:
                    tags = Cover()
                    tags.feed(response.read(768*1024).decode("utf-8","replace"))
                    if not tags.image:
                        raise PhotoError("No public cover photo found. Try a direct image link.")
                    if allow_album and len(tags.images) > 1:
                        return download_album(url, tags, folder, job, limit, report)
                    url = urljoin(url,tags.image)
                    title = tags.fields.get("og:title") or "Cover photo"
                    followed_cover = True
                    continue
                if not mime.startswith("image/"):
                    raise PhotoError("No public photo found. Try a direct image link.")
                length = int(response.getheader("Content-Length") or 0)
                if length > limit:
                    raise PhotoError("Image exceeds the size limit.")
                first = response.read(32)
                ext = photo_ext(first)
                size = len(first)
                with (folder / f"{job}.{ext}").open("wb") as out:
                    out.write(first)
                    while chunk := response.read(65536):
                        size += len(chunk)
                        if size > limit or time.monotonic() > deadline:
                            raise PhotoError("Image exceeded the download limit.")
                        out.write(chunk)
                        if length:
                            report(min(99,size*100//length))
                if size <= 32 or (length and length != size):
                    raise PhotoError("Incomplete image file.")
                return {"title":title}
        finally:
            conn.close()
    raise PhotoError("Too many redirects for this image.")


def download_album(base, tags, folder, job, limit, report):
    urls = list(dict.fromkeys(urljoin(base, value) for value in tags.images))
    if len(urls) > 30:
        raise PhotoError("Photo album exceeds the 30-image limit.")
    seen = set()
    total = 0
    deadline = time.monotonic() + 90
    with tempfile.TemporaryDirectory(dir=folder) as temp:
        from pathlib import Path
        root = Path(temp)
        files = []
        for index, url in enumerate(urls):
            if time.monotonic() > deadline or total >= limit:
                raise PhotoError("Photo album exceeded the download limit.")
            name = f"photo-{index+1:02d}"
            download_photo(url, root, name, limit-total, lambda pct: report(min(99, (index*100+pct)//len(urls))), False)
            file = next(root.glob(name+".*"))
            digest = hashlib.sha256(file.read_bytes()).digest()
            if digest not in seen:
                seen.add(digest)
                total += file.stat().st_size
                files.append(file)
        if len(files) == 1:
            files[0].replace(folder / (job + files[0].suffix))
        else:
            with zipfile.ZipFile(folder / (job+".zip"), "w", compression=zipfile.ZIP_STORED) as archive:
                for file in files:
                    archive.write(file, file.name)
    return {"title": tags.fields.get("og:title") or "Photo album"}
