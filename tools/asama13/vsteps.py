import subprocess,os,shutil
shutil.rmtree('/tmp/vid',ignore_errors=True);os.makedirs('/tmp/vid')
pg.wait_for_function("window.__kh.mdlHazir()",timeout=120000)
J("S.money=90000;['okul','kahve','saglik'].forEach(b=>k.koyYap(b));S.upg.ekici=1;S.upg.kovan=6;S.upg.cirak=1;S.bal=3;S.inv.seed_marul=40;S.inv.seed_havuc=30;S.olay=S.olay2='';S.time=600;k.SET.wx=1;k.WTH.next=9e9;W.tiles.slice(0,48).forEach((T,i)=>{T.st=0;T.s=i<26?1:2;T.crop=i<26?'':['bugday','havuc','marul','cilek'][i%4];T.age=i%5;T.w=1;k.refreshTile(T)});return 1")
pg.wait_for_timeout(7000)
n=0
pg.evaluate("window.__basla()");pg.wait_for_timeout(300)
def cek(kare,cam,her=""):
    global n
    for i in range(kare):
        t=i/max(1,kare-1)
        d=pg.evaluate("([i,t])=>{const k=__kh,S=k.SAVE,P=k.P,W=k.W,L=(a,b)=>a+(b-a)*t;%s;window.__cam=(%s);window.shot=1;ORM.cx=1e9;__adim();return k.renderer.domElement.toDataURL('image/jpeg',.92)}"%(her,cam),[i,t])
        open('/tmp/vid/%04d.jpg'%n,'wb').write(base64.b64decode(d.split(',')[1]));n+=1
# 1 köy sokağında yürüyüş
J("P.x=-24;P.z=-39.5;P.h=0;return 1")
cek(96,"[[P.x-5.2,2.7,P.z+4.2],[P.x+2.4,1.3,P.z-2.4]]","P.h=0;P.sp=2.5;k.IN.px=0;P.x+=2.5/24")
# 2 Zeynep ekiyor
J("const E=k.EKI();E.x=-20;E.z=6;E.t=null;P.x=-10;P.z=-8;return 1")
cek(96,"(()=>{const E=k.EKI();return[[E.x+2.6+t,1.9,E.z+3.2],[E.x,.75,E.z]]})()")
# 3 arılık
J("P.x=k.ARI.x+.2;P.z=k.ARI.z-1.7;P.h=-Math.PI/2;return 1")
cek(60,"[[L(8.6,7.2),2.1,L(40.6,40)],[3.2,.8,44.3]]","P.sp=0;if(i===26)k.ariTopla()")
# 4 orman ve mantar
J("const s=k.TOP.L.filter(s=>k.topVar(s.i)).sort((a,b)=>Math.hypot(a.x+30,a.z-80)-Math.hypot(b.x+30,b.z-80))[0];window.__s=s;const d=Math.hypot(s.x,s.z-10);window.__u=[-s.x/d,(10-s.z)/d];P.x=s.x-__u[1]*1.0+__u[0]*.25;P.z=s.z+__u[0]*1.0+__u[1]*.25;P.h=Math.atan2(-(s.z-P.z),s.x-P.x);return 1")
cek(66,"[[__s.x+__u[0]*3.3+__u[1]*(.5+t*.5),k.getH(__s.x,__s.z)+1.5,__s.z+__u[1]*3.3-__u[0]*(.5+t*.5)],[__s.x-__u[1]*.35,k.getH(__s.x,__s.z)+.5,__s.z+__u[0]*.35]]","P.sp=0;if(i===26)k.topTopla(__s)")
# 5 fırtına
J("S.olay='firtina';k.WTH.type='rain';k.WTH.target=1;k.WTH.r=1;P.x=-9;P.z=-38;P.h=Math.PI/2;return 1")
cek(72,"[[L(8,4),3.2,-31],[-8,2.4,-47]]","P.sp=0")
# 6 akşam kasaba
J("S.olay='';k.WTH.type='clear';k.WTH.target=0;k.WTH.r=0;S.time=20*60+10;return 1")
cek(72,"[[122+L(-4,4),4.2,100],[121,2.6,70]]")
# 7 kış, mont
J("S.day=19;S.season=3;S.time=620;k.WTH.type='snow';k.WTH.target=1;k.WTH.r=1;S.upg.gmont=1;S.giy={s:'bere',g:0,p:3,m:1,mr:5};k.giydir();P.x=-20;P.z=-4;P.h=0;return 1");pg.evaluate("window.seasonChange&&0")
pg.evaluate("()=>{paintTerrain(3);tintForest(3);tintGrass(3);__kh.W.tiles.forEach(__kh.refreshTile)}")
cek(96,"[[P.x+4.4,2.1,P.z+4.6],[P.x+.6,1.15,P.z-.6]]","P.h=0;P.sp=2.5;P.x+=2.5/24")
print('kare',n)
