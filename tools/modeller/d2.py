from cek import *
from tarif import T
from tarif3 import T3
T.update(T3)
import sys,os
sec=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else list(T)
GL=GLB.replace("const buf=r instanceof Blob?await r.arrayBuffer():r.buffer?r.buffer:r.data?(r.data.buffer||await r.data.arrayBuffer()):r;","const buf=await r[1].arrayBuffer();")
FOTO="""([W,H])=>{const y=__y,T=y.THREE,m=y.st.model;y.oyna('');const o=document.createElement('canvas');o.width=W*2;o.height=H;const c=o.getContext('2d');const bb=new T.Box3().setFromObject(m),q=bb.getCenter(new T.Vector3()),l=bb.getSize(new T.Vector3()).length(),cam=new T.PerspectiveCamera(24,W/H,l*.02,l*20);y.R.setPixelRatio(1);y.R.setSize(W,H,false);[[.8,.35,.8],[-.9,.3,.25]].forEach((v,i)=>{cam.position.copy(q).addScaledVector(new T.Vector3(...v).normalize(),l*2.35);cam.lookAt(q);m.updateMatrixWorld(true);y.R.render(y.S,cam);c.drawImage(y.R.domElement,i*W,0)});return o.toDataURL('image/jpeg',.9)}"""
def f(pg):
    pg.evaluate("__y.st.kalite='medium'")
    for a in sec:
        try:
            pg.evaluate("r=>__y.receteAc(r)",T[a]);bekle(pg);I=pg.evaluate(INFO);k=[c for c in I['klip'] if c in('Bekleme','Yürüme','Koşu','Dörtnala','Otlama')]
            t=pg.evaluate(GL,k);open(f'ham/{a}.glb','wb').write(base64.b64decode(t));open(f'ham/{a}.jpg','wb').write(base64.b64decode(pg.evaluate(FOTO,[300,300]).split(',')[1]))
            print(a,len(t)*3//4//1024,'KB',I['rig'],len(I['kem'] or []),I['klip'],I['bb'],pg.evaluate("(__y.st.model.userData.hata||[]).slice(0,4)"),flush=True)
        except Exception as e:print('X',a,str(e)[:400],flush=True)
if __name__=='__main__':oturum(f)
