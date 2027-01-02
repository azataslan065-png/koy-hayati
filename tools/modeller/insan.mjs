import{NodeIO}from'@gltf-transform/core';import{ALL_EXTENSIONS}from'@gltf-transform/extensions';import{prune,weld,simplify,quantize,resample,dedup,unpartition,joinPrimitives}from'@gltf-transform/functions';import{MeshoptSimplifier}from'meshoptimizer';import sharp from'sharp';import fs from'fs';
await MeshoptSimplifier.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const OY=n=>n.startsWith('oyuncu'),sec=process.argv[2].split(',');
const YER={Cilt:[0,0,512,512],Ust_Giysi:[512,0,512,512],Alt_Giysi:[0,512,256,256],Sac:[256,512,256,256],Ayakkabi:[512,512,128,128],Goz:[640,512,128,128],Kil:[784,528,32,32]};
// ada dışındaki siyah alanı kenar rengiyle doldur (yoksa dikişler siyah görünür)
function doldur(D,w,h){const L=[{w,h,c:new Float32Array(w*h*3),a:new Float32Array(w*h)}];const dol=i=>D[i*4]+D[i*4+1]+D[i*4+2]>26;for(let i=0;i<w*h;i++){const X=i%w,Y=i/w|0;if(dol(i)&&[[-3,0],[3,0],[0,-3],[0,3]].every(([a,b])=>{const u=X+a,v=Y+b;return u<0||v<0||u>=w||v>=h||dol(v*w+u)})){L[0].a[i]=1;for(let e=0;e<3;e++)L[0].c[i*3+e]=D[i*4+e]}}
 while(L[L.length-1].w>1){const p=L[L.length-1],W=Math.max(1,p.w>>1),H=Math.max(1,p.h>>1),q={w:W,h:H,c:new Float32Array(W*H*3),a:new Float32Array(W*H)};for(let y=0;y<H;y++)for(let x=0;x<W;x++){let t=0;const k=y*W+x;for(const[u,v]of[[0,0],[1,0],[0,1],[1,1]]){const j=Math.min(p.h-1,y*2+v)*p.w+Math.min(p.w-1,x*2+u);if(p.a[j]){t++;for(let e=0;e<3;e++)q.c[k*3+e]+=p.c[j*3+e]}}if(t){q.a[k]=1;for(let e=0;e<3;e++)q.c[k*3+e]/=t}}L.push(q)}
 for(let l=L.length-2;l>=0;l--){const p=L[l],q=L[l+1];for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++){const k=y*p.w+x;if(!p.a[k]){const j=Math.min(q.h-1,y>>1)*q.w+Math.min(q.w-1,x>>1);p.a[k]=1;for(let e=0;e<3;e++)p.c[k*3+e]=q.c[j*3+e]}}}
 for(let i=0;i<w*h;i++)for(let e=0;e<3;e++)D[i*4+e]=L[0].c[i*3+e]}
