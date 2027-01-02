import json,numpy as np,subprocess,os,scipy.io.wavfile as wf
D={f:(ad,url,kim,li) for c,f,ad,url,kim,li in json.load(open('sec.json'))}
def oku(f):
    sr,x=wf.read('esc/'+f);x=x.astype(float)/32768;return sr,(x if x.ndim==1 else x.mean(1))
def env(x,sr,w=.02):
    n=int(sr*w);m=len(x)//n;return np.sqrt((x[:m*n].reshape(m,n)**2).mean(1)+1e-12)
def olaylar(x,sr,esik=.1,bos=.14):
    e=env(x,sr);on=e>e.max()*esik;ev=[];i=0;g=int(bos/.02)
    while i<len(on):
        if on[i]:
            j=last=i
            while j<len(on) and j-last<=g:
                if on[j]:last=j
                j+=1
            ev.append((i*.02,(last+1)*.02,e[i:last+1].max()));i=j
        else:i+=1
    return ev
S={'kopek':('2-118964-A-0.wav',.9),'horoz':('1-27724-A-1.wav',3),'horoz2':('1-39923-A-1.wav',3),'inek':('3-163727-A-3.wav',3.4),'inek2':('1-58277-A-3.wav',3),'tavuk':('3-164216-C-6.wav',1.2),'tavuk2':('2-134049-A-6.wav',2),'koyun':('2-119161-C-8.wav',2),'keci':('1-57795-A-8.wav',2),'gok':('3-103051-B-19.wav',4.5),'gok2':('1-24524-A-19.wav',4.5),'kar':('1-56234-A-9.wav',1.4),'kurbaga':('1-15689-B-4.wav',1),'can':('2-56926-A-46.wav',3),'dok':('2-102414-E-17.wav',2.2)}
L={'yagmur':'1-50060-A-10.wav','cirkir':'1-7456-A-13.wav','kus':'3-155577-A-14.wav','kus2':'2-108761-A-14.wav','ruzgar':'1-51036-A-16.wav','firtina':'1-51037-A-16.wav','ari':'1-73585-A-7.wav','ates':'2-30322-A-12.wav','dizel':'3-128160-A-44.wav'}
os.makedirs('son',exist_ok=True);at=[];top=0
def yaz(ad,x,sr,br):
    global top;wf.write('/tmp/a.wav',sr,(np.clip(x,-1,1)*32767).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/a.wav','-ac','1','-ar','48000','-c:a','libopus','-b:a',br,'-vbr','on',f'son/{ad}.ogg'],check=True);s=os.path.getsize(f'son/{ad}.ogg');top+=s;print(ad,round(len(x)/sr,2),s>>10,'KB')
for ad,(f,mx) in S.items():
    sr,x=oku(f);ev=max(olaylar(x,sr),key=lambda q:q[2]*min(1,(q[1]-q[0])/.3));a=max(0,int((ev[0]-.03)*sr));b=min(len(x),int((min(ev[1],ev[0]+mx)+.1)*sr));y=x[a:b].copy();n=int(.015*sr);m=int(min(.18,len(y)/sr*.25)*sr);y[:n]*=np.linspace(0,1,n);y[-m:]*=np.linspace(1,0,m)**1.5;y*=.9/np.abs(y).max();yaz(ad,y,sr,'40k');at.append((ad,)+D[f])
for ad,f in L.items():
    sr,x=oku(f);e=env(x,sr);k=np.where(e>1e-4)[0];x=x[int(k[0]*.02*sr):int((k[-1]+1)*.02*sr)];r=np.sqrt((x**2).mean());y=x*min(.16/r,.95/np.abs(x).max());yaz(ad,y,sr,'48k');at.append((ad,)+D[f])
json.dump(at,open('atif.json','w'),ensure_ascii=False,indent=0);print('TOPLAM',top>>10,'KB');print(', '.join(f'“{a[1]}” {a[3]} [{a[4]}]' for a in at))
