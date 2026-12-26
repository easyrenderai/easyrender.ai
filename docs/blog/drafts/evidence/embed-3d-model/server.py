# usage: python3 -I server.py PORT ROOT   (logs one line per request)
import sys, os, http.server, urllib.parse, gzip
port, root = int(sys.argv[1]), sys.argv[2]
class H(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def do_GET(self):
        u = urllib.parse.urlparse(self.path); q = dict(urllib.parse.parse_qsl(u.query))
        # The path comes from the folder listing, never from the request.
        f = {e.name: e.path for e in os.scandir(root) if e.is_file()}.get(u.path.lstrip("/") or "index.html")
        if f is None: self.send_error(404); return
        b = open(f, "rb").read(); ext = f.rsplit(".", 1)[1]
        ct = q.get("ct") or {"html":"text/html; charset=utf-8","js":"text/javascript","glb":"model/gltf-binary","jpg":"image/jpeg","webp":"image/webp"}[ext]
        enc = None
        if ext in ("js","html") and "gzip" in self.headers.get("Accept-Encoding",""): b, enc = gzip.compress(b, 9), "gzip"
        self.send_response(200); self.send_header("Content-Type", ct); self.send_header("Content-Length", str(len(b)))
        if enc: self.send_header("Content-Encoding", enc)
        if "cors" in q: self.send_header("Access-Control-Allow-Origin", "*")
        if "nosniff" in q: self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store"); self.end_headers(); self.wfile.write(b)
        print(port, self.path, ct, len(b), flush=True)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
