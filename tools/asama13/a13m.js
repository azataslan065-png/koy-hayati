/* ---------- AŞAMA 13: köylüler, köy yapıları, orman (Model Üretme) ---------- */
/* ---- insanlar: hareketler tek modelde, gövde oranına göre uyarlanır ---- */
const INSK={};
function insanKlip(n){
  if(INSK[n])return INSK[n];const K=MDLR.oyuncu.clips;if(n==='oyuncu')return INSK[n]=K;
  const kal=r=>{let y=.98;r.traverse(o=>{if(o.isBone&&o.userData.name==='pelvis')y=o.position.length()});return y};
  const k=(INSK.oran=INSK.oran||{})[n]=kal(MDLR[n].root)/kal(MDLR.oyuncu.root),O={};
  for(const a in K){const c=K[a].clone();c.tracks=c.tracks.map(t=>{if(!/\.position$/.test(t.name))return t;const q=t.clone();q.values=q.values.map(v=>v*k);return q});O[a]=c}
  return INSK[n]=O}
function insanMD(n){const g=MD(n,{s:1,merkez:0});g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false}});return{g,kok:g.userData.kok,clips:insanKlip(n),kemik:g.userData.kemik}}
/* şapka ve aksesuarlar baş kemiğine oturur */
const SAPKA={
  yok:{n:'Şapkasız',f:0},hasir:{n:'Hasır şapka',f:40},kasket:{n:'Kasket',f:60},fotr:{n:'Fötr',f:120},bere:{n:'Bere',f:80},yazma:{n:'Yazma',f:0,gizli:1},bone:{n:'Arıcı şapkası',f:90}};
const _dk={};
function kumasDoku(t){if(_dk[t])return _dk[t];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);
  if(t==='hasir'){for(let i=0;i<16;i++)for(let j=0;j<16;j++){x.fillStyle=(i+j)%2?'#e9e0c8':'#b9a67c';x.fillRect(i*4,j*4,3.4,3.4)}}
  else if(t==='orgu'){for(let i=0;i<8;i++){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(i*8,0,2.4,64);x.fillStyle='rgba(0,0,0,.1)';for(let j=0;j<16;j++)x.fillRect(i*8+3,j*4,4,1)}}
  else if(t==='cicek'){for(let i=0;i<26;i++){const a=(i*29)%64,b=(i*47)%64;x.fillStyle=['#d8506a','#f0c040','#ffffff','#5a9a5a'][i%4];for(let k=0;k<5;k++){x.beginPath();x.arc(a+Math.cos(k*1.256)*2.6,b+Math.sin(k*1.256)*2.6,1.7,0,7);x.fill()}x.fillStyle='#fff3b0';x.beginPath();x.arc(a,b,1.4,0,7);x.fill()}}
  else for(let i=0;i<700;i++){x.fillStyle='rgba(0,0,0,'+(.05+((i*37)%10)/120)+')';x.fillRect((i*23)%64,(i*41)%64,1.4,1.4)}
  const T=new THREE.CanvasTexture(c);T.encoding=THREE.sRGBEncoding;T.wrapS=T.wrapT=THREE.RepeatWrapping;return _dk[t]=T}
function sapkaYap(t,renk){
  const G=new THREE.Group(),M=(d,c,r,k)=>{const m=new THREE.MeshStandardMaterial({color:C(c),map:kumasDoku(d).clone?kumasDoku(d):null,roughness:r||.9,side:THREE.DoubleSide});return m};
  const L=(p,m,y,sx,sz,rx)=>{const o=new THREE.Mesh(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),22),m);o.position.y=y||0;o.scale.set(sx||1,1,sz||1.14);if(rx)o.rotation.x=rx;o.castShadow=true;G.add(o);return o};
  if(t==='hasir'||t==='bone'){const c=renk||(t==='bone'?0xf0e6cc:0xdcc184);L([[.24,-.035],[.17,-.008],[.101,0],[.097,.05],[.085,.095],[.05,.112],[0,.114]],M('hasir',c),.0);L([[.1025,.004],[.1015,.03]],M('kece',t==='bone'?0x3a3a3a:0x8a3a2c),0);
    if(t==='bone'){const v=new THREE.Mesh(new THREE.CylinderGeometry(.2,.15,.3,18,1,true),new THREE.MeshStandardMaterial({color:0x222222,transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false}));v.position.y=-.17;v.scale.z=1.1;G.add(v)}}
  else if(t==='fotr'){const c=renk||0x4a3a2c;L([[.178,-.018],[.15,-.006],[.1,0],[.098,.05],[.09,.1],[.06,.112],[.03,.098],[0,.095]],M('kece',c),0);L([[.1015,.003],[.1005,.028]],M('kece',0x1c1612),0)}
  else if(t==='kasket'){const c=renk||0x5a5040;L([[.1,-.012],[.106,.006],[.124,.034],[.118,.056],[.07,.074],[0,.078]],M('kece',c),0,1,1.16,.06);const s=new THREE.Shape();s.absarc(0,0,.1,Math.PI*1.08,Math.PI*1.92,false);s.quadraticCurveTo(.06,-.165,0,-.17);s.quadraticCurveTo(-.06,-.165,-.095,-.025);const e=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.006,bevelEnabled:false}),M('kece',c));e.rotation.x=-Math.PI/2-.16+Math.PI;e.rotation.y=Math.PI;e.rotation.z=Math.PI;e.position.set(0,.002,.012);e.castShadow=true;G.add(e);const d=new THREE.Mesh(new THREE.SphereGeometry(.008,6,5),M('kece',c));d.position.set(0,.082,0);G.add(d)}
  else if(t==='bere'){const c=renk||0x9a3030;L([[.104,-.045],[.107,-.008],[.104,.0],[.106,.02],[.096,.07],[.062,.104],[0,.115]],M('orgu',c),0);const p=new THREE.Mesh(new THREE.IcosahedronGeometry(.027,1),M('kece',0xf0ece0));p.position.y=.13;G.add(p)}
  else if(t==='yazma'){const m=M('cicek',renk||0xe8dcc8);L([[.112,-.1],[.117,-.05],[.116,.0],[.11,.045],[.08,.09],[.04,.108],[0,.112]],m,0,1.02,1.16);const b=new THREE.Mesh(new THREE.CylinderGeometry(.118,.155,.17,16,1,true,Math.PI*.17,Math.PI*1.66),m);b.scale.z=1.1;b.rotation.y=-Math.PI*.0;b.position.set(0,-.16,-.012);G.add(b)}
  return G}
function sapkaTak(I,t,renk,ay){ // ay:[y,z,ölçek]
  const b=I.kemik('head');if(!b)return null;if(I.sapka)I.sapka.parent.remove(I.sapka);I.sapka=null;if(!t||t==='yok')return null;
  const G=sapkaYap(t,renk),[y,z,k]=ay||[.135,.012,1];const H=new THREE.Group();H.add(G);I.g.updateMatrixWorld(true);
  // baş kemiğinin duruş hâlindeki eksenlerine göre dik koy
  const q=b.userData.q0||(b.userData.q0=basDuz(I));H.quaternion.copy(q).invert();G.position.set(0,y,z);G.scale.setScalar(k);const s=b.getWorldScale(new THREE.Vector3()).x/I.g.getWorldScale(new THREE.Vector3()).x;H.scale.setScalar(1/s);b.add(H);I.sapka=H;return G}
function basDuz(I){ // bağlama pozundaki baş yönü: modelin kök uzayında
  let sk=null;I.g.traverse(o=>{if(!sk&&o.isSkinnedMesh)sk=o.skeleton});const i=sk.bones.findIndex(b=>b.userData.name==='head');const m=sk.boneInverses[i].clone().invert(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3();m.decompose(p,q,s);return q}
/* ---- oyuncu görünümü ---- */
const GOM=[['Keten',0xe8dfc8],['Mavi',0x3a6aa8],['Kiremit',0xa84a32],['Zeytin',0x6a7a3c],['Hardal',0xd09a2c],['Bordo',0x7a2436],['Lacivert',0x26365c],['Beyaz',0xf4f2ec],['Turkuaz',0x2c8a8a],['Mor',0x6a4a8a]];
const PAN=[['Kot',0x3a5478],['Kahve',0x5c4630],['Gri',0x5a5c5e],['Siyah',0x26272a],['Haki',0x7a7048],['Krem',0xcabf9e]];
const GIY0={s:'hasir',g:0,p:0,m:0,mr:2};
const giy=()=>Object.assign({},GIY0,SAVE.giy||{});
function giydir(){ // kayıtlı kıyafeti oyuncuya uygula
  const y=giy();['yaz','kis'].forEach(k=>{const I=P.ins&&P.ins[k];if(!I)return;I.g.visible=(k==='kis')===!!y.m;I.g.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;if(n==='Ust')o.material.color.copy(C((k==='kis'?GOM[y.mr]:GOM[y.g])[1]));if(n==='Alt')o.material.color.copy(C(PAN[y.p][1]))});
    sapkaTak(I,y.s,null,y.s==='bere'?[.128,.006,1.02]:null)})}
