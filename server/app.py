"""Upload server for OBSCURA: stores your real work (videos and images) and lists it for the site.

Run:  python3 server/app.py          (listens on 0.0.0.0:8000)
Open: http://localhost:8000          to upload files
API:  GET  /api/media                 -> JSON list of uploaded files
      POST /api/upload  (raw body, header X-Filename) -> saves the file
      GET  /uploads/<name>            -> serves the file
Only the Python standard library is used, so nothing needs installing.
"""
import json
import os
import re
import time
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
UPLOAD_DIR = ROOT / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)
ALLOWED = {".mp4": "video", ".webm": "video", ".mov": "video", ".jpg": "image", ".jpeg": "image", ".png": "image", ".webp": "image", ".gif": "image"}
MAX_BYTES = 2 * 1024 * 1024 * 1024  # 2 GB per file
PORT = int(os.environ.get("PORT", "8000"))

PAGE = """<!doctype html><meta charset="utf-8"><title>OBSCURA uploads</title>
<style>body{font-family:system-ui;background:#0b0b0b;color:#f2f2ee;margin:0;padding:48px}
h1{font-weight:700;letter-spacing:.02em}.drop{border:1px dashed #555;padding:48px;text-align:center;border-radius:16px;margin:24px 0}
button{background:#f2f2ee;color:#0b0b0b;border:0;padding:12px 22px;border-radius:999px;font-weight:600;cursor:pointer}
li{margin:6px 0;color:#bbb}.ok{color:#8f8}.err{color:#f88}</style>
<h1>OBSCURA — upload your work</h1>
<p>Videos (mp4, webm, mov) and images (jpg, png, webp, gif) go to the <code>uploads/</code> folder.</p>
<div class="drop"><input id="f" type="file" multiple accept="video/*,image/*"> <button id="go">Upload</button></div>
<ul id="log"></ul>
<script>
const log = document.getElementById('log');
document.getElementById('go').onclick = async () => {
  for (const file of document.getElementById('f').files) {
    const li = document.createElement('li'); li.textContent = file.name + ' …'; log.prepend(li);
    try {
      const r = await fetch('/api/upload', { method: 'POST', headers: { 'X-Filename': encodeURIComponent(file.name) }, body: file });
      const j = await r.json();
      li.className = r.ok ? 'ok' : 'err'; li.textContent = (r.ok ? 'saved ' : 'failed ') + (j.name || j.error);
    } catch (e) { li.className = 'err'; li.textContent = 'failed ' + file.name + ': ' + e; }
  }
};
</script>"""


def safe_name(raw: str) -> str | None:
    name = os.path.basename(unquote(raw or "")).strip()
    ext = Path(name).suffix.lower()
    if ext not in ALLOWED:
        return None
    stem = re.sub(r"[^A-Za-z0-9._-]+", "-", Path(name).stem).strip("-") or "file"
    return f"{int(time.time())}-{stem[:80]}{ext}"


class Handler(BaseHTTPRequestHandler):
    server_version = "ObscuraUploads/1.0"

    def _json(self, status, payload):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlparse(self.path).path
        if path in ("/", "/index.html"):
            body = PAGE.encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        elif path == "/api/media":
            items = []
            for f in sorted(UPLOAD_DIR.iterdir(), key=lambda p: p.stat().st_mtime, reverse=True):
                kind = ALLOWED.get(f.suffix.lower())
                if f.is_file() and kind:
                    items.append({"name": f.name, "url": f"/uploads/{f.name}", "type": kind, "size": f.stat().st_size})
            self._json(200, {"items": items})
        elif path.startswith("/uploads/"):
            f = UPLOAD_DIR / Path(unquote(path[len("/uploads/"):])).name
            if not f.is_file():
                return self._json(404, {"error": "not found"})
            mime = {".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime", ".png": "image/png", ".gif": "image/gif", ".webp": "image/webp"}.get(f.suffix.lower(), "image/jpeg")
            self.send_response(200)
            self.send_header("Content-Type", mime)
            self.send_header("Content-Length", str(f.stat().st_size))
            self.end_headers()
            with f.open("rb") as fh:
                while chunk := fh.read(1 << 20):
                    self.wfile.write(chunk)
        else:
            self._json(404, {"error": "not found"})

    def do_POST(self):
        if urlparse(self.path).path != "/api/upload":
            return self._json(404, {"error": "not found"})
        name = safe_name(self.headers.get("X-Filename", ""))
        if not name:
            return self._json(400, {"error": "file type not allowed"})
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > MAX_BYTES:
            return self._json(413, {"error": "file missing or larger than 2 GB"})
        target = UPLOAD_DIR / name
        remaining = length
        with target.open("wb") as out:
            while remaining > 0:
                chunk = self.rfile.read(min(1 << 20, remaining))
                if not chunk:
                    break
                out.write(chunk)
                remaining -= len(chunk)
        if remaining:
            target.unlink(missing_ok=True)
            return self._json(400, {"error": "upload interrupted"})
        self._json(HTTPStatus.CREATED, {"name": name, "url": f"/uploads/{name}"})

    def log_message(self, fmt, *args):
        print(f"[uploads] {self.address_string()} {fmt % args}", flush=True)


if __name__ == "__main__":
    print(f"OBSCURA upload server on http://0.0.0.0:{PORT} (files in {UPLOAD_DIR})", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
