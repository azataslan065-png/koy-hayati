# Aşama 13 tarifleri: köy/kasaba yapıları, çit, silo, maden, kovan, orman, toplayıcılık
import math,random
T3={};f=lambda v:round(v,3)
def K(m,b,p,**k):return {"s":"kutu","m":m,"b":b,"p":p,"yuvarla":k.pop('yu',.015),**k}
def S(m,r,h,p,**k):return {"s":"silindir","m":m,"r":r,"h":h,"p":p,**k}
MZ={"Siva":{"tur":"siva","renk":"#e9dfc9"},"Tas":{"tur":"kaya","renk":"#a39a8a","renk2":"#776f62"},"Kiremit":{"tur":"kiremit","renk":"#b0502f"},"Ahsap":{"tur":"ahsap","renk":"#6a4528"},"Cam":{"tur":"koyucam","renk":"#2c4250"},"Kapi":{"tur":"parke","renk":"#2f5d50"},"Beyaz":{"tur":"mat","renk":"#eee8da"},"Demir":{"tur":"duz","renk":"#2a2826","puruz":.5}}
def mz(**k):
    m={a:dict(b) for a,b in MZ.items()}
    for a,b in k.items():
        if isinstance(b,dict):m[a]=b
        else:m[a]['renk']=b
    return m
def pencere(x,y,z,w=.95,h=1.25,ry=0,kepenk=True,cerceve='Beyaz',cicek=False):
    a=[K('Cam',[w,h,.05],[0,0,0],yu=0),K(cerceve,[.08,h+.12,.1],[w/2+.02,0,.03],ayna='x'),K(cerceve,[w+.16,.08,.1],[0,h/2+.02,.03]),K('Beyaz',[w+.3,.09,.22],[0,-h/2-.04,.07]),K(cerceve,[.045,h,.06],[0,0,.03],yu=0),K(cerceve,[w,.04,.06],[0,h*.17,.03],yu=0)]
    if kepenk:a+=[K('Kapi',[w*.48,h+.06,.05],[w*.5+.06+w*.24,0,.05],ayna='x',yu=.01)]
    if cicek:a+=[K('Ahsap',[w+.1,.17,.2],[0,-h/2-.17,.2]),{"s":"yaprak","tur":"cicek","renk":cicek,"renk2":"#e8b0bd","n":16,"b":[w,.16,.2],"boy":.2,"p":[0,-h/2-.02,.2]}]
    return {"s":"grup","p":[f(x),f(y),f(z)],"don":[0,ry,0],"alt":a}
def kapi(x,y,z,w=1.05,h=2.1,ry=0,m='Kapi'):
    return {"s":"grup","p":[f(x),f(y),f(z)],"don":[0,ry,0],"alt":[K(m,[w,h,.07],[0,h/2,0],yu=.01),K('Ahsap',[.12,h+.12,.14],[w/2+.05,h/2,.01],ayna='x'),K('Ahsap',[w+.3,.14,.16],[0,h+.08,.01]),K(m,[w*.36,h*.32,.03],[w*.22,h*.28,.045],ayna='x',yu=.01),K(m,[w*.36,h*.36,.03],[w*.22,h*.7,.045],ayna='x',yu=.01),{"s":"kure","m":"Demir","r":.035,"p":[w*.4,h*.48,.07]}]}
def cati(W,D,y,yuk,sac=.45,kalkan='Siva',kiris=True,tek=.13):
    # beşik çatı, mahya x yönünde
    hw=D/2+sac;ac=math.degrees(math.atan2(yuk,D/2));L=math.hypot(D/2,yuk)*(hw/(D/2));dy=yuk*(1-(hw/2)/(D/2))
    P=[{"s":"cek","m":kalkan,"n":[[-D/2,0],[D/2,0],[0,yuk]],"d":W-.02,"pah":0,"p":[0,y,0],"don":[0,90,0]}]
    for s in(1,-1):
        P.append(K('Kiremit',[W+2*sac,tek,f(L)],[0,f(y+dy+.1),f(s*hw/2)],don=[f(s*ac),0,0],yu=.02))
        if kiris:P.append(K('Ahsap',[W+2*sac-.1,.1,.1],[0,f(y-yuk*sac/(D/2)+.02),f(s*(hw-.1))]))
    P.append({"s":"silindir","m":"Kiremit","r":.14,"h":W+2*sac,"p":[0,f(y+yuk+.13),0],"don":[0,0,90]})
    if kiris:
        for s in(1,-1):P.append(K('Ahsap',[.1,.16,f(L)],[f((W/2+sac-.03)),f(y+dy-.03),f(s*hw/2)],don=[f(s*ac),0,0],ayna='x'))
    return P
