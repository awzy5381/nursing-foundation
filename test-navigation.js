'use strict';
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
let focused=null;
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.style={};this.dataset={};this.textContent='';}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=nodes;}
 insertBefore(n,b){const i=this.children.indexOf(b);this.children.splice(i<0?this.children.length:i,0,n);}
 setAttribute(k,v){this.attrs[k]=v;}
 removeAttribute(k){delete this.attrs[k];}
 addEventListener(k,fn){this.events[k]=fn;}
 focus(){focused=this;}
 click(){if(!this.disabled)this.events.click?.();}
}
const main=new Element('main');
const nav=['learn','practice','progress'].map(v=>{const n=new Element('button');n.dataset.view=v;return n;});
const walk=n=>[n,...n.children.flatMap(walk)];
const find=(label)=>{const n=walk(main).find(e=>e.tagName==='button'&&e.textContent===label);assert.ok(n,'Missing button: '+label);return n;};
const click=label=>find(label).click();
const storage=new Map();
const ctx=vm.createContext({document:{querySelector:()=>main,querySelectorAll:()=>nav,createElement:t=>new Element(t),getElementById:id=>walk(main).find(n=>n.id===id)},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},window:{confirm:()=>true}});
for(const file of ['content.js','curriculum.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
const check=expr=>vm.runInContext(expr,ctx);
click('Year 1 · Foundations');
click('Continue: Cells and tissues');
assert.equal(check('current'),'cells');
click('Done · continue');
assert.equal(check('current'),'skin');assert.ok(check("state.done.includes('cells')"));
nav[1].click();click('Review anatomy');
assert.equal(check('quizMode'),'revision');
const answer=check('anatomyReview[0].question[1][anatomyReview[0].question[2]]');
click(answer);assert.ok(walk(main).some(n=>n.textContent==='Correct!'));
click('Review lesson');assert.equal(check('current'),'cells');
nav[0].click();click('Change year');click('Year 2 · Clinical foundations');
assert.equal(check('state.stage'),'y2');assert.ok(check("state.done.includes('cells')"));
nav[1].click();assert.ok(!walk(main).some(n=>n.textContent==='Review anatomy'));
click('Review Year 2');assert.equal(check('quizMode'),'clinical-review');click(check('clinicalReview[0].question[1][clinicalReview[0].question[2]]'));assert.ok(walk(main).some(n=>n.textContent==='Correct!'));click('Review lesson');assert.equal(check('current'),'diabetes');nav[1].click();click('Quick quiz · 10 questions');assert.ok(check("quizIds.every(id=>lessonsForStage('y2').some(l=>l.id===id))"));
nav[2].click();click('Reset this year');assert.ok(check("state.done.includes('cells')"));
nav[0].click();click('Change year');click('Year 3 · Clinical nursing');nav[1].click();click('Review Year 3');assert.equal(check('quizMode'),'specialty-review');click(check('specialtyReview[0].question[1][specialtyReview[0].question[2]]'));assert.ok(walk(main).some(n=>n.textContent==='Correct!'));click('Review lesson');assert.equal(check('current'),'preop');nav[0].click();click('Change year');click('Year 4 · Preparing for practice');nav[1].click();click('Review Year 4');assert.equal(check('quizMode'),'readiness-review');click(check('readinessReview[0].question[1][readinessReview[0].question[2]]'));assert.ok(walk(main).some(n=>n.textContent==='Correct!'));click('Review lesson');assert.equal(check('current'),'communication');nav[0].click();click('Change year');click('New nurse · Your first year');nav[1].click();click('Review first shifts');assert.equal(check('quizMode'),'new-nurse-review');click(check('newNurseReview[0].question[1][newNurseReview[0].question[2]]'));assert.ok(walk(main).some(n=>n.textContent==='Correct!'));click('Review lesson');assert.equal(check('current'),'documentation');
// Complete a two-question session, confirm score, prevent a duplicate answer, and return to practice.
check("startQuiz(['documentation','handover'])");
click(check("lessons.find(l=>l.id==='documentation').question[1][lessons.find(l=>l.id==='documentation').question[2]]"));
assert.equal(check('sessionCorrect'),1);
assert.ok(check("state.answers.documentation"));
click('Next question →');
click(check("lessons.find(l=>l.id==='handover').question[1][(lessons.find(l=>l.id==='handover').question[2]+1)%3]"));
assert.equal(check('sessionCorrect'),1);
assert.equal(check('state.answers.handover'),false);
click('Finish practice');
assert.ok(walk(main).some(n=>n.textContent==='1 / 2'));
click('Back to practice');
assert.equal(check('quizIds.length'),0);
click('Retry missed questions (1)');
assert.equal(check('quizIds[0]'),'handover');
click('Exit practice');
assert.equal(check('view'),'practice');
assert.equal(check('sessionCorrect'),0);
const saved=JSON.parse(storage.get('nursing-foundation-v1'));
assert.equal(saved.stage,'grad');
assert.ok(saved.done.includes('cells'));
assert.equal(saved.answers.documentation,true);
assert.equal(saved.answers.handover,false);

// Check scenario availability in every stage and that answers do not overwrite lesson records.
for(const stage of ['y1','y2','y3','y4','grad']){
 check("changeStage("+JSON.stringify(stage)+")");
 assert.ok(check("scenariosForStage(state.stage).length>0"));
 const caseCount=check("scenariosForStage(state.stage).length");
 nav[1].click();click('Start '+caseCount+' scenario'+(caseCount===1?'':'s'));
 assert.equal(check('quizMode'),'scenario');
 const before=check('JSON.stringify(state.answers)');
 const first=check("scenarios.find(s=>s.id===quizIds[0])");
 click(first.question[1][first.question[2]]);
 assert.equal(check('sessionCorrect'),1);
 assert.equal(check('JSON.stringify(state.answers)'),before);
 click('Review lesson');assert.equal(check('current'),first.lesson);
}
console.log('PASS: scenario navigation for all five pathways');
console.log('PASS: year selection, lesson progression, all five revision pathways, year isolation, progress preservation, quiz scoring, missed-question retry and practice navigation');

// No unreviewed images in normal student mode. Preview only on the local machine.
assert.equal(check('Object.keys(generatedVisuals).length'),21);
assert.equal(check('new Set(Object.values(generatedVisuals).map(x=>x.src)).size'),21);
assert.equal(check("shouldShowGenerated('blood')"),false);
check("window.location={hostname:'example.org',protocol:'https:',search:'?visualPreview=1'}");
assert.equal(check("shouldShowGenerated('blood')"),false);
check("window.location={hostname:'localhost',protocol:'http:',search:'?visualPreview=1'}");
for(const id of check('Object.keys(generatedVisuals)')){
 assert.ok(check("lessons.some(l=>l.id==="+JSON.stringify(id)+")"));
 assert.equal(check("shouldShowGenerated("+JSON.stringify(id)+")"),true);
 check("openLesson("+JSON.stringify(id)+")");
 const img=walk(main).find(n=>n.tagName==='img'&&n.src==='assets/generated/'+id+'.webp');
 assert.ok(img);assert.ok(img.alt);assert.equal(img.loading,'lazy');
 assert.ok(walk(main).some(n=>n.textContent.includes('AI-generated draft')));
 img.events.error();
 assert.ok(!walk(main).some(n=>n.tagName==='img'&&n.src==='assets/generated/'+id+'.webp'));
}
check("window.location={hostname:'localhost',protocol:'http:',search:''}");check("openLesson('heart')");
assert.ok(!walk(main).some(n=>n.tagName==='img'&&n.src.startsWith('assets/generated/')));
assert.ok(walk(main).some(n=>n.tagName==='img'&&n.src==='assets/educational/heart.png'));
console.log('PASS: 21 unique generated visual slots, local-only draft preview, accessible labels and missing-file fallback');

// Release preparation: return to the answered question, preserving score and position.
check("changeStage('y2')");check("startQuiz(['diabetes','glucose'])");
const correctText=check("lessons.find(l=>l.id==='diabetes').question[1][lessons.find(l=>l.id==='diabetes').question[2]]");
click(correctText);assert.equal(check('sessionCorrect'),1);assert.ok(walk(main).some(n=>n.className?.includes('answer-correct')));
click('Review lesson');assert.equal(check('current'),'diabetes');assert.ok(check('quizReturn!==null'));click('Return to practice question');
assert.equal(check('quizIndex'),0);assert.equal(check('sessionCorrect'),1);assert.ok(walk(main).some(n=>n.textContent==='Correct!'));
click(correctText);assert.equal(check('sessionCorrect'),1);click('Next question →');assert.equal(check('quizIndex'),1);
const wrongText=check("lessons.find(l=>l.id==='glucose').question[1][(lessons.find(l=>l.id==='glucose').question[2]+1)%3]");
click(wrongText);assert.ok(walk(main).some(n=>n.className?.includes('answer-incorrect')));click('Review lesson');click('Return to practice question');assert.equal(check('quizIndex'),1);assert.equal(check('sessionCorrect'),1);assert.ok(walk(main).some(n=>n.textContent==='Not quite.'));click('Finish practice');assert.ok(walk(main).some(n=>n.textContent==='1 / 2'));
check("changeStage('y1')");check("startQuiz(anatomyReview.slice(0,2).map(r=>r.id),'revision')");click(check('anatomyReview[0].question[1][anatomyReview[0].question[2]]'));click('Review lesson');click('← Back to practice question');assert.equal(check('quizMode'),'revision');assert.equal(check('quizIds[0]'),'rev-cells');assert.equal(check('sessionCorrect'),1);
check("startQuiz(scenariosForStage(state.stage).map(s=>s.id),'scenario')");const caseId=check('quizIds[0]');click(check("scenarios.find(s=>s.id===quizIds[0]).question[1][scenarios.find(s=>s.id===quizIds[0]).question[2]]"));click('Review lesson');click('Return to practice question');assert.equal(check('quizMode'),'scenario');assert.equal(check('quizIds[0]'),caseId);assert.equal(check('sessionCorrect'),1);
click('Review lesson');nav[1].click();assert.equal(check('quizIds.length'),0);assert.equal(check('quizReturn'),null);
check("localStorage.setItem=()=>{throw Error('storage blocked')}");check('save();render()');assert.equal(check('storageAvailable'),false);assert.ok(walk(main).some(n=>n.className==='storage-warning'));
check("localStorage.setItem=()=>{};save();render()");assert.equal(check('storageAvailable'),true);assert.ok(!walk(main).some(n=>n.className==='storage-warning'));
console.log('PASS: quiz return in three modes, tab navigation, feedback, duplicate-answer protection and storage-error messaging');

for(const [stage,group,id,count] of [['y2','bls','bls-recognition',9],['y4','acls','acls-overview',8],['grad','codepractice','code-role',4]]){check("changeStage("+JSON.stringify(stage)+")");assert.ok(walk(main).some(n=>n.id==='module-'+group));walk(main).find(n=>n.id==='module-'+group).click();const lesson=check("lessons.find(l=>l.id==="+JSON.stringify(id)+")");click(lesson.title);assert.equal(check('current'),id);click('Try a question');click(lesson.question[1][lesson.question[2]]);assert.equal(check('sessionCorrect'),1);click('Review lesson');click('Return to practice question');assert.equal(check('sessionCorrect'),1);assert.equal(check("subjectsForStage(state.stage).find(g=>g.id==="+JSON.stringify(group)+").lessons.length"),count);}
console.log('PASS: resuscitation subjects, lesson quizzes and return navigation');

for(const [stage,group,count] of [['y2','bls',9],['y4','acls',8],['grad','codepractice',4]]){check("changeStage("+JSON.stringify(stage)+")");nav[1].click();click('Start resuscitation quiz · '+count+' questions');assert.equal(check('quizIds.length'),count);assert.ok(check("quizIds.every(id=>lessons.find(l=>l.id===id).group==="+JSON.stringify(group)+")"));click('Exit practice');click('Start resuscitation scenarios · 2');assert.equal(check('quizMode'),'scenario');assert.equal(check('quizIds.length'),2);assert.ok(check("quizIds.every(id=>lessons.find(l=>l.id===scenarios.find(c=>c.id===id).lesson).group==="+JSON.stringify(group)+")"));click('Exit practice');}
console.log('PASS: dedicated resuscitation quizzes and scenario shortcuts in all three stages');

for(const [stage,group,count] of [['y2','bls',12],['y4','acls',20]]){
 check('changeStage('+JSON.stringify(stage)+')');
 walk(main).find(n=>n.id==='module-'+group).click();
 const guide=walk(main).find(n=>n.className==='resus-guide');
 assert.equal(walk(guide).filter(n=>n.className==='resus-step').length,count);
 assert.ok(walk(guide).filter(n=>n.tagName==='a').every(n=>n.href.startsWith('https://')));
 nav[1].click();
 click('Practice all '+count+' '+group.toUpperCase()+' decisions');
 assert.equal(check('quizMode'),'resuscitation');
 assert.equal(check('quizIds.length'),count);
 const items=check('quizIds.map(id=>resuscitationBank.find(q=>q.id===id))');
 for(const [index,item] of items.entries()){
  click(item.question[1][index===0?(item.question[2]+1)%3:item.question[2]]);
  assert.ok(walk(main).some(n=>n.textContent===item.keyIdeaAr));
  if(index===0){
   click('Review lesson');
   assert.equal(check('current'),item.lesson);
   click('Return to practice question');
   assert.equal(check('sessionCorrect'),0);
  }
  click(index===count-1?'Finish practice':'Next question →');
 }
 assert.equal(check('sessionCorrect'),count-1);
 click('Retry this session’s missed questions');
 assert.equal(check('quizIds[0]'),items[0].id);
 assert.equal(check('quizIds.length'),1);
 click(items[0].question[1][items[0].question[2]]);
 assert.equal(check('sessionCorrect'),1);
 click('Exit practice');
}
console.log('PASS: BLS and ACLS maps, all 32 cases, explanations, review return and missed-question retry');

check("startQuiz(['resus-adult-1'],'resuscitation')");
assert.ok(!walk(main).some(n=>n.className==='answer-distinction'));
click(check("resuscitationBank[0].question[1][resuscitationBank[0].question[2]]"));
assert.ok(walk(main).some(n=>n.textContent==='What would change the answer?'));
assert.ok(walk(main).find(n=>n.className==='option-rationales').open);
console.log('PASS: decision comparison and rationales visible after answering');
check("changeStage('y1')");check("openLesson('cells')");click('← Year lessons');assert.equal(check('current'),null);assert.equal(check('expandedGroup'),'body');assert.equal(focused.id,'lesson-row-cells');console.log('PASS: returning to year lessons restores the original lesson focus');

 // Search never crosses the selected year, and opening a result retains progress.
check("changeStage('y1')");
const search=()=>walk(main).find(n=>n.id==='lesson-search');
const searchResults=()=>walk(main).find(n=>n.id==='lesson-search-results');
assert.ok(search());assert.equal(searchResults().hidden,true);
search().value='  CELLS  ';search().events.input();
assert.equal(searchResults().hidden,false);
assert.ok(walk(searchResults()).some(n=>n.textContent==='Cells and tissues'));
walk(searchResults()).find(n=>n.tagName==='button'&&n.textContent==='Cells and tissues').click();
assert.equal(check('current'),'cells');assert.ok(check("state.done.includes('cells')"));
assert.ok(walk(main).some(n=>n.className==='reader-context'));
assert.ok(walk(main).some(n=>n.className==='next-lesson'));
click('← Year lessons');assert.equal(focused.id,'lesson-row-cells');
search().value='acls';search().events.input();
assert.ok(walk(searchResults()).some(n=>n.textContent==='No matching lessons in this year. Try another word.'));
click('Clear');assert.equal(search().value,'');assert.equal(searchResults().hidden,true);assert.equal(focused.id,'lesson-search');
search().value='anatomy';search().events.input();
assert.ok(walk(searchResults()).some(n=>n.className==='finder-result'));
assert.ok(walk(searchResults()).filter(n=>n.className==='finder-result').length<=12);
check("changeStage('y4')");assert.equal(searchResults().hidden,true);search().value='acls';search().events.input();
assert.ok(walk(searchResults()).some(n=>n.className==='finder-result'));
assert.equal(walk(main).filter(n=>n.className==='summary-tile').length,3);
console.log('PASS: scoped lesson search, clear and focus, reader context and next lesson, dashboard summary and year isolation');

 // Subject covers and expanded overview preserve learning position.
check("changeStage('y1')");
assert.equal(walk(main).filter(n=>n.className==='subject-cover').length,5);
assert.equal(check('new Set(Object.values(subjectMarks).map(x=>x[0])).size'),21);
walk(main).find(n=>n.id==='module-body').click();
assert.ok(walk(main).some(n=>n.className==='subject-overview'));
assert.equal(walk(main).filter(n=>n.className==='subject-lesson-item').length,check("subjectsForStage('y1').find(g=>g.id==='body').lessons.length"));
assert.ok(walk(main).some(n=>n.className==='lesson-number'&&n.textContent==='01'));
assert.ok(walk(main).some(n=>n.className==='subject-lesson-item'&&n.dataset.complete==='true'));
const nextBody=check("subjectsForStage('y1').find(g=>g.id==='body').lessons.find(l=>!state.done.includes(l.id))?.id||subjectsForStage('y1').find(g=>g.id==='body').lessons[0].id");
click('Continue subject');assert.equal(check('current'),nextBody);
click('← Year lessons');assert.equal(focused.id,'lesson-row-'+nextBody);
click('Practice this subject');assert.equal(check('view'),'practice');
assert.ok(check("quizIds.every(id=>lessons.find(l=>l.id===id).group==='body')"));
assert.equal(check('quizIds.length'),check("subjectsForStage('y1').find(g=>g.id==='body').lessons.length"));
click('Exit practice');
console.log('PASS: subject covers, unique symbols, numbered lesson rows, continue subject and scoped practice');

 // Session-specific review: extra practice retries must preserve mode and never overwrite lesson answers.
check("changeStage('y1')");nav[1].click();
assert.equal(walk(main).filter(n=>n.className==='card practice-activity').length,3);
assert.ok(walk(main).some(n=>n.className==='practice-overview'));
for(const [mode,source] of [['revision','anatomyReview'],['scenario','scenariosForStage(state.stage)'],['question-bank','questionBankForStage(state.stage)']]){
 const items=check(source+'.slice(0,2)');
 const oldAnswers=check('JSON.stringify(state.answers)');
 check('startQuiz('+JSON.stringify(items.map(x=>x.id))+','+JSON.stringify(mode)+')');
 assert.ok(walk(main).some(n=>n.className==='quiz-tracker'));
 if(mode==='scenario')assert.ok(walk(main).some(n=>n.className==='scenario-story'));
 click(items[0].question[1][(items[0].question[2]+1)%3]);
 assert.equal(check('sessionMissed.length'),1);
 if(mode==='question-bank'){
  const links=walk(main).filter(n=>n.tagName==='a');
  assert.ok(links.some(n=>n.href===items[0].reference));
  assert.ok(links.some(n=>n.href==='https://creativecommons.org/licenses/by/4.0/'));
 }
 click('Review lesson');click('Return to practice question');
 assert.equal(check('sessionMissed[0]'),items[0].id);
 click('Next question →');click(items[1].question[1][items[1].question[2]]);click('Finish practice');
 assert.ok(walk(main).some(n=>n.className?.includes('result-card')));
 assert.equal(check('sessionCorrect'),1);
 assert.equal(walk(main).filter(n=>n.className==='missed-topic').length,1);
 click('Retry this session’s missed questions');
 assert.equal(check('quizMode'),mode);assert.equal(check('quizIds.length'),1);assert.equal(check('quizIds[0]'),items[0].id);
 assert.equal(check('sessionMissed.length'),0);
 click(items[0].question[1][items[0].question[2]]);click('Finish practice');
 assert.equal(check('sessionCorrect'),1);assert.ok(!walk(main).some(n=>n.className?.includes('session-review')));
 assert.equal(check('JSON.stringify(state.answers)'),oldAnswers);
 click('Back to practice');
}
console.log('PASS: redesigned practice home, scenario panels, result breakdown, missed-session retry and quiz mode preservation');

 for(const stage of ['y1','y2','y3','y4','grad']){
 check('changeStage('+JSON.stringify(stage)+')');nav[1].click();
 click('Start question bank');
 assert.equal(check('quizMode'),'question-bank');
 assert.equal(check('quizIds.length'),5);
 assert.ok(check('quizIds.every(id=>questionBankForStage(state.stage).some(q=>q.id===id))'));
 click('Exit practice');
}
check("changeStage('y1')");
console.log('PASS: nursing question bank entry point, stage isolation, answer attribution and retries');

// Real pictures must be mapped to every anatomy lesson; verify attribution and fallback paths.
assert.equal(check("lessons.filter(l=>l.group==='body'&&educationalMedia[l.id]).length"),14);
assert.equal(check("Object.keys(educationalMedia).length"),201);
assert.equal(check("new Set(Object.values(educationalMedia).map(x=>x.src)).size"),201);
assert.equal(check("new Set(Object.values(educationalMedia).map(x=>x.local)).size"),201);
for(const id of check("Object.keys(educationalMedia)")){
 check("openLesson("+JSON.stringify(id)+")");
 const item=check("educationalMedia["+JSON.stringify(id)+"]");
 const img=walk(main).find(n=>n.tagName==='img'&&n.src===item.local);
 assert.ok(img);assert.equal(img.alt,item.alt);
 assert.ok(walk(main).some(n=>n.tagName==='a'&&n.href===item.source));
 assert.ok(walk(main).some(n=>n.tagName==='a'&&n.href===item.licenseUrl));
 img.events.error();assert.equal(img.src,item.src);
 img.events.error();assert.equal(img.hidden,true);
 assert.ok(walk(main).some(n=>n.className==='image-load-warning'&&n.hidden===false));
}
console.log('PASS: sourced pictures in all anatomy lessons, unique image URLs, credits and visible fallback');

// Recreate a fresh VM so the application initializes against the imported bank.
const fullMain=new Element('main');const fullNav=['learn','practice','progress'].map(v=>{const n=new Element('button');n.dataset.view=v;return n;});const fullStorage=new Map();
const full=vm.createContext({document:{querySelector:()=>fullMain,querySelectorAll:()=>fullNav,createElement:t=>new Element(t),getElementById:id=>walk(fullMain).find(n=>n.id===id)},localStorage:{getItem:k=>fullStorage.get(k)||null,setItem:(k,v)=>fullStorage.set(k,v)},window:{confirm:()=>true}});
for(const file of ['content.js',...Array.from({length:9},(_,i)=>'question-bank/part-'+(i+1)+'.js'),'question-bank/visual-questions.js','curriculum.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),full,{filename:file});
const run=expr=>vm.runInContext(expr,full);
const tap=label=>{const n=walk(fullMain).find(x=>x.tagName==='button'&&x.textContent===label);assert.ok(n,'Missing button '+label);n.click();};
tap('Year 1 · Foundations');fullNav[1].click();assert.ok(walk(fullMain).some(n=>n.textContent==='SNLE — Saudi Nursing License Exam'));
run("startQuiz(['nf-1','nf-2'],'imported-bank')");assert.equal(run('importedBank.length'),1687+require('./question-bank/visual-questions.js').length);
assert.equal(run("snlePool('leadership','all').filter(q=>q.number>=1367&&q.number<1388).length"),16);
assert.equal(run("snlePool('community','all').filter(q=>q.number>=1367&&q.number<1388).length"),2);
assert.ok(run("snlePool('fundamentals','all').some(q=>q.id==='nf-1369')"));
tap('Flag question');assert.ok(run("state.flagged.includes('nf-1')"));assert.ok(JSON.parse(fullStorage.get('nursing-foundation-v1')).flagged.includes('nf-1'));
tap('Show hint');assert.ok(walk(fullMain).some(n=>n.tagName==='mark'));assert.equal(run('selected'),null);assert.ok(!walk(fullMain).some(n=>n.id==='feedback'));
tap('Hide hint');assert.ok(!walk(fullMain).some(n=>n.tagName==='mark'));
tap('Report question');assert.ok(walk(fullMain).some(n=>n.tagName==='a'&&n.href?.startsWith('mailto:iculearningplatform@gmail.com?')));tap('Report question');
tap(run("importedBank[0].question[1][importedBank[0].question[2]]"));assert.ok(walk(fullMain).some(n=>n.textContent==='Understand the question'));assert.ok(walk(fullMain).some(n=>n.textContent==='Sources'));
assert.ok(run("state.practiceAnswers['nf-1']"));assert.ok(walk(fullMain).some(n=>n.textContent==='Similar questions'));tap('Practice all 3 similar questions');assert.equal(run('quizMode'),'all-practice');assert.ok(run('quizIds.every(id=>id!==\'nf-1\')'));tap('Return to original question');assert.equal(run('quizMode'),'imported-bank');assert.equal(run('quizIndex'),0);assert.ok(run('selected!==null'));tap('Next question →');assert.equal(run('quizIndex'),1);assert.equal(run('hintKey'),'');
run('snleAcknowledged=true; practiceHome()');tap('Review flagged questions (1)');assert.equal(run("quizIds[0]"),'nf-1');tap('Flagged ✓');assert.ok(!run("state.flagged.includes('nf-1')"));
console.log('PASS: expanded bank navigation, flag persistence, pre-answer clue highlighting, report email, concept explanation, related practice and return');
const visualItem=require('./question-bank/visual-questions.js')[0];
run(`startQuiz(['${visualItem.id}'],'imported-bank')`);
const questionImage=walk(fullMain).find(node=>node.tagName==='img'&&node.src===visualItem.image.src);
assert.ok(questionImage,'Visual appears before the answer');
assert.equal(questionImage.alt,visualItem.image.alt);
const figureDescription=walk(fullMain).find(node=>node.className==='question-figure-description');
questionImage.events.error();
assert.ok(figureDescription.open,'Image error opens the equivalent description');
tap(visualItem.question[1][visualItem.question[2]]);
assert.ok(run(`state.practiceAnswers['${visualItem.id}']`));
console.log('PASS: picture questions render and remain answerable with a missing image');


check("changeStage('y1')");
const fundamentals = walk(main).find(node => node.className?.includes('subject-card') &&
  walk(node).some(child => child.textContent === 'Nursing fundamentals'));
assert.ok(fundamentals, 'Year 1 nursing fundamentals subject');
const openFundamentals = walk(fundamentals).find(node => node.tagName === 'button' &&
  node.textContent === 'View lessons');
assert.ok(openFundamentals, 'Year 1 nursing fundamentals lesson list');
openFundamentals.click();
click('The nursing process (ADPIE)');
assert.equal(check('current'), 'adpie');
assert.ok(walk(main).some(node => node.textContent === 'Full Lesson'));
click('Try a question');
assert.equal(check('quizIds[0]'), 'adpie');
click('Compare the patient’s tolerance with the planned outcome');
assert.ok(check('state.answers.adpie'));
console.log('PASS: new Year 1 lesson opens through its subject and saves quiz progress');
