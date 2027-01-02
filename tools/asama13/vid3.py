import re,base64
s=open('t3.py').read()
s=s.replace("{'width':960,'height':500}","{'width':960,'height':540}")
s=s.replace("    pg.goto(","    pg.add_init_script('''(()=>{const pn=performance.now.bind(performance),ra=window.requestAnimationFrame.bind(window);window.__f=null;let q=[];performance.now=()=>window.__f===null?pn():window.__f;window.requestAnimationFrame=c=>window.__f===null?ra(t=>{if(window.__f===null)c(t);else q.push(c)}):(q.push(c),1);window.__basla=()=>{window.__f=pn()};window.__adim=()=>{window.__f+=1000/24;const a=q;q=[];a.forEach(c=>c(window.__f))}})()''')\n    pg.goto(",1)
s=s.replace("/home/claude/kh/steps.py","/home/claude/kh/vsteps.py")
s=s.replace('window.shot--;R(s,c)','window.shot--;if(window.__cam){c.position.set(...window.__cam[0]);c.lookAt(...window.__cam[1]);c.updateMatrixWorld()}R(s,c)')
exec(s)
