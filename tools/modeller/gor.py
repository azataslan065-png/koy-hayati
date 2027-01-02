# son/*.glb dosyalarını oyunun kendi çizicisinde göster: gor.py ad,ad çıktı [klip] [yakın]
import sys,json,base64
from playwright.sync_api import sync_playwright
ads=sys.argv[1].split(',');out=sys.argv[2];klip=sys.argv[3] if len(sys.argv)>3 else '';yak=sys.argv[4] if len(sys.argv)>4 else '';W,H=(int(sys.argv[5]),int(sys.argv[6])) if len(sys.argv)>6 else (260,460)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg=b.new_page(viewport={'width':400,'height':300});pg.on('pageerror',lambda e:print('HATA',str(e)[:300]))
    pg.goto('http://localhost:8123/test/index.html');pg.wait_for_function("window.__kh&&document.getElementById('bgo').style.display==='block'",timeout=180000)
    kl=base64.b64encode(open('/home/claude/mdl/son/oyuncu.glb','rb').read()).decode() if klip else ''
    pg.evaluate("()=>{const R=__kh.renderer;window.__R=R.render.bind(R);R.render=()=>{}}")
    im=[]
    for a in ads:
        if im and len(im)==1:print(pg.evaluate('window.__d.filter(x=>/head|pelvis|root|foot/.test(x))'))
        g=base64.b64encode(open(f'/home/claude/mdl/son/{a}.glb','rb').read()).decode()
        im.append(pg.evaluate("""async([g,kl,klip,yak,W,H,ad])=>{const T=THREE,R=__kh.renderer,r=await loadGLB(b64buf(g)),S=new T.Scene();S.background=new T.Color(0xaab4bc).convertSRGBToLinear();const s=new T.DirectionalLight(0xfff0d8,1.25);s.position.set(3,6,5);S.add(s);S.add(new T.HemisphereLight(0xcfe3ff,0x6a5a48,.75));S.add(r.root);
          if(klip){const k=await loadGLB(b64buf(kl)),m=new T.AnimationMixer(r.root),[n,t]=klip.split('@');m.clipAction(k.clips[n]).play();m.update(+t||.3)}
          r.root.updateMatrixWorld(true);const B=new T.Box3();r.root.traverse(o=>{if(o.isMesh){if(o.skeleton)o.skeleton.update();B.expandByObject(o)}});let hb=null;r.root.traverse(o=>{if(o.isBone&&/^head$/.test(o.userData.name||o.name))hb=o});window.__d=[];r.root.traverse(o=>{if(o.isBone)__d.push((o.userData.name||o.name)+' '+o.getWorldPosition(new T.Vector3()).y.toFixed(2))});if(/kamyonet/.test(ad)){B.min.set(-1.1,0,-2.7);B.max.set(1.1,1.9,2.7)}if(hb){const v=hb.getWorldPosition(new T.Vector3());B.min.set(-.35,0,-.3);B.max.set(.35,v.y+.24,.3)}let q=B.getCenter(new T.Vector3()),l=B.getSize(new T.Vector3()).length();if(yak){q.y=B.max.y-.17;l=.62}
          const o=document.createElement('canvas');o.width=W*2;o.height=H;const c=o.getContext('2d'),cam=new T.PerspectiveCamera(24,W/H,.02,l*30);const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(W,H,false);R.setScissorTest(false);
          [[.3,.1,1],[-.8,.25,yak?.6:-.55]].forEach((v,i)=>{cam.position.copy(q).addScaledVector(new T.Vector3(...v).normalize(),l*2.3);cam.lookAt(q);__R(S,cam);c.drawImage(R.domElement,i*W,0)});return o.toDataURL('image/jpeg',.9).split(',')[1]}""",[g,kl,klip,yak,W,H,a]))
    import io
    from PIL import Image
    I=[Image.open(io.BytesIO(base64.b64decode(x))) for x in im];n=4 if W<300 else 2;rows=-(-len(I)//n);L=Image.new('RGB',(W*2*n,H*rows))
    for i,x in enumerate(I):L.paste(x,((i%n)*W*2,(i//n)*H))
    L.save(out,quality=88);b.close()
