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

nav('http://localhost:4200/')
for width in (375,1440):
 cdp('Emulation.setDeviceMetricsOverride',{'width':width,'height':1000,'deviceScaleFactor':1,'mobile':False})
 for n in range(3):
  js(f'document.querySelectorAll(".work-link")[{n}].click()');time.sleep(.2)
  assert js(f'document.querySelector("#project-tab-{n}").getAttribute("aria-selected")==="true"')
  assert js('document.documentElement.scrollWidth<=innerWidth')
 js('document.querySelector("#projects").scrollIntoView();document.querySelectorAll(".reveal").forEach(x=>x.classList.add("visible"))');time.sleep(.5)
 image=cdp('Page.captureScreenshot',{'format':'png'})
 (ROOT/'docs'/f'blend-projects-{width}.png').write_bytes(base64.b64decode(image['data']))
cdp('Emulation.clearDeviceMetricsOverride')
js('document.querySelector("#project-tab-0").click();document.querySelector("details").open=false;document.querySelector("summary").focus()')
print('Gallery routing and overflow pass at 375/1440. Focused summary for real keyboard check.')
ws.close()