for(const a of sec){const d=await io.read(`ham/${a}.glb`),R=d.getRoot(),buf=R.listBuffers()[0];
 // parmak, çene, göz kemikleri: bekleme pozunda sabit
 const sab=/^(index|middle|ring|pinky|thumb|jaw|eye|head_leaf|ball_leaf)/;
 for(const c of R.listAnimations())for(const ch of c.listChannels()){const n=ch.getTargetNode(),p=ch.getTargetPath(),ad=n.getName();
  if(sab.test(ad)&&c.getName()==='Idle'&&p==='rotation'){const q=Array.from(ch.getSampler().getOutput().getArray().slice(0,4)),r=n.getRotation(),k=/^(index|middle|ring|pinky|thumb)/.test(ad)?.42:1,dt=q.reduce((t,v,i)=>t+v*r[i],0)<0?-1:1,m=r.map((v,i)=>v*(1-k)+q[i]*dt*k),L=Math.hypot(...m);n.setRotation(m.map(v=>v/L))};
  if(sab.test(ad)||p==='scale'||(p==='translation'&&!/^(root|pelvis)$/.test(ad))){const s=ch.getSampler();ch.dispose();s.dispose()}}
 if(a!=='oyuncu')for(const c of R.listAnimations())c.dispose();
 const comp=[],par={};
 for(const n of R.listNodes()){const m=n.getMesh();if(!m)continue;const p=m.listPrimitives()[0],mat=p.getMaterial(),ad=mat.getName();if(!YER[ad]){n.dispose();m.dispose();continue}
  const P=p.getAttribute('POSITION'),I=p.getIndices();
  const ele=(w,adim,yuv)=>{};
  if(ad==='Sac'){ // kart kart: seyrelt, genişlet, boğum azalt
   const ix=I.getArray(),N=P.getCount(),pa=P.getArray();let seg=1;{let k=0;while(ix[k*6]===k*2&&ix[k*6+2]===k*2+2)k++;seg=k}
   const V=(seg+1)*2,K=N/V|0,hedef=seg>6?230:seg>3?330:430,atla=Math.max(1,Math.round(K/hedef)),sat=seg>6?[0,2,4,7,10,seg]:seg>3?[0,2,seg]:[0,seg],ge=Math.pow(atla,.5)*(seg>6?1.15:1.25),y=[];
   for(let k=0;k<K;k+=atla){const o=k*V;for(const s of sat){const i=(o+s*2)*3,j=i+3;for(let e=0;e<3;e++){const c=(pa[i+e]+pa[j+e])/2;pa[i+e]=c+(pa[i+e]-c)*ge;pa[j+e]=c+(pa[j+e]-c)*ge}}for(let s=1;s<sat.length;s++){const u=o+sat[s-1]*2,v=o+sat[s]*2;y.push(u,u+1,v,u+1,v+1,v)}}
   I.setArray(new Uint32Array(y))}
  if(ad==='Kil'){const N=P.getCount(),pa=P.getArray(),K=N/5|0,y=[];const ys=[];for(let k=0;k<K;k++)ys.push(pa[k*15+1]);let mx=-9;for(const v of ys)if(v>mx)mx=v;const kas=k=>ys[k]>mx-.05;const sk=[],br=[];for(let k=0;k<K;k++)(kas(k)?br:sk).push(k);
   const koy=(L,hedef,g)=>{const st=Math.max(1,Math.round(L.length/hedef));for(let q=0;q<L.length;q+=st){const o=L[q]*5;for(const s of[0,2]){const i=(o+s)*3,j=i+3;for(let e=0;e<3;e++){const c=(pa[i+e]+pa[j+e])/2;pa[i+e]=c+(pa[i+e]-c)*g;pa[j+e]=c+(pa[j+e]-c)*g}}y.push(o,o+1,o+4)}};
   koy(br,420,4);if(!OY(a)&&a!=='kemal')koy(sk,520,a==='mehmet'?9:a==='hasan'||a==='riza'?8:6);I.setArray(new Uint32Array(y))}
  // doku → atlas
  const[x,yy,w,h]=YER[ad],t=mat.getBaseColorTexture(),f=mat.getBaseColorFactor();let im;
  if(ad==='Kil'||!t){const c=f.slice(0,3).map(v=>Math.round(255*Math.pow(v,1/2.2)));im=await sharp({create:{width:w,height:h,channels:4,background:{r:c[0],g:c[1],b:c[2],alpha:1}}}).png().toBuffer()}
  else{let ham=await sharp(t.getImage()).ensureAlpha().raw().toBuffer({resolveWithObject:true});if(ad!=='Sac'&&ad!=='Goz')doldur(ham.data,ham.info.width,ham.info.height);const{data,info}=await sharp(ham.data,{raw:ham.info}).resize(w,h,{fit:'fill'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});const g=f.slice(0,3).map(v=>Math.pow(v,1/2.2));for(let i=0;i<data.length;i+=4){for(let e=0;e<3;e++)data[i+e]*=g[e];if(ad!=='Sac')data[i+3]=255}im=await sharp(data,{raw:info}).png().toBuffer()}
  comp.push({input:im,left:x,top:yy});
  const U=p.getAttribute('TEXCOORD_0'),u=U.getArray().slice();for(let i=0;i<u.length;i+=2){if(ad==='Kil'){u[i]=800/1024;u[i+1]=544/768}else{u[i]=(x+1+Math.min(1,Math.max(0,u[i]))*(w-2))/1024;u[i+1]=(yy+1+Math.min(1,Math.max(0,u[i+1]))*(h-2))/768}}p.setAttribute('TEXCOORD_0',U.clone().setArray(u));
  for(const s of p.listSemantics())if(!/^(POSITION|NORMAL|TEXCOORD_0|JOINTS_0|WEIGHTS_0)$/.test(s))p.setAttribute(s,null);
  par[ad]=p;p.setExtras({ad})}
 await d.transform(weld());const H=OY(a)?{Cilt:3800,Ust_Giysi:1300,Alt_Giysi:900,Ayakkabi:420,Goz:160}:{Cilt:2500,Ust_Giysi:820,Alt_Giysi:520,Ayakkabi:260,Goz:120};
 const{simplifyPrimitive}=await import('@gltf-transform/functions');
 for(const ad in H)if(par[ad]){for(const e of[.002,.006,.02,.06]){const t=par[ad].getIndices().getCount()/3;if(t<=H[ad]*1.06)break;simplifyPrimitive(par[ad],{simplifier:MeshoptSimplifier,ratio:H[ad]/t,error:e,lockBorder:ad==='Ust_Giysi'||ad==='Alt_Giysi'})}}
 const say=Object.fromEntries(Object.entries(par).map(([k,p])=>[k,p.getIndices().getCount()/3|0]));
 const ol=OY(a)?1:.75;const at=await sharp({create:{width:1024,height:768,channels:4,background:{r:60,g:45,b:38,alpha:1}}}).composite(comp.map(c=>({...c,blend:'over'}))).png().toBuffer();
 // saç saydamlığı atlasın alfa kanalına
 const sc=comp.find(c=>c.left===256&&c.top===512);let son=at;if(sc){const A=await sharp(at).ensureAlpha().raw().toBuffer({resolveWithObject:true}),S=await sharp(sc.input).raw().toBuffer();for(let y=0;y<256;y++)for(let x=0;x<256;x++){A.data[((512+y)*1024+256+x)*4+3]=S[(y*256+x)*4+3]}son=await sharp(A.data,{raw:A.info}).png().toBuffer()}
 const im=await sharp(son).resize(1024*ol,768*ol).webp({quality:82,alphaQuality:80}).toBuffer();
 const T=d.createTexture('doku').setImage(im).setMimeType('image/webp');const mk=n=>d.createMaterial(n).setBaseColorTexture(T).setRoughnessFactor(n==='Ust'?.84:n==='Alt'?.86:.82).setMetallicFactor(0).setAlphaMode('MASK').setAlphaCutoff(.45).setDoubleSided(true);
 const M=mk('Insan');const{EXTTextureWebP}=await import('@gltf-transform/extensions');d.createExtension(EXTTextureWebP).setRequired(true);
 // birleştir: oyuncuda üst ve alt ayrı (boyanır)
 const nod=R.listNodes().filter(n=>n.getMesh()),ilk=nod[0],gr=OY(a)?[['Cilt','Ayakkabi','Goz','Sac','Kil'],['Ust_Giysi'],['Alt_Giysi']]:[Object.keys(YER)];const sk=ilk.getSkin(),pr=ilk.getParentNode();
 const yeni=[];gr.forEach((g,i)=>{const ps=g.map(k=>par[k]).filter(Boolean);ps.forEach(p=>p.setMaterial(null));const q=ps.length>1?joinPrimitives(ps):ps[0].clone();q.setMaterial(i?mk(i===1?'Ust':'Alt'):M);const me=d.createMesh('m'+i).addPrimitive(q),n=d.createNode('govde'+i).setMesh(me).setSkin(sk);yeni.push(n)});
 for(const n of nod)n.dispose();const sc0=R.listScenes()[0];for(const n of yeni)(pr||sc0).addChild(n);
 await d.transform(resample({tolerance:3e-3}),dedup(),prune({keepAttributes:false,keepLeaves:true}),quantize({quantizePosition:14,quantizeNormal:8,quantizeTexcoord:12,quantizeWeight:8}),unpartition());
 const o=await io.writeBinary(d);fs.writeFileSync(`son/${a}.glb`,o);let ab=0;for(const c of R.listAnimations())for(const s of c.listSamplers())ab+=s.getInput().getArray().byteLength+s.getOutput().getArray().byteLength;
 console.log(a,JSON.stringify(say),(o.length>>10)+'KB doku',im.length>>10,'anim',ab>>10,R.listAnimations().map(c=>c.getName()).join())}
