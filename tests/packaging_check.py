"""uv run --with websocket-client python3 tests/cdp_check.py
Uses the local Chromium CDP endpoint (9222); select ONLY the portfolio preview tab.
Preview server must already be running at localhost:4200.
Optional axe-core: /tmp/portfolio-axe.js (4.10.3).
"""
from pathlib import Path
import json, base64, time, tempfile, shutil, subprocess
from urllib.request import urlopen
import websocket
ROOT=Path(__file__).resolve().parents[1]
tabs=json.load(urlopen('http://127.0.0.1:9222/json/list'))
tab=next(t for t in tabs if (t.get('url','').startswith('http://localhost:4200') or t.get('url','').startswith('http://127.0.0.1:4174/portfolio-demo')))
ws=websocket.create_connection(tab['webSocketDebuggerUrl'],suppress_origin=True,timeout=30)
i=0
errors=[]
def cdp(method,params=None):
    global i
    i+=1; ident=i; ws.send(json.dumps({'id':ident,'method':method,'params':params or {}}))
    while True:
        msg=json.loads(ws.recv())
        if msg.get('method')=='Runtime.exceptionThrown': errors.append(msg['params'])
        if msg.get('id')==ident:
            assert 'error' not in msg,msg
            return msg.get('result',{})
def js(expr):
    r=cdp('Runtime.evaluate',{'expression':expr,'returnByValue':True,'awaitPromise':True})
    assert 'exceptionDetails' not in r,r
    return r.get('result',{}).get('value')
def nav(url):
    cdp('Page.navigate',{'url':url});time.sleep(.7)
    assert js('document.readyState')=='complete'
def key(name,code):
    cdp('Input.dispatchKeyEvent',{'type':'keyDown','key':name,'code':name,'windowsVirtualKeyCode':code})
    cdp('Input.dispatchKeyEvent',{'type':'keyUp','key':name,'code':name,'windowsVirtualKeyCode':code})
    time.sleep(.15)
cdp('Page.enable');cdp('Runtime.enable')

nav('file:///home/rakazo/portfolio-blend-preview.html')
assert js('document.querySelectorAll(".work-card").length')==3
assert js('document.querySelectorAll("h1").length')==1
nav('http://localhost:4200/')
print('Self-contained file preview rendered successfully.')
ws.close()
