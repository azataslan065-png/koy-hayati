ok=[];bad=[]
def T(ad,c,ek=''):
    (ok if c else bad).append(ad);print('+' if c else 'XXX',ad,ek)
def ekran(n):
    pg.evaluate("window.shot=1");pg.wait_for_function("window.shot===0",timeout=60000);pg.screenshot(path=f'/home/claude/pano/{n}.jpg',type='jpeg',quality=88)
pg.wait_for_timeout(1500)
T('rehber açıldı',J("return k.REH.on&&k.REH.adim()===0"))
ekran('r1')
J("const n=k.NPCS.find(n=>n.k==='hasan');P.x=n.x+1.6;P.z=n.z;return 1");pg.wait_for_timeout(600)
T('hasan yanında konuş',J("const n=k.nearInfo();return n&&n.k==='npc'"),J("return JSON.stringify(k.nearInfo()&&k.nearInfo().lab)"))
J("k.doAction()");pg.wait_for_timeout(300);ekran('r2');pg.click("#tbtn button:has-text('Başlayalım')");pg.wait_for_timeout(400)
T('1. adım',J("return k.REH.adim()")==1)
def karede(f,tool,n):
    for i in range(n):
        J("const T=W.tiles.find(T=>T.fi===0&&("+f+"));S.tool=%d;P.x=T.x;P.z=T.z+1.7;P.h=Math.PI/2;P.busy=0;k.doAction();return 1"%tool);pg.wait_for_timeout(750)
karede("T.s===0&&!T.st",0,3);pg.wait_for_timeout(400);T('3 kare sürüldü → ekim',J("return k.REH.adim()")==2,J("return [S.cnt.plow,k.REH.adim()]"));ekran('r3')
karede("T.s===1",1,3);pg.wait_for_timeout(400);T('ekim → sulama',J("return k.REH.adim()")==3,J("return [S.cnt.plant]"))
karede("T.s===2&&!T.w",2,3);pg.wait_for_timeout(400);T('sulama → kuyu',J("return k.REH.adim()")==4)
J("P.x=W.well.x+2;P.z=W.well.z+1;k.doAction()");pg.wait_for_timeout(700);T('kuyu → satış',J("return k.REH.adim()")==5 and J("return k.inv('marul')")>=5)
J("P.x=W.market.x;P.z=W.market.z;k.openMarket('sat')");pg.wait_for_timeout(300);pg.click("#mlist button:has-text('Hepsi')");pg.click('#mx');pg.wait_for_timeout(700);T('satış → bitti',J("return k.REH.adim()")==6);ekran('r4')
m=J("return S.money");pg.click("#reh button");T('rehber kapandı',J("return !k.REH.on&&S.reh===99"),m)
