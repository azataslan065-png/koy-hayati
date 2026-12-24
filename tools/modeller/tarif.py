import random,math
R=random.Random(4)
f=lambda v:round(v,3)
def bac(x,z,h,r0,r1,mu,mt,geri=0):
    # üst bacak, alt bacak, toynak
    d=h*.52
    return [{"a":[x,h,z],"b":[x,h-d,z+geri],"r":r0,"r2":r1*1.15,"m":mu},{"a":[x,h-d,z+geri],"b":[x,.07,z],"r":r1*1.05,"r2":r1*.85,"m":mu},{"a":[x,.035,z+.012],"r":r1*1.1,"o":[1,.62,1.2],"m":mt}]
def isr(h,L,bas,burun,x,kuyruk):
    return {"kalca":[0,h*1.02,-L*.5],"omuz":[0,h*1.02,L*.42],"boyun":[0,(h+bas[1])/2,(L*.45+bas[2])/2],"bas":bas,"burun":burun,"kuyruk_1":kuyruk[0],"kuyruk_uc":kuyruk[1],
     "on_kol_l":[x,h*.8,L*.42],"on_dirsek_l":[x,h*.42,L*.42],"on_bilek_l":[x,h*.16,L*.42],"on_pati_l":[x,.03,L*.44],"arka_but_l":[x,h*.82,-L*.46],"arka_diz_l":[x,h*.45,-L*.4],"arka_topuk_l":[x,h*.2,-L*.5],"arka_pati_l":[x,.03,-L*.46]}
T={}
# --- koyun ---
t=[{"a":[0,.74,-.36],"b":[0,.77,.33],"r":.3,"r2":.29,"o":[1,.98,1],"m":"Yun"},{"a":[0,.93,.42],"b":[0,1.02,.52],"r":.185,"r2":.15,"m":"Yun"},{"a":[0,1.19,.6],"r":.105,"m":"Yun"},{"a":[0,.68,-.7],"b":[0,.5,-.74],"r":.075,"r2":.055,"m":"Yun"}]
for i in range(64):
    a=R.uniform(-.35,math.pi+.35);z=R.uniform(-.6,.5);k=.31 if abs(z)<.38 else .26
    t.append({"a":[f(math.cos(a)*k),f(.75+math.sin(a)*k*.96),f(z)],"r":f(R.uniform(.065,.095)),"m":"Yun"})
t+=[{"a":[0,1.1,.6],"b":[0,.93,.84],"r":.115,"r2":.07,"m":"Yuz"}]
for s in(1,-1):
    t+=[{"a":[s*.12,1.1,.56],"b":[s*.27,1.04,.55],"r":.045,"r2":.03,"o":[1,.55,1],"m":"Yuz"}]
    t+=bac(s*.15,.36,.56,.075,.04,"Yuz","Tirnak")+bac(s*.15,-.4,.58,.09,.042,"Yuz","Tirnak",.05)
T['koyun']={"ad":"Koyun","olcu":[.7,1.3,1.6],"canli":"dortayak","malzemeler":{"Yun":{"tur":"tuy","renk":"#efe9da","renk2":"#d6cdb8"},"Yuz":{"tur":"deri","renk":"#4a3f36"},"Tirnak":{"tur":"duz","renk":"#221c18"},"Goz":{"tur":"koyucam","renk":"#120d08"}},
 "parcalar":[{"s":"organik","m":"Yun","yumusak":.045,"t":t},{"s":"kure","m":"Goz","r":.017,"p":[.088,1.075,.7],"ayna":"x"},{"s":"kure","m":"Tirnak","b":[.05,.03,.03],"p":[0,.935,.905]}],"isaret":isr(.75,.86,[0,1.08,.58],[0,.92,.88],.15,[[0,.72,-.66],[0,.48,-.75]])}
# --- keçi ---
t=[{"a":[0,.8,-.36],"b":[0,.8,.34],"r":.225,"r2":.225,"o":[.9,1.12,1],"m":"Post"},{"a":[0,.72,-.05],"r":.24,"m":"Post"},{"a":[0,.92,.38],"b":[0,1.2,.6],"r":.16,"r2":.105,"m":"Post"},{"a":[0,1.27,.62],"b":[0,1.13,.88],"r":.105,"r2":.06,"m":"Yuz"},{"a":[0,1.05,.84],"b":[0,.9,.85],"r":.035,"r2":.01,"m":"Yuz"},{"a":[0,.94,-.58],"b":[0,1.08,-.7],"r":.045,"r2":.025,"m":"Post"}]
for s in(1,-1):
    t+=[{"a":[s*.1,1.27,.6],"b":[s*.27,1.17,.6],"r":.04,"r2":.03,"o":[1,.5,1],"m":"Post"}]
    t+=bac(s*.13,.34,.64,.075,.036,"Post","Tirnak")+bac(s*.13,-.4,.68,.1,.038,"Post","Tirnak",.06)
T['keci']={"ad":"Keçi","olcu":[.6,1.6,1.6],"canli":"dortayak","malzemeler":{"Post":{"tur":"tuy","renk":"#c89f6c","renk2":"#a67c4c"},"Yuz":{"tur":"tuy","renk":"#f0e6d2","renk2":"#d8c8a8"},"Tirnak":{"tur":"duz","renk":"#2a221c"},"Boynuz":{"tur":"duz","renk":"#7d6e5a","puruz":.7},"Goz":{"tur":"koyucam","renk":"#150e06"}},
 "parcalar":[{"s":"organik","m":"Post","yumusak":.05,"t":t},{"s":"kure","m":"Goz","r":.017,"p":[.082,1.25,.71],"ayna":"x"},{"s":"boru","m":"Boynuz","n":[[.045,1.34,.6],[.07,1.5,.53],[.1,1.58,.4],[.12,1.55,.28]],"r":.032,"r2":.008,"ayna":"x"},{"s":"kure","m":"Tirnak","b":[.05,.03,.03],"p":[0,1.14,.935]}],"isaret":isr(.8,.84,[0,1.24,.6],[0,1.12,.92],.13,[[0,.94,-.58],[0,1.1,-.72]])}