def baca(x,y,z,h=1.5):return [K('Tas',[.7,h,.6],[x,y+h/2,z]),K('Tas',[.86,.14,.76],[x,y+h,z]),{"s":"silindir","m":"Kiremit","r":.13,"r2":.1,"h":.32,"p":[x,y+h+.2,z]}]
def basamak(x,z,n=3,w=1.9,h=.19):return [K('Tas',[f(w+.24*i),h,f(.36+.34*i)],[x,f(h*(n-i)-h/2),f(z+(.36+.34*i)/2)],yu=.02) for i in range(n)]
def evT(ad,W,D,H,yuk,renk,**o):
    t=.57;P=[K('Tas',[W+.16,t,D+.16],[0,t/2,0],yu=.03),K('Siva',[W,H,D],[0,t+H/2,0],yu=.02)];y=t
    for x in(1,-1):
        for z in(1,-1):
            if o.get('kose'):P.append(K('Ahsap',[.2,H,.2],[x*(W/2-.02),y+H/2,z*(D/2-.02)]))
    k2=o.get('kat',1)==2;h1=H/2 if k2 else H
    P+=basamak(o.get('kx',0),D/2)+[kapi(o.get('kx',0),y,D/2+.02)]
    for i,x in enumerate(o['pen']):P.append(pencere(x,y+h1*.52,D/2+.01,cicek=('#c93b55' if i%2==0 else False) if o.get('cic') else False))
    for z in o.get('yan',[-D*.2,D*.22]):
        P+=[pencere(W/2+.01,y+h1*.52,z,ry=90),pencere(-W/2-.01,y+h1*.52,z,ry=-90)]
    P.append(pencere(-W*.25,y+h1*.52,-D/2-.01,ry=180));P.append(pencere(W*.25,y+h1*.52,-D/2-.01,ry=180))
    if k2:
        P.append(K('Ahsap',[W+.1,.16,D+.1],[0,y+h1,0]))
        cb=o.get('cumba')
        if cb:
            P+=[K('Siva',[cb,h1-.1,.9],[0,y+h1*1.5+.05,D/2+.42]),K('Ahsap',[cb+.12,.14,1.0],[0,y+h1+.06,D/2+.42]),K('Ahsap',[.1,.9,.1],[cb/2-.2,y+h1-.34,D/2+.3],don=[-38,0,0],ayna='x')]
            n=max(2,round(cb/1.15))
            for i in range(n):P.append(pencere((i-(n-1)/2)*cb/n,y+h1*1.5,D/2+.88,w=.72,h=1.2,kepenk=False,cerceve='Ahsap'))
            P.append(pencere(cb/2+.01,y+h1*1.5,D/2+.45,w=.4,h=1.2,ry=90,kepenk=False,cerceve='Ahsap'));P.append(pencere(-cb/2-.01,y+h1*1.5,D/2+.45,w=.4,h=1.2,ry=-90,kepenk=False,cerceve='Ahsap'))
        for x in o.get('ust',[-W*.36,W*.36]):P.append(pencere(x,y+h1*1.5,D/2+.01))
        for z in(-D*.2,D*.22):P+=[pencere(W/2+.01,y+h1*1.5,z,ry=90),pencere(-W/2-.01,y+h1*1.5,z,ry=-90)]
        P+=[pencere(-W*.25,y+h1*1.5,-D/2-.01,ry=180),pencere(W*.25,y+h1*1.5,-D/2-.01,ry=180)]
    P+=cati(W,D,y+H,yuk,sac=o.get('sac',.5))
    if cb_(o):P+=[K('Kiremit',[o['cumba']+.7,.12,1.5],[0,y+H+.0,D/2+.75],don=[16,0,0])]
    P+=baca(W*.28,y+H+yuk*.35,-D*.16,1.5)+o.get('ek',[])
    return {"ad":ad,"olcu":[W+1,H+yuk+2,D+2],"malzemeler":mz(**{'Siva':renk,**o.get('mz',{})}),"parcalar":P}
