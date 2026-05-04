import http.client
import json
import time

def get_ngrok_url():
    for _ in range(10):
        try:
            conn = http.client.HTTPConnection("127.0.0.1", 4040)
            conn.request("GET", "/api/tunnels")
            res = conn.getresponse()
            data = json.loads(res.read().decode())
            return data['tunnels'][0]['public_url']
        except Exception:
            time.sleep(1)
    return "Could not find ngrok URL"

print(get_ngrok_url())