# --- geyik ---
t=[{"a":[0,1.12,-.48],"b":[0,1.1,.45],"r":.25,"r2":.26,"o":[.88,1.1,1],"m":"Post"},{"a":[0,1.2,.5],"b":[0,1.62,.8],"r":.19,"r2":.11,"m":"Post"},{"a":[0,1.72,.84],"b":[0,1.56,1.12],"r":.11,"r2":.055,"m":"Post"},{"a":[0,1.2,-.74],"b":[0,1.08,-.82],"r":.055,"r2":.035,"m":"Kar"},{"a":[0,.93,-.1],"b":[0,.95,.25],"r":.13,"m":"Kar"}]
for s in(1,-1):
    t+=[{"a":[s*.1,1.78,.8],"b":[s*.25,1.88,.77],"r":.045,"r2":.03,"o":[1,1,.5],"m":"Post"}]
    t+=bac(s*.14,.42,.95,.09,.036,"Post","Tirnak")+bac(s*.14,-.52,1.0,.13,.04,"Post","Tirnak",.09)
by=[{"s":"boru","m":"Boynuz","n":n,"r":r,"r2":.008,"ayna":"x"} for n,r in(([[.05,1.8,.8],[.16,2.02,.7],[.3,2.2,.62],[.34,2.45,.66]],.028),([[.13,1.98,.72],[.16,2.08,.88],[.17,2.2,.94]],.018),([[.25,2.14,.64],[.4,2.24,.76],[.44,2.38,.8]],.018),([[.31,2.28,.62],[.24,2.42,.5],[.24,2.52,.48]],.015))]
T['geyik']={"ad":"Geyik","olcu":[.9,2.5,2],"canli":"dortayak","malzemeler":{"Post":{"tur":"tuy","renk":"#a9713f","renk2":"#8a5628"},"Kar":{"tur":"tuy","renk":"#efe5d0","renk2":"#d8c9ab"},"Tirnak":{"tur":"duz","renk":"#241c16"},"Boynuz":{"tur":"duz","renk":"#8c7758","puruz":.8},"Goz":{"tur":"koyucam","renk":"#120c06"}},
 "parcalar":[{"s":"organik","m":"Post","yumusak":.06,"t":t},{"s":"kure","m":"Goz","r":.02,"p":[.088,1.71,.93],"ayna":"x"},{"s":"kure","m":"Tirnak","b":[.055,.04,.04],"p":[0,1.57,1.165]}]+by,"isaret":isr(1.12,1.1,[0,1.68,.82],[0,1.55,1.15],.14,[[0,1.2,-.74],[0,1.06,-.84]])}
# --- biçerdöver ---
def teker(p,r,w,e=None):
    return {"s":"grup","p":p,"ayna":"x","alt":[{"s":"torna","m":"Lastik","don":[0,0,90],"n":[[r*.62,-w/2],[r*.9,-w/2],[r,-w*.36],[r,w*.36],[r*.9,w/2],[r*.62,w/2]]},{"s":"silindir","m":"Jant","r":r*.63,"h":w*.7,"don":[0,0,90]},{"s":"silindir","m":"Celik","r":r*.2,"h":w*.95,"don":[0,0,90]},{"s":"kutu","m":"Lastik","b":[w*1.02,r*.12,r*.16],"p":[0,r*.97,0],"yuvarla":0,"tekrar":None}]}
def tk(p,r,w):
    g=teker(p,r,w);g["alt"]=g["alt"][:3]+[{"s":"grup","don":[0,0,0],"tekrar":{"n":18,"cevre":"x"},"alt":[{"s":"kutu","m":"Lastik","b":[w*1.0,r*.09,r*.13],"p":[0,r*.985,0],"yuvarla":0}]}];return g
