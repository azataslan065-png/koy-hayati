/* ---------- AŞAMA 13: gerçek sesler ve mevsim müziği ---------- */
const SESH={},SDG={};
function sesCoz(ad){ // ilk istendiğinde çözülür, hazır değilse null döner
  const h=SESH[ad];if(h&&h!==1)return h;if(h===1||!AU.ctx||!SESB[ad])return null;SESH[ad]=1;try{AU.ctx.decodeAudioData(b64buf(SESB[ad]),b=>{SESH[ad]=b},()=>{SESH[ad]=1})}catch(e){}return null}
function sesYol(){if(!AU.amb&&AU.ctx){const c=AU.ctx;AU.amb=c.createGain();AU.lp=c.createBiquadFilter();AU.lp.type='lowpass';AU.lp.frequency.value=18000;AU.amb.connect(AU.lp);AU.lp.connect(AU.master);AU.muz=c.createGain();AU.muz.gain.value=0;AU.muz.connect(AU.master)}return AU.amb}
function uzak(x,z,R){const dx=x-cam.position.x,dz=z-cam.position.z,d=Math.hypot(dx,dz);if(d>R)return null;const f={x:Math.sin(IN.camYaw),z:Math.cos(IN.camYaw)};return{v:Math.pow(1-d/R,1.6),p:clamp((dx*f.x+dz*f.z)/Math.max(6,d),-.85,.85)}}
const SND3={cal(ad,x,z,v,hiz){if(!AU.ctx||!AU.on||PAUSED)return;const c=AU.ctx,o=sesYol();let u={v:1,p:0};if(x!=null){u=uzak(x,z,ad==='gok'?400:42);if(!u||u.v<.01)return}v=(v==null?1:v)*u.v;
    if(ad==='capa'){burst(420,.16,.5*v);burst(160,.2,.4*v);return}if(ad==='ek'){burst(900,.09,.25*v,'bandpass');return}
    const b=sesCoz(ad);if(!b)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=(hiz||1)*(.96+Math.random()*.08);g.gain.value=v;s.connect(g);if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=u.p;g.connect(p);p.connect(o)}else g.connect(o);s.start()},
  // kesintisiz döngü: sonu başına karıştırılmış kopya
  dongu(ad,h,hiz){const c=AU.ctx;let d=SDG[ad];if(!d){if(h<.004)return;const b=sesCoz(ad);if(!b)return;const n=b.length,f=Math.min(n>>2,c.sampleRate*.7|0),m=n-f,q=c.createBuffer(1,m,b.sampleRate),A=b.getChannelData(0),B=q.getChannelData(0);for(let i=0;i<m;i++)B[i]=A[i+0];for(let i=0;i<f;i++){const t=i/f;B[i]=A[i]*Math.sin(t*1.5708)+A[m+i]*Math.cos(t*1.5708)}
      const s=c.createBufferSource(),g=c.createGain();s.buffer=q;s.loop=true;g.gain.value=0;s.connect(g);g.connect(sesYol());s.start(0,Math.random()*q.duration);d=SDG[ad]={s,g,h:0}}
    if(Math.abs(d.h-h)>.002){d.h=h;d.g.gain.setTargetAtTime(h,c.currentTime,.5)}if(hiz)d.s.playbackRate.setTargetAtTime(hiz,c.currentTime,.12)}};
SND.moo=()=>SND3.cal(Math.random()<.5?'inek':'inek2',null,null,.5);SND.cluck=()=>SND3.cal('tavuk',null,null,.5);SND.water=()=>{if(SESH.dok&&SESH.dok!==1)SND3.cal('dok',null,null,.55,1.15);else{sesCoz('dok');burst(1600,.6,.25,'bandpass')}};
/* ---- müzik: mevsimin parçası çalar, biter, doğa sesi kalır, yeniden başlar ---- */
const MUZ={ad:'',s:null,bek:6,ADL:['m_bahar','m_yaz','m_guz','m_kis'],
  seviye(){if(AU.muz)AU.muz.gain.setTargetAtTime(AU.on?SET.muz/100*(SAVE.time>1230||SAVE.time<330?.55:.8):0,AU.ctx.currentTime,.8)},
  tick(dt){const ad=this.ADL[SAVE.season];if(this.s&&this.ad!==ad){const s=this.s;this.g.gain.setTargetAtTime(0,AU.ctx.currentTime,1.2);setTimeout(()=>{try{s.stop()}catch(e){}},5000);this.s=null;this.bek=5}
    if(this.s||SET.muz<1)return;this.bek-=dt;if(this.bek>0)return;const b=sesCoz(ad);if(!b)return;const c=AU.ctx;this.ad=ad;this.g=c.createGain();this.s=c.createBufferSource();this.s.buffer=b;this.s.connect(this.g);this.g.connect(AU.muz);const s=this.s;s.onended=()=>{if(this.s===s){this.s=null;this.bek=28+Math.random()*40}};this.seviye();s.start()}};
