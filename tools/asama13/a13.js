/* ---------- AŞAMA 13: ekim yardımcısı, rehber, dostluk, köy, hava olayları, arıcılık, toplayıcılık, kıyafet ---------- */
['koy','dost','hed','tp','kv'].forEach(k=>{if(!SAVE[k]||typeof SAVE[k]!=='object')SAVE[k]={}});
if(SET.afet==null)SET.afet=1;if(SET.muz==null)SET.muz=60;
const hasK=k=>!!SAVE.koy[k];
const el=(t,c,h)=>{const d=document.createElement(t);if(c)d.style.cssText=c;if(h!=null)d.innerHTML=h;return d};
const parala=(f,is)=>{if(SAVE.money<f){toast('Paran yetmiyor',1400);return false}SAVE.money-=f;is();SND.ok();hudDirty=true;checkQuests();return true};
/* ---- ekim yardımcısı Zeynep: elindeki fazla tohumu boş toprağa eker ---- */
const EKF=1800,EKM=12;let EKI=null,EKD='';
const ekRez=()=>SAVE.upg.ekrez||0,ekSur=()=>SAVE.upg.eksur!==2,ekDur=()=>!!SAVE.upg.ekdur;
function ekTohum(T){ // bu kareye şimdi ekilebilecek, ayrılan miktarın üstünde kalan tohum
  let b='',bp=-1;for(const k of CKEYS){const n=inv('seed_'+k)-ekRez();if(n<1||!seasonOK(k,T))continue;const p=n+(T.f.gh&&CROPS[k].se[SAVE.season]!==1?1000:0);if(p>bp){bp=p;b=k}}return b}
function ekIs(E){let bt=null,bd=1e9,bk='',ts=0;const ta=CKEYS.some(k=>inv('seed_'+k)>ekRez());
  if(!ta){EKD='Ekecek fazla tohum yok';return null}
  for(const s of[1,0]){if(s===0&&!ekSur())break;for(const T of W.tiles){if(T.f.locked||T.s!==s||T.crop||(s===0&&(T.st||(SAVE.season===3&&!T.f.gh))))continue;ts++;if(!ekTohum(T))continue;const d=Math.hypot(T.x-E.x,T.z-E.z);if(d<bd){bd=d;bt=T;bk=s?'e':'s'}}if(bt)break}
  EKD=bt?'':ts?'Elindeki tohumların mevsimi değil, bekliyor':'Ekecek boş kare yok';return bt?[bt,bk]:null}
function ekiTick(dt){
  if(!SAVE.upg.ekici){if(EKI)EKI.I.g.visible=false;return}
  if(!EKI){const I=koyluYap('zeynep',NGOR.zeynep),t=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex('Zeynep','rgba(20,32,44,.78)','#fff',256,44,24),transparent:true,depthTest:false}));t.scale.set(1.5,.26,1);t.position.y=2.15;t.renderOrder=10;I.g.add(t);scene.add(I.g);EKI={I,x:8,z:-19,t:null,w:0,tara:0,cur:'',v:0}}
  const E=EKI,g=E.I.g,h=SAVE.time/60,is=h>=6&&h<20;const hiz=(hasK('saglik')?1.4:1);let yur=false;
  const git=(x,z,y,s)=>{const dx=x-E.x,dz=z-E.z,d=Math.hypot(dx,dz);if(d<=y)return true;const k=Math.min(d,s*dt);E.x+=dx/d*k;E.z+=dz/d*k;E.yaw=Math.atan2(dx,dz);yur=true;return false};
  let gizli=false;
  if(E.w>0)E.w-=dt;
  else if(SAVE.ekRest){if(SAVE.money>=EKM)SAVE.ekRest=0;EKD='Maaşı ödenemedi, bugün dinleniyor';git(8,-19,.4,2)}
  else if(!is||ekDur()){if(!is)EKD='Evinde, sabah 06:00’da işbaşı';else EKD='Sen durdurdun';if(git(8,-19,.5,2.2)&&!is)gizli=true;E.t=null}
  else if(!E.t){E.tara-=dt;if(E.tara<=0){E.tara=.8;if(AMHOST()){const r=ekIs(E);if(r){E.t=r[0];E.k=r[1]}}}if(!E.t)git(8,-19,3,2)}
  else{const T=E.t;if(git(T.x,T.z,.75,3.4*hiz)){
      if(E.k==='s'&&T.s===0&&!T.st){T.s=1;T.w=WTH.r>.5?1:0;SAVE.cnt.plow++;SND3.cal('capa',T.x,T.z,.5);puff(T.x,.3,T.z,6,0x6a4a2a);refreshTile(T);E.k='e';E.w=.8/hiz}
      else if(E.k==='e'&&T.s===1&&!T.crop){const k=ekTohum(T);if(k){addInv('seed_'+k,-1);T.s=2;T.crop=k;T.age=0;SAVE.cnt.plant++;SAVE.cnt.ekici=(SAVE.cnt.ekici||0)+1;SND3.cal('ek',T.x,T.z,.5);puff(T.x,.25,T.z,4,0x7a5a3a);refreshTile(T);hudDirty=true;if(!inv('seed_'+SAVE.seedSel)){const o=CKEYS.find(q=>inv('seed_'+q)>0);if(o)SAVE.seedSel=o}}E.t=null;E.w=.75/hiz}
      else E.t=null}
    if(E.t&&(E.k==='e'?E.t.s!==1||E.t.crop:E.t.s!==0))E.t=null}
  g.visible=!gizli;const ad=E.w>0?'PickUp':yur?'Walk':'Idle';if(E.cur!==ad){const a=E.I.mixer.clipAction(E.I.clips[ad]);a.reset();a.timeScale=ad==='PickUp'?E.I.clips[ad].duration/.8:ad==='Walk'?1.6:1;a.fadeIn(.15).play();if(E.act)E.act.fadeOut(.15);E.act=a;E.cur=ad}
  g.position.set(E.x,getH(E.x,E.z),E.z);if(E.yaw!=null)g.rotation.y+=wrapA(E.yaw-g.rotation.y)*Math.min(1,dt*8);if(yakinMi(E.x,E.z,70)&&!gizli)E.I.mixer.update(dt)}
function drawEkici(L){const v=SAVE.upg.ekici,top=CKEYS.reduce((s,k)=>s+Math.max(0,inv('seed_'+k)-ekRez()),0);
  rowUI(L,'🌱 <b>Ekim yardımcısı Zeynep</b>',v?(EKD||'Ekiyor')+' · ekilebilir fazla tohum: '+top+' · bugüne kadar '+(SAVE.cnt.ekici||0)+' kare ekti':'Çantandaki fazla tohumu boş toprağa kendisi eker. Mevsimi olmayan tohuma dokunmaz. Günlük maaş ₺'+EKM+'.',
    v?mkBtn(ekDur()?'▶ Çalıştır':'⏸ Durdur',()=>{SAVE.upg.ekdur=ekDur()?0:1;hudDirty=true;openMarket('gel')}):mkBtn(fmt(EKF),()=>{parala(EKF,()=>{SAVE.upg.ekici=1;toast('Zeynep işe başladı!',2600)});openMarket('gel')},SAVE.money<EKF));
  if(v){rowUI(L,'↳ Boş toprağı kendisi sürsün','Kapalıysa yalnız sürülmüş boş kareye eker',mkBtn(ekSur()?'✓ Açık':'Kapalı',()=>{SAVE.upg.eksur=ekSur()?2:1;openMarket('gel')}));
    rowUI(L,'↳ Elimde kalsın','Her tohumdan bu kadarını sana bırakır',mkBtn(ekRez()+' adet',()=>{const S=[0,5,10,20];SAVE.upg.ekrez=S[(S.indexOf(ekRez())+1)%4];openMarket('gel')}))}}
