"""Serve only the offline reader on loopback for local AI services."""
import os, webbrowser
from pathlib import Path
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

root = Path(__file__).resolve().parent
page = next((root / n for n in ('Guanxiang.html','study.html') if (root/n).is_file()),None)
if not page:
    raise SystemExit('Place this launcher beside Guanxiang.html or study.html.')

class Reader(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path not in ('/', '/study.html') or self.headers.get('Host') != '127.0.0.1:18764':
            return self.send_error(404)
        self.send_response(200)
        self.send_header('Content-Type','text/html; charset=utf-8')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length', str(page.stat().st_size))
        self.end_headers()
        with page.open('rb') as f:
            while block := f.read(65536):
                self.wfile.write(block)

if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',18764),Reader) as server:
        print('http://127.0.0.1:18764/    Ctrl+C to stop')
        if not os.getenv('GX_TEST'):
            webbrowser.open('http://127.0.0.1:18764/')
        try:server.serve_forever()
        except KeyboardInterrupt:pass
