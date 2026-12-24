import{NodeIO}from'@gltf-transform/core';import{ALL_EXTENSIONS}from'@gltf-transform/extensions';import{dedup,prune,weld,simplify,flatten,join,textureCompress,quantize,palette,resample,unpartition,getTextureColorSpace}from'@gltf-transform/functions';import{MeshoptSimplifier}from'meshoptimizer';import sharp from'sharp';import fs from'fs';
await MeshoptSimplifier.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
// [üçgen, doku kenarı, klipler]
const B={tavuk:[1300,256,'Bekleme,Yürüme,Gagalama'],inek:[2600,512,'Bekleme,Yürüme,Otlama'],ordek:[1300,256,'Bekleme,Yürüme,Gagalama'],at:[6500,512,'Bekleme,Yürüme,Dörtnala,Otlama'],kopek:[3500,512,'Bekleme,Yürüme,Dörtnala'],koyun:[2800,256,'Bekleme,Yürüme,Otlama'],keci:[2600,256,'Bekleme,Yürüme,Otlama'],geyik:[2600,256,'Bekleme,Yürüme,Dörtnala'],tavsan:[1200,256,''],balik_a:[700,256,''],balik_b:[700,256,''],
traktor:[1917,512,''],sandal:[1870,512,''],kuyu:[3000,512,''],firin:[1777,512,''],ambar:[6000,1024,''],ev:[9000,1024,''],cesme:[3500,512,''],vagon:[3500,512,''],bank:[1800,256,''],fici:[900,256,''],kasa:[900,256,''],kova:[900,256,''],fener:[1500,256,''],
koltuk:[3000,512,''],masa:[4500,512,''],kitaplik:[3000,512,''],yatak2:[5000,512,''],yatak1:[2500,512,''],bitki:[4000,512,''],tablo:[600,512,''],dolap:[3000,512,''],radyo:[1200,256,''],soba:[2500,512,''],piyano:[4000,512,''],satranc:[4000,256,''],kupa:[3000,512,''],ocak:[1500,512,''],lavabo:[3000,512,''],buzdolabi:[1200,256,''],
bicer:[9000,256,''],kopru:[9000,256,''],iskele:[3000,256,''],tezgah:[7000,256,''],fiskiye:[700,128,''],elma:[3500,256,''],zeytin:[3500,256,''],uzum:[3000,256,''],elma_m:[4500,256,''],zeytin_m:[4500,256,''],uzum_m:[5000,256,''],lamba:[700,128,''],akvaryum:[1800,256,''],hali:[300,256,''],pulluk:[1400,128,''],romork:[3000,256,''],kumes:[2200,256,''],degirmen:[4500,256,''],sukulesi:[3500,256,''],yemlik:[1000,256,'']};
const sec=process.argv[2]?process.argv[2].split(','):Object.keys(B);fs.mkdirSync('son',{recursive:true});let top=0;
for(const a of sec){const[b,tx,kl]=B[a],K=kl.split(',').filter(Boolean);const d=await io.read(`ham/${a}.glb`),R=d.getRoot();
 for(const m of R.listMaterials()){m.setNormalTexture(null).setMetallicRoughnessTexture(null).setOcclusionTexture(null).setMetallicFactor(Math.min(.12,m.getMetallicFactor()));if(m.getRoughnessFactor()<.35)m.setRoughnessFactor(.35);if(m.getEmissiveTexture()){m.setEmissiveTexture(null).setEmissiveFactor([0,0,0])}for(const e of m.listExtensions())if(!/texture_transform/.test(e.extensionName)){if(/unlit/.test(e.extensionName))m.setRoughnessFactor(.85);if(/emissive_strength/.test(e.extensionName)){}m.setExtension(e.extensionName,null)}}
 const ani=K.length>0,donen=['bicer','fiskiye','traktor','degirmen'].includes(a);
 for(const c of R.listAnimations())if(!ani||!K.includes(c.getName()))c.dispose();
 if(!ani&&!donen){ // duruş hâlinde sabitle: iskelet bağı bırakılır
  for(const n of R.listNodes())if(n.getSkin()){n.setSkin(null);for(const p of n.getMesh().listPrimitives())for(const s of['JOINTS_0','WEIGHTS_0'])p.setAttribute(s,null)}for(const s of R.listSkins())s.dispose()}
 for(const m of R.listMeshes())for(const p of m.listPrimitives())for(const s of p.listSemantics())if(/TANGENT|TEXCOORD_[1-9]|COLOR_[1-9]|^_/.test(s))p.setAttribute(s,null);
 const say=()=>{let t=0;for(const m of R.listMeshes())for(const p of m.listPrimitives())t+=(p.getIndices()?.getCount()||p.getAttribute('POSITION').getCount())/3;return t|0},t0=say();
 await d.transform(prune({keepAttributes:false}),dedup());if(!ani&&!donen)await d.transform(flatten(),palette({min:3,blockSize:8}),join());else await d.transform(palette({min:3,blockSize:8}));
 await d.transform(weld());
 // yaprak kartlarını sadeleştirme (delik deşik olur), yalnız gövde ve meyve
 for(const e of[.001,.004,.012,.03,.08,.2]){const t=say();if(t<=b*1.08)break;let kart=0;const sak=new Map();for(const m of R.listMeshes())for(const p of m.listPrimitives())if(p.getMaterial()?.getAlphaMode()==='MASK'&&/Yaprak/.test(p.getMaterial().getName())){kart+=p.getIndices().getCount()/3;sak.set(p,p.getIndices().clone());}
  const f={simplifier:MeshoptSimplifier,ratio:Math.max(.02,(b-kart)/(t-kart)),error:e,lockBorder:false};const eski=new Map();for(const[p,i]of sak){const q={};for(const s of p.listSemantics())q[s]=p.getAttribute(s).clone();eski.set(p,q)}
  await d.transform(simplify(f));for(const[p,i]of sak){p.setIndices(i);for(const s in eski.get(p))p.setAttribute(s,eski.get(p)[s])}}
 for(const t of R.listTextures()){const s=t.getSize();if(s&&s[0]<=80&&s[1]<=80)continue}
 await d.transform(prune({keepAttributes:false}),textureCompress({encoder:sharp,targetFormat:'webp',resize:[tx,tx],quality:80}));
 if(ani)await d.transform(resample({tolerance:2e-3}));
 await d.transform(quantize({quantizePosition:14,quantizeNormal:8,quantizeTexcoord:12,quantizeWeight:8}),prune({keepAttributes:false}),unpartition());
 const u=await io.writeBinary(d);fs.writeFileSync(`son/${a}.glb`,u);top+=u.length;let ab=0;for(const c of R.listAnimations())for(const s of c.listSamplers())ab+=(s.getInput().getArray().byteLength+s.getOutput().getArray().byteLength);
 console.log(a,t0,'→',say(),(u.length>>10)+'KB',R.listMaterials().length+' mlz',R.listTextures().map(t=>(t.getImage().length>>10)+'k').join('/'),'anim',ab>>10,R.listExtensionsUsed().map(e=>e.extensionName.slice(4,24)).join(' '))}
console.log('TOPLAM',(top/1048576).toFixed(2),'MB');