/* ---- dostluk ---- */
const kalp=k=>Math.min(5,Math.floor((SAVE.dost[k]||0)/20));
const dostArt=(k,n)=>{const a=kalp(k);SAVE.dost[k]=clamp((SAVE.dost[k]||0)+n,0,100);const b=kalp(k);if(b>a){SND.ok();const o=DPERK[k]&&DPERK[k][b];setTimeout(()=>toast('❤️ '+NPCDEF[k].name+' ile dostluk '+b+'. seviye!'+(o?' '+o:''),4200),500);if(b===5)besKalp(k)}hudDirty=true};
const DPERK={hasan:{2:'Yapılar %10 ucuz.',4:'Her mevsim başı sandık gönderir.'},ayse:{2:'Çörek tarifi.',4:'Baklava tarifi.'},kemal:{2:'Tohumlar %15 ucuz.',4:'Satışlar +%5.'},mehmet:{2:'Yem %25 ucuz.',4:'Aç kalan hayvanlarını besler.'},elif:{3:'Ekinlerin gelişimini takip eder: gübre hediye.'},riza:{3:'Kahvehane geliri iki katı.'},deniz:{3:'Çalışanların maaşı yarıya indi.'},can:{3:'Ormandan sana yiyecek toplar.'}};
const DSEV={hasan:{c:['ekmek','tereyagi','bal','zeytin','corek'],b:['bugday','nohut','peynir','elma']},ayse:{c:['bal','cilek','yogurt','ot_cay','bog_recel'],b:['yumurta','sut','bugday','kusburnu']},kemal:{c:['aycicegi','kebap','baklava','uzum'],b:['misir','domates','tursu','mantar']},mehmet:{c:['keci_peynir','yun','corba','mantar_corba'],b:['peynir','sogan','patates','ekmek']},elif:{c:['elma','ot_cay','bog_recel','corek'],b:['uzum','cilek','ot']},riza:{c:['kusburnu_cay','ot_cay','baklava'],b:['ot','kusburnu','ekmek']},deniz:{c:['bal','salatalik','yogurt'],b:['havuc','elma','ot','marul']},can:{c:['bogurtlen','recel','bog_recel','baklava'],b:['elma','cilek','uzum','corek']}};
const indirim=k=>kalp(k)>=2;
const tohumF=p=>Math.max(1,Math.round(p*(indirim('kemal')?.85:1))),yemF=p=>Math.round(p*(indirim('mehmet')?.75:1)),yapiF=p=>Math.round(p*(indirim('hasan')?.9:1));
{const _f=festMul;festMul=()=>_f()*(kalp('kemal')>=4?1.05:1)}
function besKalp(k){const H={hasan:['gubre',20],ayse:['baklava',4],kemal:['seed_cilek',20],mehmet:['yem',40],elif:['gubre',10],riza:['ot_cay',5],deniz:['bal',5],can:['bogurtlen',10]}[k];if(!H)return;addInv(H[0],H[1]);SAVE.money+=300;setTimeout(()=>toast('🎁 '+NPCDEF[k].name+' sana en yakın dostuna verir gibi verdi: '+H[1]+' '+itemName(H[0])+' ve ₺300',5200),4800)}
const KAL=n=>'❤️'.repeat(n)+'<span style="opacity:.3">'+'♡'.repeat(5-n)+'</span>';
/* konuşma: mevsime, havaya, saate ve dostluğa göre */
const SOZ={
 hasan:{g:['Toprağı seven toprağa güler evladım.','Bu köyü dedelerimiz kurdu, biz büyüteceğiz.','Tarlayı boş bırakma, toprak küser.','Zeynep kızı işe alırsan fazla tohumların boşa durmaz.'],i:['İlkbahar geldi, havuç, marul, nohut tam zamanı.','Bu mevsimde gece ayazı olur, örtü bezini elinin altında tut.'],y:['Yaz sıcağında öğleden sonra bir daha sula.','Domates, biber güneşi sever.'],s:['Güz hasadı bereketlidir, ambarı doldur.','Mantar zamanı, ormana bir uğra.'],k:['Kışın toprak donar, sera bu yüzden kıymetli.','Soba başında oturmanın da vakti var.'],d:['Seni evladım gibi görüyorum artık.','Köyün anahtarı sende, hakkıyla taşırsın.']},
 ayse:{g:['Taze ekmek kokusu köyün sabahıdır.','Değirmen olursa ekmek daha bol çıkar.','Fırının ateşi hiç sönmez benim.','Balı olan evin misafiri eksik olmaz.'],i:['Kırlardan adaçayı topla, çayı pek güzel olur.'],y:['Böğürtlen toplarsan reçelini yapalım.','Bu sıcakta fırın başında durmak kolay mı!'],s:['Turşu kurma vakti geldi.','Salçanı şimdiden hazırla.'],k:['Kuşburnu çayı içini ısıtır, üşütme.','Kışın sıcak çorbadan iyisi yok.'],d:['Sofram sana her zaman açık yavrum.','Tarif defterimi bir tek sana gösterdim.']},
 kemal:{g:['Fiyatlar her gün değişir, akıllı satan kazanır.','Çok mal sürersen fiyat düşer, beklersen toparlar.','Pazar günleri %20 fazla veririm!','Çiğ satma, pişir de sat; kazancın artar.'],i:['İlk çilek en çok para edendir.'],y:['Ayçiçeği şehirde kapış kapış.'],s:['Kabak şimdi değerli, kaçırma.'],k:['Kışın tezgâh boş, serası olan kazanır.'],d:['Ortağım sayılırsın, sana pazarlık yok.','En iyi malı önce sana söylerim.']},
 mehmet:{g:['Hayvan yemlenmeden süt vermez.','Sevdiğin hayvan sana iki kat verir.','İnekler sabahları daha huzurlu.','Köpeğin varsa sürünün yarısı tamamdır.'],i:['Kuzu mevsimi, ağıl şenlenir.'],y:['Hayvanların suyunu sıcakta eksik etme.'],s:['Yün kırkmanın tam zamanı.'],k:['Yem stokla, kış uzun sürer.'],d:['Dağda bir sen varsın güvendiğim.','Sürüyü sana emanet ederim, gözüm arkada kalmaz.']},
 elif:{g:['Çocuklar tarlanı gezmek istiyor, izin verir misin?','Okulun bahçesine bir de ağaç dikelim.','Okuyan çiftçi daha bol hasat alır.'],i:['Baharı çocuklarla karşıladık.'],y:['Yaz tatilinde okulda tohum dersi yapacağım.'],s:['Yeni ders yılı başladı!'],k:['Sobayı yaktık, sınıf sıcacık.'],d:['Köye geldiğime seni tanıyınca sevindim.']},
 riza:{g:['Çayım tavşan kanı, buyur otur.','Köyün haberini en önce ben duyarım.','Akşam olunca herkes burada toplanır.'],i:['Çardağın asması yeşerdi.'],y:['Gölgede bir çay, başka şey istemem.'],s:['Hasat konuşulur, tavla atılır.'],k:['Soba kenarı dolu, sıkışıver.'],d:['Senin çayından para almam ben.']},
 deniz:{g:['Güneşin altında şapkasız çalışma.','Su içmeyi unutma.','Köyün havası ilaç gibi.'],i:['Polen çok, hapşıran hapşırana.'],y:['Öğle sıcağında biraz dinlen.'],s:['Kuşburnu topla, kışa iyi gelir.'],k:['Kalın giyin, mont aldın mı?'],d:['Ekibin sapasağlam, sayende.']},
 can:{g:['Traktöre bineyim mi?','Gölde koca bir balık gördüm!','Büyüyünce senin gibi çiftçi olacağım.'],i:['Uçurtma yaptım!'],y:['Gölete taş sektirdim, tam beş kere!'],s:['Ormanda mantar saydım, kırk iki tane!'],k:['Kardan adam yapalım mı?'],d:['Sen benim en iyi arkadaşımsın!']}};
function npcSoz(k){const s=SOZ[k],L=[];if(!s)return'';const c='iysk'[SAVE.season];L.push(...s.g,...(s[c]||[]),...(s[c]||[]));if(kalp(k)>=3)L.push(...s.d,...s.d);if(WTH.type==='rain'&&WTH.r>.4)L.push('Yağmur bereket, bugün sulamaya gerek yok.','Yağmur bereket, bugün sulamaya gerek yok.');if(SAVE.olay2&&OLAY[SAVE.olay2])L.unshift(...Array(4).fill('Duydun mu, yarın '+OLAY[SAVE.olay2].n.toLocaleLowerCase('tr')+' bekleniyor. '+OLAY[SAVE.olay2].o));
  return L[Math.floor(Math.random()*L.length)]}
