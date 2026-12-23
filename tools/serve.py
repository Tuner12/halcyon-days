# 本地调试用：不缓存；文字文件压缩着发，下载量和线上一致
import http.server, functools, gzip, sys, os
class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        p = self.translate_path(self.path)
        if os.path.splitext(p)[1] in ('.js', '.css', '.json', '.html') and os.path.isfile(p) and 'gzip' in self.headers.get('Accept-Encoding', ''):
            with open(p, 'rb') as f: b = gzip.compress(f.read(), 6)
            self.send_response(200); self.send_header('Content-Type', self.guess_type(p)); self.send_header('Content-Encoding', 'gzip'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
        else: super().do_GET()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
http.server.ThreadingHTTPServer(('', int(sys.argv[1]) if len(sys.argv) > 1 else 8765), functools.partial(H, directory=root)).serve_forever()
