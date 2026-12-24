from d2 import *
from hazir import H
sec=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else list(H)
def g(pg):
    L={x['i']:x for x in pg.evaluate("__y.hazirYukle()")}
    for a in sec:
        try:
            pg.evaluate("i=>__y.hazirAl(i)",H[a]);bekle(pg);I=pg.evaluate(INFO);c0=I['klip']
            k=[c for c in c0 if I['rig'] in('dort','kus') and c in('Bekleme','Yürüme','Koşu','Dörtnala','Otlama','Yem arama','Gagalama','Yemlenme','Yüzme')]
            t=pg.evaluate(GL,k);open(f'ham/{a}.glb','wb').write(base64.b64decode(t));open(f'ham/{a}.jpg','wb').write(base64.b64decode(pg.evaluate(FOTO,[300,300]).split(',')[1]))
            print(a,L[H[a]]['ad'],len(t)*3//4//1024,'KB',I['rig'],len(I['kem'] or []),c0,I['bb'],flush=True)
        except Exception as e:print('X',a,str(e)[:300],flush=True)
oturum(g)