P=[{"s":"cek","m":"Govde","d":1.9,"pah":.05,"don":[0,-90,0],"n":[[-3.0,1.2],[-3.05,2.1],[-2.5,2.75],[.55,2.9],[.75,2.6],[.75,1.25]]},
 {"s":"kutu","m":"Govde","b":[1.7,.6,2.6],"p":[0,1.05,-1.1]},{"s":"kutu","m":"Koyu","b":[1.94,.16,3.3],"p":[0,1.72,-1.2],"yuvarla":.02},
 {"s":"kutu","m":"Koyu","b":[.02,.5,1.3],"p":[.965,2.25,-1.5],"ayna":"x"},{"s":"kutu","m":"Celik","b":[.03,.03,1.2],"p":[.97,2.08,-1.5],"ayna":"x","tekrar":{"n":5,"adim":[0,.085,0]}},
 {"s":"kutu","m":"Cam","b":[1.5,1.15,1.15],"p":[0,2.65,1.35],"yuvarla":.08},{"s":"kutu","m":"Govde","b":[1.7,.14,1.45],"p":[0,3.28,1.32],"yuvarla":.06},{"s":"kutu","m":"Koyu","b":[1.6,.35,1.25],"p":[0,1.95,1.32]},
 {"s":"boru","m":"Koyu","n":[[.76,2.1,.8],[.76,3.25,.8]],"r":.045,"ayna":"x"},{"s":"boru","m":"Koyu","n":[[.76,2.1,1.92],[.76,3.25,1.92]],"r":.04,"ayna":"x"},
 {"s":"kutu","m":"Koyu","b":[.5,.5,.45],"p":[0,2.35,1.05]},{"s":"kutu","m":"Koyu","b":[.5,.6,.12],"p":[0,2.75,.85]},
 {"s":"torna","m":"Koyu","n":[[.95,2.88],[1.25,3.3],[1.2,3.3],[.9,2.9]],"kenar":4,"don":[0,45,0],"p":[0,0,-.9]},{"s":"kutu","m":"Tahil","b":[1.55,.2,1.55],"p":[0,3.06,-.9]},
 {"s":"boru","m":"Govde","n":[[-.85,2.75,-.1],[-1.05,3.05,-.4],[-1.05,3.15,-3.2]],"r":.13},{"s":"boru","m":"Koyu","n":[[-1.05,3.15,-3.2],[-1.05,2.95,-3.45]],"r":.12},
 {"s":"silindir","m":"Koyu","r":.07,"h":.7,"p":[.6,3.15,-2.2]},
 {"s":"kutu","m":"Koyu","b":[1.2,.6,1.5],"p":[0,1.1,1.75],"don":[24,0,0]},
 {"s":"kutu","m":"Kirmizi","b":[4.2,.85,.12],"p":[0,.72,2.45]},{"s":"kutu","m":"Kirmizi","b":[4.2,.08,1],"p":[0,.3,2.9]},{"s":"cek","m":"Kirmizi","d":.08,"don":[0,-90,0],"p":[2.1,0,0],"ayna":"x","n":[[2.4,.26],[2.4,1.15],[2.9,.95],[3.75,.28]]},
 {"s":"silindir","m":"Celik","r":.2,"h":4.1,"p":[0,.55,2.8],"don":[0,0,90]},{"s":"kutu","m":"Celik","b":[.06,.05,.16],"p":[-2.02,.3,3.45],"tekrar":{"n":28,"adim":[.15,0,0]}},
 {"s":"boru","m":"Kirmizi","n":[[2.02,1.1,2.5],[2.02,1.25,3.2]],"r":.045,"ayna":"x"},
 {"s":"grup","e":"makara","p":[0,1.15,3.2],"alt":[{"s":"silindir","m":"Celik","r":.05,"h":3.95,"don":[0,0,90]},{"s":"grup","tekrar":{"n":6,"cevre":"x"},"alt":[{"s":"silindir","m":"Sari","r":.03,"h":3.9,"p":[0,.52,0],"don":[0,0,90]},{"s":"kutu","m":"Sari","b":[.03,.52,.05],"p":[1.9,.26,0],"ayna":"x"},{"s":"kutu","m":"Sari","b":[.03,.52,.05],"p":[0,.26,0]},{"s":"kutu","m":"Celik","b":[.015,.16,.015],"p":[-1.8,.44,.03],"tekrar":{"n":19,"adim":[.2,0,0]}}]}]},
 {"s":"boru","m":"Koyu","n":[[1.05,.75,1.05],[1.05,1.5,1.1],[1.05,2.0,1.15]],"r":.03},{"s":"kutu","m":"Celik","b":[.35,.03,.2],"p":[1.12,.75,1.1],"tekrar":{"n":5,"adim":[0,.28,0]}},
 {"s":"kure","m":"Isik","b":[.16,.12,.06],"p":[.55,3.2,2.03],"ayna":"x"},{"s":"kutu","m":"Kirmizi","b":[.2,.12,.03],"p":[.7,1.95,-3.03],"ayna":"x"}]
def ty(ad,p,r,w):
    g=tk([0,0,0],r,w);g.pop("ayna");return [{"s":"grup","e":ad+"_"+("l" if s>0 else "r"),"p":[p[0]*s,p[1],p[2]],"alt":g["alt"]} for s in(1,-1)]
P+=ty("on",[1.22,.85,.75],.85,.55)+ty("arka",[1.0,.52,-2.3],.52,.34)+[{"s":"silindir","m":"Koyu","r":.11,"h":2.3,"p":[0,.85,.75],"don":[0,0,90]},{"s":"silindir","m":"Koyu","r":.08,"h":1.9,"p":[0,.52,-2.3],"don":[0,0,90]},{"s":"kutu","m":"Koyu","b":[.3,.6,.3],"p":[0,.75,-2.3]}]
T['bicer']={"ad":"Biçerdöver","olcu":[4.2,3.4,7],"malzemeler":{"Govde":{"tur":"boya","renk":"#e2a81c"},"Koyu":{"tur":"duz","renk":"#2b2e31","puruz":.6},"Celik":{"tur":"metal","renk":"#a9aeb2"},"Cam":{"tur":"koyucam","renk":"#31505e"},"Kirmizi":{"tur":"boya","renk":"#a82a1c"},"Sari":{"tur":"boya","renk":"#e8c040"},"Lastik":{"tur":"lastik","renk":"#1d1d1e"},"Jant":{"tur":"boya","renk":"#d8b13a"},"Isik":{"tur":"isik","renk":"#fff0c0","guc":.6},"Tahil":{"tur":"mat","renk":"#d9b04c"}},"parcalar":P,
 "eklemler":{"makara":{"p":[0,1.15,3.2]},"on_l":{"p":[1.22,.85,.75]},"on_r":{"p":[-1.22,.85,.75]},"arka_l":{"p":[1.0,.52,-2.3]},"arka_r":{"p":[-1.0,.52,-2.3]}},"hareketler":[{"ad":"Is","sure":2,"kanallar":[{"e":k,"tip":"don","eksen":"x","aci":360} for k in("makara","on_l","on_r","arka_l","arka_r")]}]}