const hediyeler=()=>[...SELLK(),'gubre'].filter(k=>inv(k)>0);
const hedDeger=(k,i)=>{const d=DSEV[k]||{c:[],b:[]};return d.c.includes(i)?20:d.b.includes(i)?12:i==='gubre'?4:6};
openTalk=function(n,mod){
  ensureTalk();if(!PAUSED)pauseFor('talk');const d=n.d,k=n.k,q=nqNext(k);
  if(SAVE.kv[k]!==SAVE.day){SAVE.kv[k]=SAVE.day;dostArt(k,2)}
  $('tname').innerHTML=d.name+' <span style="font-size:13px;letter-spacing:1px">'+KAL(kalp(k))+'</span>';$('trole').textContent=d.role+(DPERK[k]?' · '+Object.keys(DPERK[k]).map(h=>(kalp(k)>=h?'✓ ':h+'♥ ')+DPERK[k][h]).join('  '):'');
  const h=SAVE.time/60,greet=h<11?'Günaydın':h<18?'Merhaba':'İyi akşamlar',tq=$('tq'),tb=$('tbtn');tb.innerHTML='';tq.style.display='none';tq.innerHTML='';
  const kap=mkBtn('Kapat',()=>closeOverlay('talk'));kap.style.background='#3a4a5a';kap.style.color='#fff';$('talk').style.display='flex';
  if(mod==='hed'){const L=hediyeler();$('ttxt').textContent=L.length?'Ne vermek istersin? (Günde bir hediye)':'Çantanda verecek bir şey yok.';
    if(L.length){tq.style.display='block';const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;max-height:38vh;overflow:auto');L.forEach(i=>{const b=el('button','background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:10px;color:#fff;padding:8px 4px;font-size:12px;line-height:1.3',`<span style="font-size:20px">${CROPS[i]?CROPS[i].ic:PRODS[i]?PRODS[i].ic:'🎁'}</span><br>${itemName(i)}<br>×${inv(i)}`);b.onclick=()=>{const v=hedDeger(k,i);addInv(i,-1);SAVE.hed[k]=SAVE.day;SAVE.cnt.hediye=(SAVE.cnt.hediye||0)+1;dostArt(k,v);SND.ok();checkQuests();openTalk(n,'son:'+(v>=20?'Buna bayılırım! Ne kadar incesin, hiç unutmam.':v>=12?'Çok güzel, tam da lazımdı. Eline sağlık.':'Zahmet etmişsin, teşekkür ederim.')+' (+'+v+')')};g.appendChild(b)});tq.appendChild(g)}
    const g2=mkBtn('← Geri',()=>openTalk(n));tb.appendChild(g2);tb.appendChild(kap);return}
  let txt=mod&&mod.startsWith('son:')?mod.slice(4):greet+'! '+npcSoz(k);
  if(SAVE.hed[k]!==SAVE.day){const b=mkBtn('🎁 Hediye ver',()=>openTalk(n,'hed'));b.style.background='#b8456a';b.style.color='#fff';tb.appendChild(b)}
  if(REH.on&&k==='hasan'&&REH.adim()===0){tb.innerHTML='';txt='Hoş geldin evladım! Ben köyün muhtarı Hasan. Bu çiftlik artık senin. İlk gününde sana işi öğreteyim: toprağı sür, tohumu ek, sula, sonra da pazarda sat. Hazırsan başlayalım!';tb.appendChild(mkBtn('Başlayalım',()=>{REH.ilerle();closeOverlay('talk')}));$('ttxt').textContent=txt;return}
  if(q){const s=nqs(q.id);tq.style.display='block';const pr=nqProg(q);
    if(s.st===0){tq.innerHTML='<b>📜 '+q.n+'</b><br>'+q.txt+'<br><small>Ödül: '+fmt(q.rw.m)+' · dostluk +6</small>';tb.appendChild(mkBtn('Kabul Et',()=>{SAVE.nq[q.id]={st:1,s:q.type==='count'?(SAVE.cnt[q.key]||0):0};SND.ok();toast('Görev: '+q.n,2500);hudDirty=true;openTalk(n,'son:Sağ ol, sana güveniyorum.')}))}
    else{tq.innerHTML='<b>📜 '+q.n+'</b> · '+pr+'/'+q.cnt+'<br>'+q.txt;
      if(pr>=q.cnt)tb.appendChild(mkBtn('Teslim Et',()=>{if(q.type==='give')addInv(q.item,-q.cnt);SAVE.nq[q.id]={st:2};giveRW(q);dostArt(k,6);SND.ok();SND.coin();toast('Görev tamam: '+q.n+' +'+fmt(q.rw.m),3200);say('Görev tamam!',1.1);hudDirty=true;checkQuests();openTalk(n,'son:'+q.fin)}))}
  }
  $('ttxt').textContent=txt;tb.appendChild(kap)};
/* ---- yeni ürünler ve tarifler ---- */
Object.assign(PRODS,{bal:{n:'Bal',ic:'🍯',sell:120},mantar:{n:'Kanlıca Mantarı',ic:'🍄',sell:42},bogurtlen:{n:'Böğürtlen',ic:'🫐',sell:34},ot:{n:'Adaçayı',ic:'🌿',sell:28},kusburnu:{n:'Kuşburnu',ic:'🌹',sell:38},
  corek:{n:'Çörek',ic:'🥐',sell:150},baklava:{n:'Baklava',ic:'🍮',sell:420},mantar_corba:{n:'Mantar Çorbası',ic:'🍲',sell:190},bog_recel:{n:'Böğürtlen Reçeli',ic:'🍓',sell:205},ot_cay:{n:'Adaçayı Çayı',ic:'🍵',sell:96},kusburnu_cay:{n:'Kuşburnu Çayı',ic:'🫖',sell:130},ball_ekmek:{n:'Ballı Ekmek',ic:'🍯',sell:235}});
const TARIF13=[{id:'corek',n:'Çörek',ic:'🥐',need:{bugday:2,yumurta:1,sut:1},out:1,xp:6,sart:()=>kalp('ayse')>=2,sy:'Ayşe Teyze ile 2 kalp dostluk'},{id:'baklava',n:'Baklava',ic:'🍮',need:{bugday:4,tereyagi:1,bal:1},out:1,xp:12,sart:()=>kalp('ayse')>=4,sy:'Ayşe Teyze ile 4 kalp dostluk'},
  {id:'ball_ekmek',n:'Ballı Ekmek',ic:'🍯',need:{ekmek:1,bal:1},out:1,xp:6},{id:'mantar_corba',n:'Mantar Çorbası',ic:'🍲',need:{mantar:3,sut:1},out:1,xp:6},{id:'bog_recel',n:'Böğürtlen Reçeli',ic:'🍓',need:{bogurtlen:4},out:1,xp:6},{id:'ot_cay',n:'Adaçayı Çayı',ic:'🍵',need:{ot:2},out:1,xp:3},{id:'kusburnu_cay',n:'Kuşburnu Çayı',ic:'🫖',need:{kusburnu:2},out:1,xp:4}];
RECIPES.push(...TARIF13);
const DOGAL=['bal','mantar','bogurtlen','ot','kusburnu'];
/* ---- arıcılık ---- */
const ARI={x:3.6,z:44,o:[],p:null};
const kovF=()=>400+(SAVE.upg.kovan||0)*250;
function ariKur(){const n=SAVE.upg.kovan||0;while(ARI.o.length<n){const i=ARI.o.length,x=ARI.x-3+(i%3)*2.6,z=ARI.z+(i/3|0)*2.4;const g=koyM('kovan',x,z,{s:1.15,ry:Math.PI+(i%2?.12:-.1)});addCol(x,z,.4,.4);ARI.o.push({g,x,z})}
  if(n&&!ARI.tab){ARI.tab=koyM('tab_ari',ARI.x-5.2,ARI.z-.6,{s:1,ry:Math.PI-.2});const N=40,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));ARI.p=new THREE.Points(g,new THREE.PointsMaterial({color:C(0x3a2a08),size:.055,transparent:true,opacity:.95}));ARI.p.frustumCulled=false;scene.add(ARI.p)}}