def cb_(o):return o.get('kat')==2 and o.get('cumba')
T3['ev_a']=evT('Köy evi',8,6,2.9,2.0,'#eadfc6',pen=[-2.5,2.5],cic=1,kose=1)
T3['ev_b']=evT('Cumbalı ev',7.4,6.4,5.6,1.9,'#d9b98a',kat=2,cumba=3.4,pen=[-2.4,2.4],cic=1,kose=1,mz={'Kapi':'#6b3a26','Kiremit':'#9a4630'})
T3['ev_c']=evT('Mavi kepenkli ev',6.6,6,2.8,2.1,'#f0ece2',pen=[-2.05,1.6],kx=-.1,cic=1,mz={'Kapi':'#2f6a9a','Kiremit':'#b85a34'},ek=[K('Ahsap',[.12,2.3,.12],[1.5,1.15,4.6],ayna='x'),K('Ahsap',[3.4,.1,.1],[0,2.32,4.6]),K('Kiremit',[3.8,.09,1.9],[0,2.72,3.85],don=[17,0,0])])
T3['ev_d']=evT('Taş konak',8.6,6.6,5.8,1.8,'#c9bda4',kat=2,pen=[-2.8,2.8],ust=[-2.8,0,2.8],mz={'Siva':{"tur":"tugla","renk":"#b9a98c","renk2":"#8f8470"},'Kapi':'#4a5a3a','Kiremit':'#8e4a34'},ek=[K('Tas',[2.8,.16,1.3],[0,3.45,3.9]),{"s":"grup","alt":[S('Demir',.02,.9,[-1.3,3.98,4.48],tekrar={"n":11,"adim":[.26,0,0]}),K('Demir',[2.7,.05,.05],[0,4.45,4.48])]}])
# okul
W,D,H=15,7.2,3.3;P=[K('Tas',[W+.2,.76,D+.2],[0,.38,0],yu=.03),K('Siva',[W,H,D],[0,.76+H/2,0],yu=.02),K('Beyaz',[W+.06,.14,D+.06],[0,.86,0]),K('Beyaz',[W+.1,.2,D+.1],[0,.76+H-.1,0])]
P+=basamak(0,D/2+.6,4,3.4)+[K('Tas',[3.4,.76,.7],[0,.38,D/2+.3]),{"s":"grup","p":[0,.76,D/2+.02],"alt":[kapi(-.55,0,0,1.05,2.3),kapi(.55,0,0,1.05,2.3)]}]
for x in(-6,-4.2,-2.4,2.4,4.2,6):P+=[pencere(x,2.5,D/2+.01,1.2,1.5,kepenk=False),pencere(x,2.5,-D/2-.01,1.2,1.5,ry=180,kepenk=False)]
for z in(-2,0,2):P+=[pencere(W/2+.01,2.5,z,1.2,1.5,ry=90,kepenk=False),pencere(-W/2-.01,2.5,z,1.2,1.5,ry=-90,kepenk=False)]
P+=cati(W,D,.76+H,2.0,.55)+[K('Beyaz',[.24,2.75,.24],[1.75,2.1,D/2+.9],ayna='x'),{"s":"cek","m":"Siva","n":[[-2.3,0],[2.3,0],[0,1.1]],"d":1.2,"pah":0,"p":[0,3.6,D/2+.5]},K('Kiremit',[2.75,.12,1.6],[1.2,4.18,D/2+.5],don=[0,0,-25.6]),K('Kiremit',[2.75,.12,1.6],[-1.2,4.18,D/2+.5],don=[0,0,25.6]),K('Beyaz',[4.5,.22,1.2],[0,3.52,D/2+.5])]
P+=[{"s":"yazi","t":"KÖY İLKOKULU","b":[3.1,.42],"renk":"#8a2a1c","zemin":"#f4efe2","p":[0,3.9,D/2+1.12]},S('Demir',.05,7.4,[5.6,3.7,6.6],r2=.035),{"s":"kure","m":"Demir","r":.08,"p":[5.6,7.45,6.6]},S('Tas',.45,.3,[5.6,.15,6.6]),{"s":"cek","m":"Bayrak","n":[[0,0],[1.65,.06],[1.65,1.1],[0,1.05]],"d":.02,"pah":0,"p":[5.65,6.25,6.6]}]
P+=baca(-4.5,.76+H+.7,-1.4,1.7)
T3['okul']={"ad":"Köy okulu","olcu":[17,9,15],"malzemeler":mz(Siva='#e8c77a',Kapi='#7a3f28',Kiremit='#a84a2e',Bayrak={"tur":"kumas","renk":"#c8202a"}),"parcalar":P}
# kahvehane
W,D,H=9,6.4,3;t=.45;P=[K('Tas',[W+.16,t,D+.16],[0,t/2,0]),K('Tas',[W+.16,.22,3.4],[0,.11,D/2+1.7]),K('Siva',[W,H,D],[0,t+H/2,0],yu=.02)]
P+=[{"s":"grup","p":[0,t,D/2+.02],"alt":[kapi(0,0,0,1.2,2.2)]},pencere(-2.7,1.85,D/2+.01,2.0,1.5,kepenk=False,cerceve='Kapi'),pencere(2.7,1.85,D/2+.01,2.0,1.5,kepenk=False,cerceve='Kapi'),pencere(W/2+.01,1.85,.6,1.1,1.3,ry=90),pencere(-W/2-.01,1.85,.6,1.1,1.3,ry=-90),pencere(2,1.85,-D/2-.01,ry=180),pencere(-2,1.85,-D/2-.01,ry=180)]
P+=cati(W,D,t+H,1.8,.5)+baca(2.6,t+H+.5,-1.2,1.7)
for x in(-4.3,-1.45,1.45,4.3):P+=[K('Ahsap',[.16,2.5,.16],[x,1.47,D/2+3.2]),K('Ahsap',[.08,.6,.08],[x+(.25 if x<4 else -.25),2.5,D/2+3.2],don=[0,0,-45 if x<4 else 45])]
P+=[K('Ahsap',[9.1,.18,.16],[0,2.78,D/2+3.2])]+[K('Ahsap',[.1,.12,3.5],[-4.3+i*1.075,3.07,D/2+1.6],don=[7.5,0,0]) for i in range(9)]
P+=[{"s":"yaprak","tur":"genis","renk":"#4c7a2e","renk2":"#86a63e","n":260,"b":[8.9,.35,3.3],"boy":.42,"p":[0,3.2,D/2+1.7]},{"s":"boru","m":"Ahsap","n":[[-4.2,.2,D/2+3],[-4.1,1.4,D/2+3.05],[-4.25,2.6,D/2+2.9],[-3.2,3.15,D/2+2.3]],"r":.06,"r2":.03}]
P+=[{"s":"grup","p":[0,3.42,D/2+3.12],"alt":[K('Ahsap',[3.3,.62,.07],[0,0,0]),{"s":"yazi","t":"KÖY KAHVESİ","b":[3.1,.46],"renk":"#f2e2b8","zemin":"#4a2c1a","p":[0,0,.045]}]}]
def masaT(x,z):
    a=[S('Ahsap',.48,.05,[0,.76,0]),S('Demir',.035,.74,[0,.38,0]),S('Demir',.24,.03,[0,.03,0]),S('Cay',.035,.08,[.18,.83,.1],r2=.045),S('Cay',.035,.08,[-.2,.83,-.06],r2=.045)]
    for i in range(3):
        r=i*2.09+.4;c,s=math.cos(r)*.86,math.sin(r)*.86;a+=[S('Hasir',.2,.05,[f(c),.45,f(s)])]+[S('Ahsap',.02,.44,[f(c+dx),.22,f(s+dz)]) for dx in(.13,-.13) for dz in(.13,-.13)]
    return {"s":"grup","p":[x,.22,z],"alt":a}