# --- köprü (x boyunca 23 m; döşeme üstü y=2.6, model tabanı ırmak dibinde) ---
Y=2.6;P=[]
P+=[{"s":"kutu","m":"Tas","b":[1.5,Y+.6,5.6],"p":[s*7.6,(Y-.35)/2-.3,0],"yuvarla":.08} for s in(1,-1)]
P+=[{"s":"kutu","m":"Tas","b":[1.1,Y-.1,4.6],"p":[s*2.6,(Y-.5)/2,0],"yuvarla":.1} for s in(1,-1)]
P+=[{"s":"kutu","m":"Tas2","b":[1.5,.22,5.0],"p":[s*2.6,Y-.55,0],"yuvarla":.05} for s in(1,-1)]
P+=[{"s":"cek","m":"Tas","d":1.1,"pah":.05,"p":[s*2.6,.9,q*2.55],"don":[90,0,0],"n":[[-.5,0],[.5,0],[0,.55*q]]} for s in(1,-1) for q in(1,-1)]
P+=[{"s":"kutu","m":"Kiris","b":[16.4,.32,.34],"p":[0,Y-.28,z],"yuvarla":.03} for z in(-2.1,-.7,.7,2.1)]
P+=[{"s":"kutu","m":"Tahta","b":[.42,.11,5.3],"p":[f(-9.1+i*.445),Y-.055+R.uniform(-.008,.008),f(R.uniform(-.04,.04))],"don":[0,f(R.uniform(-.5,.5)),0],"yuvarla":.015} for i in range(42)]
for s in(1,-1):
    P+=[{"s":"kutu","m":"Kiris","b":[.2,1.35,.2],"p":[x,Y+.45,s*2.55],"yuvarla":.03} for x in(-9,-6,-3,0,3,6,9)]
    P+=[{"s":"kutu","m":"Kiris","b":[18.4,.13,.17],"p":[0,Y+1.08,s*2.55],"yuvarla":.03},{"s":"kutu","m":"Kiris","b":[18.2,.1,.09],"p":[0,Y+.58,s*2.55],"yuvarla":.02}]
    P+=[{"s":"boru","m":"Kiris","duz":True,"n":[[x,Y+.05,s*2.55],[x+3,Y+.56,s*2.55]],"r":.04} for x in(-9,-3,3)]+[{"s":"boru","m":"Kiris","duz":True,"n":[[x+3,Y+.05,s*2.55],[x,Y+.56,s*2.55]],"r":.04} for x in(-6,0,6)]
    P+=[{"s":"kutu","m":"Tas2","b":[.55,1.5,.55],"p":[e*9.35,Y+.35,s*2.55],"yuvarla":.05} for e in(1,-1)]+[{"s":"kutu","m":"Tas","b":[.68,.14,.68],"p":[e*9.35,Y+1.15,s*2.55],"yuvarla":.04} for e in(1,-1)]
P+=[{"s":"cek","m":"Toprak","d":4.9,"pah":.03,"n":[[e*9.2,Y-.02],[e*12.4,Y-.36],[e*12.4,Y-1.2],[e*8.3,Y-1.2],[e*8.3,Y-.12]]} for e in(1,-1)]
T['kopru']={"ad":"Köprü","olcu":[24,4,6],"malzemeler":{"Tas":{"tur":"tugla","renk":"#a39a8c","renk2":"#837a6d"},"Tas2":{"tur":"beton","renk":"#b4ab9c"},"Kiris":{"tur":"ahsap","renk":"#6e4a2c"},"Tahta":{"tur":"ahsap","renk":"#a07748"},"Toprak":{"tur":"siva","renk":"#8a6b48"}},"parcalar":P}
# --- iskele (z boyunca) ---
P=[{"s":"kutu","m":"Tahta","b":[2.5,.09,.42],"p":[f(R.uniform(-.03,.03)),1.6,f(-4.9+i*.445)],"don":[0,f(R.uniform(-1,1)),0],"yuvarla":.015} for i in range(23)]
P+=[{"s":"kutu","m":"Kiris","b":[.18,.2,10],"p":[x,1.45,0],"yuvarla":.02} for x in(-.95,.95)]
P+=[{"s":"silindir","m":"Kiris","r":.13,"r2":.12,"h":h,"p":[x,h/2-.4,z]} for x in(-1.15,1.15) for z,h in((-4.6,2.9),(-1.6,2.45),(1.6,2.45),(4.6,2.9))]
P+=[{"s":"simit","m":"Ip","R":.15,"r":.035,"p":[x,2.0+.07*k,-4.6],"don":[90,0,0]} for x in(-1.15,1.15) for k in range(3)]
T['iskele']={"ad":"İskele","olcu":[2.8,2.6,10],"malzemeler":{"Tahta":{"tur":"ahsap","renk":"#a88458"},"Kiris":{"tur":"ahsap","renk":"#6a4a30"},"Ip":{"tur":"kumas","renk":"#cbb68a"}},"parcalar":P}
# --- pazar tezgâhı ---
P=[{"s":"kutu","m":"Tahta","b":[5,.1,1.7],"p":[0,1.0,0],"yuvarla":.02},{"s":"kutu","m":"Tahta","b":[.3,.86,.06],"p":[-2.33,.5,.76],"tekrar":{"n":15,"adim":[.333,0,0]},"yuvarla":.015},{"s":"kutu","m":"Kiris","b":[5,.12,.1],"p":[0,.16,.7]}]
P+=[{"s":"kutu","m":"Kiris","b":[.13,h,.13],"p":[x,h/2,z],"yuvarla":.02} for x in(-2.4,2.4) for z,h in((-.8,2.95),(.8,2.45))]+[{"s":"kutu","m":"Kiris","b":[5.1,.1,.1],"p":[0,y,z]} for z,y in((-.8,2.92),(.8,2.42))]
n=[[-1.0,3.03],[1.25,2.33],[1.27,2.36],[-1.0,3.07]]
P+=[{"s":"cek","m":"Bez1" if i%2 else "Bez2","d":.535,"pah":0,"don":[0,-90,0],"p":[f(-2.41+i*.535),0,0],"n":n} for i in range(10)]
P+=[{"s":"kutu","m":"Bez1" if i%2 else "Bez2","b":[.535,.28,.03],"p":[f(-2.41+i*.535),2.21,1.26],"yuvarla":.01} for i in range(10)]
def kasa(x,z,mm,r,o=(1,1,1),n=3):
    q=[{"s":"kutu","m":"Kiris","b":[1.05,.05,.8],"p":[x,1.08,z]}]+[{"s":"kutu","m":"Tahta","b":[1.05,.2,.04],"p":[x,1.17,z+d]} for d in(-.4,.4)]+[{"s":"kutu","m":"Tahta","b":[.04,.2,.8],"p":[x+d,1.17,z]} for d in(-.5,.5)]
    a=1.0/(2*r)
    for i in range(int(.94/(2*r))):
        for j in range(int(.7/(2*r))): q.append({"s":"kure","m":mm,"b":[f(2*r*o[0]),f(2*r*o[1]),f(2*r*o[2])],"p":[f(x-.47+r+i*2*r),f(1.18+r*.5+R.uniform(0,.05)),f(z-.35+r+j*2*r)]})
    return q
