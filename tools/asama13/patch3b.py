r("    if(T.s===2&&T.crop){if(T.w||(WTH.r>.5&&!T.f.gh)){T.age++}}","    if(T.s===2&&T.crop){if((T.w||(WTH.r>.5&&!T.f.gh))&&buyurMu(T)){T.age++}}")
r("pr=d.seed*5;rowUI","pr=tohumF(d.seed*5);rowUI")
r("mkBtn(fmt(40),()=>{if(SAVE.money>=40){SAVE.money-=40;addInv('yem',5);SND.coin();hudDirty=true;openMarket()}},SAVE.money<40)","mkBtn(fmt(yemF(40)),()=>{if(SAVE.money>=yemF(40)){SAVE.money-=yemF(40);addInv('yem',5);SND.coin();hudDirty=true;openMarket()}},SAVE.money<yemF(40))")
r("mkBtn(has?'✓ Yapıldı':fmt(d.cost),()=>{if(buildStruct(k))openMarket()},has||SAVE.money<d.cost)","mkBtn(has?'✓ Yapıldı':fmt(yapiF(d.cost)),()=>{if(buildStruct(k))openMarket()},has||SAVE.money<yapiF(d.cost))")
r("if(hasB(k)||SAVE.money<d.cost)return false;SAVE.money-=d.cost;","if(hasB(k)||SAVE.money<yapiF(d.cost))return false;SAVE.money-=yapiF(d.cost);")
r("const addXP=n=>{const l=level();SAVE.xp+=n;","const addXP=n=>{const l=level();SAVE.xp+=n*(SAVE.koy&&SAVE.koy.okul?1.25:1);")
r("const SELLK=()=>[...CKEYS,...ANPK,'elma','zeytin','uzum',","const SELLK=()=>[...CKEYS,...ANPK,'elma','zeytin','uzum',...DOGAL,")
r("  if(marketTab==='gel'){drawInvest11(L);","  if(marketTab==='gel'){drawEkici(L);drawKoy(L);rowUI(L,'🐝 <b>Arı kovanı</b> ('+(SAVE.upg.kovan||0)+'/6)','Kışın dışında her gün bal verir; ayçiçeği ve meyve ağacı balı artırır. Yeri: pazarın sağ arkası.',mkBtn((SAVE.upg.kovan||0)>=6?'DOLU':fmt(kovF()),()=>{parala(kovF(),()=>{SAVE.upg.kovan=(SAVE.upg.kovan||0)+1;ariKur();toast('Kovan kuruldu',2000)});openMarket('gel')},(SAVE.upg.kovan||0)>=6||SAVE.money<kovF()));drawInvest11(L);")
r("['bal','Balıklar'],['kar','Mevsim']]","['bal','Balıklar'],['kar','Mevsim'],['giy','Kıyafet']]")
r("  if(bagTab==='kar')drawCal(L);\n","  if(bagTab==='kar')drawCal(L);\n  if(bagTab==='giy')drawGiy(L);\n")
r("  h(SEAIC[s]+' <b>Yıl '+SAVE.year+' · '","  drawHava(L);h(SEAIC[s]+' <b>Yıl '+SAVE.year+' · '")
# tarif şartı
r("    rowUI(L,`${r.ic} <b>${r.n}</b> ×${oc(r)}`,","    if(r.sart&&!r.sart()){rowUI(L,'🔒 '+r.ic+' <b>'+r.n+'</b>',r.sy,null);return}\n    rowUI(L,`${r.ic} <b>${r.n}</b> ×${oc(r)}`,")
# köylü yürüyüşü
r("n.z+=dz/L*Math.min(sp,L);n.yaw=Math.atan2(dx,dz);","n.z+=dz/L*Math.min(sp,L);npcItme(n,dx/L,dz/L);n.yaw=Math.atan2(dx,dz);")
r("{const sp=1.5*dt;n.x+=","{const sp=(n.d.glb==='can'?2:1.35)*dt;n.x+=")
r("    n.mixer.update(dt);\n    const q=nqNext(n.k)","    if(!n.hidden&&yakinMi(n.x,n.z,70))n.mixer.update(dt);\n    const q=nqNext(n.k)")
# mont kışın hızlı
r("const spd=(mag>.8?4.6:2.6)*","const spd=(mag>.8?4.6:2.6)*(SAVE.season===3&&giy().m?1.1:1)*")
r("APP.x+=dx/d*s;","APP.x+=dx/d*s;",1)
r("const s=Math.min(d,3.6*dt);","const s=Math.min(d,3.6*(hasK('saglik')?1.4:1)*dt);")
# çok oyunculu kayıt grupları
r("'ev','agac','fis','koll'].forEach(g=>walk","'ev','agac','fis','koll','koy','dost','hed','tp','kv'].forEach(g=>walk")
r("['money','xp','day','season','year','gq'].forEach(k=>o[k]=SAVE[k])","['money','xp','day','season','year','gq','bal','olay','olay2','ortu'].forEach(k=>{if(SAVE[k]!=null)o[k]=SAVE[k]})")
r("hostOnly:p=>p==='day'||","hostOnly:p=>p==='olay'||p==='olay2'||p==='day'||")
# yakındaki tek ağaçlar köy sokağından çekildi
r("[30,-40],[-20,-44],[0,-48]].forEach(([x,z],i)","[34,-57],[-22,-60],[2,-60]].forEach(([x,z],i)")
r("  applyQ(SET.q);\n","  kur13();applyQ(SET.q);\n")
r("  auInit();checkQuests();\n}","  auInit();checkQuests();REH.basla();\n}")
r("window.__kh={ORM,","window.__kh={REH,EKI:()=>EKI,KOYB,koyYap,ARI,TOP,topVar,topTopla,ariTopla,OLAY,gun13,kalp,dostArt,drawGiy,CIM,hasK,ekiTick,upd13,updNPCs,ortuAl,SET,seasonOK,CKEYS,SELLK,PRODS,")
r("Her gün yemle ve sev; çok sevilen çift ürün verir ve yavrular.","Her gün yemle ve sev; çok sevilen çift ürün verir ve yavrular. <b>Dostluk:</b> köylülere hediye ver, kalpler indirim ve tarif açar. <b>Orman:</b> mantar, böğürtlen, adaçayı topla. <b>Köy:</b> evin kuzeyindeki arsalara okul, kahvehane, sağlık ocağı yaptır.")

