import json
ok=[];bad=[]
def T(ad,c,ek=''):
    (ok if c else bad).append(ad);print('+' if c else 'XXX',ad,ek)
def ekran(n):
    pg.evaluate("window.shot=1");pg.wait_for_function("window.shot===0",timeout=60000);pg.screenshot(path=f'/home/claude/pano/{n}.jpg',type='jpeg',quality=88)
T('eski kayıtta rehber kapalı',J("return !k.REH.on&&S.reh===99"))
# dostluk
J("k.addInv('bal',20);k.addInv('ekmek',5);k.addInv('sut',9);k.addInv('tereyagi',3);k.addInv('bugday',30);k.addInv('yumurta',6);const n=k.NPCS.find(n=>n.k==='ayse');k.openTalk(n);return 1");pg.wait_for_timeout(200);ekran('d1')
pg.click("#tbtn button:has-text('Hediye')");pg.wait_for_timeout(200);ekran('d2');pg.click("#tq button:has-text('Bal')");pg.wait_for_timeout(200)
T('sevdiği hediye +20 +2',J("return S.dost.ayse")==22,J("return [S.dost.ayse,S.hed.ayse,k.inv('bal')]"));T('günde tek hediye',pg.locator("#tbtn button:has-text('Hediye')").count()==0);ekran('d3')
pg.click("#tbtn button:has-text('Kapat')")
T('çörek kilitli',J("return !k.RECIPES.find(r=>r.id==='corek').sart()"));J("k.dostArt('ayse',20);k.dostArt('hasan',45);k.dostArt('kemal',85);k.dostArt('mehmet',85);return 1")
T('çörek açıldı, baklava kilitli',J("return k.RECIPES.find(r=>r.id==='corek').sart()&&!k.RECIPES.find(r=>r.id==='baklava').sart()"))
J("S.money=50000;k.openMarket('al')");pg.wait_for_timeout(150);T('tohum %15 ucuz',pg.evaluate("document.querySelector('#mlist').innerText").find('₺51')>=0);J("k.openMarket('gel')");pg.wait_for_timeout(200);tx=pg.evaluate("document.querySelector('#mlist').innerText");T('okul %10 indirimli ₺10.800','10.800' in tx);ekran('d4');pg.click('#mx')
# ekilen ölmez + hava
J("W.tiles.slice(0,40).forEach((T,i)=>{T.st=0;T.s=2;T.crop=i%2?'havuc':'bugday';T.age=0;T.w=1;k.refreshTile(T)});S.olay='don';S.ortu=0;k.WTH.r=0;k.WTH.type='clear';k.WTH.target=0;return 1")
J("k.dayEnd();return 1");a=J("return W.tiles.slice(0,40).map(T=>T.age)");T('don: yarısı büyüdü, hiçbiri ölmedi',a.count(1)==20 and a.count(0)==20 and J("return W.tiles.slice(0,40).every(T=>T.crop)"),(a.count(0),a.count(1)))
J("W.tiles.slice(0,40).forEach(T=>{T.w=1;T.age=0});S.olay='firtina';S.ortu=S.day;k.dayEnd();return 1");a=J("return W.tiles.slice(0,40).map(T=>T.age)");T('örtülüyken hepsi büyüdü',a.count(1)==40)
J("W.tiles.slice(0,40).forEach(T=>{T.w=1});S.olay='kurak';S.time=13*60+5;S.kurudu=0;return 1");pg.wait_for_timeout(700);T('kurak: öğleden sonra kurudu',J("return W.tiles.slice(0,40).filter(T=>T.w).length")==0)
# 48 gün benzetimi: hiçbir ekin kaybolmaz, olaylar gerçekleşir
r=J("S.olay='';const say={};let n0=W.tiles.filter(T=>T.crop).length;for(let i=0;i<72;i++){k.dayEnd();say[S.olay||'yok']=(say[S.olay||'yok']||0)+1}return [say,n0,W.tiles.filter(T=>T.crop).length,S.day,S.season]");T('72 günde ekin kaybı yok',r[1]==r[2],r)
J("k.SET.afet=0;S.olay=S.olay2='';for(let i=0;i<24;i++)k.dayEnd();return 1");T('ayar kapalıyken olay yok',J("return !S.olay&&!S.olay2"));J("k.SET.afet=1")
# arı, toplama
J("S.upg.kovan=3;S.bal=0;return 1");pg.wait_for_timeout(900);J("while(S.season===3)k.dayEnd();k.dayEnd();return 1");b=J("return S.bal");T('kovan bal verdi',b>0,b);J("P.x=k.ARI.x;P.z=k.ARI.z-1.6;return 1");pg.wait_for_timeout(300);T('bal al düğmesi',J("const n=k.nearInfo();return n&&n.k==='ari'"),J("const n=k.nearInfo();return n&&n.h"));c=J("const a=k.inv('bal');P.busy=0;k.doAction();return k.inv('bal')-a");T('bal çantaya girdi',c==b)
J("const s=k.TOP.L.find(s=>k.topVar(s.i));P.x=s.x+.8;P.z=s.z+.8;window.__i=s.i;return 1");pg.wait_for_timeout(900);T('topla düğmesi',J("const n=k.nearInfo();return n&&n.k==='topla'"),J("const n=k.nearInfo();return n&&n.h"));J("P.busy=0;k.doAction();return 1");T('toplandı, yarına kadar boş',J("return !k.topVar(window.__i)&&S.cnt.topla===1"))
# köy
J("S.money=90000;k.koyYap('okul');k.koyYap('kahve');k.koyYap('saglik');S.upg.ekici=1;return 1");pg.wait_for_timeout(3500);T('4 yeni kişi',J("return k.NPCS.length")==8)
# çok oyunculu kayıt gidiş dönüş
r=J("const f=k.MPAD.flat();const bad=Object.keys(f).filter(x=>/[.#$\\[\\]]/.test(x)||f[x]===undefined);return [Object.keys(f).length,bad,Object.keys(f).filter(x=>/^(koy|dost|hed|tp|kv|olay|bal)/.test(x)).slice(0,12)]");T('çok oyunculu alan adları geçerli',not r[1],r)
J("k.MPAD.put('dost/hasan',77);k.MPAD.put('koy/okul',1);return 1");T('put çalışıyor',J("return S.dost.hasan===77"))
# kayıt ve yeniden açılış
J("S.giy={s:'fotr',g:2,p:1,m:0};S.upg.gs_fotr=1;k.giydir();k.save();return 1");s0=J("return JSON.stringify([S.dost,S.koy,S.upg,S.giy,S.tiles&&S.tiles.length])")
pg.reload();pg.wait_for_function("window.__kh&&document.getElementById('bgo').style.display==='block'",timeout=180000);pg.evaluate("""()=>{const k=__kh,R=k.renderer.render.bind(k.renderer);window.shot=0;window.__R=R;k.renderer.render=(s,c)=>{if(window.shot||k.renderer.getRenderTarget()){if(!k.renderer.getRenderTarget())window.shot--;R(s,c)}};document.getElementById('bgo').click();}""");pg.wait_for_timeout(2500)
T('kayıt aynen geri geldi',s0==J("return JSON.stringify([S.dost,S.koy,S.upg,S.giy,S.tiles&&S.tiles.length])"));T('köy ve kişiler yerinde',J("return k.NPCS.length===8&&!!k.KOYB.okul.o"))
J("P.x=-9;P.z=-37;k.openBag('giy');return 1");pg.wait_for_timeout(400);ekran('d5');J("S.upg.gmont=1;S.giy={s:'bere',g:2,p:3,m:1,mr:6};k.giydir();k.openBag('giy');return 1");pg.wait_for_timeout(300);ekran('d6');pg.click('#bagx')
J("k.openBag('kar');return 1");pg.wait_for_timeout(200);ekran('d7');pg.click('#bagx');J("k.openBag('har');return 1");pg.wait_for_timeout(200);ekran('d8');pg.click('#bagx')
print('GEÇEN',len(ok),'KALAN',bad)