P+=kasa(-1.75,.1,"Domates",.085,(1,.88,1))+kasa(-.58,.1,"Portakal",.095)+kasa(.6,.1,"Elma",.08)+kasa(1.77,.1,"Kabak",.115,(1,.8,1))
T['tezgah']={"ad":"Pazar tezgâhı","olcu":[5.2,3.1,2.4],"malzemeler":{"Tahta":{"tur":"ahsap","renk":"#a87b4c"},"Kiris":{"tur":"ahsap","renk":"#6e4a2c"},"Bez1":{"tur":"kumas","renk":"#c2392b"},"Bez2":{"tur":"kumas","renk":"#f3ecdc"},"Domates":{"tur":"duz","renk":"#d23322","puruz":.3},"Portakal":{"tur":"duz","renk":"#ee8a1e","puruz":.5},"Elma":{"tur":"duz","renk":"#7db83a","puruz":.3},"Kabak":{"tur":"duz","renk":"#e07a1c","puruz":.5}},"parcalar":P}
# --- fıskiye ---
T['fiskiye']={"ad":"Fıskiye","olcu":[.7,1.4,.7],"malzemeler":{"Boru":{"tur":"metal","renk":"#9aa2a8"},"Pirinc":{"tur":"celik","renk":"#c79a45"},"Ayak":{"tur":"duz","renk":"#3a4046"}},"eklemler":{"kafa":{"p":[0,1.3,0]}},"hareketler":[{"ad":"Don","sure":2,"kanallar":[{"e":"kafa","tip":"don","eksen":"y","aci":360}]}],
 "parcalar":[{"s":"silindir","m":"Boru","r":.04,"h":1.25,"p":[0,.63,0]},{"s":"boru","m":"Ayak","n":[[0,.55,0],[.38,.02,0]],"r":.025,"tekrar":{"n":3,"cevre":"y"}},{"s":"silindir","m":"Pirinc","r":.075,"h":.1,"p":[0,1.24,0]},{"s":"grup","e":"kafa","p":[0,1.33,0],"alt":[{"s":"silindir","m":"Pirinc","r":.055,"r2":.045,"h":.14},{"s":"boru","m":"Pirinc","n":[[0,.02,0],[.16,.08,0],[.27,.17,0]],"r":.026,"r2":.015},{"s":"boru","m":"Pirinc","n":[[0,.02,0],[-.12,.05,0],[-.17,.1,0]],"r":.022,"r2":.015},{"s":"kutu","m":"Boru","b":[.03,.09,.06],"p":[.3,.16,0]}]}]}
# --- ağaçlar ---
def meyve(m,r,n,cy,ry,rx,o=(1,1,1)):
    q=[]
    for i in range(n):
        a=i*2.399+R.uniform(-.2,.2);u=R.uniform(-.75,.45);k=math.sqrt(1-u*u)*R.uniform(.86,1.0)
        q.append({"s":"kure","m":m,"b":[f(2*r*o[0]),f(2*r*o[1]),f(2*r*o[2])],"p":[f(math.cos(a)*k*rx),f(cy+u*ry),f(math.sin(a)*k*rx)]})
    return q
def agac(ad,boy,govde,kab,y1,y2,rx,ry,cy,mey,yb=.44,egri=.12):
    ma={"Kabuk":{"tur":"kabuk","renk":kab}}
    P=[{"s":"boru","m":"Kabuk","n":[[0,0,0],[egri,boy*.2,.05],[-egri*.4,boy*.4,-.04],[0,boy*.56,0]],"r":govde,"r2":govde*.6}]
    for i in range(6):
        a=i*1.047+.3;P.append({"s":"boru","m":"Kabuk","n":[[0,boy*(.34+.03*(i%3)),0],[f(math.cos(a)*rx*.4),f(boy*.52),f(math.sin(a)*rx*.4)],[f(math.cos(a)*rx*.75),f(cy+ry*.1*(i%3)),f(math.sin(a)*rx*.75)]],"r":govde*.45,"r2":govde*.14})
    for i in range(5):
        a=i*1.257;P.append({"s":"boru","m":"Kabuk","n":[[0,.12,0],[f(math.cos(a)*govde*1.6),.02,f(math.sin(a)*govde*1.6)]],"r":govde*.4,"r2":govde*.15})
    P.append({"s":"yaprak","tur":"genis","renk":y1,"renk2":y2,"n":330,"b":[2*rx,2*ry,2*rx],"boy":yb,"p":[0,cy,0]})
    if mey: ma["Meyve"]={"tur":"duz","renk":mey[0],"puruz":.35};P+=meyve("Meyve",mey[1],mey[2],cy,ry,rx*.97,mey[3] if len(mey)>3 else(1,1,1))
    return {"ad":ad,"olcu":[rx*2,boy,rx*2],"malzemeler":ma,"parcalar":P}