function ariUpd(dt){if(!ARI.p)return;const gun=SAVE.time>400&&SAVE.time<1130&&SAVE.season!==3&&WTH.r<.4,y=yakinMi(ARI.x,ARI.z,45);ARI.p.visible=gun&&y;if(!ARI.p.visible)return;const a=ARI.p.geometry.attributes.position,t=performance.now()/1000,n=ARI.o.length;for(let i=0;i<40;i++){const k=ARI.o[i%n],u=t*(1.1+(i%7)*.21)+i*2.1,r=.35+((i*37)%10)*.13;a.setXYZ(i,k.x+Math.cos(u)*r+Math.sin(u*3.1)*.12,.75+Math.sin(u*1.7+i)*.4+((i*13)%7)*.07,k.z-.3+Math.sin(u)*r)}a.needsUpdate=true}
function ariTopla(){const b=SAVE.bal||0;if(!b){toast(SAVE.season===3?'Arılar kışın uyur, ilkbaharda bal verir':'Bal henüz dolmadı, yarın bak',2000);return}if(giy().s!=='bone'&&Math.random()<.35){toast('🐝 Arı soktu! Arıcı şapkası takarsan sokmaz. +'+b+' bal',3000);P.busy=.9}else toast('🍯 +'+b+' bal',2000);addInv('bal',b);SAVE.cnt.bal=(SAVE.cnt.bal||0)+b;SAVE.bal=0;addXP(3*b);SND.harvest();P.busy=Math.max(P.busy,.6);hudDirty=true;checkQuests()}
/* ---- toplayıcılık: ormanın kıyısında mevsimlik ---- */
const TOP={L:[],o:{}},TMEV=[['ot','mantar'],['bogurtlen','ot'],['mantar','bogurtlen'],['kusburnu']],TBOY={mantar:1.5,bogurtlen:1,kusburnu:1,ot:1.15};
function topKur(){const A=ORM.L.filter(t=>{const d=Math.hypot(t[0],t[2]-10);return d>66&&d<104&&t[1]<9&&t[1]>-.1&&Math.abs(t[0]-RIV(t[2]))>14}).sort((a,b)=>a[5]-b[5]);const n=30,ad=Math.max(1,A.length/n);for(let i=0;i<n&&i*ad<A.length;i++){const t=A[Math.floor(i*ad)],a=Math.atan2(10-t[2],-t[0])+((i%5)-2)*.25,r=t.tr<2?3.1*t.ol+.7:2.1*t[3];TOP.L.push({i,x:t[0]+Math.cos(a)*r,z:t[2]+Math.sin(a)*r,o:null,t:''})}}
const topTur=i=>{const m=TMEV[SAVE.season];return m[i%m.length]};
const topVar=i=>(SAVE.tp['t'+i]||0)<SAVE.day-1&&((i*7+SAVE.day*3)%5)!==0;
function topUpd(){for(const s of TOP.L){const v=topVar(s.i)&&yakinMi(s.x,s.z,70),t=topTur(s.i);if(v){if(s.t!==t){if(s.o)scene.remove(s.o);s.o=koyM(t,s.x,s.z,{s:TBOY[t],ry:s.i*1.3});s.t=t}s.o.visible=true}else if(s.o)s.o.visible=false}}
function topNear(){let b=null,bd=2.6;for(const s of TOP.L){if(!topVar(s.i))continue;const d=Math.hypot(P.x-s.x,P.z-s.z);if(d<bd){bd=d;b=s}}return b}
function topTopla(s){const t=topTur(s.i),n=t==='mantar'?2+(Math.random()*2|0):t==='ot'?3:3+(Math.random()*3|0);addInv(t,n);SAVE.tp['t'+s.i]=SAVE.day;SAVE.cnt.topla=(SAVE.cnt.topla||0)+1;addXP(3);P.busy=.65;SND.plant();SND.harvest();puff(s.x,getH(s.x,s.z)+.4,s.z,6,0x7a9a4a);toast(PRODS[t].ic+' +'+n+' '+PRODS[t].n,1600);hudDirty=true;checkQuests();topUpd()}
/* ---- köyü geliştirme ---- */
const KOYB={kahve:{n:'Kahvehane',ic:'☕',cost:8000,x:-11,z:-50,hw:4.6,hd:3.4,d:'Akşamları köy burada toplanır. Kahveci Rıza taşınır. Her gün ₺80 gelir.'},okul:{n:'Köy Okulu',ic:'🏫',cost:12000,x:-33,z:-51,hw:7.7,hd:3.8,d:'Öğretmen Elif ve küçük Can taşınır. Kazandığın deneyim +%25.'},saglik:{n:'Sağlık Ocağı',ic:'🏥',cost:15000,x:12.5,z:-50.5,hw:5.7,hd:3.7,d:'Doktor Deniz taşınır. Çırak ve Zeynep %40 hızlı çalışır.'}};
const KK=Object.keys(KOYB);
function arsaLevha(t){const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle='#e8dcc0';x.fillRect(0,0,256,96);x.strokeStyle='#5a3b22';x.lineWidth=7;x.strokeRect(5,5,246,86);x.fillStyle='#3a2414';x.textAlign='center';x.font='bold 30px sans-serif';x.fillText('ARSA',128,38);x.font='bold 26px sans-serif';x.fillText(t,128,74);const T=new THREE.CanvasTexture(c);T.encoding=THREE.sRGBEncoding;const g=new THREE.Group();bx(.12,1.5,.12,0x6a4528,0,.75,-.05,g);const m=new THREE.Mesh(new THREE.BoxGeometry(1.7,.64,.05),new THREE.MeshStandardMaterial({map:T,roughness:.9}));m.position.y=1.5;m.castShadow=true;g.add(m);return g}
function koyMeydan(){yolYap(4.4,-22.5,3.2,36);kaldirim(-9.5,-40.2,56,4.4,.05);[[-31.8,1],[-9,1],[14.4,1],[4.4,1]].forEach(([x],i)=>i<3&&koyM('lamba2',x-3.6,-37.4,{s:1.05,y:0}));koyM('bank',-20,-37.6,{s:1.25,ry:Math.PI});koyM('bank',1,-37.6,{s:1.25,ry:Math.PI});KK.forEach(k=>koyBina(k,false))}
function koyBina(k,anim){const b=KOYB[k];if(b.o){scene.remove(b.o);b.o=null}
  if(hasK(k)){b.o=koyM(k,b.x,b.z,{s:1,y:0,merkez:0});addCol(b.x,b.z,b.hw,b.hd);if(anim){b.o.scale.y=.05;W.growing.push({g:b.o,t:0});for(let i=0;i<4;i++)puff(b.x+(i-1.5)*3,.5,b.z+3,12,0xd0c8b0)}}
  else{const g=new THREE.Group(),L=arsaLevha(b.n);L.position.set(0,0,b.hd+2.4);g.add(L);const k4=[[-1,-1],[1,-1],[1,1],[-1,1]];k4.forEach(([x,z])=>bx(.1,.6,.1,0x8a6a44,x*b.hw,.3,z*b.hd,g));k4.forEach(([x,z],i)=>{const[a,c]=k4[(i+1)%4],X=(x+a)/2*b.hw,Z=(z+c)/2*b.hd;bx(x===a?.03:b.hw*2,.03,x===a?b.hd*2:.03,0xe8e0c8,X,.5,Z,g)});g.position.set(b.x,0,b.z);scene.add(g);b.o=g}}
function koyYap(k){const b=KOYB[k];if(hasK(k))return;parala(yapiF(b.cost),()=>{SAVE.koy[k]=1;koyBina(k,true);koyNufus();SND.rock();toast(b.ic+' '+b.n+' açıldı! Köye yeni insanlar taşındı.',4200);say(b.n+' açıldı!',1)})}
function koyNufus(){if(!NPCS.length)return;Object.keys(NPCDEF).forEach(k=>{if(NPCDEF[k].sart&&NPCDEF[k].sart())npcEkle(k)})}
function drawKoy(L){rowUI(L,'<b>🏘️ Köyü geliştir</b>','Evin kuzeyindeki sokakta arsalar hazır'+(indirim('hasan')?' · Hasan indirimi %10':''),null);KK.forEach(k=>{const b=KOYB[k],v=hasK(k),f=yapiF(b.cost);rowUI(L,b.ic+' <b>'+b.n+'</b>',b.d,mkBtn(v?'✓ Açık':fmt(f),()=>{koyYap(k);openMarket('gel')},v||SAVE.money<f))})}
Object.assign(NPCDEF,{
  elif:{name:'Öğretmen Elif',role:'Öğretmen',glb:'elif',sart:()=>hasK('okul'),sched:[[7,'okul'],[17,'meydan'],[19,'evo']],lines:['']},
  can:{name:'Küçük Can',role:'Öğrenci',glb:'can',sart:()=>hasK('okul'),sched:[[8,'okul'],[14,'golet'],[18,'evo']],lines:['']},
  riza:{name:'Kahveci Rıza',role:'Kahveci',glb:'riza',sart:()=>hasK('kahve'),sched:[[7,'kahve'],[23,'evk']],lines:['']},
  deniz:{name:'Doktor Deniz',role:'Doktor',glb:'deniz',sart:()=>hasK('saglik'),sched:[[8,'saglik'],[17,'meydan'],[20,'evs']],lines:['']}});