buildPlayer=async function(){
  const g=new THREE.Group();scene.add(g);P.obj=g;P.ins={};
  [['yaz','oyuncu'],['kis','oyuncu_mont']].forEach(([k,n])=>{const I=insanMD(n);I.g.traverse(o=>{if(o.isMesh)o.material=o.material.clone()});
    if(k==='kis'){const b=I.kemik('neck_01');if(b){const m=new THREE.Mesh(new THREE.TorusGeometry(.072,.03,8,18),new THREE.MeshStandardMaterial({color:C(0xa83a32),roughness:.95,map:kumasDoku('orgu')}));const H=new THREE.Group();let sk=null;I.g.traverse(o=>{if(!sk&&o.isSkinnedMesh)sk=o.skeleton});const q=new THREE.Quaternion();sk.boneInverses[sk.bones.indexOf(b)].clone().invert().decompose(new THREE.Vector3(),q,new THREE.Vector3());H.quaternion.copy(q).invert();m.rotation.x=Math.PI/2+.25;m.position.set(0,.03,.012);m.scale.set(1,1.15,1.5);m.castShadow=true;H.add(m);b.add(H)}}
    I.mx=new THREE.AnimationMixer(I.kok);g.add(I.g);P.ins[k]=I});
  P.clips=P.ins.yaz.clips;P.mixer={update(dt){const I=P.ins[giy().m?'kis':'yaz'];I.mx.update(dt)}};P.hat=[];giydir();pAnim('Idle')};
const PKL={Interact:'PickUp'};
pAnim=function(name){name=PKL[name]||name;if((MOUNT||BOAT)&&name==='Idle')name='SitIdle';if(P.cur===name||!P.clips[name])return;
  ['yaz','kis'].forEach(k=>{const I=P.ins[k],a=I.mx.clipAction(I.clips[name]);a.reset();a.timeScale=name==='PickUp'?I.clips[name].duration/.62:name==='Run'?1.05:1;a.fadeIn(name==='PickUp'?.1:.18).play();if(I.act&&I.act!==a)I.act.fadeOut(.18);I.act=a});P.cur=name};
otur=function(){};
/* ---- köylüler ---- */
const NGOR={hasan:['kasket',0x5a5040],ayse:['yazma',0xd8ccb8,[.118,.0,1.04]],kemal:['fotr',0x6a5238],mehmet:['kasket',0x6a6a4c],zeynep:['hasir',0xdcc184],cirak:['kasket',0x2c4262],riza:null,elif:null,deniz:null,can:['kasket',0x2c5aa0,[.125,.01,.94]],nur:['yazma',0xc8d8e0,[.118,0,1.04]]};
function koyluYap(model,gor){const I=insanMD(model);I.mixer=new THREE.AnimationMixer(I.kok);if(gor)sapkaTak(I,gor[0],gor[1],gor[2]);return I}
function npcEkle(k){
  if(NPCS.find(n=>n.k===k))return null;const d=NPCDEF[k],I=koyluYap(d.glb,NGOR[k]);const g=I.g;scene.add(g);if(d.boy)g.scale.setScalar(d.boy);
  const ust=d.glb==='can'?-.4:0;
  const tag=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex(d.name,'rgba(20,32,44,.78)','#fff',256,44,24),transparent:true,depthTest:false}));tag.scale.set(1.5,.26,1);tag.position.set(0,2.2+ust,0);tag.renderOrder=10;g.add(tag);
  const mk=new THREE.Sprite(new THREE.SpriteMaterial({map:MARK.offer,transparent:true,depthTest:false}));mk.scale.set(.5,.5,1);mk.position.set(0,2.7,0);mk.renderOrder=11;g.add(mk);
  const n={k,d,obj:g,tag,mixer:I.mixer,clips:I.clips,cur:'',x:0,z:0,tx:0,tz:0,wait:0,home:false,mk,place:null,pi:-1,yaw:0};
  const pl=npcPlace(n);n.x=pl.x;n.z=pl.z;n.tx=pl.x;n.tz=pl.z;n.pi=n.curP;g.position.set(n.x,getH(n.x,n.z),n.z);npcAnim(n,'Idle');n.mixer.update(Math.random()*3);NPCS.push(n);return n}
buildNPCs=async function(){initMarks();for(const k of Object.keys(NPCDEF))if(!NPCDEF[k].sart||NPCDEF[k].sart())npcEkle(k)};
npcAnim=function(n,name){if(n.cur===name||!n.clips[name])return;const a=n.mixer.clipAction(n.clips[name]);a.reset();a.timeScale=name==='Walk'?(n.d.glb==='can'?1.15:.95):1;a.fadeIn(.25).play();if(n.act)n.act.fadeOut(.25);n.act=a;n.cur=name};
/* ---- çoğaltılmış (tek çizimde) model ---- */
function coklu(n,L,o){o=o||{};const r=MDLR[n];if(!r)return[];const out=[],A=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);r.root.updateMatrixWorld(true);
  r.root.traverse(m=>{if(!m.isMesh)return;const I=new THREE.InstancedMesh(m.geometry,o.mat?o.mat(m.material):m.material,L.length);L.forEach((e,i)=>{q.setFromAxisAngle(Y,e.ry||0);p.set(e.x,e.y||0,e.z);s.set((e.sx||1)*(e.s||1),e.s||1,e.s||1);A.compose(p,q,s).multiply(m.matrixWorld);I.setMatrixAt(i,A)});I.castShadow=o.sh!==0;I.receiveShadow=true;I.frustumCulled=false;scene.add(I);out.push(I)});return out}
/* ---- çitler ---- */
function citler(){const L=[],ek=(x,z,ry,sx)=>L.push({x,z,ry,sx});
  for(let x=-38.4;x<=42.8;x+=3.2){if(x>-5.2&&x<2.4)continue;ek(x,24,0)}
  for(let z=-4.4;z<=22.6;z+=3.2){ek(-40,z,Math.PI/2);ek(44,z,Math.PI/2)}
  const p=W.pen,nx=8,nz=7,wx=p.hw*2/nx,wz=p.hd*2/nz;for(let i=0;i<nx;i++)for(const s of[-1,1])ek(p.x-p.hw+(i+.5)*wx,p.z+s*p.hd,s<0?Math.PI:0,wx/3.2);for(let i=0;i<nz;i++)for(const s of[-1,1])ek(p.x+s*p.hw,p.z-p.hd+(i+.5)*wz,s*Math.PI/2,wz/3.2);
  coklu('cit',L);[[-5.5,24],[44.1,24],[-40,-6],[44,-6],[2.4,24]].forEach(([x,z])=>bx(.17,1.3,.17,0x6b5138,x,.63,z))}