for dolu in(0,1):
    e='_m' if dolu else ''
    R.seed(7);T['elma'+e]=agac("Elma ağacı",3.9,.17,"#6b4f3a","#3f7a2a","#79a83c",1.55,1.2,2.65,("#c8281e",.085,34) if dolu else None)
    R.seed(9);T['zeytin'+e]=agac("Zeytin ağacı",3.4,.24,"#8a7c6c","#6d8560","#9fb08c",1.5,1.0,2.35,("#33401c",.05,60,(.85,1.2,.85)) if dolu else None,.34,.3)
    R.seed(11);P=[{"s":"kutu","m":"Direk","b":[.12,2.1,.12],"p":[x,1.05,0],"yuvarla":.02} for x in(-1.4,1.4)]+[{"s":"boru","m":"Tel","n":[[-1.4,y,0],[1.4,y,0]],"r":.012} for y in(1.2,1.6,2.0)]
    P+=[{"s":"boru","m":"Kabuk","n":[[0,0,0],[.08,.5,.03],[-.06,1.0,-.02],[.02,1.5,0]],"r":.075,"r2":.045}]+[{"s":"boru","m":"Kabuk","n":[[0,1.2+.4*k,0],[s*.7,1.25+.38*k,.05],[s*1.35,1.2+.4*k,0]],"r":.035,"r2":.012} for s in(1,-1) for k in(0,1,2) if k<2]
    P+=[{"s":"yaprak","tur":"genis","renk":"#4f8a2c","renk2":"#93b848","n":210,"b":[3.1,1.25,.95],"boy":.3,"p":[0,1.65,0]}]
    if dolu:
        for i in range(9):
            x=-1.25+i*.31;z=.3 if i%2 else -.3;y=R.uniform(1.2,1.5)
            for k in range(13):
                l=k//4;P.append({"s":"kure","m":"Uzum","r":.042,"p":[f(x+math.cos(k*2.1)*.055*(1-l*.22)),f(y-l*.07),f(z+math.sin(k*2.1)*.055*(1-l*.22))]})
    T['uzum'+e]={"ad":"Asma","olcu":[3.1,2.2,1],"malzemeler":{"Direk":{"tur":"ahsap","renk":"#7a5a3a"},"Tel":{"tur":"celik","renk":"#8a9095"},"Kabuk":{"tur":"kabuk","renk":"#5c432f"},"Uzum":{"tur":"duz","renk":"#4d1f63","puruz":.3}},"parcalar":P}
# --- ev içi ---
T['lamba']={"ad":"Ayaklı lamba","olcu":[.5,1.7,.5],"malzemeler":{"Pirinc":{"tur":"celik","renk":"#b98b3e"},"Bez":{"tur":"isik","renk":"#ffe2a6","guc":.55}},"parcalar":[{"s":"torna","m":"Pirinc","n":[[.001,0],[.2,0],[.2,.03],[.05,.07],[.02,.12],[.018,1.4],[.001,1.4]]},{"s":"torna","m":"Bez","n":[[.24,1.3],[.15,1.66],[.145,1.66],[.235,1.3]]},{"s":"kure","m":"Pirinc","r":.022,"p":[0,1.7,0]},{"s":"silindir","m":"Pirinc","r":.008,"h":.32,"p":[0,1.54,0]}]}
T['akvaryum']={"ad":"Akvaryum","olcu":[1.7,1.7,.6],"malzemeler":{"Ahsap":{"tur":"ahsap","renk":"#5a3b24"},"Cam":{"tur":"cam","renk":"#8fd0e4","saydam":.72},"Siyah":{"tur":"duz","renk":"#1c1e20"},"Kum":{"tur":"mat","renk":"#d8c08a"},"Tas":{"tur":"duz","renk":"#8c8a84"},"Ot":{"tur":"duz","renk":"#3f8f3a"}},
 "parcalar":[{"s":"kutu","m":"Ahsap","b":[1.7,.75,.58],"p":[0,.375,0]},{"s":"kutu","m":"Siyah","b":[.012,.6,.01],"p":[0,.38,.292]},{"s":"kutu","m":"Siyah","b":[1.72,.05,.6],"p":[0,.775,0]},{"s":"kutu","m":"Kum","b":[1.6,.08,.5],"p":[0,.84,0]},{"s":"kutu","m":"Cam","b":[1.66,.8,.54],"p":[0,1.2,0],"yuvarla":.01},{"s":"kutu","m":"Siyah","b":[1.72,.07,.6],"p":[0,1.63,0]},
  {"s":"kure","m":"Tas","b":[.3,.2,.22],"p":[-.5,.92,0]},{"s":"kure","m":"Tas","b":[.2,.14,.2],"p":[.55,.92,-.05]}]+[{"s":"boru","m":"Ot","n":[[x,.86,z],[x+.03,1.05,z],[x-.02,f(1.2+h),z]],"r":.02,"r2":.006} for x,z,h in((-.68,-.1,.15),(-.62,.05,.05),(-.3,-.12,.2),(.35,-.12,.1),(.68,0,.2),(.72,-.12,.08))]}
T['hali']={"ad":"Halı","olcu":[3.2,.03,2.1],"malzemeler":{"A":{"tur":"kumas","renk":"#98302a"},"B":{"tur":"kumas","renk":"#d9bd86"},"C":{"tur":"kumas","renk":"#2c4d6b"}},"parcalar":[{"s":"kutu","m":"A","b":[3.2,.02,2.1],"p":[0,.01,0],"yuvarla":.008},{"s":"kutu","m":"B","b":[2.75,.022,1.65],"p":[0,.013,0],"yuvarla":.005},{"s":"kutu","m":"C","b":[2.55,.024,1.45],"p":[0,.014,0],"yuvarla":.005},{"s":"cek","m":"B","d":.026,"don":[90,0,0],"p":[0,.016,0],"n":[[-.95,0],[0,.55],[.95,0],[0,-.55]]},{"s":"cek","m":"A","d":.03,"don":[90,0,0],"p":[0,.016,0],"n":[[-.7,0],[0,.4],[.7,0],[0,-.4]]}]+[{"s":"cek","m":"A","d":.028,"don":[90,0,0],"p":[x,.016,z],"n":[[-.18,0],[0,.13],[.18,0],[0,-.13]]} for x in(-1,1) for z in(-.52,.52)]}

AH={"Tahta":{"tur":"ahsap","renk":"#a07445"},"Kiris":{"tur":"ahsap","renk":"#6a4a2e"},"Celik":{"tur":"metal","renk":"#9aa0a5"},"Koyu":{"tur":"duz","renk":"#2a2c2e","puruz":.6}}
T['pulluk']={"ad":"Pulluk","olcu":[2.4,1.1,2],"malzemeler":{"Kirmizi":{"tur":"boya","renk":"#a83020"},"Celik":AH["Celik"],"Koyu":AH["Koyu"]},"parcalar":[{"s":"kutu","m":"Kirmizi","b":[2.3,.14,.16],"p":[0,.75,0]},{"s":"kutu","m":"Kirmizi","b":[.12,.12,1.1],"p":[.45,.75,.5],"ayna":"x"},{"s":"boru","m":"Kirmizi","duz":True,"n":[[.45,.8,0],[0,1.25,.45],[-.45,.8,0]],"r":.045},{"s":"boru","m":"Koyu","n":[[0,1.25,.45],[0,1.0,1.05]],"r":.03}]+
 [q for x in(-.9,0,.9) for q in({"s":"cek","m":"Kirmizi","d":.09,"don":[0,-90,0],"p":[x,0,0],"n":[[-.08,.75],[.1,.75],[.02,.35],[.18,.12],[.02,.08],[-.14,.36]]},{"s":"loft","m":"Celik","us":[0,0,1],"kesit":[{"p":[x-.02,.1,.3],"b":[.04,.06]},{"p":[x+.08,.24,.05],"b":[.05,.42]},{"p":[x+.3,.36,-.3],"b":[.04,.44]}]})]}
