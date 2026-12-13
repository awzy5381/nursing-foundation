'use strict';
// Browser test for the timed mock exams and the picture-question mode (uses review-dist).
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const reviewRoot=path.join(__dirname,'review-dist');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://x').pathname,file=p==='/'?'index.html':p.slice(1),full=path.join(reviewRoot,file);
 if(!fs.existsSync(full)||!fs.statSync(full).isFile()){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});fs.createReadStream(full).pipe(res);
});
let checks=0;const ok=(c,m)=>{assert.ok(c,m);checks++;};
async function enterBank(page){
 await page.getByRole('button',{name:'Open SNLE question bank',exact:true}).click();
 const ack=page.getByRole('button',{name:'I understand — continue to SNLE',exact:true});
 if(await ack.count())await ack.click();
 await page.getByRole('heading',{name:'Mock exams',exact:true}).waitFor();
}
async function openBank(page,base){await page.goto(base,{waitUntil:'load'});await enterBank(page);}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch();
 for(const vp of [{width:320,height:640},{width:390,height:844},{width:1280,height:800}]){
  const tag=vp.width+'x'+vp.height;
  const ctx=await browser.newContext({viewport:vp}),page=await ctx.newPage();page.setDefaultTimeout(10000);
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  page.on('dialog',d=>d.accept());
  await openBank(page,base);
  // three tiers with the requested counts and minutes
  const tiers=await page.locator('.mock-tier').evaluateAll(n=>n.map(b=>b.querySelector('strong').textContent+' · '+b.querySelector('span').textContent));
  assert.deepEqual(tiers,['Tier 1 · 50 questions · 50 minutes','Tier 2 · 100 questions · 100 minutes','Tier 3 · 120 questions · 120 minutes'],tag+' tiers');checks++;
  // tier 1: 50 questions, 50:00 timer
  await page.locator('.mock-tier').nth(0).click();
  await page.locator('#mock-timer').waitFor();
  ok(/^(49:5\d|50:00)$/.test(await page.locator('#mock-timer').textContent()),tag+' tier 1 timer starts at 50 minutes');
  ok((await page.locator('.mock-grid .mock-cell').count())===50,tag+' tier 1 has 50 questions');
  ok((await page.locator('.mock-exam .answer-correct,.mock-exam .answer-incorrect').count())===0,tag+' no feedback during exam');
  await page.locator('.mock-exam .answer').first().click();
  ok((await page.locator('.mock-exam .answer[aria-pressed=true]').count())===1,tag+' answer selected and changeable');
  await page.locator('.mock-exam .answer').nth(1).click();
  ok((await page.locator('.mock-exam .answer[aria-pressed=true]').count())===1,tag+' changing answer keeps one selection');
  await page.getByRole('button',{name:'Next →',exact:true}).click();
  ok((await page.locator('#mock-question').textContent()).startsWith('Question 2 of 50'),tag+' next question');
  await page.locator('#mock-mark').click();
  ok((await page.locator('.mock-cell.marked').count())===1,tag+' marked for review');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  ok(overflow<=1,tag+' no horizontal overflow in exam');
  // leave and resume: timer keeps running, answers kept
  await page.getByRole('button',{name:'Leave and resume later',exact:true}).click();
  await page.getByRole('button',{name:'Resume mock exam',exact:true}).click();
  ok((await page.locator('.mock-cell.answered').count())===1,tag+' answers saved after resume');
  await page.reload();await enterBank(page);
  await page.getByRole('button',{name:'Resume mock exam',exact:true}).click();
  ok((await page.locator('.mock-cell.answered').count())===1,tag+' exam survives reload');
  // expire the timer: results appear automatically
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('nursing-mock-v1'));s.endsAt=Date.now()-1000;localStorage.setItem('nursing-mock-v1',JSON.stringify(s));});
  await page.reload();await enterBank(page);
  await page.getByRole('button',{name:'Resume mock exam',exact:true}).click();
  await page.getByRole('heading',{name:'Your result',exact:true}).waitFor();
  ok((await page.locator('.mock-result').textContent()).includes('time ran out'),tag+' auto-submit when time is up');
  ok((await page.locator('.mock-result .stat').textContent())==='0 / 50'||/^\d+ \/ 50$/.test(await page.locator('.mock-result .stat').textContent()),tag+' score out of 50');
  ok((await page.locator('.mock-review-item').count())>0,tag+' review lists missed questions');
  await page.getByRole('button',{name:'Show all questions',exact:true}).click();
  ok((await page.locator('.mock-review-item').count())===50,tag+' show all lists 50 questions');
  await page.getByRole('button',{name:'Back to mock exams',exact:true}).click();
  // tiers 2 and 3: counts and durations, manual submit
  for(const [i,count,mins] of [[1,100,'1:40:00'],[2,120,'2:00:00']]){
   await page.locator('.mock-tier').nth(i).click();await page.locator('#mock-timer').waitFor();
   const t=await page.locator('#mock-timer').textContent();
   ok(t===mins||t===(mins==='1:40:00'?'1:39:59':'1:59:59'),tag+' tier '+(i+1)+' timer '+t);
   ok((await page.locator('.mock-grid .mock-cell').count())===count,tag+' tier '+(i+1)+' has '+count+' questions');
   const ids=await page.evaluate(()=>JSON.parse(localStorage.getItem('nursing-mock-v1')).ids);
   ok(new Set(ids).size===count,tag+' no repeated questions');
   await page.locator('.mock-submit').click();
   await page.getByRole('heading',{name:'Your result',exact:true}).waitFor();
   await page.getByRole('button',{name:'Back to mock exams',exact:true}).click();
  }
  // picture questions
  const card=page.locator('.picture-card');await card.waitFor();
  ok((await card.textContent()).includes('93 questions built around an image'),tag+' picture card counts 93');
  await page.getByRole('button',{name:'Practice picture questions',exact:true}).click();
  const img=page.locator('.question-picture img');await img.waitFor();
  await page.waitForFunction(() => {
   const picture=document.querySelector('.question-picture img');
   return picture?.complete && picture.naturalWidth>0;
  });
  ok((await img.getAttribute('alt')).length>10,tag+' picture has alt text');
  for(let k=0;k<5;k++){
   ok((await page.locator('.question-picture img').count())===1,tag+' every picture-mode question shows a picture');
   await page.locator('button.answer').first().click();
   await page.getByRole('button',{name:/Next question|Finish practice/}).click();
  }
  await page.getByRole('button',{name:'Exit practice',exact:true}).click();
  // builder checkbox restricts to pictures
  await page.locator('.snle-picture-only input').check();
  const status=await page.locator('.snle-availability').textContent();
  ok(/^\d+ matching questions available/.test(status)&&parseInt(status)<=93,tag+' picture-only filter: '+status);
  ok(errors.length===0,tag+' page errors '+errors.join('|'));
  await page.screenshot({path:path.join(__dirname,'browser-test-results','mock-picture-'+tag+'.png')});
  await ctx.close();
 }
 await browser.close();server.close();
 console.log('PASS: '+checks+' mock exam and picture-question checks');
})().catch(e=>{console.error(e);server.close();process.exit(1);});
