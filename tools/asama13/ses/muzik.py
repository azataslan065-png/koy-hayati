import numpy as np,subprocess,os,re,json
SR=44100;_c={};rg=np.random.default_rng(7)
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def mid(s):
    m=re.match(r'([A-G])([#b]?)(-?\d)',s);return NN[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def orn(i,m):
    k=(i,m)
    if k not in _c:
        q=m;s=1
        while not os.path.exists(f'nota/{i}_{q}.mp3'):q+=1 if q<60 else -1
        d=subprocess.run(['ffmpeg','-v','error','-i',f'nota/{i}_{q}.mp3','-f','f32le','-ac','1','-ar',str(int(SR*2**((q-m)/12))),'-'],capture_output=True).stdout;_c[k]=np.frombuffer(d,np.float32).astype(float)
    return _c[k]
class P:
    def __init__(s,bpm,beats):s.b=60/bpm;s.n=int((beats*s.b+5)*SR);s.L=np.zeros(s.n);s.R=np.zeros(s.n);s.W=np.zeros(s.n)
    def no(s,i,m,t,d,v=.5,pan=0,rev=.25,at=0):
        x=orn(i,m);T=max(0,t*s.b+rg.normal(0,.007));a=int(T*SR);n=min(len(x),int((d*s.b+.28)*SR),s.n-a)
        if n<=0:return
        y=x[:n].copy()*v*(1+rg.normal(0,.05));f=int(.26*SR);f=min(f,n);y[-f:]*=np.linspace(1,0,f)**1.4
        if at:g=min(n,int(at*SR));y[:g]*=np.linspace(0,1,g)
        s.L[a:a+n]+=y*np.cos((pan+1)*np.pi/4);s.R[a:a+n]+=y*np.sin((pan+1)*np.pi/4);s.W[a:a+n]+=y*rev
    def mel(s,i,t,txt,v=.5,pan=0,rev=.35,leg=.96,tr=0,at=0):
        for w in txt.split():
            n,d=w.split(':');d=float(d)
            if n!='-':
                for q in n.split('+'):s.no(i,mid(q)+tr,t,d*leg,v*(1.06 if t%1<.01 else .94),pan,rev,at)
            t+=d
        return t
    def vur(s,t,tip,v=.4,pan=0):
        n=int(.22*SR);k=np.arange(n)/SR
        if tip=='d':y=np.sin(2*np.pi*(78*k+14*(1-np.exp(-k*30))/30*6))*np.exp(-k*17)+rg.normal(0,1,n)*np.exp(-k*130)*.12
        elif tip=='t':y=(np.sin(2*np.pi*330*k)*.25+rg.normal(0,1,n)*.3)*np.exp(-k*55)
        else:y=np.diff(rg.normal(0,1,n+1))*np.exp(-k*70)*.22
        a=int((t*s.b+rg.normal(0,.005))*SR);m=min(n,s.n-a)
        if a>=0 and m>0:s.L[a:a+m]+=y[:m]*v*(1-pan)*.7;s.R[a:a+m]+=y[:m]*v*(1+pan)*.7;s.W[a:a+m]+=y[:m]*v*.15
    def bitir(s,ad,br='44k'):
        n=int(2.1*SR);k=np.arange(n)/SR;F=np.fft.rfft
        def irr():
            h=rg.normal(0,1,n)*np.exp(-k*3.1)*(1-np.exp(-k*120));h=np.convolve(h,np.ones(7)/7,'same');return h/np.sqrt((h**2).sum())
        N=1<<int(np.ceil(np.log2(s.n+n)));W=F(s.W,N);o=[np.fft.irfft(W*F(irr(),N),N)[:s.n] for _ in(0,1)];X=np.stack([s.L+o[0]*.8,s.R+o[1]*.8],1)
        e=np.where(np.abs(X).max(1)>1e-4)[0][-1];X=X[:min(s.n,e+SR//4)];r=np.sqrt((X**2).mean());X*=.115/r;X=np.tanh(X*1.05)/1.05;f=int(1.5*SR);X[-f:]*=np.linspace(1,0,f)[:,None]
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-ar','48000','-c:a','libopus','-b:a',br,f'son/m_{ad}.ogg'],input=X.astype(np.float32).tobytes(),check=True)
        print(ad,round(len(X)/SR,1),'sn',os.path.getsize(f'son/m_{ad}.ogg')>>10,'KB tepe',round(np.abs(X).max(),2));return X
AK={'D':'D3 A3 D4 F#4 A4','G':'G2 D3 G3 B3 D4','A':'A2 E3 A3 C#4 E4','Bm':'B2 F#3 B3 D4 F#4','Em':'E2 B2 E3 G3 B3','C':'C3 G3 C4 E4 G4','Am':'A2 E3 A3 C4 E4','F':'F2 C3 F3 A3 C4','Dm':'D3 A3 D4 F4 A4','E':'E2 B2 E3 G#3 B3','Gm':'G2 D3 G3 Bb3 D4','Bb':'Bb2 F3 Bb3 D4 F4'}
def arp(p,i,t,ak,des,v=.3,pan=-.3,bo=.5,uz=1.4):
    n=[mid(x) for x in AK[ak].split()]
    for k,j in enumerate(des):
        if j>=0:p.no(i,n[j],t+k*bo,uz,v*(1.1 if k==0 else .85),pan,.2)
# ilkbahar: 4/4, re majör, flüt + gitar
def bahar():
    p=P(92,4*24);A=['D','G','D','A','Bm','G','A','D'];B=['G','D','Em','A','G','D','A','D'];d=[0,2,3,4,3,2,1,2]
    for b,ak in enumerate(A+A+B):
        arp(p,'acoustic_guitar_nylon',b*4,ak,d,.34,-.35);p.no('acoustic_bass',mid(AK[ak].split()[0])-(12 if mid(AK[ak].split()[0])>45 else 0),b*4,2.2,.3,0,.1)
        if b>=8:
            for q in(1,2.5,3):p.no('pizzicato_strings',[mid(x) for x in AK[ak].split()][2 if q<2 else 3]+12,b*4+q,.4,.13,.4,.3)
    a1="F#5:1.5 A5:.5 B5:1 A5:1 G5:1 F#5:.5 E5:.5 D5:2 F#5:1 A5:1 D6:1.5 B5:.5 A5:3 -:1 B5:1.5 A5:.5 F#5:1 D5:1 E5:1 G5:1 B5:1 A5:1 G5:.5 F#5:.5 E5:1 C#5:1 E5:1 D5:3 -:1"
    b1="B5:1 D6:1 B5:1 G5:1 A5:2 F#5:1 D5:1 G5:1 E5:1 B4:1 E5:1 C#5:1 E5:1 A5:2 B5:1.5 C#6:.5 D6:1 B5:1 A5:1 F#5:1 D5:1 F#5:1 E5:1 G5:.5 F#5:.5 E5:1 C#5:1 D5:4"
    p.mel('flute',0+0,a1,.34,.2,.5,at=.03);p.mel('flute',32,a1,.3,.2,.5,at=.03);p.mel('clarinet',32,"D5:3 -:1 B4:3 -:1 A4:2 D5:2 C#5:3 -:1 D5:3 -:1 B4:2 D5:2 C#5:2 A4:2 F#4:3 -:1",.16,-.1,.5,at=.05);p.mel('flute',64,b1,.34,.2,.5,at=.03);p.mel('string_ensemble_1',64,"B3+D4:4 A3+D4:4 G3+B3:4 A3+C#4:4 B3+D4:4 A3+D4:4 G3+C#4:4 F#3+A3:4",.13,0,.5,at=.4)
    return p.bitir('bahar')
# yaz: 9/8 (2+2+2+3), la hüseyni dokusunda tambura + klarnet + darbuka
def yaz():
    p=P(232,9*26);AKK=['Am','Am','G','Am','Dm','Am','G','Am']
    for b in range(26):
        t=b*9;ak=(AKK*4)[b];n=[mid(x) for x in AK[ak].split()]
        for q,j in((0,0),(2,2),(4,3),(6,1),(7,3),(8,2)):p.no('acoustic_guitar_nylon',n[j],t+q,2,.26 if q else .32,-.35,.2)
        p.no('acoustic_bass',n[0]-12 if n[0]>42 else n[0],t,3,.3,0,.1);p.no('acoustic_bass',n[1]-12 if n[1]>47 else n[1],t+6,2.4,.22,0,.1)
        if b>=2:
            p.vur(t,'d',.42);p.vur(t+2,'t',.3,.2);p.vur(t+4,'d',.3);p.vur(t+6,'t',.3,.2);p.vur(t+7,'k',.22,-.2);p.vur(t+8,'k',.26,-.2)
    a="A4:2 C5:1 B4:1 A4:2 E5:3 D5:2 C5:1 B4:1 C5:2 A4:3 B4:2 D5:1 C5:1 B4:2 G4:3 A4:2 B4:1 C5:1 A4:5 D5:2 F5:1 E5:1 D5:2 A5:3 G5:1 F5:1 E5:2 C5:2 E5:3 D5:2 C5:1 B4:1 D5:2 B4:3 C5:1 B4:1 A4:7"
    b="E5:2 E5:1 F5:1 E5:2 C5:3 E5:2 G5:1 F5:1 E5:2 A5:3 G5:2 F5:1 E5:1 D5:2 B4:3 C5:2 D5:1 E5:1 C5:5 F5:2 A5:1 G5:1 F5:2 D5:3 E5:2 C5:1 D5:1 E5:2 A4:3 G4:2 B4:1 D5:1 C5:2 B4:3 A4:9"
    p.mel('banjo',18,a,.3,.25,.3);p.mel('clarinet',18+72,b,.27,.1,.45,at=.03);p.mel('banjo',18+144,a,.26,.25,.3);p.mel('clarinet',18+144,a,.16,-.05,.45,tr=0,at=.03)
    return p.bitir('yaz')
# sonbahar: 3/4, la minör, klarnet + viyolonsel
def guz():
    p=P(84,3*34);A=['Am','Em','F','C','Dm','Am','E','Am'];B=['F','C','G','Am','Dm','Am','E','Am']
    for b,ak in enumerate(['Am','Em']+A+A+B+A[:8]):
        arp(p,'acoustic_guitar_nylon',b*3,ak,[0,2,3,4,3,2],.33,-.3,.5,1.5)
    a="E5:2 C5:1 B4:2 G4:1 A4:1.5 B4:.5 C5:1 E5:3 F5:2 D5:1 C5:2 A4:1 B4:1 G#4:1 B4:1 A4:3"
    b="A5:2 F5:1 G5:2 E5:1 D5:1 G5:1 F5:1 E5:3 F5:1.5 E5:.5 D5:1 E5:1 C5:1 A4:1 B4:1.5 C5:.5 D5:1 C5:3"
    c="A2:3 E3:3 F2:3 C3:3 D3:3 A2:3 E3:3 A2:3"
    p.mel('clarinet',6,a,.29,.2,.55,at=.04);p.mel('cello',30,c,.26,-.1,.45,at=.08);p.mel('clarinet',30,a,.27,.2,.55,at=.04);p.mel('flute',54,b,.25,.15,.55,at=.04);p.mel('cello',54,"F3:3 E3:3 D3:3 C3:3 D3:3 A2:3 E3:3 A2:3",.25,-.1,.45,at=.08);p.mel('clarinet',78,a,.24,.2,.55,at=.04);p.mel('string_ensemble_1',78,"A3+C4:3 G3+B3:3 A3+C4:3 G3+C4:3 F3+A3:3 E3+A3:3 G#3+B3:3 A3+C4:3",.12,0,.5,at=.4)
    return p.bitir('guz')
# kış: 4/4, sol minör/si bemol, müzik kutusu + arp + yaylı
def kis():
    p=P(76,4*22);A=['Gm','Bb','F','Gm','Gm','Bb','Dm','Gm'];B=['Bb','F','Gm','Dm','Bb','F','Dm','Gm']
    for b,ak in enumerate(A[:2]+A+B[:8]+A[4:]):
        n=[mid(x) for x in AK[ak].split()]
        for q,j in enumerate([0,2,3,4,3,2,3,1]):p.no('orchestral_harp',n[j],b*4+q*.5,2.4,.27 if q else .34,-.25,.4)
        if b>=2:
            for x in(n[1],n[2],n[3]):p.no('string_ensemble_1',x+(12 if x<55 else 0),b*4,4,.085,0,.5,.6)
    a="D6:1.5 Bb5:.5 G5:2 F5:1 Bb5:1 D6:2 C6:1.5 A5:.5 F5:2 G5:3 -:1 D6:1 Eb6:1 D6:1 Bb5:1 F6:2 D6:2 A5:1 D6:1 C6:1 A5:1 G5:3 -:1"
    b="D6:1 F6:1 Bb5:2 C6:1 A5:1 F5:2 G5:1 Bb5:1 D6:2 A5:3 -:1 Bb5:1 D6:1 F6:2 C6:1 Eb6:1 C6:2 D6:1 A5:1 F5:1 A5:1 G5:4"
    p.mel('music_box',8,a,.42,.25,.6);p.mel('celesta',40,b,.34,.25,.6);p.mel('flute',40,b,.13,-.1,.6,tr=-12,at=.06);p.mel('music_box',72,"D6:1 Eb6:1 D6:1 Bb5:1 F6:2 D6:2 A5:1 D6:1 C6:1 A5:1 G5:4",.38,.25,.6)
    return p.bitir('kis')
if __name__=='__main__':
    R=[bahar(),yaz(),guz(),kis()]
