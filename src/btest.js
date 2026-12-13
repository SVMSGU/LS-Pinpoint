const { chromium } = require("/opt/npm-tools/node_modules/playwright");
let bad=0;const fail=m=>{bad++;console.log("FAIL",m)};
(async()=>{
 const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});
 for(const scheme of ["light","dark"]){
 const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme});
 await ctx.route(/^https?:|^\/\//,r=>r.abort());
 await ctx.addInitScript(()=>{window.__ev=[];window.goatcounter={count:o=>window.__ev.push(o.path)};});
 await ctx.grantPermissions(["clipboard-read","clipboard-write"]);
 const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
 await p.goto("file://"+__dirname+"/site/index.html");
 await p.check("#agree");await p.click("#go");
 await p.check('.wk[value="1"]');await p.check('.wk[value="5"]');await p.check('.wk[value="9"]');await p.check('.wk[value="14"]');
 await p.screenshot({path:`/tmp/dg/setup-${scheme}.png`,fullPage:true});
 await p.click("#start");
 // answer: recall right, one-step wrong for 2 ladders, multistep wrong for 1
 const info=await p.evaluate(()=>S.order.map(s=>({l:s[0],lv:s[1],c:LAD[S.ladders[s[0]]].items[s[1]].correct})));
 for(let i=0;i<12;i++){const q=info[i];let pick=q.c;
   if((q.lv==="O"&&q.l<2)||(q.lv==="M"&&q.l===2)) pick=(q.c+1)%5;
   if(i===0){await p.click(`[data-opt="${(q.c+2)%5}"]`);} // change once
   await p.click(`[data-opt="${pick}"]`);
   if(i===0) await p.screenshot({path:`/tmp/dg/q-${scheme}.png`,fullPage:true});
   if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) fail("overflow q"+i);
   await p.click("#next");}
 const n=await p.$$eval(".tagset",x=>x.length); if(n!==3) fail("tagsets "+n);
 const sets=await p.$$(".tagset");
 for(let k=0;k<n;k++){ await p.locator(".tagset").nth(k).locator("input").nth(k%4).check(); }
 if(await p.$("#code")) fail("code shown before send");
 if(await p.isEnabled("#tosend")===false) fail("tosend disabled");
 await p.click("#tosend");
 const code=await p.textContent("#code");
 if((await p.$$(".mailbtn")).length!==3) fail("mail"); if(!code.startsWith("LSC1-")) fail("code");
 await p.screenshot({path:`/tmp/dg/res-${scheme}.png`,fullPage:true});
 console.log(scheme,"events",JSON.stringify(await p.evaluate(()=>window.__ev)),"code len",code.length);
 if(errs.length) fail(errs.join());
 // strategist
 const s=await ctx.newPage();const e2=[];s.on("pageerror",e=>e2.push(e.message));
 await s.setViewportSize({width:1000,height:900});
 await s.goto("file://"+__dirname+"/strategist.html");
 await s.fill("#in","Hi Dr A here is my code\n"+code+"\nthanks");await s.click("#run");
 const t=await s.textContent("#out"); if(!/Pattern/.test(t)) fail("report "+(await s.textContent("#err")));
 await s.screenshot({path:`/tmp/dg/strat-${scheme}.png`,fullPage:true});
 if(e2.length) fail(e2.join());
 await ctx.close();}
 await b.close();console.log(bad?bad+" failures":"ALL PASS");
})();
