'use strict';
// Actual browser smoke test; no deployment, external API or patient information.
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,webkit}=require('playwright');
const {lessons,stages,lessonsForStage}=require('./content.js');
const root=__dirname;
const arabicOnly=process.env.NURSING_ARABIC_ONLY==='1';
const reviewRoot=arabicOnly?root:path.join(root,'review-dist');
const media=JSON.parse(fs.readFileSync(path.join(root,'app.js'),'utf8').match(/const educationalMedia=(\{[^\n]*\});/)[1]);
const allowed=new Set(['/','/index.html','/style.css','/content.js','/app.js','/i18n.js','/lessons-ar.js','/curriculum.js','/question-ideas-ar/anatomy.js','/question-ideas-ar/part-01.js','/question-ideas-ar/part-02.js','/question-ideas-ar/part-03.js','/question-ideas-ar/part-04.js','/question-ideas-ar/part-05.js','/question-ideas-ar/part-06.js','/question-ideas-ar/part-07.js','/question-ideas-ar/part-08.js','/question-ideas-ar/part-09.js','/question-ideas-ar/part-10.js','/question-ideas-ar/part-11.js','/question-ideas-ar/part-12.js','/question-ideas-ar/part-13.js','/question-ideas-ar/part-14.js','/question-ideas-ar/part-15.js','/question-ideas-ar/part-16.js','/question-ideas-ar/part-17.js','/question-ideas-ar/original-lessons-01.js','/question-ideas-ar/original-lessons-02.js','/question-ideas-ar/original-bank-cases.js','/question-ideas-ar/original-revisions.js',...Array.from({length:14},(_,i)=>'/question-bank/part-'+(i+1)+'.js'),...Object.values(media).map(item=>'/'+item.local)]);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg'};
if(!arabicOnly)for(const item of Object.values(media))assert.ok(fs.existsSync(path.join(reviewRoot,item.local)),'Run node build-review.js before browser testing: missing '+item.local);
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const p=url.pathname;
 if(!allowed.has(p)){res.writeHead(404);res.end();return;}
 const file=p==='/'?'index.html':p.slice(1);
 if(!fs.existsSync(path.join(reviewRoot,file))){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-store'});
 fs.createReadStream(path.join(reviewRoot,file)).pipe(res);
});
const views=[{width:320,height:640},{width:360,height:800},{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:844,height:390}];
const out=path.join(root,'browser-test-results');
fs.mkdirSync(out,{recursive:true});
let checks=0;
function eq(a,b,label){assert.equal(a,b,label);checks++;}
async function visible(loc,label){await loc.waitFor({state:'visible'});eq(await loc.isVisible(),true,label);}
async function snleLayout(page,label){
 const metrics=await page.locator('.snle-feature').evaluate(card=>{
  const copy=card.querySelector('.snle-feature-copy'),title=copy.querySelector('h2'),button=card.querySelector('.snle-open');
  const cr=card.getBoundingClientRect(),tr=title.getBoundingClientRect(),br=button.getBoundingClientRect();
  return {cardWidth:cr.width,cardHeight:cr.height,copyWidth:copy.getBoundingClientRect().width,titleHeight:tr.height,titleBottom:tr.bottom,buttonTop:br.top,buttonWidth:br.width};
 });
 assert.ok(metrics.copyWidth>=metrics.cardWidth*.65,label+' collapsed SNLE copy '+JSON.stringify(metrics));checks++;
 assert.ok(metrics.cardHeight<420&&metrics.titleHeight<160,label+' excessive SNLE wrapping '+JSON.stringify(metrics));checks++;
 assert.ok(metrics.buttonTop>=metrics.titleBottom&&metrics.buttonWidth<=metrics.copyWidth+1,label+' overlapping SNLE action '+JSON.stringify(metrics));checks++;
}
async function layout(page,label){
 const result=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth,images:[...document.querySelectorAll('main img')].filter(i=>!i.hidden&&i.complete&&i.naturalWidth===0).length}));
 assert.ok(result.scroll<=result.width+1,label+' horizontal overflow '+JSON.stringify(result));checks++;
 if(!arabicOnly)eq(result.images,0,label+' broken images');
}
const click=(page,name)=>page.getByRole('button',{name,exact:true}).click();
const heading=(page,name)=>page.getByRole('heading',{name,exact:true});
async function testView(browser,engine,viewport,base){
 const ctx=await browser.newContext({viewport});
 // The isolated localization check does not verify images and never downloads remote media.
 if(arabicOnly)await ctx.route('**/*',route=>route.request().resourceType()==='image'||!route.request().url().startsWith(base)?route.abort():route.continue());
 const page=await ctx.newPage();page.setDefaultTimeout(10000);
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 const tag=engine+'-'+viewport.width+'x'+viewport.height;
 try{
  await page.goto(base,{waitUntil:'load'});
  await visible(heading(page,'What would you like to do?'),'welcome choice');
  eq(await page.locator('.welcome-choice').count(),2,'two welcome choices');
  await page.keyboard.press('Tab');
  eq(await page.evaluate(()=>document.activeElement?.textContent),'Skip to content','keyboard skip link');
  await page.keyboard.press('Enter');
  eq(await page.evaluate(()=>document.activeElement?.id),'main','skip link focus');
  await page.getByRole('button',{name:'Choose your year',exact:true}).click();
  await visible(heading(page,'Choose your nursing year'),'year picker');
  await layout(page,tag+' picker');
  eq(await page.locator('.year-card').count(),5,'five redesigned year cards');
  eq(await page.locator('.year-card .stage-mark').count(),5,'five decorative year marks');
  eq(await page.locator('nav button').count(),3,'exactly three main tabs');
  const theme0=await page.evaluate(()=>document.documentElement.dataset.theme);
  await page.locator('#theme-switch').click();
  eq(await page.evaluate(()=>document.documentElement.dataset.theme),theme0==='dark'?'light':'dark','theme switch toggles');
  await page.locator('#theme-switch').click();
  eq(await page.evaluate(()=>document.documentElement.dataset.theme),theme0,'theme switch restores');
  // SNLE must be visible and usable even without choosing a nursing year.
  await visible(page.locator('.snle-feature'),'SNLE on year picker');
  await snleLayout(page,tag+' English SNLE picker');
  await click(page,'Open SNLE question bank');
  await visible(heading(page,'SNLE — Saudi Nursing License Exam'),'standalone SNLE');
  await visible(heading(page,'About these practice questions'),'source acknowledgement before entering SNLE');
  const sourceDisclosure=page.locator('.snle-source-details summary');
  await visible(sourceDisclosure,'source count and disclosure');
  assert.match(await sourceDisclosure.textContent(),/View study filenames \(32\)/);
  await sourceDisclosure.click();
  const listedSourceFiles=await page.locator('.snle-source-files li').allTextContents();
  eq(new Set(listedSourceFiles).size,listedSourceFiles.length,'distinct source filenames');
  const namedSourceFiles=new Set([...require('./question-bank/part-8.js'),...require('./question-bank/part-9.js'),...require('./question-bank/part-10.js')]
   .flatMap(q=>q.pdfSource.split(';').map(source=>source.trim().match(/^(.+?\.(?:pdf|docx))(?=,|$)/i)?.[1])).filter(Boolean));
  eq(listedSourceFiles.length,namedSourceFiles.size+7,'all cited files and seven original files are listed');
  for(const source of namedSourceFiles)assert.ok(listedSourceFiles.includes(source),'missing disclaimer filename: '+source);
  assert.ok(listedSourceFiles.includes('snle_remaining_questions.csv'),'missing CSV source attribution');
  eq(await page.locator('.snle-source-files a').count(),0,'no links to source files');
  await visible(page.getByText('Leadership practice questions were also supplied as text.',{exact:true}),'text source attribution');
  eq(await page.locator('.snle-source-notice a').count(),1,'submission email is the only link');
  eq(await page.locator('.bank-search-input').count(),0,'questions inaccessible before acknowledgement');
  await visible(page.getByRole('link',{name:'iculearningplatform@gmail.com'}),'submission email');
  await click(page,'I understand — continue to SNLE');
  await visible(heading(page,'Build your SNLE practice session'),'SNLE session builder');
  eq(await page.locator('#snle-count').getAttribute('max'),'200','maximum 200 questions');
  eq(await page.locator('#snle-mode input:checked').getAttribute('value'),'unanswered','unanswered-only default');
  await page.locator('#snle-topic').selectOption('pediatric');
  await page.locator('#snle-count').fill('200');
  assert.ok((await page.locator('.snle-availability').textContent()).includes('200 in this session'),'topic caps session to available questions');checks++;
  await page.locator('#snle-topic').selectOption('all');
  await visible(page.getByText('3380 matching questions available · 200 in this session',{exact:true}),'200-question session available');
  await page.locator('#snle-count').fill('25');


  eq(await page.evaluate(()=>JSON.parse(localStorage.getItem('nursing-foundation-v1')||'{}').stage||null),null,'SNLE does not select a nursing year');
  await page.getByRole('searchbox',{name:'Search nursing question bank'}).fill('1');
  await click(page,'Search');
  const standaloneQuestion=require('./question-bank/part-1.js')[0];
  await click(page,'Q1 · '+standaloneQuestion.question[0]);
  await visible(heading(page,standaloneQuestion.question[0]),'SNLE question before year selection');
  const originalOrder=await page.locator('.answer').allTextContents();
  await click(page,'Flag question');
  await click(page,standaloneQuestion.question[1][(standaloneQuestion.question[2]+1)%4]);
  await page.reload({waitUntil:'load'});
  await click(page,'Open SNLE exam');
  await click(page,'Continue my session');
  await visible(heading(page,standaloneQuestion.question[0]),'resumed at the saved question');
  eq(JSON.stringify(await page.locator('.answer').allTextContents()),JSON.stringify(originalOrder),'saved choice order');
  eq(await page.locator('.answer[aria-pressed="true"]').count(),1,'saved selected answer');
  eq(await page.locator('#flag-question').getAttribute('aria-pressed'),'true','saved flag');
  await visible(page.getByText('Not quite.',{exact:true}),'saved feedback');
  eq(await page.locator('.option-rationales li:visible').count(),4,'all rationales shown after answering');
  await page.locator('.option-rationales summary').click();
  eq(await page.locator('.option-rationales li:visible').count(),0,'rationales can be collapsed');
  await page.locator('.option-rationales summary').click();
  await page.locator('.general-idea summary').click();
  await visible(page.locator('.general-idea-ar'),'Arabic explanation available in English mode');
  await click(page,'Review lesson · Hand hygiene');
  await visible(heading(page,'Hand hygiene'),'linked SNLE lesson');
  eq(await page.locator('#lesson-quick-review').evaluate(summary=>summary.parentElement.open),true,'quick revision open');
  eq(await page.evaluate(()=>state.stage),null,'lesson review does not choose a year');
  await click(page,'Return to practice question');
  await visible(page.getByText('Not quite.',{exact:true}),'original answer after lesson review');
  eq(JSON.stringify(await page.locator('.answer').allTextContents()),JSON.stringify(originalOrder),'choice order after lesson review');
  eq(await page.locator('.answer[aria-pressed="true"]').count(),1,'selected answer after lesson review');
  await click(page,'Flagged ✓');
  await click(page,'Finish practice');
  await click(page,'Back to practice');
  eq(await page.getByRole('button',{name:'Continue my session',exact:true}).count(),0,'finished session is cleared');
  await visible(page.getByText('0 of 1 answered correctly',{exact:true}),'topic accuracy shows sample size');
  await click(page,'Practice 10 questions from my weak topics');
  const weakSession=await page.evaluate(()=>({
   ids:quizIds,
   topicMatches:quizIds.every(id=>snleTopicById.get(id)===snleTopicById.get('nf-1')),
   fresh:quizIds.filter(id=>typeof state.practiceAnswers[id]!=='boolean').length
  }));
  eq(weakSession.ids.length,10,'weak-topic batch size');
  eq(new Set(weakSession.ids).size,10,'weak-topic batch has unique items');
  eq(weakSession.ids.includes('nf-1'),true,'weak-topic batch includes a missed question');
  eq(weakSession.topicMatches,true,'weak-topic batch stays in the weak topic');
  eq(weakSession.fresh,9,'weak-topic batch mixes missed and new questions');
  await click(page,'Exit practice');
  await click(page,'Choose your nursing year');
  await visible(heading(page,'Choose your nursing year'),'return to year picker');
    // Switching the interface must never change clinical question content.
  await page.locator('#language-switch').click();
  eq(await page.locator('html').getAttribute('lang'),'ar','Arabic language');
  eq(await page.locator('html').getAttribute('dir'),'rtl','right-to-left interface');
  await visible(heading(page,'اختر سنتك الدراسية'),'Arabic year picker');
  await click(page,'السنة الأولى · الأساسيات');
  await visible(heading(page,'دروس قصيرة، وثقة حقيقية.'),'Arabic dashboard');
  await layout(page,tag+' Arabic dashboard');
  await visible(page.locator('.snle-feature').getByRole('heading',{name:'SNLE — اختبار الرخصة السعودية للتمريض'}),'Arabic SNLE feature');
  await snleLayout(page,tag+' Arabic SNLE dashboard');
  await click(page,'متابعة: الخلايا والأنسجة');
  await visible(heading(page,'الخلايا والأنسجة'),'Arabic lesson title');
  await visible(page.getByText('الخلايا هي الوحدات الحية الصغيرة التي يتكوّن منها الجسم.',{exact:true}),'Arabic lesson body');
  for(const label of ['الدرس الكامل','التطبيق السريري','نقاط مهمة للاختبار']){
   await page.locator('summary').filter({hasText:label}).click();
  }
  eq(await page.locator('.curriculum-details[open]').count(),3,'expanded curriculum sections open');
  await visible(page.getByText(require('./curriculum.js').cells.ar[0],{exact:true}),'Arabic full lesson content');
  await layout(page,tag+' Arabic expanded lesson');
  await page.locator('#language-switch').click();
  await page.locator('summary').filter({hasText:'Full Lesson'}).click();
  await visible(page.getByText(require('./curriculum.js').cells.en[0],{exact:true}),'English full lesson content');
  await layout(page,tag+' English expanded lesson');
  await page.locator('#language-switch').click();
  await click(page,'جرّب سؤالًا');
  const originalArabicCheck=lessons.find(l=>l.id==='cells');
  await visible(heading(page,originalArabicCheck.question[0]),'unchanged English question');
  eq(await page.locator('.quiz-card h1').getAttribute('dir'),'ltr','English stem direction');
  await click(page,originalArabicCheck.question[1][originalArabicCheck.question[2]]);
  await visible(page.getByText(require('./question-ideas-ar/anatomy.js').cells,{exact:true}),'Arabic general teaching explanation');
  eq(await page.locator('.general-idea-ar').getAttribute('dir'),'rtl','Arabic explanation direction');
  await page.getByText('عرض الشرح بالإنجليزية',{exact:true}).click();
  await visible(page.getByText(originalArabicCheck.keyIdea,{exact:true}),'English original available');
  eq(await page.locator('.feedback li p').first().getAttribute('lang'),'en','individual rationales remain English');
  await page.locator('#language-switch').click();
  eq(await page.locator('html').getAttribute('dir'),'ltr','English direction');
  await visible(page.getByText('Correct!',{exact:true}),'answer preserved during language switch');
  await click(page,'Exit practice');
  // Arabic question-bank regression: Arabic digits, untouched stem/options and translated general idea.
  await page.locator('#language-switch').click();
  const arabicImported=require('./question-bank/part-10.js').at(-1);
  await page.getByRole('searchbox',{name:'البحث في بنك أسئلة التمريض'}).fill(arabicImported.number.toLocaleString('ar-SA',{useGrouping:false}));
  await click(page,'بحث');
  page.once('dialog',dialog=>dialog.dismiss());
  await click(page,'Q'+arabicImported.number+' · '+arabicImported.question[0]);
  const keptSession=await page.evaluate(()=>JSON.parse(localStorage.getItem('nursing-foundation-v1')).snleSession.ids);
  eq(JSON.stringify(keptSession),JSON.stringify(weakSession.ids),'declining replacement preserves the saved session');
  page.once('dialog',dialog=>dialog.accept());
  await click(page,'Q'+arabicImported.number+' · '+arabicImported.question[0]);
  eq(await page.locator('.quiz-card h1').getAttribute('dir'),'ltr','Arabic bank English stem direction');
  await click(page,'عرض التلميح');
  assert.ok(await page.locator('mark.question-clue').count()>0,'Arabic mode hint highlights original English');checks++;
  eq(await page.locator('.quiz-card h1').textContent(),arabicImported.question[0],'Arabic mode hint preserves stem');
  eq(await page.locator('#feedback').count(),0,'Arabic hint does not reveal answer');
  await click(page,'إخفاء التلميح');
  const arabicChoices=await page.locator('.answer').allTextContents();
  eq(JSON.stringify(arabicChoices.slice().sort()),JSON.stringify(arabicImported.question[1].slice().sort()),'Arabic mode answer choices unchanged');
  await click(page,arabicImported.question[1][arabicImported.question[2]]);
  await visible(page.getByText(require('./question-ideas-ar/part-17.js')[arabicImported.id],{exact:true}),'Arabic bank explanation');
  await layout(page,tag+' Arabic bank feedback');
  await click(page,'إنهاء التدريب');
  await page.reload({waitUntil:'load'});
  eq(await page.locator('html').getAttribute('dir'),'rtl','Arabic language survives reload');
  await page.locator('#language-switch').click();
  eq(await page.locator('html').getAttribute('dir'),'ltr','return to English after reload');
  await click(page,'Choose your year');
  await click(page,'Change year');
  await click(page,'Year 2 · Clinical foundations');
  await click(page,'Practice');
  const adultPath=page.locator('.resus-pathway').filter({hasText:'Adult BLS and AED'});
  await adultPath.locator('summary').click();
  eq(await adultPath.locator('.resus-step:visible').count(),4,'adult BLS flow visible');
  await visible(adultPath.getByRole('link',{name:'Open the AHA algorithm'}),'official BLS algorithm link');
  await page.locator('#language-switch').click();
  const arabicPath=page.locator('.resus-pathway').filter({hasText:'الإنعاش الأساسي للبالغين ومزيل الرجفان'});
  await arabicPath.locator('summary').click();
  await layout(page,tag+' Arabic resuscitation pathway');
  await arabicPath.getByRole('button',{name:'تدرّب على 4 قرارات'}).click();
  eq(await page.locator('.quiz-card h1').getAttribute('dir'),'ltr','resuscitation stem in original English');
  const learningItems=require('./content.js').resuscitationBank;
  const visibleQuestion=await page.locator('.quiz-card h1').textContent();
  const mastery=learningItems.find(q=>q.question[0]===visibleQuestion);
  assert.equal(mastery.pathway,'adult');
  await click(page,mastery.question[1][mastery.question[2]]);
  const comparison=require('./content.js').answerDistinctions[mastery.id];
  await visible(page.getByText(comparison[1],{exact:true}),'Arabic comparison after answering');
  await visible(page.getByText(mastery.keyIdeaAr,{exact:true}),'Arabic resuscitation explanation');
  await page.locator('#language-switch').click();
  await click(page,'Exit practice');
  if(arabicOnly){eq(errors.length,0,tag+' JavaScript errors: '+errors.join('; '));console.log('PASS Arabic localization '+tag);return;}
  await click(page,'Change year');
  await click(page,'Year 1 · Foundations');
  await visible(page.locator('.learning-hero'),'redesigned learning hero');
  eq(await page.locator('.learning-summary .summary-tile').count(),3,'dashboard summary');
  await page.getByRole('searchbox',{name:'Find a lesson'}).fill('cells');
  await visible(page.locator('.finder-result').filter({hasText:'Cells and tissues'}),'scoped lesson search result');
  await layout(page,tag+' lesson search');
  await page.getByRole('searchbox',{name:'Find a lesson'}).fill('acls');
  await visible(page.getByText('No matching lessons in this year. Try another word.',{exact:true}),'search stays within year');
  await click(page,'Clear');
  eq(await page.locator('#lesson-search-results').isVisible(),false,'clear hides search results');
  eq(await page.evaluate(()=>document.activeElement?.id),'lesson-search','clear restores search focus');
  eq(await page.locator('.subject-grid .subject-card').count(),5,'five year 1 subject cards');
  eq(await page.locator('.subject-grid .subject-mark').count(),5,'subject icons present');
  eq(await page.locator('.subject-grid .subject-cover').count(),5,'subject covers present');
  await layout(page,tag+' learning dashboard');
  await click(page,'Continue: Cells and tissues');
  await visible(heading(page,'Cells and tissues'),'first lesson');
  await layout(page,tag+' lesson');
  eq(await page.locator('.key-points li').count(),3,'three styled key points');
  await visible(page.locator('.reader-context'),'lesson context');
  await visible(page.locator('.next-lesson'),'next lesson preview');
  await visible(page.locator('.lesson-example').filter({has:page.getByRole('heading',{name:'Example',exact:true})}),'lesson example');
  await visible(page.locator('.lesson-example').filter({has:page.getByRole('heading',{name:'Apply it',exact:true})}),'lesson apply-it section');
  // Returning to the year should preserve the subject and focus the originating lesson.
  await click(page,'← Year lessons');
  await visible(page.locator('#lesson-row-cells'),'originating lesson remains visible');
  eq(await page.evaluate(()=>document.activeElement?.id),'lesson-row-cells','return restores lesson focus');
  eq(await page.locator('#module-body').getAttribute('aria-expanded'),'true','originating subject remains expanded');
  await visible(page.locator('.subject-overview'),'expanded subject overview');
  await visible(page.getByRole('button',{name:'Continue subject',exact:true}),'continue subject action');
  await visible(page.getByRole('button',{name:'Practice this subject',exact:true}),'subject practice action');
  eq(await page.locator('.subject-lesson-item').count(),lessonsForStage('y1').filter(l=>l.group==='body').length,'numbered subject lessons');
  await layout(page,tag+' returned subject');
  await page.locator('#lesson-row-cells').click();
  await visible(heading(page,'Cells and tissues'),'reopen originating lesson');
  await click(page,'Done · continue');
  await visible(heading(page,"Skin and its protective role"),'next lesson');
  await page.reload({waitUntil:'load'});
  await click(page,'Choose your year');
  await visible(heading(page,'Small lessons. Real confidence.'),'restore stage');
  eq(await page.evaluate(()=>JSON.parse(localStorage.getItem('nursing-foundation-v1')).done.includes('cells')),true,'saved lesson survives reload');
  await click(page,'Practice');await visible(page.locator('.practice-hero'),'quick quiz banner');await visible(page.locator('.practice-overview'),'practice summary');eq(await page.locator('.practice-activity').count(),3,'three practice activities');await layout(page,tag+' practice home');await click(page,'Review anatomy');
  const item=require('./content.js').anatomyReview[0];
  await click(page,item.question[1][item.question[2]]);
  await visible(page.getByText('Correct!',{exact:true}),'feedback');
  await layout(page,tag+' quiz feedback');
  await click(page,'Review lesson');await click(page,'Return to practice question');
  await visible(page.getByText('Correct!',{exact:true}),'return to same question');
  eq(await page.locator('.answer:disabled').count(),3,'answered choices disabled');
  await click(page,'Exit practice');
  // Full-bank student experience in both browser engines and every viewport.
  await visible(heading(page,'SNLE — Saudi Nursing License Exam'),'full bank entry');
  eq(await page.locator('#snle-bank').evaluate(el=>!!(el.compareDocumentPosition(document.querySelector('.practice-hero'))&Node.DOCUMENT_POSITION_FOLLOWING)),true,'SNLE appears above year-specific practice');
  const firstImported=require('./question-bank/part-1.js')[0];
  await page.getByRole('searchbox',{name:'Search nursing question bank'}).fill('1');
  await click(page,'Search');
  await click(page,'Q1 · '+firstImported.question[0]);
  eq(await page.locator('.answer').count(),4,'four imported answer choices');
  await click(page,'Show hint');
  assert.ok(await page.locator('mark.question-clue').count()>0,'hint highlights wording');checks++;
  eq(await page.locator('.quiz-card h1').textContent(),firstImported.question[0],'hint preserves original wording');
  eq(await page.locator('#feedback').count(),0,'hint does not show answer');
  await click(page,'Hide hint');
  await click(page,'Flag question');
  eq(await page.getByRole('button',{name:'Flagged ✓',exact:true}).getAttribute('aria-pressed'),'true','flag selected');
  await click(page,'Report question');
  const reportLink=page.getByRole('link',{name:'Incorrect answer or explanation'});
  await visible(reportLink,'report reason');
  assert.ok((await reportLink.getAttribute('href')).includes('nf-1'),'report includes stable question ID');checks++;
  await click(page,'Report question');
  await click(page,firstImported.question[1][firstImported.question[2]]);
  await visible(heading(page,'Understand the question'),'separate concept explanation');
  await visible(page.locator('.option-rationales summary'),'answer rationale toggle');
  await visible(heading(page,'Sources'),'imported citations');
  await visible(heading(page,'Similar questions'),'related practice');
  await layout(page,tag+' imported feedback');
  await click(page,'Practice all 3 similar questions');
  await visible(page.getByRole('button',{name:'Return to original question',exact:true}).first(),'return to original');
  await page.getByRole('button',{name:'Return to original question',exact:true}).first().click();
  await visible(page.getByText('Correct!',{exact:true}),'original answer restored');
  await click(page,'Exit practice');
  await page.reload({waitUntil:'load'});
  await click(page,'Practice');
  await click(page,'Review flagged questions (1)');
  await visible(heading(page,firstImported.question[0]),'flag survives reload');
  await click(page,'Flagged ✓');
  await click(page,'Exit practice');
  await click(page,'Progress');
  await visible(heading(page,'Your progress'),'progress');
  eq(await page.locator('.progress-overview .stat-card').count(),3,'three redesigned statistics');
  eq(await page.locator('.progress-subject').count(),5,'year one progress cards');
  await layout(page,tag+' progress');
  // Every resuscitation pathway is reached by real visible navigation.
  for(const [id,group,n] of [['y2','bls',9],['y4','acls',8],['grad','codepractice',4]]){
   await click(page,'Change year');
   const stage=stages.find(s=>s.id===id);await click(page,stage.name+' · '+stage.title);
   await click(page,'Practice');
   await click(page,'Start resuscitation quiz · '+n+' questions');
   const first=lessonsForStage(id).find(l=>l.group===group);
   await visible(heading(page,first.question[0]),group+' quiz');
   await click(page,first.question[1][first.question[2]]);
   await visible(page.getByText('Correct!',{exact:true}),group+' correct answer');
   await layout(page,tag+' '+group);
   await click(page,'Exit practice');
   await click(page,'Start resuscitation scenarios · 2');
   await visible(page.locator('.scenario-story'),group+' scenario');
   await visible(page.locator('.quiz-tracker'),group+' progress tracker');
   const cases=require('./content.js').scenariosForStage(id).filter(c=>lessons.find(l=>l.id===c.lesson).group===group);
   await click(page,cases[0].question[1][(cases[0].question[2]+1)%3]);
   await click(page,'Next question →');
   await click(page,cases[1].question[1][cases[1].question[2]]);
   await click(page,'Finish practice');
   await visible(page.locator('.result-ring'),'score ring');
   eq(await page.locator('.missed-topic').count(),1,'one missed scenario');
   await layout(page,tag+' results');
   await click(page,'Retry this session’s missed questions');
   await visible(heading(page,cases[0].question[0]),'retry missed scenario');
   await click(page,'Exit practice');
  }
  await click(page,'Change year');await click(page,'Year 1 · Foundations');
  eq(await page.evaluate(()=>JSON.parse(localStorage.getItem('nursing-foundation-v1')).done.includes('cells')),true,'year switching preserves completion');
  // Normal student mode must not load draft generated illustrations.
  await click(page,"Continue: Skin and its protective role");
  for(const item of Object.values(media)){
   const response=await ctx.request.get(base+item.local);
   eq(response.status(),200,'packaged image '+item.local);
   assert.ok(response.headers()['content-type'].startsWith('image/'),'image response type');checks++;
  }
  await page.locator('.educational-media img').waitFor({state:'visible'});
  await page.waitForFunction(()=>{const img=document.querySelector('.educational-media img');return img&&img.complete&&img.naturalWidth>0});
  eq(await page.locator('.image-load-warning').isVisible(),false,'skin image successfully displayed');
  eq(await page.locator('main img.generated-visual, main .generated-visual img').count(),0,'draft visual hidden');
  eq(errors.length,0,tag+' JavaScript errors: '+errors.join('; '));
  console.log('PASS '+tag);
 }catch(e){
  await page.screenshot({path:path.join(out,tag+'.png'),fullPage:true}).catch(()=>{});
  throw e;
 }finally{await ctx.close();}
}
(async()=>{
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const base='http://127.0.0.1:'+server.address().port+'/';
 try{
  for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
   const browser=await engine.launch();
   try{for(const viewport of views)await testView(browser,name,viewport,base);}
   finally{await browser.close();}
  }
  console.log('PASS '+checks+' actual-browser assertions across 12 engine/viewport combinations'+(arabicOnly?' (Arabic localization only; images excluded)':''));
 }finally{server.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