/* ---- kaldırım taşı doku ---- */
let _kal=null;
function kaldirimMat(){if(_kal)return _kal;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),R=mkRand(77);x.fillStyle='#6a6258';x.fillRect(0,0,256,256);
  for(let j=0;j<8;j++)for(let i=-1;i<9;i++){const w=32,a=i*w+(j%2)*16,b=j*32,v=158+R()*32|0;x.fillStyle=`rgb(${v},${v-7|0},${v-18|0})`;const r=6,X=a+2,Y=b+2,W2=w-4,H=28;x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W2,Y,X+W2,Y+H,r);x.arcTo(X+W2,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W2,Y,r);x.fill();x.fillStyle='rgba(255,255,255,.13)';x.fillRect(X+4,Y+3,W2-9,3);for(let k=0;k<14;k++){x.fillStyle=`rgba(40,30,20,${R()*.16})`;x.fillRect(X+R()*W2,Y+R()*H,2.5,2)}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return _kal=new THREE.MeshStandardMaterial({map:t,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
function kaldirim(x,z,w,d,y){const g=new THREE.PlaneGeometry(w,d),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/3,u.getY(i)*d/3);const m=new THREE.Mesh(g,kaldirimMat());m.rotation.x=-Math.PI/2;m.position.set(x,y||.045,z);m.receiveShadow=true;scene.add(m);return m}
function kalDaire(x,z,r,ic){const g=ic?new THREE.RingGeometry(ic,r,48):new THREE.CircleGeometry(r,48),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/3,p.getY(i)/3);const m=new THREE.Mesh(g,kaldirimMat());m.rotation.x=-Math.PI/2;m.position.set(x,.05,z);m.receiveShadow=true;scene.add(m)}
/* ---- pencere ışıkları: cam ve lamba gece yanar ---- */
function isikMat(n){const r=MDLR[n];if(!r)return;r.root.traverse(o=>{if(!o.isMesh)return;const m=o.material,q=m.color;if(/Cam|Isik/.test(m.name||'')&&!WINMATS.includes(m)){m.emissive=C(0xffc46a);m.emissiveIntensity=0;WINMATS.push(m)}})}
/* ---- kasaba ---- */
const KTIP=['ev_b','ev_a','ev_d','ev_c','ev_b','ev_a','ev_c'];
const YAKIN=[]; // orman dışı tek ağaçlar
function kasaba(){const T=TOWN;
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.3,rr=25+((i*7)%3)*3,x=T.x+Math.cos(a)*rr,z=T.z+Math.sin(a)*rr;koyM(KTIP[i],x,z,{s:1,ry:Math.atan2(-Math.cos(a),-Math.sin(a)),y:0});addCol(x,z,4.2,4.2);
    const L=rr-15;const g=kaldirim(T.x+Math.cos(a)*(11+L/2-1),T.z+Math.sin(a)*(11+L/2-1),1.7,L,.046);g.rotation.z=-a+Math.PI/2+Math.PI;
    YAKIN.push([x+Math.cos(a)*7+2,0,z+Math.sin(a)*7,.95+(i%3)*.15,i*1.7,(i*.37+.55)%1])}
  kalDaire(T.x,T.z,11.5);kaldirim(T.x,T.z-9,44,5,.055);
  koyM('dukkan',T.x-2,T.z-17.5,{s:1,y:0});addCol(T.x-2,T.z-17.5,4.3,3.3);W.shop={x:T.x-2,z:T.z-11.8};
  koyM('minibus',T.x+8,T.z-10.2,{s:.95,ry:Math.PI/2,y:.05});addCol(T.x+8,T.z-10.2,2.5,.9);koyM('sedan',T.x-12,T.z-7.6,{s:.95,ry:-Math.PI/2,y:.05});addCol(T.x-12,T.z-7.6,2.3,.9);
  [[-9.5,-5.6],[9.5,-5.6],[-8.6,8],[8.6,8]].forEach(([x,z])=>{koyM('lamba2',T.x+x,T.z+z,{s:1.05,y:0});addCol(T.x+x,T.z+z,.15,.15)});
  koyM('tab_kasaba',48,22,{s:1,ry:-.3});koyM('tab_kasaba',104,66.5,{s:1,ry:-.5});koyM('tab_kopru',BX+13,BRZ-3.4,{s:1,ry:0});koyM('tab_agil',W.pen.x-W.pen.hw-1.4,W.pen.z+W.pen.hd-3.4,{s:1,ry:-Math.PI/2})}
/* ---- maden girişi ---- */
let SEL=null;
function madenKur(){const g=W.mine&&W.mine.g;if(!g||!MDLR.maden)return;
  g.children.slice().forEach(c=>{if(c.isMesh&&(c.geometry.type==='BoxGeometry'||c.geometry.type==='CylinderGeometry')){if(c.userData.o!=null)c.visible=false;else g.remove(c)}});
  const m=MD('maden',{s:.95,merkez:0});m.position.set(0,-1.62,.9);g.add(m);
  // şelale: kayadan dökülen akan doku + gölcük
  const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),R=mkRand(31);x.fillStyle='rgba(120,180,215,.42)';x.fillRect(0,0,64,256);for(let i=0;i<150;i++){const a=R()*64,b=R()*256,l=30+R()*90;[0,-256].forEach(o=>{const q=x.createLinearGradient(0,b+o,0,b+o+l);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,'+(.25+R()*.5)+')');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(a,b+o,.8+R()*2.2,l)})}
  {const I=x.getImageData(0,0,64,256);for(let b=0;b<256;b++)for(let a=0;a<64;a++){const e=Math.min(a,63-a)/17+Math.sin(b*.147+a*.1)*.12;I.data[(b*64+a)*4+3]*=clamp(e,0,1)}x.putImageData(I,0,0)}
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.ClampToEdgeWrapping;t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;g.updateMatrixWorld(true);const yh=(a,b)=>{const v=new THREE.Vector3(a,0,b).applyMatrix4(g.matrixWorld);return getH(v.x,v.z)-g.position.y},gy=Math.max(yh(5,5.9),yh(3.2,6.6),yh(6.8,6.6),yh(5,4.6))+.1;
  const P0=[[4.5,4.1,-.2],[4.6,4.3,1.6],[4.7,3.9,3.0],[4.8,2.6,3.9],[4.85,1.2,4.35],[4.9,gy,4.75]],po=[],uv=[],ix=[];P0.forEach((p,i)=>{for(let k=0;k<=4;k++){const u=k/4-.5,w=1.5+i*.12;po.push(p[0]+u*w,p[1]-Math.abs(u)*.15,p[2]-u*u*.5+.05);uv.push(k/4,1-i*.34)}if(i)for(let k=0;k<4;k++){const a=(i-1)*5+k,b=i*5+k;ix.push(a,b,a+1,a+1,b,b+1)}});
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(po,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));q.setIndex(ix);q.computeVertexNormals();
  const f=new THREE.Mesh(q,new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.25,side:THREE.DoubleSide,depthWrite:false}));f.renderOrder=3;g.add(f);
  const w=new THREE.Mesh(new THREE.CircleGeometry(2.6,28),new THREE.MeshStandardMaterial({color:C(0x3f86a8),roughness:.08,metalness:.15,transparent:true,opacity:.86}));w.rotation.x=-Math.PI/2;w.scale.y=.8;w.position.set(5,gy,5.9);g.add(w);
  const L=[],R2=mkRand(8);for(let i=0;i<15;i++){const a=i/15*6.28+.2;if(a>4.2&&a<5.2)continue;L.push([5+Math.cos(a)*2.7,5.9+Math.sin(a)*2.2,.28+R2()*.3])}
  L.forEach(([a,b,r])=>{const o=new THREE.Mesh(rockGeo,new THREE.MeshStandardMaterial({color:C(0x8d877c),roughness:1,flatShading:true}));o.scale.set(r*2.4,r*1.7,r*2.2);o.rotation.y=a*5;o.position.set(a,gy+.02,b);o.castShadow=true;o.receiveShadow=true;g.add(o)});
  const d=new THREE.Vector3(4.9,gy+.1,4.9).applyMatrix4((g.updateMatrixWorld(true),g.matrixWorld));SEL={t,x:d.x,y:d.y,z:d.z}}
function selaleUpd(dt){if(!SEL)return;SEL.t.offset.y+=dt*.9;if(yakinMi(SEL.x,SEL.z,45)&&Math.random()<dt*14)puff(SEL.x,SEL.y,SEL.z,1,0xe4f2fa)}
/* ---- çimen: kameranın çevresinde, gerçek tutamlar ---- */
const CIM={m:null,cx:1e9,cz:1e9,h:new Map()};
buildGrass=function(){const po=[],co=[],ix=[],R=mkRand(12);let n=0;for(let b=0;b<6;b++){const a=b*1.05+R()*.6,h=.26+R()*.2,w=.018+R()*.01,eg=.06+R()*.13,c=Math.cos(a),s=Math.sin(a),x0=(R()-.5)*.16,z0=(R()-.5)*.16;
    [[0,1,.45],[.55,.75,.82],[1,0,1.25]].forEach(([t,k,r],i)=>{const x=x0+c*eg*t*t,z=z0+s*eg*t*t,y=h*t;if(i<2){po.push(x-s*w*k,y,z+c*w*k,x+s*w*k,y,z-c*w*k);co.push(r,r,r,r,r,r)}else{po.push(x,y,z);co.push(r,r,r*.8)}});ix.push(n,n+1,n+2,n+1,n+3,n+2,n+2,n+3,n+4);n+=5}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(po,3));g.setAttribute('color',new THREE.Float32BufferAttribute(co,3));const nr=new Float32Array(po.length);for(let i=1;i<nr.length;i+=3)nr[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setIndex(ix);
  grassMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide});windify(grassMat,.16);const o=grassMat.onBeforeCompile;grassMat.onBeforeCompile=s=>{o(s);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;float faceDirection=1.;')};
  const N=MOB?2200:3600,m=new THREE.InstancedMesh(g,grassMat,N);m.setColorAt(0,new THREE.Color(1,1,1));m.frustumCulled=false;m.receiveShadow=true;scene.add(m);grassMesh=m;CIM.m=m;CIM.N=N};
