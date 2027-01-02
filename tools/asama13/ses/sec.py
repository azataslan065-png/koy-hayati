import json,numpy as np,scipy.io.wavfile as wf,scipy.signal as sg,os,subprocess
from scipy.fftpack import dct
D=json.load(open('sec.json'));os.makedirs('son',exist_ok=True)
def oku(f):
    sr,x=wf.read('esc/'+f);x=x.astype(float)/32768;return sr,(x if x.ndim==1 else x.mean(1))
def mfcc(x,sr):
    f,t,S=sg.stft(x,sr,nperseg=1024,noverlap=512);P=np.abs(S)**2;mel=lambda f:2595*np.log10(1+f/700);b=np.linspace(mel(60),mel(12000),27);F=mel(f);M=np.array([np.maximum(0,1-np.abs(F-b[i])/(b[1]-b[0]))@P for i in range(1,26)])+1e-10
    e=P.sum(0);k=e>e.max()*.02;return dct(np.log(M[:,k]),axis=0,norm='ortho')[1:14].mean(1)
def env(x,sr,w=.02):
    n=int(sr*w);m=len(x)//n;return np.sqrt((x[:m*n].reshape(m,n)**2).mean(1)+1e-12)
def olay(x,sr,esik=.12,bos=.12):
    e=env(x,sr);t=e.max()*esik;on=e>t;ev=[];i=0;g=int(bos/.02)
    while i<len(on):
        if on[i]:
            j=i;last=i
            while j<len(on) and j-last<=g:
                if on[j]:last=j
                j+=1
            ev.append((i,last+1,e[i:last+1].max()));i=j
        else:i+=1
    return e,ev
if __name__!="__main__":raise SystemExit
C={}
for c,f,ad,url,kim,li in D:C.setdefault(c,[]).append((f,ad,url,kim,li))
SU={'dog':(.12,.9),'rooster':(.9,3.2),'cow':(.8,3.4),'hen':(.1,1.6),'sheep':(.45,2.2),'frog':(.1,1.2),'crow':(.2,1.2),'church_bells':(1.2,5),'thunderstorm':(1.8,5),'pouring_water':(1,5)}
R={}
for c in C:
    V=[]
    for f,*k in C[c]:
        sr,x=oku(f);V.append((f,k,sr,x,mfcc(x,sr)))
    M=np.array([v[4] for v in V]);med=np.median(M,0);s=M.std(0)+1e-6;S=[]
    for v in V:
        x,sr=v[3],v[2];d=np.abs((v[4]-med)/s).mean();e,ev=olay(x,sr);klip=(np.abs(x)>.995).mean()
        if c in SU:
            lo,hi=SU[c];nz=np.percentile(e,10) if c!='pouring_water' else 1e-3;ad=[q for q in ev if lo<=(q[1]-q[0])*.02<=hi]
            if not ad:continue
            q=max(ad,key=lambda q:q[2]);snr=20*np.log10(q[2]/max(nz,2e-4));S.append((min(snr,45)/12-d*1.5-klip*200,v[0],v[1],q,round(snr),round(d,2)))
        else:
            zer=(e<1e-4).mean();y=e[e>1e-4];st=y.std()/y.mean() if len(y) else 9;S.append((-d*1.2-(0 if c in('chirping_birds',) else st*2)-zer*8-klip*200,v[0],v[1],None,round(st,2),round(d,2)))
    S.sort(key=lambda q:-q[0]);R[c]=[(q[1],q[2],q[3],q[4],q[5]) for q in S[:4]]
    print(c);[print('   ',round(q[0],2),q[1],q[2][0][:50],q[2][3],q[3] and round((q[3][1]-q[3][0])*.02,2),q[4],q[5]) for q in S[:4]]
import pickle;pickle.dump(R,open('R.pkl','wb'))
