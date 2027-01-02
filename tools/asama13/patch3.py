# Aşama 13: df31b88 (derleme 23) üstüne
import re,json,base64,sys,subprocess,os
F='/home/claude/koy-hayati/test/index.html'
s=subprocess.run(['git','-C','/home/claude/koy-hayati','show','df31b88:test/index.html'],capture_output=True).stdout.decode()
def r(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('ESLESME3 %d/%d: %s'%(c,n,a[:140]))
    s=s.replace(a,b)
def kes(a,b,y):
    global s
    if s.count(a)!=1: sys.exit('KES %d: %s'%(s.count(a),a[:100]))
    i=s.index(a);j=s.index(b,i);s=s[:i]+y+s[j:]
m=re.search(r'const ASSETS=(\{.*?\});\nconst MDLB=(\{.*?\});</script>',s,re.S)
A=json.loads(m.group(1));M=json.loads(m.group(2))
for k in['Man','Animated Woman','Pickup Truck','Fence Piece','Worker']:A['glb'].pop(k,None)
YENI='oyuncu oyuncu_mont hasan ayse kemal mehmet zeynep cirak elif riza deniz can ev_a ev_b ev_c ev_d dukkan cit silo maden kamyonet minibus sedan lamba2 tab_kasaba tab_kopru tab_agil tab_ari cam1 cam2 mese kavak okul kahve saglik kovan mantar bogurtlen kusburnu ot'.split()
for n in YENI:M[n]=base64.b64encode(open(f'/home/claude/mdl/son/{n}.glb','rb').read()).decode()
s=s[:m.start()]+'const ASSETS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\nconst MDLB='+json.dumps(M,separators=(',',':'))+';</script>'+s[m.end():]
import glob
SB={os.path.basename(f)[:-4]:base64.b64encode(open(f,'rb').read()).decode() for f in sorted(glob.glob('/home/claude/ses/son/*.ogg'))}
r('const MDLB=','const SESB='+json.dumps(SB,separators=(',',':'))+';\nconst MDLB=')
# Kenney şehir paketi kalktı
s=re.sub(r'const CITY_B64="[^"]*";','',s,1)
kes("function loadCity(){","/* ---------- dünya: arazi","")
r("  await loadCity();\n","")
r("const KC={ok:false,geo:{},mat:{},info:{}};","")
r("/* ---------- şehir paketi: binalar, yollar, araçlar (Kenney, CC0) ---------- */\n","")
r("    if(m.emissiveFactor){mt.emissive=","    mt.name=m.name||'';if(m.emissiveFactor){mt.emissive=")
# bina satırları
kes("  const S=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,9,14)","addCol(26,-26,2,2);","  koyM('silo',26,-26,{s:.95,y:0});")
r("  if(KC&&KC.ok)placeS('s/tree-large',-22,-27,5,0,false);\n","")
kes("  if(PROPS['Fence Piece']){","  // patikalar","")
kes("  const posts=[];const rail=","  addCol(cx,cz-hd,hw,.4);","")
r("  bx(.12,1.6,.12,0x6b4a2b,cx-hw-1.2,.8,cz+hd-4);bx(1.2,.6,.1,0xd8c090,cx-hw-1.2,1.7,cz+hd-4);\n","")
r("  // tabela ve yem çuvalı\n","")
kes("  const T=TOWN,cols=[","  // meydan çeşmesi","  const T=TOWN;kasaba();\n")
kes("  // dükkân\n  if(KC.ok)","}\nconst wTown","")
r("buildFields();buildWorld2();","buildFields();['ev_a','ev_b','ev_c','ev_d','okul','kahve','saglik','dukkan','lamba2'].forEach(isikMat);buildWorld2();citler();")
# madenin yeri bilinmeden orman kurulmasın, sonra modeli koy
r("function buildDekor(){\n","function buildDekor(){\n  madenKur();\n")
r("  const defs={'Fence Piece':{l:3.2},'Mailbox':{h:1.3},'Pickup Truck':{l:5.2}};","  const defs={'Mailbox':{h:1.3}};")
kes("  const dirt=new THREE.MeshStandardMaterial(","}\n/* traktör */","  [[-30,-12,3.6,17,0],[-10,-4,62,3.6,0],[-2,26.3,3.6,10.8,0],[-18,-2,14,3.4,0]].forEach(([x,z,w,d])=>yolYap(x,z,w,d));\n")
r("const SOILC=[C(0x7a9a3a)","const SOILC=[C(0x759a48)")
r("_c.set(C(0xa08a3a))","_c.set(C(0x8c7a38))")
r("_c.set(C(0xe8eef2))","_c.set(C(0xd3dce1))")
r("cam.position.set(ex,Math.max(ey,gh),ez);cam.lookAt(A.x,hh+ty*.8,A.z);","if(INH)cam.position.set(ex,Math.max(ey,gh),ez);else cam.position.set(...kameraIt(ex,Math.max(ey,gh),ez,A,hh+ty));cam.lookAt(A.x,hh+ty*.8,A.z);")
r("new THREE.MeshStandardMaterial({color:C(0x9a8248),roughness:1}));f.rotation.x","agilMat());f.rotation.x")
# köylüler
for a,b in(("role:'Muhtar',glb:'Man'","role:'Muhtar',glb:'hasan'"),("glb:'Animated Woman'","glb:'ayse'"),("role:'Tüccar',glb:'Man'","role:'Tüccar',glb:'kemal'"),("role:'Çoban',glb:'Man'","role:'Çoban',glb:'mehmet'")):r(a,b)
r("glb('Man').then(r=>{const f=fitObj(r.root,{h:1.7});g.add(f);if(APP){APP.mx=new THREE.AnimationMixer(r.root);APP.kl=r.clips}});","const I=koyluYap('cirak',NGOR.cirak);g.add(I.g);setTimeout(()=>{if(APP){APP.mx=I.mixer;APP.kl=I.clips}},0);")
r("const n=v>.4?'Man_Walk':'Man_Idle';","const n=APP.w>0?'PickUp':v>.4?'Walk':'Idle';")
r("scene,glb,fitObj,getH:surfH","scene,glb:async()=>{const I=insanMD('oyuncu');I.g.traverse(o=>{if(o.isMesh&&o.material.name!=='Insan'){o.material=o.material.clone();o.material.color.copy(C(o.material.name==='Ust'?GOM[1+(Math.random()*9|0)][1]:PAN[Math.random()*6|0][1]))}});sapkaTak(I,'hasir');return{root:I.g,clips:I.clips}},fitObj:g=>g,getH:surfH")
# her kare
r("updDog(dt);updFis(dt);upd12(dt);","updDog(dt);updFis(dt);upd12(dt);ormanGuncel();cimUpd();selaleUpd(dt);gokUpd();suUpd(dt);upd13(dt);")
KOD=''.join(open('/home/claude/kh/'+f,encoding='utf8').read() for f in('a13m.js','a13s.js','a13.js') if os.path.exists('/home/claude/kh/'+f))
if 'function upd13' not in KOD:KOD+='function upd13(dt){}\n'
r("/* ---------- girdi ---------- */",KOD+"\n/* ---------- girdi ---------- */")
r("window.__kh={surfH,","window.__kh={ORM,giydir,giy,sapkaTak,NPCDEF,npcEkle,frame,")
if os.path.exists('/home/claude/kh/patch3b.py'):exec(open('/home/claude/kh/patch3b.py',encoding='utf8').read())
open(F,'w',encoding='utf8').write(s);print(len(s)/1048576,'MB')
t=re.sub(r'"([A-Za-z0-9+/=]{2000,})"','""',s);open('/tmp/kh_s.html','w').write(t)
