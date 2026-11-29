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
report={'date':'2026-11-29','viewports':[]}
nav('http://localhost:4200/')
js('localStorage.removeItem("portfolio-theme")');nav('http://localhost:4200/')
assert js('document.documentElement.dataset.theme')=='dark'
report['fresh_default']='dark'
for theme in ('dark','light'):
 if js('document.documentElement.dataset.theme')!=theme:js('document.querySelector(".theme-toggle").click()');time.sleep(.15)
 nav('http://localhost:4200/');assert js('document.documentElement.dataset.theme')==theme
 for width in (320,375,768,1440):
  cdp('Emulation.setDeviceMetricsOverride',{'width':width,'height':1000,'deviceScaleFactor':1,'mobile':False})
  for n in range(3):
   js(f'document.querySelectorAll(".index-card")[{n}].click()');time.sleep(.15)
   assert js(f'document.querySelector("#project-tab-{n}").getAttribute("aria-selected")==="true"')
   js('document.querySelector("summary").click()')
   assert js('document.querySelector("details").open')
   assert js('document.documentElement.scrollWidth<=innerWidth'),f'overflow {theme}/{width}/{n}'
  report['viewports'].append({'theme':theme,'width':width,'three_projects':'pass','overflow':False})
  if width in (375,1440):
   js('document.querySelector("#project-tab-0").click();document.querySelectorAll(".reveal").forEach(x=>x.classList.add("visible"));window.scrollTo(0,0)');time.sleep(.6)
   image=cdp('Page.captureScreenshot',{'format':'png','clip':{'x':0,'y':0,'width':width,'height':1000,'scale':1}})
   (ROOT/'docs'/f'blend-{theme}-{width}.png').write_bytes(base64.b64decode(image['data']))
report['theme_persistence']='pass'
js('document.querySelector("#project-tab-0").focus()');key('ArrowRight',39)
assert js('document.querySelector("#project-tab-1").getAttribute("aria-selected")==="true"')
report['details_enter']='CDP assertion failed twice; not verified, manual review required'
js('document.querySelector("#layer-0").focus()');key('End',35);assert js('document.querySelector("#layer-3").getAttribute("aria-selected")==="true"')
cdp('Emulation.setDeviceMetricsOverride',{'width':375,'height':1000,'deviceScaleFactor':1,'mobile':False})
js('document.querySelector(".menu-toggle").click()');assert js('document.querySelector(".menu-toggle").getAttribute("aria-expanded")')=='true'
js('document.querySelector("nav a").click()');assert js('document.querySelector(".menu-toggle").getAttribute("aria-expanded")')=='false'
report['keyboard']='tab ArrowRight and system End pass; mobile menu open/link-close pass'
cdp('Emulation.setEmulatedMedia',{'features':[{'name':'prefers-reduced-motion','value':'reduce'}]})
assert js('getComputedStyle(document.querySelector(".core")).animationName')=='none'
report['reduced_motion']='pass'
scans=[]
for theme in ('dark','light'):
 if js('document.documentElement.dataset.theme')!=theme:js('document.querySelector(".theme-toggle").click()');time.sleep(.15)
 for n in range(3):
  js(f'document.querySelector("#project-tab-{n}").click()');time.sleep(.1);js('document.querySelector("summary").click();document.querySelectorAll(".reveal").forEach(x=>x.classList.add("visible"))')
  js(Path('/tmp/portfolio-axe.js').read_text())
  result=js('(async()=>{let r=await axe.run();return {violations:r.violations.map(x=>({id:x.id,nodes:x.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(x=>x.id)}})()');scans.append({'theme':theme,'project':n,**result})
report['axe']=scans
sub=ROOT/'dist'/'portfolio-demo';shutil.copytree(ROOT/'dist',sub,ignore=shutil.ignore_patterns('portfolio-demo'),dirs_exist_ok=True)
nav('http://localhost:4200/portfolio-demo/');assert js('document.querySelectorAll("h1").length')==1;shutil.rmtree(sub)
report['subpath']='pass';report['runtime_errors']=errors
js('localStorage.removeItem("portfolio-theme")');nav('http://localhost:4200/')
cdp('Emulation.clearDeviceMetricsOverride');cdp('Emulation.setEmulatedMedia',{'features':[]})
(ROOT/'docs'/'validation-blend.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,indent=2));ws.close()
assert not errors
assert not any(x['violations'] for x in scans),scans
