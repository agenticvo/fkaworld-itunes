"""Local test server: python serve.py, then open http://localhost:8123
Does two things the web host must do too: wrong addresses show 404.html, and MP3s can be read in parts (needed for seeking)."""
import json, os, re, time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

GUESTS = '.guestbook-local.json'  # test entries of the guestbook, online it is api/guestbook.mjs

def guests():
    if not os.path.exists(GUESTS):
        return []
    with open(GUESTS, encoding='utf8') as f:
        return json.load(f)

class Handler(SimpleHTTPRequestHandler):
    def reply(self, data, code=200):
        body = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == '/api/guestbook':
            return self.reply(guests()[:200])
        super().do_GET()

    def do_POST(self):
        b = json.loads(self.rfile.read(int(self.headers.get('Content-Length', 0))))
        if self.path != '/api/guestbook':
            return self.send_error(404)
        e = {'n': b['n'].strip()[:30] or 'Anonym', 't': re.sub(r'\s*\n\s*', '\n', b['t'].strip())[:200], 'd': int(time.time() * 1000)}
        old = guests()
        with open(GUESTS, 'w', encoding='utf8') as f:
            json.dump([e] + old, f, ensure_ascii=False)
        self.reply(e, 201)

    def send_head(self):
        self.left = None
        m = re.match(r'bytes=(\d+)-(\d*)$', self.headers.get('Range', ''))
        path = self.translate_path(self.path)
        if not m or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        start, end = int(m[1]), min(int(m[2] or size - 1), size - 1)
        if start > end:
            self.send_error(416)
            return None
        f = open(path, 'rb')
        f.seek(start)
        self.left = end - start + 1
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(self.left))
        self.end_headers()
        return f

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        with open('404.html', 'rb') as f:
            page = f.read()
        self.send_response(404)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(page)))
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(page)

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def copyfile(self, src, out):
        try:
            if self.left is None:
                return super().copyfile(src, out)
            while self.left > 0 and (part := src.read(min(65536, self.left))):
                out.write(part)
                self.left -= len(part)
        except ConnectionError:
            pass  # the browser stopped loading, normal when seeking

if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    ThreadingHTTPServer(('127.0.0.1', 8123), Handler).serve_forever()
