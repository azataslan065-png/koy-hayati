import sys,json,base64,time
from playwright.sync_api import sync_playwright
def oturum(fn):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
        pg=b.new_context(viewport={'width':420,'height':640},service_workers='block').new_page()
        pg.on('pageerror',lambda e:print('HATA',str(e)[:300]))
        pg.route('**/test-kapisi.js',lambda r:r.fulfill(body='',content_type='text/javascript'))
        pg.goto('http://localhost:8124/index.html')
        pg.wait_for_function("window.__y&&!__y.st.busy",timeout=240000)
        pg.wait_for_timeout(9000);pg.wait_for_function("window.__y&&!__y.st.busy",timeout=240000);fn(pg);b.close()
def bekle(pg):
    pg.wait_for_timeout(200);pg.wait_for_function("__y.st.model&&!__y.st.busy",timeout=240000)
INFO="""()=>{const u=__y.st.model.userData,b=new __y.THREE.Box3().setFromObject(__y.st.model);return {rig:u.rig,kem:u.skeleton?u.skeleton.bones.map(b=>b.name):0,klip:u.skeleton?__y.klipler_():[],bb:[b.min.toArray().map(v=>+v.toFixed(2)),b.max.toArray().map(v=>+v.toFixed(2))],hata:__y.st.hata}}"""
GLB="""async(k)=>{const A=__y;const m=A.st.model;const c=k.map(n=>A.RG.modelKlibi(m,n)).filter(Boolean);const cl=[];const o=URL.createObjectURL;let bl=null;const r=await A.exportModel(m,'glb',c,{name:'m',skin:true});const buf=r instanceof Blob?await r.arrayBuffer():r.buffer?r.buffer:r.data?(r.data.buffer||await r.data.arrayBuffer()):r;const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}"""
