from http.server import HTTPServer, SimpleHTTPRequestHandler
import threading
import time
import os
from pyngrok import ngrok

def serve():
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    os.chdir(root)
    server = HTTPServer(('0.0.0.0', 8000), SimpleHTTPRequestHandler)
    server.serve_forever()

if __name__ == '__main__':
    t = threading.Thread(target=serve, daemon=True)
    t.start()
    print('Local server started on http://0.0.0.0:8000')
    tunnel = ngrok.connect(8000)
    print('Public URL ->', tunnel.public_url)
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        ngrok.disconnect(tunnel.public_url)
        ngrok.kill()