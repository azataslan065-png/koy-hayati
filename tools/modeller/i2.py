from cek import *
from insan import I
import sys
import d2
GL=d2.GL;FOTO=d2.FOTO.replace('l*.02,l*20','l*.02,l*20').replace('[[.8,.35,.8],[-.9,.3,.25]]','[[.25,.12,1],[-.9,.2,-.5]]').replace('l*2.35','l*2.1')
sec=sys.argv[1].split(',') if len(sys.argv)>1 else list(I)
def f(pg):
    pg.evaluate("__y.st.kalite='medium'")
    for a in sec:
        try:
            pg.evaluate("async r=>{const p=Object.assign(__y.parseHuman('erkek'),r.p);p.s=p.s||{};p.quality='medium';p.tex=1024;p.seed=r.ad.length*7+3;await __y.insan(p,{ort:true,ad:r.ad})}",{'ad':a,'p':I[a]});bekle(pg);print('  boy',pg.evaluate("[__y.st.ad,(__y.st.model.userData.params||{}).height,(__y.st.model.userData.params||{}).top]"));X=pg.evaluate(INFO)
            if a==sec[0]:print(X['klip'],len(X['kem'] or []))
            k=[c for c in X['klip'] if c in KL]
            t=pg.evaluate(GL,k if a=='oyuncu' else ['Idle']);open(f'ham/{a}.glb','wb').write(base64.b64decode(t));open(f'ham/{a}.jpg','wb').write(base64.b64decode(pg.evaluate(FOTO,[300,460]).split(',')[1]));print(a,len(t)*3//4096,'KB',X['bb'],flush=True)
        except Exception as e:print('X',a,str(e)[:500],flush=True)
KL=['Idle','Walk','Run','Talk','SitIdle','Wave','Pick Up']
if __name__=='__main__':oturum(f)
