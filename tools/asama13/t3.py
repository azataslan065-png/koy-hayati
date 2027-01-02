import json,sys
from playwright.sync_api import sync_playwright
OLD={"money":50000,"day":5,"time":600,"season":0,"year":1,"bld":{},"mk":{},"nq":{},"inv":{"seed_bugday":6,"seed_havuc":5,"yem":60,"ok":3},"an":{"tavuk":[[0,0],[1,0]],"inek":[[0,1]],"koyun":[]},"cnt":{"plow":3,"plant":2,"harvest":1,"sold":0,"tplow":0,"water":0,"earn":0},"qd":{},"xp":100,"tool":0,"seedSel":"bugday","wcap":20,"wcur":20,"upg":{"kova":0,"hiz":0,"olta":0},"px":-27,"pz":-10}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    pg=b.new_page(viewport={'width':960,'height':500});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:400]));pg.on('console',lambda m:errs.append('C:'+m.text[:200]) if m.type=='error' else None)
    pg.add_init_script("if(!localStorage.koyhayati1)localStorage.setItem('koyhayati1',%s);localStorage.setItem('koyhayati_set',JSON.stringify({q:1,fps:0,far:1,voice:0}))"%json.dumps(json.dumps(OLD)))
    pg.goto('http://localhost:8123/test/index.html');pg.wait_for_function("window.__kh&&document.getElementById('bgo').style.display==='block'",timeout=180000)
    # çizimi yalnız fotoğrafta yap
    pg.evaluate("""()=>{const k=__kh,R=k.renderer.render.bind(k.renderer);window.shot=0;window.__R=R;k.renderer.render=(s,c)=>{if(window.shot){window.shot--;R(s,c)}};document.getElementById('bgo').click();}""")
    pg.wait_for_timeout(1500)
    J=lambda s:pg.evaluate("()=>{const k=__kh,S=k.SAVE,P=k.P,W=k.W;"+s+"}")
    def shot(n):
        pg.evaluate("window.shot=2");pg.wait_for_function("window.shot===0",timeout=60000);pg.screenshot(path=f'/tmp/ss/{n}.png')
    def kare(n,p,t,ek=''):
        pg.evaluate("([p,t,ek])=>{const k=__kh;k.cam.position.set(...p);k.cam.lookAt(...t);k.cam.updateMatrixWorld();if(window.ormanGuncel)ormanGuncel(true);else k.ORM.cx=1e9;__R(k.scene,k.cam);const c=k.renderer.domElement;window.__son=c.toDataURL('image/jpeg',.9)}",[p,t,ek]);import base64;open(f'/home/claude/pano/{n}.jpg','wb').write(base64.b64decode(pg.evaluate("__son").split(',')[1]))
    exec(open('/home/claude/kh/steps.py').read())
    print('HATALAR',errs[:8]);b.close()