function cimHucre(i,j){const k=i*4096+j;let v=CIM.h.get(k);if(v!==undefined)return v;const r=q=>{const s=Math.sin(i*127.1+j*311.7+q*74.7)*43758.5453;return s-Math.floor(s)};const x=(i+r(1))*1.15,z=(j+r(2))*1.15,y=getH(x,z);v=null;
  const yol=(x>-38.5&&x<19.5&&Math.abs(z+40.2)<2.9)||(x>2.4&&x<6.4&&z>-41&&z<-3)||KK.some(k=>Math.abs(x-KOYB[k].x)<KOYB[k].hw+.4&&z>KOYB[k].z-KOYB[k].hd&&z<KOYB[k].z+KOYB[k].hd+(k==='kahve'?3.6:k==='okul'?1.8:3.2))||(x>-41&&x<21&&z>-5.9&&z<-2.1)||(x>-32&&x<-28&&z>-20&&z<-3)||(x>-4&&x<0&&z>20&&z<34)||(x>-26&&x<-10.5&&z>-4&&z<0)||segD(x,z,46,19,116,70)<2||(Math.abs(z-BRZ)<3&&Math.abs(x-BX)<20);
  if(r(3)>.12&&y>-.15&&y<16&&!yol&&!inField(x,z,.3)&&!nearB2(x,z)&&Math.hypot(x-TOWN.x,z-TOWN.z)>12.5&&!(Math.abs(z-TOWN.z+9)<3&&Math.abs(x-TOWN.x)<23)&&!AGS.some(s=>Math.hypot(s.x-x,s.z-z)<1))v=[x,y,z,r(4)*6.28,.75+r(5)*.8,r(6)];
  if(CIM.h.size>30000)CIM.h.clear();CIM.h.set(k,v);return v}
function nearB2(x,z){if(W.pen&&Math.abs(x-W.pen.x)<W.pen.hw&&Math.abs(z-W.pen.z)<W.pen.hd)return true;for(const c of W.col)if(c.hw>=.9&&Math.abs(x-c.x)<c.hw+.3&&Math.abs(z-c.z)<c.hd+.3)return true;return false}
function cimUpd(z){const m=CIM.m;if(!m)return;m.visible=!INH&&Q>=0;const cx=cam.position.x,cz=cam.position.z;if(!z&&Math.hypot(cx-CIM.cx,cz-CIM.cz)<3)return;CIM.cx=cx;CIM.cz=cz;const RR=Math.sqrt(CIM.N*1.15*1.15/3.14)*1.02|0,A=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),c=new THREE.Color();let k=0;const i0=Math.floor(cx/1.15),j0=Math.floor(cz/1.15),n=Math.ceil(RR/1.15);
  for(let a=-n;a<=n&&k<CIM.N;a++)for(let b=-n;b<=n&&k<CIM.N;b++){const d=Math.hypot(a,b)*1.15;if(d>RR)continue;const v=cimHucre(i0+a,j0+b);if(!v)continue;const u=Math.min(1,(RR-d)/6);q.setFromAxisAngle(Y,v[3]);s.set(v[4]*1.15,v[4]*u,v[4]*1.15);p.set(v[0],v[1]-.01,v[2]);A.compose(p,q,s);m.setMatrixAt(k,A);const t=.82+v[5]*.36;c.setRGB(t,t*(.97+v[5]*.06),t*.9);m.setColorAt(k,c);k++}
  m.count=k;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
GCOL[0][0]=0x7fae50;GCOL[0][1]=0x6d9a45;GCOL[1][0]=0x66983c;GCOL[1][1]=0x578834;GCOL[2][0]=0xb09a46;GCOL[2][1]=0x8f7a34;
tintGrass=function(s){grassMat.color.copy(C([0x7db34a,0x5f9838,0xb39a48,0xc9d4d6][s]))};
canvasTexSimple=function(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),R=mkRand(3);g.fillStyle='#d6d6d6';g.fillRect(0,0,256,256);
  for(let i=0;i<60;i++){const a=R()*256,b=R()*256,r=14+R()*34,v=R()>.5?255:150;[[0,0],[256,0],[-256,0],[0,256],[0,-256]].forEach(([u,w])=>{const q=g.createRadialGradient(a+u,b+w,0,a+u,b+w,r);q.addColorStop(0,`rgba(${v},${v},${v},.16)`);q.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=q;g.fillRect(0,0,256,256)})}
  for(let i=0;i<5200;i++){const a=R()*256,b=R()*256,v=150+R()*105|0,l=3+R()*5;g.strokeStyle=`rgba(${v},${v},${v-12|0},.55)`;g.lineWidth=.8+R()*.5;g.beginPath();g.moveTo(a,b);g.lineTo(a+(R()-.5)*3,b-l);g.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(120,120);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
/* ---- orman: yakında gerçek ağaç, uzakta ağacın kendi resmi ---- */
const AGT3=['cam1','cam2','mese','kavak'],ORM={L:[],far:null,near:{},tex:null,cx:1e9,cz:1e9,kar:{value:0},kis:{value:0},R:42};
const agacTur=t=>{const u=t[5],yk=t[1]>7?.3:0;return u<.3+yk?0:u<.52+yk?1:u<.8+yk*.5?2:3};
function agacResim(){ // 4 tür x 2 sıra (yapraklı / kışlık)
  const W0=256,H0=384,rt=new THREE.WebGLRenderTarget(W0*4,H0*2,{minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true});
  const S=new THREE.Scene(),cam2=new THREE.OrthographicCamera(-1,1,1,0,.1,60),pr=renderer.getRenderTarget(),sm=renderer.shadowMap.enabled,cc=renderer.getClearColor(new THREE.Color()).clone(),ca=renderer.getClearAlpha(),ac=renderer.autoClear;renderer.shadowMap.enabled=false;
  renderer.setRenderTarget(rt);renderer.setClearColor(C(0x3d5c2c),0);renderer.autoClear=false;rt.scissorTest=false;renderer.clear();ORM.olc=[];
  AGT3.forEach((n,i)=>{const r=MDLR[n],b=r.b,w=Math.max(-b.min.x,b.max.x,-b.min.z,b.max.z)*1.03,h=b.max.y*1.02;ORM.olc.push([w,h]);
    for(let j=0;j<2;j++){const g=MD(n,{s:1,merkez:0}),dis=[];g.traverse(o=>{if(!o.isMesh)return;const yap=/Yaprak/.test(o.material.name||'');const m=new THREE.MeshBasicMaterial({map:o.material.map,color:o.material.color,side:THREE.DoubleSide,alphaTest:yap?.4:0});o.material=m;dis.push(m);if(j===1&&yap&&i>1)o.visible=false;
        m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vq;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvq=transformed;');s.fragmentShader='varying vec3 vq;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat dr=length(vq.xz)/'+w.toFixed(2)+';diffuseColor.rgb*=.5+.62*clamp(dr*.85+vq.y/'+h.toFixed(2)+'*.28,0.,1.);'+(j===1?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.94,.98),'+(yap?'smoothstep(.15,.8,fract(sin(dot(floor(vq.xy*6.),vec2(12.9,78.2)))*437.5)*.55+dr*.6)':'.25')+');':''))}});
      S.add(g);cam2.left=-w;cam2.right=w;cam2.top=h;cam2.bottom=0;cam2.position.set(0,0,30);cam2.updateProjectionMatrix();rt.viewport.set(i*W0,j*H0,W0,H0);rt.scissor.set(i*W0,j*H0,W0,H0);rt.scissorTest=true;renderer.setRenderTarget(rt);renderer.setClearColor(j===1?C(0xaab4b0):C(i<2?0x3f6a3c:0x6d9244),0);renderer.clear();renderer.render(S,cam2);S.remove(g);dis.forEach(m=>m.dispose())}});
  rt.scissorTest=false;rt.viewport.set(0,0,W0*4,H0*2);renderer.setRenderTarget(pr);renderer.setClearColor(cc,ca);renderer.autoClear=ac;renderer.shadowMap.enabled=sm;ORM.tex=rt.texture;ORM.tex.anisotropy=4}