def tkz(r,w,n=0):
    return [{"s":"torna","m":"Lastik","don":[0,0,90],"n":[[r*.62,-w/2],[r*.9,-w/2],[r,-w*.36],[r,w*.36],[r*.9,w/2],[r*.62,w/2]]},{"s":"silindir","m":"Jant","r":r*.63,"h":w*.7,"don":[0,0,90]}]
T['romork']={"ad":"Römork","olcu":[1.9,1.7,3.6],"malzemeler":{**AH,"Lastik":{"tur":"lastik","renk":"#1d1d1e"},"Jant":{"tur":"boya","renk":"#b8322a"},"Saman":{"tur":"tuy","renk":"#dcb95c","renk2":"#b88f38"}},"parcalar":[{"s":"kutu","m":"Tahta","b":[1.6,.1,2.9],"p":[0,.8,0]},{"s":"kutu","m":"Tahta","b":[.06,.16,2.9],"p":[.8,.95,0],"ayna":"x","tekrar":{"n":3,"adim":[0,.18,0]}},{"s":"kutu","m":"Tahta","b":[1.6,.16,.06],"p":[0,.95,1.44],"ayna":"z","tekrar":{"n":3,"adim":[0,.18,0]}},{"s":"kutu","m":"Kiris","b":[.08,.7,.1],"p":[.86,1.05,-1.2],"ayna":"x","tekrar":{"n":3,"adim":[0,0,1.2]}},{"s":"kutu","m":"Koyu","b":[.12,.12,2.8],"p":[.45,.69,0],"ayna":"x"},{"s":"boru","m":"Koyu","duz":True,"n":[[.45,.68,1.4],[0,.6,2.5]],"r":.05,"ayna":"x"},{"s":"silindir","m":"Koyu","r":.05,"h":1.8,"p":[0,.42,-.3],"don":[0,0,90]},{"s":"grup","p":[.95,.42,-.3],"ayna":"x","alt":tkz(.42,.24)},{"s":"kutu","m":"Koyu","b":[.1,.3,.1],"p":[.45,.55,-.3],"ayna":"x"}]+[{"s":"kutu","m":"Saman","b":[.7,.45,1.2],"p":p,"don":[0,d,0],"yuvarla":.06} for p,d in(([-.37,1.08,-.7],2),([.38,1.08,-.68],-2),([-.36,1.08,.62],-1),([.37,1.08,.64],3),([0,1.52,-.1],88))]}
T['kumes']={"ad":"Kümes","olcu":[3,2.6,2.6],"malzemeler":{**AH,"Boya":{"tur":"ahsap","renk":"#a8432f"},"Cati":{"tur":"kiremit","renk":"#6d5a4c"},"Beyaz":{"tur":"mat","renk":"#efe8da"}},"parcalar":[{"s":"kutu","m":"Kiris","b":[.16,.5,.16],"p":[1.2,.25,.85],"ayna":"xz"},{"s":"kutu","m":"Tahta","b":[2.8,.1,2.1],"p":[0,.52,0]},{"s":"kutu","m":"Boya","b":[.23,1.25,.07],"p":[-1.26,1.18,.98],"tekrar":{"n":12,"adim":[.229,0,0]}},{"s":"kutu","m":"Boya","b":[2.7,1.25,1.9],"p":[0,1.18,0]},{"s":"cek","m":"Boya","d":2.6,"don":[0,90,0],"n":[[-1,1.78],[1,1.78],[0,2.4]]},{"s":"kutu","m":"Cati","b":[3.1,.08,1.35],"p":[0,2.12,.58],"don":[32,0,0]},{"s":"kutu","m":"Cati","b":[3.1,.08,1.35],"p":[0,2.12,-.58],"don":[-32,0,0]},{"s":"kutu","m":"Koyu","b":[.5,.6,.04],"p":[.6,.92,1.01]},{"s":"kutu","m":"Beyaz","b":[.6,.07,.06],"p":[.6,1.25,1.03]},{"s":"kutu","m":"Beyaz","b":[.07,.7,.06],"p":[.31,.92,1.03]},{"s":"kutu","m":"Beyaz","b":[.07,.7,.06],"p":[.89,.92,1.03]},{"s":"kutu","m":"Koyu","b":[.7,.45,.04],"p":[-.65,1.35,1.01]},{"s":"kutu","m":"Beyaz","b":[.8,.06,.06],"p":[-.65,1.6,1.03]},{"s":"kutu","m":"Beyaz","b":[.8,.06,.06],"p":[-.65,1.1,1.03]},{"s":"kutu","m":"Beyaz","b":[.04,.5,.05],"p":[-.65,1.35,1.03]},{"s":"kutu","m":"Tahta","b":[.45,.05,1.25],"p":[.6,.3,1.55],"don":[24,0,0]},{"s":"kutu","m":"Kiris","b":[.45,.04,.05],"p":[.6,.14,1.95],"tekrar":{"n":5,"adim":[0,.1,-.22]}}]}
W=[]
for i in range(4):
    W.append({"s":"grup","don":[0,0,i*90],"alt":[{"s":"kutu","m":"Kiris","b":[.14,3.9,.1],"p":[0,2.0,0]},{"s":"kutu","m":"Bez","b":[.78,2.9,.03],"p":[.48,2.35,.03]},{"s":"kutu","m":"Tahta","b":[.86,.05,.06],"p":[.45,.95,.05],"tekrar":{"n":8,"adim":[0,.4,0]}},{"s":"kutu","m":"Tahta","b":[.05,2.95,.06],"p":[.87,2.35,.05]}]})