Object.assign(NPLACE,{okul:()=>({x:-31,z:-41.5,r:4}),meydan:()=>({x:-9,z:-40,r:9}),golet:()=>({x:-29,z:36,r:3}),kahve:()=>({x:-11,z:-42.4,r:3.5}),saglik:()=>({x:10,z:-41.8,r:2.5}),evo:()=>({x:-33,z:-45.5,home:1}),evk:()=>({x:-11,z:-46,home:1}),evs:()=>({x:12.5,z:-45.8,home:1})});
{const _k=NPLACE.kuyu;NPLACE.kuyu=()=>hasK('kahve')?{x:-9,z:-42,r:4}:_k()}
NQ.push({id:'e1',npc:'elif',n:'Okul Bahçesi',txt:'Çocuklara tohum dersi yapacağım, 6 ayçiçeği lazım.',type:'give',item:'aycicegi',cnt:6,rw:{m:500,xp:12},fin:'Çocuklar çok sevinecek!'},{id:'e2',npc:'elif',after:'e1',n:'Ara Öğün',txt:'Okula 8 elma getirir misin?',type:'give',item:'elma',cnt:8,rw:{m:900,xp:14},fin:'Sağlıklı atıştırma diye buna derim.'},
  {id:'r1',npc:'riza',n:'Kış Çayı',txt:'Kahveye 3 kuşburnu çayı lazım.',type:'give',item:'kusburnu_cay',cnt:3,rw:{m:700,xp:10},fin:'Mis gibi olmuş, demliğe!'},{id:'r2',npc:'riza',after:'r1',n:'Tatlı İkramı',txt:'Misafirlere 2 baklava çıkaralım.',type:'give',item:'baklava',cnt:2,rw:{m:1500,xp:18},fin:'Kahvede bayram havası var!'},
  {id:'d1',npc:'deniz',n:'Şifalı Otlar',txt:'Ormandan 9 adaçayı toplar mısın?',type:'give',item:'ot',cnt:9,rw:{m:600,xp:10},fin:'Bununla bütün köye yeter.'},{id:'d2',npc:'deniz',after:'d1',n:'Öksürük Şurubu',txt:'5 bal lazım, kış geliyor.',type:'give',item:'bal',cnt:5,rw:{m:1100,xp:16},fin:'Kimse hasta kalmayacak.'},
  {id:'c1',npc:'can',n:'Böğürtlen Avı',txt:'Böğürtlen çok güzel, 6 tane getirsene!',type:'give',item:'bogurtlen',cnt:6,rw:{m:300,xp:8},fin:'Yaşasın! Ağzım mosmor oldu!'});
/* ---- köylüler yapıların içinden geçmesin ---- */
function npcItme(n,dx,dz){for(const c of W.col){if(c.hw<1&&c.hd<1)continue;const X=n.x-c.x,Z=n.z-c.z,ex=Math.abs(X)-c.hw-.35,ez=Math.abs(Z)-c.hd-.35;if(ex>=0||ez>=0)continue;if(Math.abs(n.tx-c.x)<c.hw+.3&&Math.abs(n.tz-c.z)<c.hd+.3)continue;
    if(ex>ez){n.x+=Math.sign(X||1)*-ex;const y=n.yon===c?n.yn:(n.yon=c,n.yn=Math.abs(dz)>.15?Math.sign(dz):Math.sign(Z||1));n.z+=y*.024}else{n.z+=Math.sign(Z||1)*-ez;const y=n.yon===c?n.yn:(n.yon=c,n.yn=Math.abs(dx)>.15?Math.sign(dx):Math.sign(X||1));n.x+=y*.024}}}
/* ---- hava olayları ---- */
const OLAY={firtina:{n:'Fırtına',ic:'⛈️',o:'Tarlayı örtersen ekinler yavaşlamaz.'},don:{n:'Don',ic:'🥶',o:'Örtü bezi ekinleri ayazdan korur.'},kurak:{n:'Kurak sıcak',ic:'🔥',o:'Öğleden sonra bir kez daha sula.'}};
const ORTF=60,ortulu=()=>SAVE.ortu===SAVE.day;
function olaySec(g){if(!SET.afet||!SET.wx||g<4)return'';const s=Math.floor(((g-1)%24)/6),R=Math.random(),O=[[.13,'don'],[.25,'firtina']],Y=[[.24,'kurak'],[.33,'firtina']],S2=[[.18,'firtina'],[.28,'don']],K=[[.16,'firtina']];for(const[p,o]of[O,Y,S2,K][s])if(R<p)return o;return''}
function buyurMu(T){const o=SET.afet?SAVE.olay:'';if(!o||T.f.gh||SAVE.ortu===SAVE.day-1)return true; /* gün sonu: sayaç bir ilerledi, biten gün SAVE.day-1 */if(o==='firtina'||o==='don')return(T.id*7+SAVE.day)%2===0;return true}
function gun13(){const o0=SAVE.olay;if(o0&&SET.afet&&(o0==='don'||o0==='firtina')&&SAVE.ortu!==SAVE.day-1&&W.tiles.some(T=>T.crop&&!T.f.gh))setTimeout(()=>toast('Dünkü '+OLAY[o0].n.toLocaleLowerCase('tr')+' bazı ekinleri bir gün yavaşlattı. Hiçbiri ölmedi.',3800),2200);
  SAVE.olay=SET.afet?(SAVE.olay2||''):'';SAVE.olay2=olaySec(SAVE.day+1);SAVE.kurudu=0;
  if(SAVE.olay){const o=OLAY[SAVE.olay];setTimeout(()=>{toast(o.ic+' Bugün '+o.n.toLocaleLowerCase('tr')+' var. '+(ortulu()&&SAVE.olay!=='kurak'?'Tarlan örtülü, güvende.':o.o),4600);say('Bugün '+o.n+' var',.95)},5200);WTH.next=0}
  else if(SAVE.olay2){const o=OLAY[SAVE.olay2];setTimeout(()=>toast('📻 Yarın '+o.n.toLocaleLowerCase('tr')+' bekleniyor '+o.ic,3600),5200)}
  // maaşlar ve gelirler
  const yr=kalp('deniz')>=3?.5:1;if(SAVE.upg.ekici){const m=Math.round(EKM*yr);if(SAVE.money>=m)SAVE.money-=m;else{SAVE.ekRest=1;toast('Zeynep’in maaşı ödenemedi, bugün dinleniyor',3000)}}
  if(SAVE.upg.cirak&&yr<1&&!SAVE.cirakRest)SAVE.money+=7;if(hasK('kahve')){const g=kalp('riza')>=3?160:80;SAVE.money+=g;SAVE.cnt.earn+=g}
  const kv=SAVE.upg.kovan||0;if(kv&&SAVE.season!==3){const c=W.tiles.filter(T=>T.crop==='aycicegi').length+Object.keys(SAVE.agac).filter(k=>SAVE.agac[k]).length,b=Math.max(1,Math.round(kv*(.5+Math.min(.5,c*.06))*(SAVE.olay==='firtina'?.5:1)));SAVE.bal=Math.min(kv*4,(SAVE.bal||0)+b)}
  if(kalp('mehmet')>=4){let n=0;W.anim.forEach(a=>{if(!a.fed){a.fed=true;n++}});if(n)setTimeout(()=>toast('🐑 Çoban Mehmet '+n+' hayvanını yemledi',2600),8200)}
  if(kalp('can')>=3&&SAVE.day%3===0){const t=TMEV[SAVE.season][0];addInv(t,3)}if(kalp('elif')>=3&&SAVE.day%4===0)addInv('gubre',2);
  if(kalp('hasan')>=4&&(SAVE.day-1)%6===0){const k=CKEYS.filter(c=>CROPS[c].se[Math.floor(((SAVE.day-1)%24)/6)]);k.slice(0,3).forEach(c=>addInv('seed_'+c,5));addInv('gubre',4);setTimeout(()=>toast('🎁 Muhtar Hasan mevsim sandığı gönderdi: tohum ve gübre',4200),7600)}
  ORTK.sig='';koyNufus()}
{const _d=dayStage10;dayStage10=function(){_d();gun13()}}
{const _p=pickWeather;pickWeather=function(){const o=SET.wx&&SET.afet?SAVE.olay:'';if(o==='firtina'){const k=SAVE.season===3;WTH.type=k?'snow':'rain';WTH.target=1;return}if(o==='kurak'){WTH.type='clear';WTH.target=0;return}if(o==='don'){WTH.type=Math.random()<.5?'fog':'clear';WTH.target=WTH.type==='fog'?.5:0;return}_p()}}
let RZG=0;const ORTK={m:null,sig:''};
function ortuUpd(){const g=ortulu()?'1'+SAVE.day:'';const sig=g+W.tiles.reduce((s,T)=>s+(T.crop&&!T.f.gh?1:0),0);if(sig===ORTK.sig)return;ORTK.sig=sig;if(!g){if(ORTK.m)ORTK.m.visible=false;return}
  if(!ORTK.m){const q=new THREE.CylinderGeometry(1.24,1.24,2.5,12,1,true,0,Math.PI);q.rotateZ(Math.PI/2);q.scale(1,.72,1);ORTK.m=new THREE.InstancedMesh(q,new THREE.MeshStandardMaterial({color:C(0xf4f4ee),roughness:.9,transparent:true,opacity:.62,side:THREE.DoubleSide,depthWrite:false}),W.tiles.length);ORTK.m.frustumCulled=false;ORTK.m.castShadow=false;scene.add(ORTK.m)}
  const M=new THREE.Matrix4();let n=0;W.tiles.forEach(T=>{if(!T.crop||T.f.gh)return;const h=CROPS[T.crop].h;M.makeScale(1,Math.max(.7,h*1.15),1);M.setPosition(T.x,.05,T.z);ORTK.m.setMatrixAt(n++,M)});ORTK.m.count=n;ORTK.m.visible=n>0;ORTK.m.instanceMatrix.needsUpdate=true}