const MEVR=[[1.1,1.16,.9],[.92,1,.86],null,[1,1,1]],SONB=[[2.9,1.15,.42],[2.5,.82,.36],[3.1,1.5,.4],[2.1,.72,.34],[1.7,1.25,.5]];
function agacRenk(t,c){const s=ORM.s||0,tr=t.tr,k=.88+t[5]*.26;if(tr<2)c.setRGB(k*(s===2?.95:1),k,k*(s===1?.95:1.02));else{const m=s===2?SONB[(t[5]*997|0)%5]:MEVR[s];c.setRGB(m[0]*k,m[1]*k,m[2]*k)}return c}
function ormanYakinMat(m){const y=/Yaprak/.test(m.name||''),q=m.clone();q.name=m.name;q.side=y?THREE.DoubleSide:THREE.FrontSide;if(y){q.color.multiplyScalar(.8);q.alphaTest=.42;q.transparent=false}q.roughness=.95;
  windify(q,y?.011:.002);const o=q.onBeforeCompile;q.onBeforeCompile=s=>{o(s);s.uniforms.uK=ORM.kar;s.vertexShader='varying float vky;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvky=fract(sin(floor(position.x*3.)*12.9+floor(position.z*3.)*78.2+floor(position.y*3.)*37.7)*437.5);');
    if(y)s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=normalize(vec3(position.x,abs(position.y)*.18+.6,position.z));');
    s.fragmentShader='uniform float uK;varying float vky;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.96),uK*'+(y?'smoothstep(.2,.75,vky)':'.22')+');');
    if(y)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float yk=length(vViewPosition);if(yk<6.5){float di=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(di>clamp((yk-1.6)/4.9,.0,1.))discard;}float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;')};
  q.customProgramCacheKey=()=>'orman'+(y?1:0);return q}
buildForest=function(){
  const R=mkRand(5),pts=[];
  for(let i=0;i<1300;i++){const x=(R()-.5)*400,z=(R()-.5)*400+10;const d=Math.hypot(x,z-10);if(d<68)continue;
    const y=getH(x,z);if(y<-1.2||y>30)continue;if(Math.hypot(x-PX,z-PZ)<18)continue;if(Math.hypot(x-TOWN.x,z-TOWN.z)<50||Math.abs(x-RIV(z))<10||segD(x,z,46,19,116,70)<7||Math.hypot(x-LAKE.x,z-LAKE.z)<30)continue;if(Math.abs(z-BRZ)<6&&Math.abs(x-BX)<40){R();R();R();continue}pts.push([x,y,z,.8+R()*.9,R()*6.28,R()])}
  [[-52,-6],[-56,6],[-50,-30],[56,-2],[48,-34],[-60,30],[60,32],[30,-40],[-20,-44],[0,-48]].forEach(([x,z],i)=>pts.push([x,0,z,1.1,i,.5+(i%5)*.1]));
  pts.forEach(t=>{W.col.push({x:t[0],z:t[2],hw:.5*t[3],hd:.5*t[3]})});
  const mn=W.mine;const L=pts.filter(t=>!(mn&&Math.hypot(t[0]-mn.x,t[2]-mn.z)<11));YAKIN.forEach(t=>{L.push(t);W.col.push({x:t[0],z:t[2],hw:.35,hd:.35})});L.push([-22,0,-27,1.15,1,.7]);
  L.forEach(t=>{t.tr=agacTur(t);t.ol=(t.tr<2?.92:.86)*t[3]});ORM.L=L;forestPos=L;agacResim();
  // uzak: kameraya dönen kart
  const g=new THREE.PlaneGeometry(2,1,1,1);g.translate(0,.5,0);const n=L.length,ta=new THREE.InstancedBufferAttribute(new Float32Array(n),1);g.setAttribute('aT',ta);
  const m=new THREE.MeshStandardMaterial({map:ORM.tex,roughness:1,alphaTest:.26,side:THREE.FrontSide});
  m.onBeforeCompile=s=>{s.uniforms.uT=WT;s.uniforms.uS={value:0};ORM.uS=s.uniforms.uS;s.uniforms.uS.value=ORM.kis.value;s.uniforms.uS=ORM.kis;
    s.vertexShader='attribute float aT;uniform float uT;uniform float uS;varying float vYk;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nfloat ters=step(.5,fract(instanceMatrix[3][0]*3.7));float ux=mix(uv.x,1.-uv.x,ters);vUv=vec2((aT+.01+ux*.98)/4.,(uS+.004+uv.y*.992)*.5);vYk=uv.y;')
      .replace('#include <beginnormal_vertex>','vec3 ic=instanceMatrix[3].xyz;vec2 yon=normalize(cameraPosition.xz-ic.xz);vec2 yan=vec2(yon.y,-yon.x);vec3 objectNormal=normalize(vec3(yon.x*.55+yan.x*position.x*.95,.55,yon.y*.55+yan.y*position.x*.95));')
      .replace('#include <defaultnormal_vertex>','vec3 transformedNormal=normalMatrix*objectNormal;')
      .replace('#include <begin_vertex>','float ow=length(instanceMatrix[0].xyz),oh=length(instanceMatrix[1].xyz);float sal=sin(uT*1.5+ic.x*.35+ic.z*.25)*.012*position.y*oh;vec3 transformed=vec3(ic.x+yan.x*(position.x*ow+sal),ic.y+position.y*oh,ic.z+yan.y*(position.x*ow+sal));')
      .replace('#include <project_vertex>','vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;')
      .replace('#include <worldpos_vertex>','#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)\nvec4 worldPosition=vec4(transformed,1.);\n#endif');
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','vec4 texelColor=texture2D(map,vUv);texelColor.a*=1.7;diffuseColor*=texelColor;')};
  m.customProgramCacheKey=()=>'ormanuzak';
  const F=new THREE.InstancedMesh(g,m,n);F.frustumCulled=false;F.castShadow=false;F.receiveShadow=false;F.setColorAt(0,new THREE.Color(1,1,1));scene.add(F);ORM.far=F;ORM.ta=ta;forestCanopy=F;forestTrunk=F;
  AGT3.forEach((nm,i)=>{const P2=[];MDLR[nm].root.updateMatrixWorld(true);MDLR[nm].root.traverse(o=>{if(!o.isMesh)return;const ge=o.geometry.clone();ge.applyMatrix4(o.matrixWorld);const I=new THREE.InstancedMesh(ge,ormanYakinMat(o.material),40);I.castShadow=true;I.receiveShadow=true;I.frustumCulled=false;I.yap=/Yaprak/.test(o.material.name||'');if(I.yap){I.setColorAt(0,new THREE.Color(1,1,1));I.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:o.material.map,alphaTest:.4})}I.count=0;scene.add(I);P2.push(I)});if(i<2){const b=MDLR[nm].b,h=b.max.y,w=Math.max(b.max.x,b.max.z),q=new THREE.ConeGeometry(w*.13,h*.84,7,1,true);q.translate(0,h*.54,0);const mt=ormanYakinMat(Object.assign(new THREE.MeshStandardMaterial({color:C(i?0x2a4a33:0x33552a),roughness:1,side:THREE.DoubleSide}),{name:'govde'}));const I=new THREE.InstancedMesh(q,mt,40);I.count=0;I.castShadow=false;I.frustumCulled=false;scene.add(I);P2.push(I)}ORM.near[i]=P2});
  ORM.s=0;ormanGuncel(true)};
function ormanGuncel(z){const cx=cam.position.x,cz=cam.position.z;if(!z&&Math.abs(cx-ORM.cx)+Math.abs(cz-ORM.cz)<2.5)return;ORM.cx=cx;ORM.cz=cz;const F=ORM.far;if(!F)return;
  const R2=ORM.R*ORM.R,M=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),c=new THREE.Color(),Y=new THREE.Vector3(0,1,0),nn=[0,0,0,0];let k=0;
  const yk=[];for(const t of ORM.L){const a=t[0]-cx,b=t[2]-cz;t.d2=a*a+b*b;if(t.d2<R2)yk.push(t)}yk.sort((a,b)=>a.d2-b.d2);const ak=new Set();
  for(const t of yk){if(nn[t.tr]>=(Q===0?12:Q===2?40:24))continue;ak.add(t);const i=nn[t.tr]++;q.setFromAxisAngle(Y,t[4]);s.set(t.ol,t.ol*(.92+t[5]*.3),t.ol);p.set(t[0],t[1]-.08,t[2]);M.compose(p,q,s);agacRenk(t,c);for(const I of ORM.near[t.tr]){I.setMatrixAt(i,M);if(I.yap)I.setColorAt(i,c)}}
  q.identity();for(const t of ORM.L){if(ak.has(t))continue;const[w,h]=ORM.olc[t.tr],o=t.ol;s.set(w*o,h*o*(.92+t[5]*.3),1);p.set(t[0],t[1]-.08,t[2]);M.compose(p,q,s);F.setMatrixAt(k,M);F.setColorAt(k,agacRenk(t,c));ORM.ta.setX(k,t.tr);k++}
  F.count=k;F.instanceMatrix.needsUpdate=true;F.instanceColor.needsUpdate=true;ORM.ta.needsUpdate=true;
  for(const i in ORM.near)for(const I of ORM.near[i]){I.count=nn[i];I.visible=nn[i]>0&&!(I.yap&&i>1&&ORM.s===3);I.instanceMatrix.needsUpdate=true;if(I.instanceColor)I.instanceColor.needsUpdate=true}}