T['degirmen']={"ad":"Yel değirmeni","olcu":[8,10,5],"malzemeler":{**AH,"Tas":{"tur":"tugla","renk":"#b7ab98","renk2":"#94897a"},"Siva":{"tur":"siva","renk":"#ece2cc"},"Cati":{"tur":"kiremit","renk":"#8d3f2c"},"Bez":{"tur":"kumas","renk":"#f1e8d2"},"Cam":{"tur":"koyucam","renk":"#2f4654"}},"eklemler":{"kanat":{"p":[0,5.6,1.75]}},"hareketler":[{"ad":"Don","sure":6,"kanallar":[{"e":"kanat","tip":"don","eksen":"z","aci":360}]}],
 "parcalar":[{"s":"torna","m":"Tas","n":[[.001,0],[2.25,0],[2.1,1.5],[2.0,1.55],[.001,1.55]]},{"s":"torna","m":"Siva","n":[[.001,1.5],[1.98,1.5],[1.42,6.2],[.001,6.2]]},{"s":"torna","m":"Kiris","n":[[1.4,6.1],[1.62,6.1],[1.62,6.28],[1.4,6.28]]},{"s":"torna","m":"Cati","n":[[1.8,6.2],[1.3,7.0],[.6,7.75],[.001,8.1]]},{"s":"kutu","m":"Kiris","b":[1.1,2.0,.14],"p":[0,1.0,2.12],"don":[-5,0,0]},{"s":"kutu","m":"Tahta","b":[.9,1.85,.16],"p":[0,.95,2.15],"don":[-5,0,0]},{"s":"kutu","m":"Kiris","b":[.8,.8,.12],"p":[0,3.4,1.78],"don":[-7,0,0]},{"s":"kutu","m":"Cam","b":[.62,.62,.14],"p":[0,3.4,1.8],"don":[-7,0,0]},{"s":"silindir","m":"Kiris","r":.16,"h":1.0,"p":[0,5.6,1.5],"don":[90,0,0]},{"s":"grup","e":"kanat","p":[0,5.6,1.95],"alt":[{"s":"silindir","m":"Kiris","r":.26,"h":.3,"don":[90,0,0]}]+W}]}
T['sukulesi']={"ad":"Su kulesi","olcu":[3.4,7.6,3.4],"malzemeler":{**AH,"Mavi":{"tur":"ahsap","renk":"#7f5c3c"},"Cati":{"tur":"oluk","renk":"#7c8a92"}},"parcalar":[{"s":"boru","m":"Kiris","duz":True,"n":[[1.35,0,1.35],[1.0,3.9,1.0]],"r":.11,"ayna":"xz"},{"s":"boru","m":"Celik","n":[[1.25,.9,1.25],[-1.15,2.4,1.15]],"r":.03,"ayna":"xz"},{"s":"boru","m":"Celik","n":[[1.25,.9,1.25],[1.15,2.4,-1.15]],"r":.03,"ayna":"xz"},{"s":"kutu","m":"Kiris","b":[2.5,.14,.14],"p":[0,2.4,1.14],"ayna":"z"},{"s":"kutu","m":"Kiris","b":[.14,.14,2.5],"p":[1.14,2.4,0],"ayna":"x"},{"s":"kutu","m":"Tahta","b":[3.1,.14,3.1],"p":[0,3.95,0]},{"s":"silindir","m":"Mavi","r":1.4,"r2":1.32,"h":2.3,"p":[0,5.17,0]},{"s":"simit","m":"Koyu","R":1.4,"r":.035,"p":[0,4.4,0],"don":[90,0,0]},{"s":"simit","m":"Koyu","R":1.36,"r":.035,"p":[0,5.2,0],"don":[90,0,0]},{"s":"simit","m":"Koyu","R":1.34,"r":.035,"p":[0,5.95,0],"don":[90,0,0]},{"s":"torna","m":"Cati","n":[[1.65,6.25],[.05,7.3],[.001,7.3]]},{"s":"kure","m":"Koyu","r":.09,"p":[0,7.35,0]},{"s":"boru","m":"Celik","n":[[0,4.0,0],[0,.1,0]],"r":.09},{"s":"kutu","m":"Tahta","b":[.06,4,.08],"p":[-.22,2,1.62]},{"s":"kutu","m":"Tahta","b":[.06,4,.08],"p":[.22,2,1.62]},{"s":"kutu","m":"Tahta","b":[.44,.05,.05],"p":[0,.35,1.62],"tekrar":{"n":10,"adim":[0,.38,0]}}]}
T['yemlik']={"ad":"Yemlik","olcu":[3.4,1.8,1.2],"malzemeler":{**AH,"Saman":{"tur":"tuy","renk":"#d8b558","renk2":"#b48a36"},"Cati":{"tur":"oluk","renk":"#87949b"}},"parcalar":[{"s":"cek","m":"Tahta","d":3.2,"don":[0,90,0],"n":[[-.35,.45],[.35,.45],[.5,.85],[.44,.85],[.3,.51],[-.3,.51],[-.44,.85],[-.5,.85]]},{"s":"kutu","m":"Tahta","b":[.07,.45,1],"p":[1.6,.64,0],"ayna":"x"},{"s":"kutu","m":"Kiris","b":[.12,1.7,.12],"p":[1.6,.85,.45],"ayna":"xz"},{"s":"kutu","m":"Saman","b":[3.0,.3,.66],"p":[0,.68,0],"yuvarla":.12},{"s":"kutu","m":"Cati","b":[3.7,.05,.8],"p":[0,1.78,.34],"don":[18,0,0]},{"s":"kutu","m":"Cati","b":[3.7,.05,.8],"p":[0,1.78,-.34],"don":[-18,0,0]}]}