/* ---- ortam ---- */
ambientTick=function(){};let _st=0,_adm=0,_hrz=-1,_cn=-1,_hv=4,_kr=8;
function ses13(dt){
  if(!AU.ctx||!AU.on)return;sesYol();
  // ayak sesi
  if(!driving&&!MOUNT&&!BOAT&&P.sp>.6){_adm+=P.sp*dt;if(_adm>(P.sp>3.4?1.15:.72)){_adm=0;const t=INH||deckH(P.x,P.z)>-9||pierAt(P.x,P.z),k=Math.hypot(P.x-TOWN.x,P.z-TOWN.z)<11.5||(Math.abs(P.z+40.2)<2.2&&P.x>-38&&P.x<19),v=P.sp>3.4?.13:.085;if(t){burst(240,.09,v*1.9);burst(1100,.04,v*.5,'bandpass')}else if(k){burst(1900,.035,v*.8,'bandpass');burst(300,.06,v)}else if(SAVE.season===3){burst(2600,.1,v*.7,'bandpass');burst(700,.09,v*.8,'bandpass')}else{burst(1500+Math.random()*500,.085,v*.75,'bandpass');burst(260,.05,v*.7)}}}
  _st-=dt;if(_st>0)return;const g=.25-_st;_st=.25;const h=SAVE.time/60,s=SAVE.season,gun=clamp(Math.min(h-5.2,20.2-h)/1.2,0,1),gece=1-gun,yg=WTH.type==='rain'?WTH.r:0,ic=INH?1:0,mev=[1,.8,.4,0][s];
  AU.lp.frequency.setTargetAtTime(ic?620:18000,AU.ctx.currentTime,.25);AU.nodes.wind.g.gain.setTargetAtTime(0,AU.ctx.currentTime,.4);AU.nodes.city.g.gain.setTargetAtTime(0,AU.ctx.currentTime,.4);if(AU.nodes.rain)AU.nodes.rain.g.gain.setTargetAtTime(0,AU.ctx.currentTime,.3);
  const sb=clamp(1-Math.abs(h-7)/2.4,0,1);
  SND3.dongu('kus',mev*gun*(1-yg)*(.34+sb*.3)*(1-RZG*.8));SND3.dongu('kus2',mev*gun*(1-yg)*.2*(1-RZG));SND3.dongu('cirkir',[.2,.34,.14,0][s]*gece*(1-yg*.8));
  SND3.dongu('ruzgar',[.1,.07,.16,.24][s]*(1-RZG)+WTH.r*.08);SND3.dongu('firtina',RZG*.5);SND3.dongu('yagmur',yg*(.5+.25*RZG));
  const o=W.oven&&uzak(W.oven.x,W.oven.z,13),a=ARI.o.length&&SAVE.season!==3&&gun>.5&&uzak(ARI.x,ARI.z,13);SND3.dongu('ates',o?o.v*.5:INH?.12:0);SND3.dongu('ari',a?a.v*.55:0);
  const e=AU.nodes.eng,u=uzak(TR.x,TR.z,38),hz=Math.abs(TR.sp);if(SESH.dizel&&SESH.dizel!==1)AU.nodes.eng.g.disconnect&&!e.kes&&(e.kes=1,e.g.disconnect());
  const mv=driving?(vmode==='truck'?.34:.5):hz>.3&&u?u.v*.4:0;SND3.dongu('dizel',mv*(driving?.75+Math.min(.45,hz/12+(TR.thr||0)*.2):1),(vmode==='truck'?1.15:vmode==='bicer'?.85:.95)+hz*.045+(driving?(TR.thr||0)*.22:0));
  // tek tek sesler
  const gun1=Math.floor(h);if(gun1===6&&_hrz!==SAVE.day&&!ic){_hrz=SAVE.day;SND3.cal(Math.random()<.5?'horoz':'horoz2',W.pen.x-8,W.pen.z-8,1.1);setTimeout(()=>SND3.cal('horoz2',W.pen.x,W.pen.z,.8,1.05),5200)}
  if(gun1===12&&_cn!==SAVE.day&&hasK('okul')){_cn=SAVE.day;[0,1400,2800].forEach(t=>setTimeout(()=>SND3.cal('can',KOYB.okul.x,KOYB.okul.z+6,.8,1.5),t))}
  _hv-=g;if(_hv<=0){_hv=3.5+Math.random()*7;const L=W.anim.filter(a=>yakinMi(a.x,a.z,34)&&gun>.3);if(L.length){const q=L[Math.random()*L.length|0],m={inek:Math.random()<.5?'inek':'inek2',koyun:'koyun',keci:'keci',tavuk:Math.random()<.6?'tavuk':'tavuk2'}[q.type];if(m)SND3.cal(m,q.x,q.z,.7)}}
  _kr-=g;if(_kr<=0){_kr=6+Math.random()*12;if(s>=2&&gun>.5)SND3.cal('kar',cam.position.x+(Math.random()-.5)*50,cam.position.z+(Math.random()-.5)*50,.5);else if(s<2&&gece>.5&&Math.hypot(P.x-PX,P.z-PZ)<34)SND3.cal('kurbaga',PX+(Math.random()-.5)*14,PZ+(Math.random()-.5)*14,.9)}
  MUZ.tick(g);if(Math.random()<.05)MUZ.seviye()}
/* gök gürültüsü: şimşekten sonra gerçek kayıt */
function gokGur(){if(SESH.gok&&SESH.gok!==1)SND3.cal(Math.random()<.5?'gok':'gok2',null,null,.5+RZG*.5,.8+Math.random()*.2);else burst(160,2.2,.6);sesCoz('gok');sesCoz('gok2')}
{const _a=applyVol;applyVol=function(){_a();MUZ.seviye()}}