P+=[masaT(-2.9,D/2+1.9),masaT(2.9,D/2+1.9)]
T3['kahve']={"ad":"Köy kahvesi","olcu":[10,7,11],"malzemeler":mz(Siva='#d8c4a0',Kapi='#35583f',Kiremit='#a24e32',Cay={"tur":"duz","renk":"#a83a1c","puruz":.2},Hasir={"tur":"kumas","renk":"#c9a260"}),"parcalar":P}
# sağlık ocağı
W,D,H=11,7,3.2;t=.4;P=[K('Tas',[W+.16,t,D+.16],[0,t/2,0]),K('Siva',[W,H,D],[0,t+H/2,0],yu=.02),K('Serit',[W+.05,.5,D+.05],[0,t+.5,0]),K('Beyaz',[W+.5,.28,D+.5],[0,t+H+.1,0])]
P+=[{"s":"grup","p":[0,t,D/2+.02],"alt":[K('Cam',[1.9,2.3,.05],[0,1.15,0],yu=0),K('Serit',[.08,2.35,.1],[.98,1.17,.02],ayna='x'),K('Serit',[.07,2.3,.1],[0,1.15,.02]),K('Serit',[2.04,.09,.1],[0,2.34,.02])]}]
for x in(-4.1,-2.3,2.3,4.1):P+=[pencere(x,2.1,D/2+.01,1.2,1.35,kepenk=False),pencere(x,2.1,-D/2-.01,1.2,1.35,ry=180,kepenk=False)]
for z in(-1.8,1.8):P+=[pencere(W/2+.01,2.1,z,1.2,1.35,ry=90,kepenk=False),pencere(-W/2-.01,2.1,z,1.2,1.35,ry=-90,kepenk=False)]
P+=cati(W,D,t+H+.2,1.7,.55)
P+=[K('Beyaz',[3.6,.18,2.2],[0,3.02,D/2+1.1]),K('Beyaz',[.18,2.9,.18],[1.6,1.5,D/2+2],ayna='x'),K('Tas',[3.6,.2,2.4],[0,.1,D/2+1.2]),K('Tas',[3.6,.2,1.9],[0,.3,D/2+.95]),K('Tas',[1.4,.1,3.4],[2.6,.2,D/2+1.7],don=[8,0,0]),{"s":"grup","p":[0,3.34,D/2+2.12],"alt":[K('Serit',[3.5,.5,.08],[0,0,0]),{"s":"yazi","t":"SAĞLIK OCAĞI","b":[3.2,.4],"renk":"#ffffff","zemin":"#2a8a90","p":[0,0,.05]}]}]
T3['saglik']={"ad":"Sağlık ocağı","olcu":[12,7,12],"malzemeler":mz(Siva='#f3f2ec',Kiremit='#a85038',Serit={"tur":"mat","renk":"#2a8a90"}),"parcalar":P}
# dükkân
W,D,H=8.4,6.4,3.3;t=.3;P=[K('Tas',[W+.16,t,D+.16],[0,t/2,0]),K('Siva',[W,H,D],[0,t+H/2,0],yu=.02),{"s":"grup","p":[0,t,D/2+.02],"alt":[kapi(0,0,0,1.15,2.2)]}]
for x in(-2.55,2.55):P+=[pencere(x,1.75,D/2+.01,2.5,1.8,kepenk=False,cerceve='Kapi')]
P+=[pencere(W/2+.01,1.8,0,ry=90),pencere(-W/2-.01,1.8,0,ry=-90),pencere(0,1.8,-D/2-.01,ry=180)]+cati(W,D,t+H,1.9,.5)
for i in range(14):P.append({"s":"cek","m":"Bez1" if i%2 else "Bez2","d":.6,"pah":0,"don":[0,-90,0],"p":[f(-4.2+i*.6),0,D/2],"n":[[0,3.15],[1.7,2.5],[1.7,2.28],[1.72,2.28],[1.72,2.53],[0,3.19]]})
P+=[S('Demir',.025,1.75,[3.9,2.82,D/2+.85],don=[69,0,0],ayna='x'),{"s":"grup","p":[0,3.38,D/2+.06],"alt":[K('Ahsap',[4.4,.5,.07],[0,0,0]),{"s":"yazi","t":"KASABA DÜKKÂNI","b":[4.1,.4],"renk":"#f4e6bc","zemin":"#274a38","p":[0,0,.045]}]}]
for x,c in((-3.3,'Elma'),(-2.5,'Port'),(2.5,'Yesil'),(3.3,'Elma')):
    P+=[K('Ahsap',[.7,.34,.5],[x,.62,D/2+.75],don=[14,0,0]),K('Ahsap',[.6,.45,.4],[x,.23,D/2+.7])]+[{"s":"kure","m":c,"r":.085,"p":[f(x-.22+(i%4)*.147),f(.83-.035*(i//4)),f(D/2+.6+(i//4)*.15)]} for i in range(12)]
T3['dukkan']={"ad":"Kasaba dükkânı","olcu":[10,7,9],"malzemeler":mz(Siva='#dcb58a',Kapi='#274a38',Kiremit='#96442e',Bez1={"tur":"kumas","renk":"#2f7a52"},Bez2={"tur":"kumas","renk":"#f3ecdc"},Elma={"tur":"duz","renk":"#c02a22","puruz":.35},Port={"tur":"duz","renk":"#e8861e","puruz":.5},Yesil={"tur":"duz","renk":"#7aa83a","puruz":.4}),"parcalar":P}
# çit 3,2 m
T3['cit']={"ad":"Ahşap çit","olcu":[3.2,1.3,.3],"malzemeler":{"Tahta":{"tur":"ahsap","renk":"#8d6c48"},"Direk":{"tur":"kabuk","renk":"#6f5740"}},"parcalar":[S('Direk',.085,1.35,[-1.52,.62,0],r2=.07,kenar=9),K('Tahta',[3.2,.14,.05],[0,.98,.07],don=[0,0,.8]),K('Tahta',[3.22,.13,.05],[0,.64,.075],don=[0,0,-.7]),K('Tahta',[3.2,.14,.05],[0,.31,.07],don=[0,0,.5])]}
# silo
P=[S('Oluk',1.8,7.6,[0,4.1,0],pah=0),S('Tas',2.0,.36,[0,.18,0])]+[{"s":"simit","m":"Celik","R":1.82,"r":.04,"p":[0,f(1.1+i*1.25),0]} for i in range(6)]+[{"s":"torna","m":"Cati","n":[[2.0,7.85],[1.1,8.9],[.35,9.35],[.3,9.6],[0,9.62]]},S('Celik',.03,7.8,[.24,4.3,1.98],ayna='x'),{"s":"kutu","m":"Celik","b":[.48,.035,.035],"p":[0,.7,1.98],"yuvarla":0,"tekrar":{"n":24,"adim":[0,.31,0]}},K('Celik',[.9,1.3,.1],[0,1.2,-1.8]),{"s":"boru","m":"Celik","n":[[1.2,8.6,0],[2.5,8.2,0],[2.6,1.2,0]],"r":.13,"duz":True}]
T3['silo']={"ad":"Tahıl silosu","olcu":[4,9.6,4],"malzemeler":{"Oluk":{"tur":"oluk","renk":"#b9c0c4"},"Cati":{"tur":"metal","renk":"#9aa3a8"},"Celik":{"tur":"metal","renk":"#858d92"},"Tas":{"tur":"beton","renk":"#a8a49a"}},"parcalar":P}
# maden girişi
R=random.Random(5);P=[]
for i,(x,y,z,w,h,d) in enumerate([(-3.9,2.2,-.6,4.6,6,5.4),(3.9,2.3,-.6,4.8,6.2,5.4),(0,5.6,-1.6,7.4,4.4,5.6),(-6.6,1,.4,3.6,3.4,3.8),(6.4,1.1,.6,3.4,3.6,4),(-2.2,7.4,-2,4.4,3,4),(2.5,7.2,-2.4,4.6,2.8,4.2),(0,2.5,-4.2,9,7,4),(-4.6,.3,2.3,1.5,1,1.3),(4.5,.3,2.5,1.3,.9,1.4),(-3.2,.15,3.2,.8,.5,.7),(5.6,.2,3.1,.8,.6,.7)]):P.append({"s":"kaya","m":"Kaya","b":[w,h,d],"p":[x,y,z],"puruz":.95,"tohum":i+3,"don":[0,R.uniform(-40,40),0]})
P+=[K('Koyu',[3.1,3.7,.4],[0,1.8,.4],yu=0)]
for z in(1.9,.9):P+=[K('Kiris',[.34,3.7,.34],[1.72,1.85,z],ayna='x',yu=0),K('Kiris',[4.3,.36,.36],[0,3.85,z],yu=0),K('Kiris',[.2,1.0,.2],[1.35,3.35,z],don=[0,0,42],ayna='x')]
P+=[K('Kiris',[.3,.12,1.3],[-1.6+i*.64,4.08,1.4],yu=0) for i in range(6)]+[K('Kiris',[1.7,.1,.22],[0,.06,1+i*.62],yu=0) for i in range(7)]+[K('Ray',[.07,.11,4.6],[.48,.16,2.9],ayna='x',yu=0),{"s":"grup","p":[0,4.5,2.1],"alt":[K('Kiris',[2.1,.5,.08],[0,0,0],yu=0),{"s":"yazi","t":"MADEN","b":[1.9,.4],"renk":"#f0e2c0","zemin":"#4e3722","p":[0,0,.05]}]},S('Ray',.09,.2,[1.45,3.05,2.15]),K('Isik',[.14,.2,.14],[1.45,2.95,2.15],yu=0)]
T3['maden']={"ad":"Maden girişi","olcu":[14,10,10],"malzemeler":{"Kaya":{"tur":"kaya","renk":"#8d877c","renk2":"#5c574f"},"Kiris":{"tur":"ahsap","renk":"#6d4a2c"},"Koyu":{"tur":"mat","renk":"#050505"},"Ray":{"tur":"eskimetal","renk":"#6f6258"},"Isik":{"tur":"isik","renk":"#ffcf7a","guc":1.5}},"parcalar":P}
# arı kovanı
def kovan(c):return [K('Ahsap',[.62,.06,.62],[0,.3,0]),K('Ahsap',[.08,.28,.08],[.24,.14,.24],ayna='xz'),K(c,[.52,.3,.5],[0,.48,0]),K(c,[.52,.26,.5],[0,.78,0]),K('Sac',[.62,.07,.6],[0,.95,0]),K('Koyu',[.26,.025,.02],[0,.36,.255],yu=0),K('Ahsap',[.44,.02,.16],[0,.335,.32]),K('Koyu',[.12,.035,.02],[0,.84,.255]),K('Koyu',[.12,.035,.02],[0,.54,.255])]
T3['kovan']={"ad":"Arı kovanı","olcu":[.7,1.1,.8],"malzemeler":{"Ahsap":{"tur":"ahsap","renk":"#8a6a46"},"Kutu":{"tur":"ahsap","renk":"#e6c65a"},"Sac":{"tur":"metal","renk":"#b4bcc0"},"Koyu":{"tur":"mat","renk":"#1c1712"}},"parcalar":kovan('Kutu')}
# araçlar
T3['kamyonet']={"ad":"Kamyonet","parcalar":[{"s":"hazir","ad":"otomobil","p":{"tip":"pikap","govde":"#9c2f22","boy":1.02,"yuk":1.15}}]}
T3['minibus']={"ad":"Minibüs","parcalar":[{"s":"hazir","ad":"otomobil","p":{"tip":"minibus","govde":"#e8e2d2"}}]}
T3['sedan']={"ad":"Sedan","parcalar":[{"s":"hazir","ad":"otomobil","p":{"tip":"sedan","govde":"#2f5f86"}}]}
# orman
T3['cam1']={"ad":"Çam","parcalar":[{"s":"hazir","ad":"agac","p":{"tip":"cam","boy":8,"gen":1.15,"yap":.55,"yaprak":"#35592e","yaprak2":"#5c8440","kabuk":"#6a4e38"}}]}
T3['cam2']={"ad":"Ladin","parcalar":[{"s":"hazir","ad":"agac","p":{"tip":"cam","boy":8,"gen":.85,"yap":.7,"yaprak":"#2c4f34","yaprak2":"#4a7a4a","kabuk":"#5c4634"}}]}
def yapr(ad,boy,gov,kab,y1,y2,tac,n,yb,dal=7,tohum=2):
    R=random.Random(tohum);P=[{"s":"boru","m":"Kabuk","n":[[0,-.05,0],[.1,boy*.16,.05],[-.06,boy*.34,-.05],[.03,boy*.55,.02],[0,boy*.8,0]],"r":gov,"r2":gov*.25}]
    for i in range(5):a=i*1.257;P.append({"s":"boru","m":"Kabuk","n":[[0,.22,0],[f(math.cos(a)*gov*1.3),.07,f(math.sin(a)*gov*1.3)],[f(math.cos(a)*gov*2.4),-.04,f(math.sin(a)*gov*2.4)]],"r":gov*.45,"r2":gov*.12})
    for i in range(dal):
        x,y,z,r=tac[i%len(tac)];P.append({"s":"boru","m":"Kabuk","n":[[0,f(boy*(.3+.05*(i%4))),0],[f(x*.45),f(boy*.3+(y-boy*.3)*.5),f(z*.45)],[f(x*.95),f(y),f(z*.95)]],"r":gov*.42,"r2":gov*.1})
    top=sum(r**2 for *_,r in tac)
    for x,y,z,r in tac:P.append({"s":"yaprak","tur":"genis","renk":y1,"renk2":y2,"n":max(8,round(n*r*r/top)),"b":[2*r,1.6*r,2*r],"boy":yb,"p":[x,y,z]})
    return {"ad":ad,"olcu":[6,boy,6],"malzemeler":{"Kabuk":{"tur":"kabuk","renk":kab}},"parcalar":P}
T3['mese']=yapr("Meşe",7,.26,"#6e5a46","#47702a","#7d9e3e",[(0,5.4,0,1.7),(1.5,4.5,.5,1.35),(-1.4,4.7,.7,1.35),(.4,4.4,-1.5,1.35),(-.7,4.1,-1.0,1.1),(.3,4.0,1.5,1.2),(.2,6.3,.1,1.1)],300,.95)
T3['kavak']=yapr("Gürgen",8.4,.2,"#8f8270","#52802f","#90ae48",[(0,3.6,0,1.25),(.5,4.6,.4,1.25),(-.5,5.2,-.2,1.25),(.3,6.2,-.3,1.15),(-.1,7.1,.1,.95),(0,7.9,0,.6)],270,.9,6,4)
# toplayıcılık
def mnt(x,z,h,r,e=0):return {"s":"grup","p":[x,0,z],"don":[e,x*300,0],"alt":[{"s":"torna","m":"Sap","duz":False,"n":[[r*.34,0],[r*.3,h*.3],[r*.24,h*.75],[r*.22,h]]},{"s":"torna","m":"Sapka","duz":False,"n":[[r*.2,h*.93],[r*.8,h*.9],[r,h*.98],[r*.86,h*1.18],[r*.5,h*1.34],[0,h*1.4]]}]}
T3['mantar']={"ad":"Kanlıca mantarı","olcu":[.6,.3,.6],"malzemeler":{"Sap":{"tur":"mat","renk":"#eadfca"},"Sapka":{"tur":"mat","renk":"#c9803c"}},"parcalar":[mnt(0,0,.2,.13),mnt(.17,.07,.14,.09,8),mnt(-.15,.1,.12,.085,-7),mnt(.03,-.17,.1,.07,6),mnt(-.13,-.12,.15,.095,5)]}
def cali(y1,y2,m,n,r,ic,ot=1):
    R=random.Random(3);P=[]
    for i in range(7):a=i*.9;P.append({"s":"boru","m":"Dal","n":[[0,0,0],[f(math.cos(a)*.25),.4,f(math.sin(a)*.25)],[f(math.cos(a)*.6),.62+.1*(i%3),f(math.sin(a)*.6)]],"r":.018,"r2":.007})
    P.append({"s":"yaprak","tur":"genis","renk":y1,"renk2":y2,"n":110,"b":[1.5,.85,1.5],"boy":.3,"p":[0,.55,0]})
    for i in range(n):
        a=i*2.4;u=R.uniform(-.5,.8);k=math.sqrt(1-u*u);P.append({"s":"kure","m":"Meyve","r":r,"p":[f(math.cos(a)*k*.6),f(.56+u*.33),f(math.sin(a)*k*.6)]})
    return {"ad":ic,"olcu":[1.6,1,1.6],"malzemeler":{"Dal":{"tur":"kabuk","renk":"#5f4632"},"Meyve":{"tur":"duz","renk":m,"puruz":.3}},"parcalar":P}
T3['bogurtlen']=cali("#3f6a2a","#6f9440","#2a1430",34,.045,"Böğürtlen çalısı")
T3['kusburnu']=cali("#6a7a3a","#a08a4a","#c8281e",34,.042,"Kuşburnu çalısı")
P=[]
R=random.Random(8)
for i in range(13):
    a=i*2.4;r=.05+.02*i;x,z=f(math.cos(a)*r),f(math.sin(a)*r);h=R.uniform(.34,.5);P+=[{"s":"boru","m":"Sap","n":[[x,0,z],[f(x*1.5),h*.6,f(z*1.5)],[f(x*1.9),f(h),f(z*1.9)]],"r":.008,"r2":.005},{"s":"yaprak","tur":"cicek","renk":"#e9e2f4","renk2":"#b79ad8","n":5,"b":[.07,.1,.07],"boy":.1,"p":[f(x*1.9),f(h),f(z*1.9)]}]
P.append({"s":"yaprak","tur":"genis","renk":"#5f8a4a","renk2":"#93b070","n":36,"b":[.6,.26,.6],"boy":.17,"p":[0,.14,0]})
T3['ot']={"ad":"Adaçayı","olcu":[.7,.5,.7],"malzemeler":{"Sap":{"tur":"mat","renk":"#5f8a4a"}},"parcalar":P}
T3['lamba2']={"ad":"Sokak lambası","olcu":[.8,3.9,.8],"malzemeler":{"Demir":{"tur":"duz","renk":"#23282a","puruz":.5},"Isik":{"tur":"mat","renk":"#fff0c8"}},"parcalar":[{"s":"torna","m":"Demir","kenar":8,"n":[[.2,0],[.2,.1],[.13,.16],[.11,.62],[.06,.72],[.045,2.9],[.07,2.95],[.07,3.02],[.03,3.06]]},K('Isik',[.26,.36,.26],[0,3.3,0],yu=0),K('Demir',[.34,.04,.34],[0,3.1,0],yu=0),{"s":"cek","m":"Demir","n":[[-.22,0],[.22,0],[.05,.2],[-.05,.2]],"d":.44,"pah":0,"p":[0,3.49,0]},K('Demir',[.025,.38,.025],[.13,3.3,.13],ayna='xz',yu=0),{"s":"kure","m":"Demir","r":.045,"p":[0,3.73,0]}]}
def tab(t,w=1.9):return {"ad":"Tabela","olcu":[2,1.9,.3],"malzemeler":{"Ahsap":{"tur":"ahsap","renk":"#7a5636"}},"parcalar":[K('Ahsap',[.13,1.95,.13],[0,.97,-.07],yu=0),K('Ahsap',[w,.44,.07],[.15,1.6,0],yu=.01),{"s":"yazi","t":t,"b":[w-.14,.34],"renk":"#f5ead0","zemin":"#5a3b22","p":[.15,1.6,.04]}]}
T3['tab_kasaba']=tab('KASABA →');T3['tab_kopru']=tab('KÖPRÜ →');T3['tab_agil']=tab('AĞIL',1.3);T3['tab_ari']=tab('ARILIK',1.4)