tintForest=function(s){ORM.s=s;ORM.kar.value=s===3?1:0;ORM.kis.value=s===3?1:0;ormanGuncel(true)};
/* ---- gökyüzü: degrade kubbe ve hacimli görünen bulutlar ---- */
let GOK=null;
buildClouds=function(){
  const g=new THREE.SphereGeometry(330,24,14);GOK=new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{us:{value:new THREE.Color()},uu:{value:new THREE.Color()},sd:{value:new THREE.Vector3()},sg:{value:0},yl:{value:0},uT:WT},
    vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 us;uniform vec3 uu;uniform vec3 sd;uniform float sg;uniform float yl;uniform float uT;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,45.1)))*43758.5);}
      void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(us,uu,pow(smoothstep(0.,.75,y),.6));float s=max(dot(n,normalize(sd)),0.);c+=vec3(1.,.82,.55)*(pow(s,14.)*.16+pow(s,420.)*2.2)*sg;
      if(yl>.02&&n.y>.02){vec3 q=floor(n*170.);float r=h(q);float a=step(.9975,r)*(.6+.4*sin(uT*2.+r*900.));vec3 f=fract(n*170.)-.5;c+=vec3(.9,.95,1.)*a*yl*smoothstep(.5,.1,length(f));}
      gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`}));GOK.renderOrder=-10;GOK.frustumCulled=false;scene.add(GOK);
  const R=mkRand(21);for(let v=0;v<3;v++){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');for(let i=0;i<46;i++){const t=R(),a=70+t*372+(R()-.5)*50,e=Math.sin(t*3.14),b=172-e*62*R()-R()*14,r=20+e*46*(.5+R()*.6);const q=x.createRadialGradient(a,b-r*.2,r*.1,a,b,r);q.addColorStop(0,'rgba(255,255,255,.5)');q.addColorStop(.55,'rgba(250,252,255,.26)');q.addColorStop(1,'rgba(240,246,255,0)');x.fillStyle=q;x.fillRect(a-r,b-r,r*2,r*2)}
    x.globalCompositeOperation='source-atop';const k=x.createLinearGradient(0,70,0,215);k.addColorStop(0,'rgba(255,255,255,0)');k.addColorStop(1,'rgba(146,164,190,.62)');x.fillStyle=k;x.fillRect(0,0,512,256);x.globalCompositeOperation='destination-in';const m=x.createLinearGradient(0,150,0,214);m.addColorStop(0,'#000');m.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=m;x.fillRect(0,0,512,256);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
    for(let i=0;i<4;i++){const o=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));const w=70+R()*70;o.scale.set(w,w*.5,1);o.position.set((R()-.5)*440,62+R()*46,(R()>.5?1:-1)*(70+R()*190));o.renderOrder=-5;scene.add(o);clouds.push(o)}}};
function gokUpd(){if(!GOK)return;const u=GOK.material.uniforms,h=SAVE.time/60,s=Math.sin((h-6)/12*Math.PI),g=clamp(s*1.6+.2,0,1),b=WTH.type==='rain'||WTH.type==='snow'||WTH.type==='fog'?WTH.r:0;GOK.position.copy(cam.position);GOK.visible=!INH;
  const uf=scene.fog.color.lerp(C(0xf2f6fa),.38*g*(1-b));u.us.value.copy(uf);u.uu.value.copy(uf).multiplyScalar(.9).lerp(C(0x3a74c6),.78*g*(1-b*.9)).lerp(C(0x04070f),(1-g)*.6);u.sd.value.copy(sun.position).sub(sun.target.position);u.sg.value=g*(1-b)*(s>0?1:0);const al=clamp(1-Math.abs(s)*2.6,0,1)*(1-b);u.us.value.lerp(C(0xf3a06a),al*.55);u.uu.value.lerp(C(0x45538f),al*.7);scene.fog.color.lerp(C(0xc98a72),al*.3);hemi.intensity+=.3*al;u.yl.value=clamp(1-g*2.2,0,1)*(1-b)*(1-al);const gc=1-g,isl=WTH.type==='rain'?WTH.r:0;hemi.intensity+=.2*gc;hemi.color.copy(C(0xcfe6ff)).lerp(C(0x7f9fe0),gc*.8);if(ISK){ISK.visible=gc>.05;ISK.material.opacity=gc*.75}clouds.forEach(c=>{c.material.color.setScalar(Math.max(.05,.1+.9*g-b*.46-RZG*.16))});if(_yol){const k=ORM.kar.value;_yol.color.setRGB(1+k*.25,1+k*.32,1+k*.42)}if(_kal)(_kal.color.setScalar((1+ORM.kar.value*.22)*(1-isl*.36)),_kal.roughness=.95-isl*.6)}
/* ---- toprak yol dokusu ---- */
let _yol=null;
function yolYap(x,z,w,d){if(!_yol){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),R=mkRand(44);g.fillStyle='#8c6f4e';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=R();g.fillStyle=v>.6?`rgba(178,150,112,${R()*.4})`:`rgba(70,50,32,${R()*.34})`;const r=.8+R()*2.6;g.beginPath();g.ellipse(R()*256,R()*256,r,r*.7,R()*3,0,7);g.fill()}
      [[.3,16],[.7,16]].forEach(([a,l])=>{const q=g.createLinearGradient(256*a-l,0,256*a+l,0);q.addColorStop(0,'rgba(60,42,26,0)');q.addColorStop(.5,'rgba(60,42,26,.3)');q.addColorStop(1,'rgba(60,42,26,0)');g.fillStyle=q;g.fillRect(0,0,256,256)});
      const I=g.getImageData(0,0,256,256);for(let y=0;y<256;y++){const e1=13+Math.sin(y/256*6.283*3)*5+Math.sin(y/256*6.283*7+1)*3.5,e2=13+Math.sin(y/256*6.283*4+2)*5+Math.sin(y/256*6.283*9)*3;for(let a=0;a<256;a++){const k=Math.min(a-e1,255-a-e2)+(R()-.5)*9;I.data[(y*256+a)*4+3]=255*clamp(k/12,0,1)}}g.putImageData(I,0,0);
      const t=new THREE.CanvasTexture(c);t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;_yol=new THREE.MeshStandardMaterial({map:t,roughness:1,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
  const yat=w>d,g=new THREE.PlaneGeometry(w,d),u=g.attributes.uv;for(let i=0;i<4;i++){const a=u.getX(i),b=u.getY(i);yat?u.setXY(i,b,a*w/3.4):u.setXY(i,a,b*d/3.4)}const m=new THREE.Mesh(g,_yol);m.rotation.x=-Math.PI/2;m.position.set(x,.03+(yat?.004:0),z);m.receiveShadow=true;m.renderOrder=1;scene.add(m)}
/* ---- ekinler: kıvrık yapraklı gerçek bitkiler ---- */
cropGeo=function(key,stage){const kk=key+stage;if(cropGeoCache[kk])return cropGeoCache[kk];const d=CROPS[key],R=mkRand(key.length*17+stage*3+1),ss=[.3,.58,.86,1][stage],po=[],no=[],co=[];
  const V3=THREE.Vector3,tri=(a,b,c,ca,cb,cc,n)=>{po.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);for(let i=0;i<3;i++)no.push(n.x,n.y,n.z);[ca,cb,cc].forEach(q=>co.push(q.r,q.g,q.b))};
  const yap=(x,y,z,yaw,len,w,el,kiv,c0,c1,nS)=>{const S=nS||3,cx=Math.cos(yaw),sz=Math.sin(yaw);let pl,pr,px=x,py=y,pz=z,e=el,cp=c0;for(let i=0;i<=S;i++){const t=i/S,ww=w*Math.sin(Math.PI*(.12+.88*t))*(i===S?0:1)+(i===0?w*.14:0),cc=c0.clone().lerp(c1,t),l=new V3(px-sz*ww,py+ww*.28,pz+cx*ww),r=new V3(px+sz*ww,py+ww*.28,pz-cx*ww);if(i){const n=new V3(-cx*Math.sin(e)*.6,Math.max(.45,Math.cos(e)),-sz*Math.sin(e)*.6).normalize();tri(pl,l,pr,cp,cc,cp,n);if(i<S)tri(pr,l,r,cp,cc,cc,n)}pl=l;pr=r;cp=cc;px+=cx*Math.cos(e)*len/S;pz+=sz*Math.cos(e)*len/S;py+=Math.sin(e)*len/S;e-=kiv/S}};
  const top=(x,y,z,rx,ry,c,det)=>{const g=new THREE.IcosahedronGeometry(1,det||0),p=g.attributes.position;for(let i=0;i<p.count;i+=3){const q=[0,1,2].map(j=>new V3(x+p.getX(i+j)*rx,y+p.getY(i+j)*ry,z+p.getZ(i+j)*rx)),n=q[0].clone().add(q[1]).add(q[2]).multiplyScalar(1/3).sub(new V3(x,y,z)).normalize(),k=.82+.3*Math.max(0,n.y),cc=c.clone().multiplyScalar(k);tri(q[0],q[1],q[2],cc,cc,cc,n)}};
  const sap=(x,y0,z,h,r,c)=>{for(let i=0;i<3;i++){const a=i*2.094,b=a+2.094,A=new V3(x+Math.cos(a)*r,y0,z+Math.sin(a)*r),B=new V3(x+Math.cos(b)*r,y0,z+Math.sin(b)*r),T=new V3(x,y0+h,z),n=new V3(Math.cos(a+1),.2,Math.sin(a+1)).normalize();tri(A,T,B,c,c,c,n)}};
  const yes=C(d.leaf),ac=yes.clone().lerp(C(0xd6e88a),.35),ko=yes.clone().multiplyScalar(.62),ol=C(d.ripe);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=-.84+i*.84+(R()-.5)*.2,z=-.8+j*.8+(R()-.5)*.14,y0=.03,a0=R()*6.28,H=d.h*ss*(.9+R()*.2);
    if(stage===0){const n=d.shape==='stalk'||key==='sogan'||key==='sarimsak'||d.shape==='corn'?3:4;for(let q=0;q<n;q++)yap(x,y0,z,a0+q*6.28/n,.15+R()*.05,.035,n===3?1.25:.75,.5,ko,ac,2);continue}
    switch(d.shape){
      case'stalk':{const c=stage===3&&key==='bugday'?C(0xcfa84a):yes;for(let q=0;q<6;q++){const a=a0+q*1.05,r=.05+R()*.1,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,h=H*(.85+R()*.2);sap(X,y0,Z,h,.011,c);if(q%2)yap(X,h*.3,Z,a,.3*ss,.022,1.05,1.4,c.clone().multiplyScalar(.8),c.clone().lerp(ac,.3));if(stage>=2){if(key==='nohut')top(X,h*.8,Z,.035,.045,stage===3?ol:ac);else top(X,h+.05,Z,.026,.1,stage===3?ol:C(0xa8b85a))}}if(key==='nohut')for(let q=0;q<7;q++)yap(x,H*(.25+.1*q),z,a0+q*2.4,.24,.045,.5,.8,ko,ac,2);break}
      case'corn':sap(x,y0,z,H*1.05,.032,yes);for(let q=0;q<7;q++)yap(x,H*(.12+q*.12),z,a0+q*2.6,.62*ss,.05,1.0,1.9,ko,ac,3);if(stage>=2)for(let q=0;q<5;q++)yap(x,H*1.0,z,a0+q*1.26,.2,.012,1.2,.6,C(0xc8b060),C(0xe2cf86),2);if(stage===3)for(const s of[0,2.6]){const X=x+Math.cos(a0+s)*.07,Z=z+Math.sin(a0+s)*.07;top(X,H*(.5+s*.05),Z,.05,.15,ol);yap(X,H*(.38+s*.05),Z,a0+s,.24,.05,1.35,.3,yes,ac,2)}break;
      case'tall':sap(x,y0,z,H,.03,yes);for(let q=0;q<6;q++)yap(x,H*(.15+q*.12),z,a0+q*2.4,.4*ss,.11,.55,1.1,ko,ac,3);if(stage>=2){const s=stage===3?1:.5,n=stage===3?13:7;const nz=new V3(0,.42,.9).normalize(),uy=new V3(0,.9,-.42).normalize(),me=new V3(x,H+.02,z+.05),hl=C(stage===3?0xe09a10:0x6a8a3a),ul=stage===3?ol:ac,pt=(a,r,e)=>me.clone().add(new V3(Math.cos(a)*r,0,0)).addScaledVector(uy,Math.sin(a)*r).addScaledVector(nz,e);for(let q=0;q<n;q++){const a=q*6.283/n,w=3.3/n;tri(pt(a-w,.09*s,.01),pt(a+w,.09*s,.01),pt(a,.25*s,.035),hl,hl,ul,nz)}const kc=C(stage===3?0x4a2c14:0x7a8a3a),k2=kc.clone().multiplyScalar(1.5);for(let q=0;q<9;q++){const a=q*.698,b=a+.698;tri(pt(0,0,.05),pt(a,.118*s,.022),pt(b,.118*s,.022),k2,kc,kc,nz);tri(pt(a,.118*s,0),pt(0,0,-.05),pt(b,.118*s,0),yes,ko,yes,nz.clone().negate())}}break;
      case'bush':case'bush2':case'bush3':{const b3=d.shape==='bush3',n=stage===1?9:14;if(!b3)sap(x,y0,z,H*.85,.02,C(0x6a7a44));for(let q=0;q<n;q++){const t=q/n;yap(x,y0+H*(b3?.08+t*.22:.16+t*.62),z,a0+q*2.4,(b3?.34:.3)*ss*(1.05-t*.35),.085*ss+.02,b3?.75:.5+t*.5,1.25,ko,ac,3)}
        if(stage>=2&&key==='cilek')for(let q=0;q<2;q++)top(x+Math.cos(a0+q*3)*.2,H*.62,z+Math.sin(a0+q*3)*.2,.03,.02,C(0xffffff));
        if(stage===3)for(let q=0;q<5;q++){const a=a0+q*1.26+.4,r=b3?.24:.17+R()*.06,y=b3?.085:H*(.3+.11*q),uz=key==='salatalik'||key==='patlican'||key==='biber';if(key==='patates'){if(q<3)top(x+Math.cos(a)*.14,.06,z+Math.sin(a)*.14,.075,.055,ol,1)}else if(key==='kabak'){if(q<1)top(x+Math.cos(a)*.16,.13,z+Math.sin(a)*.16,.17,.13,ol,1)}else top(x+Math.cos(a)*r,y,z+Math.sin(a)*r,uz?.036:.055,uz?.095:key==='cilek'?.066:.055,ol,uz?0:1)}break}
      case'leafy':{const so=key==='sogan'||key==='sarimsak';const n=so?6:9;for(let q=0;q<n;q++)yap(x,y0+.02,z,a0+q*2.4,H*(so?1.15:.95)*(.85+R()*.25),so?.02:.05,so?1.4:1.15,so?.45:1.2,ko,ac,3);if(!so&&stage>1)for(let q=0;q<6;q++)yap(x,H*.3,z,a0+q*1.05+.5,H*.5,.045,.95,.9,yes,ac,2);if(stage>=2)top(x,.045,z,so?.06:.05,so?.055:.05,stage===3?ol:ol.clone().lerp(yes,.5),1);break}
      case'lettuce':for(let r=0;r<3;r++)for(let q=0;q<5+(r===0?2:0);q++)yap(x,y0+.02+r*.03,z,a0+q*6.28/(5+(r===0?2:0))+r*.5,(.27-r*.06)*ss,.12*ss-r*.018,.45+r*.42,-.35-r*.3,ko,r===0?yes:ac.clone().lerp(C(0xe2f2a2),r*.25),3);break}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(po,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setAttribute('color',new THREE.Float32BufferAttribute(co,3));cropGeoCache[kk]=g;return g};
{const _b=buildFields;buildFields=function(){_b();cropMat.flatShading=false;cropMat.side=THREE.DoubleSide;cropMat.roughness=.8;const o=cropMat.onBeforeCompile;cropMat.onBeforeCompile=s=>{o(s);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;')};cropMat.needsUpdate=true;
  const g=new THREE.PlaneGeometry(2.6,2.6,4,30);g.rotateX(-Math.PI/2);const p=g.attributes.position,R=mkRand(6);for(let i=0;i<p.count;i++){const z=p.getZ(i),k=Math.abs(z)>1.29||Math.abs(p.getX(i))>1.29?0:1;p.setY(i,k?.07+.062*Math.cos(z/.5*6.2832)+(R()-.5)*.018:.0)}g.computeVertexNormals();
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#c4c4c4';x.fillRect(0,0,128,128);for(let i=0;i<900;i++){const v=R()>.5?255:70;x.fillStyle=`rgba(${v},${v},${v},${.08+R()*.2})`;const r=.6+R()*2.4;x.beginPath();x.arc(R()*128,R()*128,r,0,7);x.fill()}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.5,1.5);t.anisotropy=4;
  W.fields.forEach(f=>{f.im.geometry=g;f.im.material.map=t;f.im.material.needsUpdate=true})}}
/* ---- kar çatılara ve eşyalara da yağar ---- */
function karYag(n){const r=MDLR[n];if(!r)return;r.root.traverse(o=>{if(!o.isMesh||o.material.userData.kar)return;const m=o.material;if(/Yaprak|Cam/.test(m.name||''))return;m.userData.kar=1;m.onBeforeCompile=s=>{s.uniforms.uK=ORM.kar;s.vertexShader='varying vec3 vWn;varying vec3 vWp;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n#ifdef USE_INSTANCING\nvWn=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);vWp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvWn=normalize(mat3(modelMatrix)*objectNormal);vWp=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
    s.fragmentShader='uniform float uK;varying vec3 vWn;varying vec3 vWp;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(uK>.01){float gr=fract(sin(dot(floor(vWp.xz*5.),vec2(12.9,78.2)))*437.5)*.12;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.88,.93),uK*smoothstep(.42,.62,normalize(cross(dFdx(vWp),dFdy(vWp))).y+gr)*.96);}')};m.extensions={derivatives:true};m.customProgramCacheKey=()=>'kar'})}
/* ---- su: dalgalı yüzey ve gökyüzü yansıması ---- */
const SU={n:null,L:[]};
function suKur(){const N=128,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),I=x.createImageData(N,N),h=(a,b)=>{const u=a/N*6.2832,v=b/N*6.2832;return Math.sin(u*3+Math.sin(v*2)*1.3)*.5+Math.sin(v*5+Math.cos(u*3)*1.1)*.35+Math.sin(u*7+v*6)*.22+Math.sin(u*11-v*9+1)*.14};for(let b=0;b<N;b++)for(let a=0;a<N;a++){const dx=h(a+1,b)-h(a-1,b),dy=h(a,b+1)-h(a,b-1),l=Math.hypot(dx*1.6,dy*1.6,1),i=(b*N+a)*4;I.data[i]=(-dx*1.6/l*.5+.5)*255;I.data[i+1]=(-dy*1.6/l*.5+.5)*255;I.data[i+2]=(1/l*.5+.5)*255;I.data[i+3]=255}x.putImageData(I,0,0);
  const S=new THREE.Scene(),g=new THREE.Mesh(new THREE.SphereGeometry(10,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=n.y>0.?mix(vec3(.66,.79,.92),vec3(.2,.42,.78),pow(n.y,.55)):vec3(.16,.26,.12);c=mix(c,vec3(.12,.2,.1),smoothstep(.12,.0,abs(n.y-.02))*.7);gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}'}));S.add(g);const pm=new THREE.PMREMGenerator(renderer);SU.env=pm.fromScene(S,.02).texture;
  const mk=()=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
  scene.traverse(o=>{if(!o.isMesh||!(o===W.river||o===pond||(o.geometry.type==='CircleGeometry'&&o.material===W.river.material)))return;const nehir=o===W.river,wy=nehir?-.7:o.position.y,cx0=nehir?0:o.position.x,cz0=nehir?0:o.position.z;let q;
    if(nehir){const po=[],ix=[],K=12;let s=0;for(let z=-185;z<=205;z+=2.5,s++){const c=RIV(z);for(let k=0;k<=K;k++)po.push(c+(k/K-.5)*18,wy,z);if(s)for(let k=0;k<K;k++){const a=(s-1)*(K+1)+k,b=s*(K+1)+k;ix.push(a,b,a+1,a+1,b,b+1)}}q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(po,3));q.setIndex(ix)}
    else q=new THREE.RingGeometry(.01,(o===pond?15:LAKE.r+3)*1.16,64,26);
    const p=q.attributes.position,nn=new Float32Array(p.count*3),al=new Float32Array(p.count*4);for(let i=0;i<p.count;i++){nn[i*3+(nehir?1:2)]=1;const X=cx0+p.getX(i),Z=nehir?p.getZ(i):cz0-p.getY(i),d=wy-getH0(X,Z);al[i*4]=al[i*4+1]=al[i*4+2]=1;const k=clamp(d/1.5,0,1);al[i*4]=1.5-.5*k;al[i*4+1]=1.35-.35*k;al[i*4+2]=1.05-.05*k;al[i*4+3]=clamp(d/.5,0,1)*(.72+.28*k)}
    q.setAttribute('normal',new THREE.BufferAttribute(nn,3));q.setAttribute('color',new THREE.BufferAttribute(al,4));o.geometry=q;const u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){u[i*2]=p.getX(i)/4.2;u[i*2+1]=(o===W.river?p.getZ(i):p.getY(i))/4.2}q.setAttribute('uv',new THREE.BufferAttribute(u,2));
    if(!SU.L.includes(o.material)){const m=o.material;m.vertexColors=true;m.transparent=true;m.depthWrite=false;m.color.copy(C(0x2f6c80));m.roughness=.07;m.metalness=.25;m.opacity=.9;m.envMap=SU.env;m.envMapIntensity=.95;m.normalMap=mk();m.normalScale.set(.1,.1);if(m.map)m.map=null;m.needsUpdate=true;SU.L.push(m)}});}
function suUpd(dt){const g=clamp(Math.sin((SAVE.time/60-6)/12*Math.PI)*1.6+.25,.12,1);SU.L.forEach(m=>{m.normalMap.offset.y+=dt*.035;m.normalMap.offset.x+=dt*.012;m.envMapIntensity=.95*g})}
/* ---- lambaların yere düşen ışığı ---- */
let ISK=null;
function isikHavuz(L){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(255,190,100,.85)');q.addColorStop(.4,'rgba(255,170,80,.34)');q.addColorStop(1,'rgba(255,150,60,0)');x.fillStyle=q;x.fillRect(0,0,64,64);const g=new THREE.PlaneGeometry(9,9);g.rotateX(-Math.PI/2);ISK=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),L.length);const M=new THREE.Matrix4();L.forEach(([a,b],i)=>{M.makeTranslation(a,.14,b);ISK.setMatrixAt(i,M)});ISK.frustumCulled=false;ISK.renderOrder=2;scene.add(ISK)}
/* ---- kamyonet tekerleri ---- */
let KTK=[];
buildTruck=function(){const g=new THREE.Group();const k=MD('kamyonet',{s:.95,ry:Math.PI/2,merkez:0});g.add(k);KTK=['e1','e2','e3','e4'].map(n=>k.userData.kemik(n)).filter(Boolean);return g};
{const _t=tekerDon;tekerDon=function(v,dt){if(v&&vmode==='truck')KTK.forEach(b=>b.rotateX(v*dt/.36));else _t(v,dt)}}
MDUNYA.push('oyuncu','oyuncu_mont','hasan','ayse','kemal','mehmet','zeynep','cirak','elif','riza','deniz','can','ev_a','ev_b','ev_c','ev_d','dukkan','cit','silo','maden','kamyonet','minibus','sedan','lamba2','tab_kasaba','tab_kopru','tab_agil','tab_ari','cam1','cam2','mese','kavak','okul','kahve','saglik','kovan','mantar','bogurtlen','kusburnu','ot');

function kameraIt(ex,ey,ez,A,ty){for(let n=0;n<10;n++){let ic=false;for(const c of W.col)if(c.hw>1.9&&c.hd>1.9&&Math.abs(ex-c.x)<c.hw+.5&&Math.abs(ez-c.z)<c.hd+.5&&ey<(c.ust||6.4)){ic=true;break}if(!ic)break;ex+=(A.x-ex)*.16;ez+=(A.z-ez)*.16;ey+=(ty-ey)*.1}return[ex,ey,ez]}

function agilMat(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),R=mkRand(91);x.fillStyle='#a08558';x.fillRect(0,0,256,256);for(let i=0;i<40;i++){const a=R()*256,b=R()*256,r=14+R()*40,k=R()>.5?'190,164,112':'112,84,50';[[0,0],[256,0],[-256,0],[0,256],[0,-256]].forEach(([u,v])=>{const q=x.createRadialGradient(a+u,b+v,0,a+u,b+v,r);q.addColorStop(0,'rgba('+k+',.34)');q.addColorStop(1,'rgba('+k+',0)');x.fillStyle=q;x.fillRect(0,0,256,256)})}
  for(let i=0;i<1100;i++){const a=R()*256,b=R()*256,t=R()*3.14,l=3+R()*9;x.strokeStyle=R()>.4?'rgba(222,196,128,.55)':'rgba(92,68,40,.4)';x.lineWidth=.8+R();x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(t)*l,b+Math.sin(t)*l);x.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,4.6);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,roughness:1})}