const _tk=new THREE.Color(),_bz=new THREE.Color();
function havaUpd(dt){const o=SET.afet&&SET.wx?SAVE.olay:'',h=SAVE.time/60;RZG=approach(RZG,o==='firtina'?1:WTH.type==='rain'?WTH.r*.35:0,dt*.25);WT.value+=dt*RZG*1.9;
  const dn=o==='don'?clamp((10-h)/3,0,1)*(h>3?1:0):0,kr=o==='kurak'?clamp(Math.min(h-7,20-h)/3,0,1):0;_tk.setRGB(1,1,1);if(dn)_tk.lerp(_bz.setRGB(1.5,1.62,1.9),dn*.75);if(kr)_tk.lerp(_bz.setRGB(1.25,1.08,.72),kr*.8);terrain.material.color.copy(_tk);
  if(CIM.m){tintGrass(SAVE.season);if(dn)grassMat.color.lerp(_bz.setRGB(.82,.9,.96),dn*.8);if(kr)grassMat.color.lerp(_bz.setRGB(.62,.5,.2),kr*.5)}
  if(kr&&!INH)scene.fog.color.lerp(_bz.setRGB(.86,.74,.5),kr*.3);
  if(o==='firtina'){const k=RZG*(WTH.r);hemi.intensity*=1-.16*k;sun.intensity*=1-.35*k;scene.fog.color.multiplyScalar(1-.22*k);if(WTH.type==='rain'&&WTH.r>.5&&!(WTH.flash>0)&&!(WTH.thunder>0)&&Math.random()<dt*.11){WTH.flash=.18;WTH.thunder=.3+Math.random()*1.6}}
  if(o==='kurak'&&h>=13&&SAVE.kurudu!==1&&AMHOST()){SAVE.kurudu=1;let n=0;W.tiles.forEach(T=>{if(T.w&&T.s>=1&&!T.f.gh&&!hasB('sulama')&&!SAVE.fis['f'+T.fi]){T.w=0;n++;refreshTile(T)}});if(n){toast('🔥 Sıcaktan '+n+' kare kurudu. Akşam olmadan bir kez daha sula.',4200);hudDirty=true}}
  ortuUpd()}
function ortuAl(){const g=SAVE.olay2&&SAVE.olay2!=='kurak'?SAVE.day+1:SAVE.day;if(SAVE.ortu===g){toast('Tarla zaten örtülü',1400);return}parala(ORTF,()=>{SAVE.ortu=g;ORTK.sig='';toast(g===SAVE.day?'Tarla örtüldü':'Yarın sabah tarla örtülü olacak',2400)})}
function drawHava(L){const o=SAVE.olay,y=SAVE.olay2,bu=o?OLAY[o].ic+' Bugün: '+OLAY[o].n:'🌤️ Bugün: olağan',ya=y?OLAY[y].ic+' Yarın: '+OLAY[y].n:'🌤️ Yarın: olağan',t=(y&&y!=='kurak')||(o&&o!=='kurak'&&!ortulu()),s=SAVE.ortu===SAVE.day+1||(!y&&ortulu());
  rowUI(L,'<b>'+bu+' · '+ya+'</b>',(y?OLAY[y].o+' ':'')+'Hava olayında ekin ölmez, yalnız bir gün yavaşlar. Ayarlar’dan kapatabilirsin.',t?mkBtn(s?'✓ Örtülü':'Tarlayı ört '+fmt(ORTF),()=>{ortuAl();openBag('kar')},s||SAVE.money<ORTF):null)}
/* ---- kıyafet ---- */
const GIYF={g:60,p:60,m:450};
const sahip=(t,i)=>i===0||!!SAVE.upg['g'+t+i];
let _giyRT=null;
function giyResim(cv){const W2=220,H2=330;if(!_giyRT)_giyRT=new THREE.WebGLRenderTarget(W2,H2);const S=new THREE.Scene();S.background=C(0x2a3c4c);const d=new THREE.DirectionalLight(0xfff2dc,1.25);d.position.set(2,4,5);S.add(d,new THREE.HemisphereLight(0xdcecff,0x6a5a48,.85));
  const g=P.obj,pp=g.parent,po=g.position.clone(),ry=g.rotation.y,vi=g.visible,cam2=new THREE.PerspectiveCamera(26,W2/H2,.1,20);cam2.position.set(0,1.12,4.5);cam2.lookAt(0,.95,0);S.add(g);g.visible=true;g.position.set(0,0,0);g.rotation.y=giyResim.a=(giyResim.a==null?.35:giyResim.a);if(P.cur!=='Idle'&&P.cur!=='SitIdle')pAnim('Idle');for(const k in P.ins)P.ins[k].mx.update(.4);
  const rt=renderer.getRenderTarget(),sm=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false;renderer.setRenderTarget(_giyRT);renderer.render(S,cam2);const b=new Uint8Array(W2*H2*4);renderer.readRenderTargetPixels(_giyRT,0,0,W2,H2,b);renderer.setRenderTarget(rt);renderer.shadowMap.enabled=sm;pp.add(g);g.position.copy(po);g.rotation.y=ry;g.visible=vi;
  cv.width=W2;cv.height=H2;const x=cv.getContext('2d'),I=x.createImageData(W2,H2);for(let y=0;y<H2;y++)for(let i=0;i<W2;i++){const s=((H2-1-y)*W2+i)*4,t=(y*W2+i)*4;for(let e=0;e<3;e++)I.data[t+e]=255*Math.pow(b[s+e]/255,1/2.2);I.data[t+3]=255}x.putImageData(I,0,0)}