r("if(WTH.thunder<=0)burst(160,2.2,.6)","if(WTH.thunder<=0)gokGur()")
r("window.__kh={REH,","window.__kh={AU,SESH,SDG,MUZ,SND3,ses13,")
r("AU,SESH,SDG,MUZ,SND3,ses13,","AU,SESH,SDG,MUZ,SND3,ses13,REH,")

_at=" · Sesler (CC BY, freesound.org, kısaltıldı; sesler serbest lisanslı): “20070812.rooster.wav” dobroide; “Cow.wav” Benboncan; “clucking_chicken.wav” pillonoise; “cock and hen.WAV” Setuniman; “110419-000_sheep_bleating.wav” reinsamba; “1202_sheep_and_goats.wav” reinsamba; “Storm1408201002.mp3” csengeri; “thunderstorm-raw-data.flac” Erdie; “tree frog.wav” reinsamba; “WATER POURING MULTIPLE.mp3” deankonidaris; “crickets.wav” mystiscool; “Birds of the Weerribben-1.aiff” ducksingel; “birds_late_morning.wav” soundbytez; “20080322.wind.medium.wav” dobroide; “20080322.wind.strong.wav” dobroide; “Bees in treetop.wav” J.Zazvurek; “FireBurning_v2.wav” pcaeldries · Çalgı örnekleri: FluidR3 GM (CC BY 3.0) · Ayrıntı: MODELLER.md -->\n</body>"
r(" · Ayrıntı: MODELLER.md -->\n</body>",_at)