function drawGiy(L){const y=giy(),koy=o=>{SAVE.giy=Object.assign(giy(),o);giydir();openBag('giy')};const kut=el('div','display:flex;gap:12px;align-items:flex-start'),cv=document.createElement('canvas');cv.style.cssText='position:static!important;inset:auto!important;z-index:auto!important;width:132px;height:198px;border-radius:12px;flex:0 0 auto;cursor:pointer';kut.appendChild(cv);const sag=el('div','flex:1;min-width:0');kut.appendChild(sag);L.appendChild(kut);
  const grup=(ad,liste)=>{sag.appendChild(el('div','font-weight:800;font-size:13px;margin:4px 0 4px',ad));const g=el('div','display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px');liste.forEach(b=>g.appendChild(b));sag.appendChild(g)};
  const dug=(h,sec,f,sh,is,al)=>{const b=el('button','background:'+(sec?'#3b82c4':'rgba(255,255,255,.1)')+';border:2px solid '+(sec?'#fff':'transparent')+';border-radius:10px;color:#fff;font-size:12px;padding:6px 8px;min-height:36px',h+(sh?'':' <b style="color:#ffe27a">'+fmt(f)+'</b>'));b.onclick=()=>{if(sh){is();SND.click()}else parala(f,()=>{al();is();SAVE.cnt.giysi=(SAVE.cnt.giysi||0)+1;checkQuests()})};return b};
  const kare=(c)=>'<i style="display:inline-block;width:20px;height:20px;border-radius:6px;vertical-align:middle;background:#'+c.toString(16).padStart(6,'0')+';border:1px solid #fff6"></i>';
  grup('Şapka',Object.keys(SAPKA).filter(k=>!SAPKA[k].gizli).map(k=>dug(SAPKA[k].n,y.s===k,SAPKA[k].f,k==='yok'||k==='hasir'||SAVE.upg['gs_'+k],()=>koy({s:k}),()=>{SAVE.upg['gs_'+k]=1})));
  grup('Gömlek',GOM.map((c,i)=>dug(kare(c[1])+' '+c[0],!y.m&&y.g===i,GIYF.g,sahip('g',i),()=>koy({g:i,m:0}),()=>{SAVE.upg['gg'+i]=1})));
  grup('Pantolon',PAN.map((c,i)=>dug(kare(c[1])+' '+c[0],y.p===i,GIYF.p,sahip('p',i),()=>koy({p:i}),()=>{SAVE.upg['gp'+i]=1})));
  const mv=!!SAVE.upg.gmont;grup('Kışlık mont ve atkı'+(mv?'':' · kışın %10 hızlı yürütür'),mv?[dug('Montu çıkar',!y.m,0,true,()=>koy({m:0})),...[2,5,3,6,9].map(i=>dug(kare(GOM[i][1])+' '+GOM[i][0],!!y.m&&y.mr===i,0,true,()=>koy({m:1,mr:i})))]:[dug('Mont ve atkı',false,GIYF.m,false,()=>koy({m:1}),()=>{SAVE.upg.gmont=1})]);
  giyResim(cv);cv.onclick=()=>{giyResim.a+=.8;giyResim(cv)}}
/* ---- ilk gün rehberi ---- */
const REH={on:false,el:null,ok:null,adim:()=>SAVE.reh||0,
  L:[{t:'Muhtar Hasan seni bekliyor. Yanına git, KONUŞ düğmesine bas.',h:()=>{const n=NPCS.find(n=>n.k==='hasan');return n?[n.x,n.z,2.9]:null},b:()=>false},
    {t:'Çapa’yı seç ve 3 kare sür.',tool:0,c:'plow',n:3,h:()=>rehKare(T=>T.s===0&&!T.st)},
    {t:'Tohum’u seç, sürdüğün 3 kareye ek. Tekrar dokunursan tohum türü değişir.',tool:1,c:'plant',n:3,h:()=>rehKare(T=>T.s===1)},
    {t:'Kova’yı seç, ektiğin 3 kareyi sula.',tool:2,c:'water',n:3,h:()=>rehKare(T=>T.s===2&&!T.w)},
    {t:'Kovan azaldı. Kuyuya git ve SU DOLDUR.',c:'fill',n:1,h:()=>[W.well.x,W.well.z,3.6]},
    {t:'Sana 5 marul verdim. Pazar tezgâhında Sat sekmesinden hepsini sat.',c:'sold',n:5,h:()=>[W.market.x,W.market.z+1.4,3.6],gir:()=>{addInv('marul',5);toast('🥬 Hasan sana 5 marul verdi',2600)}},
    {t:'Eline sağlık! Her gün sula; ekin olgunlaşınca Tırpan’la biç. 19:00’dan sonra evinde uyuyabilirsin.',son:1}],
  say(){const a=this.L[this.adim()];return a&&a.c?Math.min(a.n,(SAVE.cnt[a.c]||0)-(SAVE.rehs||0)):0},
  ilerle(){SAVE.reh=this.adim()+1;const a=this.L[SAVE.reh];SAVE.rehs=a&&a.c?(SAVE.cnt[a.c]||0):0;if(a&&a.gir)a.gir();if(a&&a.c==='fill')SAVE.wcur=Math.min(SAVE.wcur,4);SND.ok();if(a)say(a.t.split('.')[0],1);if(a&&a.son){SAVE.money+=100;addInv('seed_havuc',5);toast('🎉 İlk günün tamam! +₺100 ve 5 havuç tohumu',4200)}this.ciz();hudDirty=true;save()},
  bitir(){SAVE.reh=99;document.body.classList.remove('rehon');this.on=false;if(this.el)this.el.style.display='none';if(this.ok)this.ok.visible=false;document.querySelectorAll('.rehi').forEach(e=>e.classList.remove('rehi'));save()},
  basla(){if(SAVE.reh===99||MPON())return;if(SAVE.reh==null){if(SAVE.day>1||SAVE.cnt.harvest||SAVE.cnt.plow>6){SAVE.reh=99;return}SAVE.reh=0}this.on=true;this.kur();this.ciz()},
  kur(){if(this.el)return;const s=document.createElement('style');s.textContent='#reh{position:fixed;left:max(14px,env(safe-area-inset-left));top:max(92px,calc(env(safe-area-inset-top) + 86px));width:min(300px,42vw);z-index:6;background:linear-gradient(180deg,rgba(38,54,40,.94),rgba(24,36,28,.94));border:1px solid rgba(255,226,122,.45);border-radius:14px;padding:9px 11px;color:#fff;font-size:13px;line-height:1.4;box-shadow:0 6px 18px rgba(0,0,0,.35)}#reh b{color:#ffe27a}#reh .rb2{display:flex;align-items:center;gap:8px;margin-top:6px}#reh .rp{flex:1;height:6px;border-radius:4px;background:rgba(255,255,255,.16);overflow:hidden}#reh .rp i{display:block;height:100%;background:#ffd24a;transition:width .3s}#reh button{background:none;border:0;color:#cfe0d0;font-size:12px;text-decoration:underline;padding:4px}body.inmenu #reh,body.free #reh{display:none!important}body.rehon #toast{left:calc(50% + min(150px,21vw));max-width:48vw}@keyframes rehp{0%,100%{box-shadow:0 0 0 0 rgba(255,214,74,.9)}50%{box-shadow:0 0 0 8px rgba(255,214,74,0)}}.rehi{animation:rehp 1.1s infinite;outline:2px solid #ffd24a}#rehyon{position:fixed;z-index:5;width:0;height:0;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:24px solid #ffd24a;filter:drop-shadow(0 2px 3px #000a);display:none;pointer-events:none}body.inmenu #rehyon{display:none!important}';document.head.appendChild(s);
    this.el=el('div');this.el.id='reh';document.body.appendChild(this.el);this.yon=el('div');this.yon.id='rehyon';document.body.appendChild(this.yon);
    const g=new THREE.ConeGeometry(.3,.62,4);g.rotateX(Math.PI);this.ok=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:C(0xffd23a),depthTest:false,transparent:true,opacity:.95}));this.ok.renderOrder=12;scene.add(this.ok)},
  ciz(){const i=this.adim(),a=this.L[i];if(!a||!this.on)return;const n=this.L.length;document.body.classList.add('rehon');this.el.style.display='block';this.el.innerHTML='<b>👴 Muhtar Hasan · '+(i+1)+'/'+n+'</b><br>'+a.t+(a.c?' <b>'+this.say()+'/'+a.n+'</b>':'');const r=el('div');r.className='rb2';r.appendChild(Object.assign(el('div','','<i style="width:'+Math.round((i+(a.c?this.say()/a.n:0))/(n-1)*100)+'%"></i>'),{className:'rp'}));const b=el('button','',a.son?'Tamam':'Geç');b.onclick=()=>this.bitir();r.appendChild(b);this.el.appendChild(r)},
  tick(dt){if(!this.on)return;const i=this.adim(),a=this.L[i];if(!a){this.bitir();return}const s=this.say();if(a.c&&s>=a.n){this.ilerle();return}if(s!==this._s||i!==this._i){this._s=s;this._i=i;this.ciz()}
    document.querySelectorAll('#hot button').forEach((b,k)=>b.classList.toggle('rehi',a.tool===k&&SAVE.tool!==k));$('act').classList.toggle('rehi',a.tool!=null&&SAVE.tool===a.tool&&!driving);
    const h=a.h&&!INH?a.h():null;this.ok.visible=!!h;this.yon.style.display='none';if(!h)return;const y=getH(h[0],h[1])+(h[2]||1.5)+Math.sin(performance.now()/260)*.14;this.ok.position.set(h[0],y,h[1]);this.ok.rotation.y+=dt*2;
    const v=this.ok.position.clone().project(cam),w=innerWidth,hh=innerHeight;if(v.z>1||Math.abs(v.x)>.93||Math.abs(v.y)>.9){let X=v.x,Y=-v.y;if(v.z>1){X=-X;Y=-Y}const an=Math.atan2(Y,X),rx=w*.4,ry=hh*.34;this.yon.style.display='block';this.yon.style.left=w/2+Math.cos(an)*rx-13+'px';this.yon.style.top=hh/2+Math.sin(an)*ry-12+'px';this.yon.style.transform='rotate('+(an*57.3+90)+'deg)'}}};
function rehKare(f){let b=null,bd=1e9;for(const T of W.tiles){if(T.f.locked||T.f.gh||!f(T))continue;const d=(T.x-P.x)**2+(T.z-P.z)**2;if(d<bd){bd=d;b=T}}return b?[b.x,b.z,1.2]:null}
/* ---- düğmeler ---- */
{const _n=nearInfo;nearInfo=function(){if(driving||INH||BOAT)return _n();
  if(ARI.o.length&&Math.hypot(P.x-ARI.x,P.z-ARI.z)<4.6&&ARI.o.some(k=>Math.hypot(P.x-k.x,P.z-k.z)<2.4))return{k:'ari',lab:'BAL AL',h:(SAVE.bal||0)?'🍯 '+SAVE.bal+' bal hazır':SAVE.season===3?'Arılar kış uykusunda':'Kovanlar doluyor',ok:!!SAVE.bal};
  const s=topNear();if(s&&!npcNear())return{k:'topla',s,lab:'TOPLA',h:PRODS[topTur(s.i)].ic+' '+PRODS[topTur(s.i)].n};
  if(!npcNear())for(const k of KK){const b=KOYB[k];if(!hasK(k)&&Math.abs(P.x-b.x)<b.hw+1&&P.z>b.z-b.hd&&P.z<b.z+b.hd+4)return{k:'arsa',b:k,lab:'YAPTIR',h:b.ic+' '+b.n+': '+fmt(yapiF(b.cost))+' · '+b.d,ok:SAVE.money>=yapiF(b.cost)}}
  return _n()}}
{const _d=doAction;doAction=function(){const n=nearInfo();if(!n)return;if(n.k==='ari')ariTopla();else if(n.k==='topla')topTopla(n.s);else if(n.k==='arsa'){if(n.ok)koyYap(n.b);else toast('Bunun için '+fmt(yapiF(KOYB[n.b].cost))+' gerekli',2000)}else _d()}}
QUESTS.push({id:'z1',n:'Ekim yardımcısını işe al',chk:()=>!!SAVE.upg.ekici,rw:300},{id:'z2',n:'Bir köylüye hediye ver',chk:()=>(SAVE.cnt.hediye||0)>=1,rw:100},{id:'z3',n:'Ormandan 5 kez topla',chk:()=>(SAVE.cnt.topla||0)>=5,rw:200},{id:'z4',n:'İlk balını al',chk:()=>(SAVE.cnt.bal||0)>=1,rw:300},{id:'z5',n:'Kahvehaneyi aç',chk:()=>hasK('kahve'),rw:800},{id:'z6',n:'Okulu aç',chk:()=>hasK('okul'),rw:1200},{id:'z7',n:'Sağlık ocağını aç',chk:()=>hasK('saglik'),rw:1500},{id:'z8',n:'Bir köylüyle 5 kalp dost ol',chk:()=>Object.keys(SAVE.dost).some(k=>kalp(k)>=5),rw:1000},{id:'z9',n:'Yeni bir kıyafet al',chk:()=>(SAVE.cnt.giysi||0)>=1,rw:100});
/* ---- haritaya köy ---- */
{const _m=drawMap;drawMap=function(cv){_m(cv);const S=cv.width,x=cv.getContext('2d'),sc=S/400,X=v=>(v+200)*sc,Z=v=>(v+190)*sc;KK.forEach(k=>{const b=KOYB[k];x.fillStyle=hasK(k)?'#c8502e':'rgba(90,60,30,.45)';x.fillRect(X(b.x-b.hw),Z(b.z-b.hd),b.hw*2*sc,b.hd*2*sc)});x.fillStyle='#1b2a38';x.font='11px sans-serif';x.textAlign='center';x.fillText('Köy',X(-10),Z(-58));if(SAVE.upg.kovan)x.fillText('🍯',X(ARI.x),Z(ARI.z+3))}}
/* ---- kurulum ve kare başı ---- */
function kur13(){suKur();['ev','ambar','firin','kumes','tezgah','kuyu','cesme','bank','fici','kasa','cit','silo','maden','lamba2','kopru','iskele','ev_a','ev_b','ev_c','ev_d','okul','kahve','saglik','dukkan','kovan','minibus','sedan','degirmen','sukulesi','traktor','kamyonet','bicer','vagon','tab_kasaba','tab_kopru','tab_agil','tab_ari'].forEach(karYag);isikHavuz([[TOWN.x-9.5,TOWN.z-5.6],[TOWN.x+9.5,TOWN.z-5.6],[TOWN.x-8.6,TOWN.z+8],[TOWN.x+8.6,TOWN.z+8],[-35.4,-37.4],[-12.6,-37.4],[10.8,-37.4]]);koyMeydan();topKur();ariKur();giydir();if(!SAVE.olay2&&SAVE.olay2!=='')SAVE.olay2='';
  const r=[...document.querySelectorAll('#settings .setrow')].find(e=>/Hava durumu/.test(e.textContent));if(r&&!$('safet')){const d=el('div','','<span>Hava olayları (fırtına, don, kurak)</span><span class="seg" id="safet"><button data-v="1">Açık</button><button data-v="0">Kapalı</button></span>');d.className='setrow';r.after(d);const s=()=>segSet('safet',SET.afet);d.querySelectorAll('button').forEach(b=>b.onclick=()=>{SET.afet=+b.dataset.v;if(!SET.afet)SAVE.olay=SAVE.olay2='';s();saveSet()});s();
    const v=$('svol').closest('.setrow'),m=el('div','','<span>Müzik seviyesi</span><input type="range" id="smuz" min="0" max="100">');m.className='setrow';v.after(m);$('smuz').value=SET.muz;$('smuz').oninput=e=>{SET.muz=+e.target.value;if(typeof MUZ!=='undefined')MUZ.seviye();saveSet()}}}
let _t13=0;
function upd13(dt){ekiTick(dt);havaUpd(dt);ariUpd(dt);REH.tick(dt);_t13-=dt;if(_t13<=0){_t13=.5;topUpd();ariKur();KK.forEach(k=>{const b=KOYB[k];if(hasK(k)&&b.o&&b.o.isGroup&&!b.o.userData.kok){koyBina(k,true);koyNufus()}})}if(typeof ses13==='function')ses13(dt)}
