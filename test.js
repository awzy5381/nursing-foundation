const assert=require('node:assert/strict');const {sources,groups,lessons,scenarios,stages,stageFor,lessonsForStage,subjectsForStage,scenariosForStage,anatomyReview,clinicalReview,specialtyReview,readinessReview,newNurseReview}=require('./content.js');assert.equal(lessons.length,205);assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);assert.equal(groups.length,21);for(const g of groups)assert.equal(lessons.filter(l=>l.group===g.id).length,({"basics":13,"body":14,"skills":13,"shift":24,"medication":13,"comfort":9,"conditions":11,"assessment2":8,"labs":10,"surgical":7,"infection":7,"pediatric":9,"maternity":9,"mental":7,"community":7,"older":7,"nutrition2":6,"emergency":10,"bls":9,"acls":8,"codepractice":4})[g.id]);for(const l of lessons){assert.equal(l.points.length,3);assert.ok(l.intro&&l.example&&l.safety);assert.ok(groups.some(g=>g.id===l.group));assert.ok(sources[l.source]?.startsWith('https://'));const [p,o,c,e]=l.question;assert.ok(p&&e);assert.equal(o.length,3);assert.equal(new Set(o).size,3);assert.ok(Number.isInteger(c)&&c>=0&&c<o.length);}assert.equal(scenarios.length,24);assert.equal(new Set(scenarios.map(s=>s.id)).size,24);for(const s of scenarios){assert.ok(lessons.some(l=>l.id===s.lesson));assert.ok(s.story&&s.title);const [p,o,c,e]=s.question;assert.ok(p&&e&&o.length===3&&new Set(o).size===3&&Number.isInteger(c)&&c>=0&&c<o.length);}assert.equal(stages.length,5);const all=stages.flatMap(s=>subjectsForStage(s.id).flatMap(g=>g.lessons.map(l=>l.id)));assert.equal(all.length,lessons.length);assert.equal(new Set(all).size,lessons.length);for(const s of stages){assert.equal(lessonsForStage(s.id).length,({"y1":48,"y2":64,"y4":29,"grad":18,"y3":46})[s.id]);assert.ok(lessonsForStage(s.id).every(l=>stageFor(l)===s.id));assert.ok(scenariosForStage(s.id).every(c=>lessonsForStage(s.id).some(l=>l.id===c.lesson)));}assert.equal(stages.flatMap(s=>scenariosForStage(s.id)).length,scenarios.length);assert.equal(anatomyReview.length,14);assert.equal(new Set(anatomyReview.map(q=>q.id)).size,14);assert.deepEqual(subjectsForStage('y1').find(g=>g.id==='body').lessons.map(l=>l.id),["cells","skin","blood","heart","lungs","kidneys","digestion","liver","brain","muscles","joints","endocrine","immunity","homeostasis"]);for(const r of anatomyReview){assert.ok(lessonsForStage('y1').some(l=>l.id===r.lesson&&l.group==='body'));const [p,o,c,e]=r.question;assert.ok(p&&e&&o.length===3&&new Set(o).size===3&&Number.isInteger(c)&&c>=0&&c<o.length);}assert.equal(clinicalReview.length,20);assert.equal(new Set(clinicalReview.map(q=>q.id)).size,20);for(const r of clinicalReview){assert.ok(lessonsForStage('y2').some(l=>l.id===r.lesson));const [p,o,c,e]=r.question;assert.ok(p&&e&&o.length===3&&new Set(o).size===3&&Number.isInteger(c)&&c>=0&&c<o.length);}assert.equal(specialtyReview.length,20);assert.equal(new Set(specialtyReview.map(q=>q.id)).size,20);for(const r of specialtyReview){assert.ok(lessonsForStage('y3').some(l=>l.id===r.lesson));const [p,o,c,e]=r.question;assert.ok(p&&e&&o.length===3&&new Set(o).size===3&&Number.isInteger(c)&&c>=0&&c<o.length);}for(const [stage,questions,count] of [['y4',readinessReview,15],['grad',newNurseReview,12]]){assert.equal(questions.length,count);assert.equal(new Set(questions.map(q=>q.id)).size,count);for(const r of questions){assert.ok(lessonsForStage(stage).some(l=>l.id===r.lesson));const [p,o,c,e]=r.question;assert.ok(p&&e&&o.length===3&&new Set(o).size===3&&Number.isInteger(c)&&c>=0&&c<o.length);}}console.log('PASS: 205 lessons, 205 quizzes, five learning stages, 24 scenarios, 21 subjects, unique IDs, valid question and source structure');

assert.equal(lessons.length+scenarios.length+anatomyReview.length+clinicalReview.length+specialtyReview.length+readinessReview.length+newNurseReview.length,310);
for(const [stage,id,count] of [['y2','bls',9],['y4','acls',8],['grad','codepractice',4]]){const subject=subjectsForStage(stage).find(g=>g.id===id);assert.equal(subject.lessons.length,count);assert.ok(subject.lessons.every(l=>l.source.startsWith('aha')));assert.equal(scenariosForStage(stage).filter(c=>subject.lessons.some(l=>l.id===c.lesson)).length,2);}
console.log('PASS: new resuscitation modules and six cases');


const {questionBank,questionBankForStage,resuscitationPathways,resuscitationBank,answerDistinctions}=require('./content.js');
assert.equal(questionBank.length,25);
assert.equal(new Set(questionBank.map(item=>item.id)).size,25);
for(const stage of stages){
 const bank=questionBankForStage(stage.id);
 assert.equal(bank.length,5);
 for(const item of bank){
  const [prompt,options,correct,explanation]=item.question;
  assert.ok(prompt&&explanation);
  assert.equal(new Set(options).size,3);
  assert.ok(Number.isInteger(correct)&&correct>=0&&correct<options.length);
  assert.ok(item.reference.startsWith('https://'));
  if(item.adapted)assert.ok(item.reference.startsWith('https://wtcs.pressbooks.pub/nursingfundamentals/chapter/'));
 }
}
console.log('PASS: 25 sourced nursing question bank items across five stages');

// All dedicated bank questions must teach the concept and explain each choice.
for(const item of questionBank){
 const [prompt,options,correct,explanation]=item.question;
 assert.ok(typeof item.keyIdea==='string'&&item.keyIdea.trim().length>=25,item.id+' missing key idea');
 assert.equal(item.rationales.length,options.length,item.id+' rationale count');
 assert.ok(item.rationales.every(reason=>typeof reason==='string'&&reason.trim().length>=15),item.id+' empty rationale');
 assert.equal(item.rationales[correct],explanation,item.id+' answer/rationale mismatch');
 assert.equal(new Set(item.rationales).size,options.length,item.id+' repeated rationale');
 assert.ok(prompt.endsWith('?'),item.id+' incomplete question');
}
assert.equal(resuscitationPathways.length,8);
assert.equal(resuscitationBank.length,32);
for(const pathway of resuscitationPathways){
 assert.ok(pathway.steps.length>=4);
 assert.ok(pathway.steps.every(step=>step.length===4&&step.every(Boolean)));
 assert.equal(lessons.find(l=>l.id===pathway.lesson)?.group,pathway.group);
 const items=resuscitationBank.filter(q=>q.pathway===pathway.id);
 assert.equal(items.length,4);
 assert.ok(items.every(q=>q.lesson===pathway.lesson&&q.reference===pathway.reference));
}
const allPractice=[...lessons,...scenarios,...anatomyReview,...clinicalReview,...specialtyReview,...readinessReview,...newNurseReview,...questionBank,...resuscitationBank];
assert.equal(allPractice.length,367);
assert.equal(new Set(allPractice.map(q=>q.id)).size,367);
for(const item of allPractice){const lesson=lessons.find(l=>l.id===(item.lesson||item.id));assert.ok(item.reference?.startsWith('https://')||sources[lesson?.source]?.startsWith('https://'),item.id+' missing reading link');}
console.log('PASS: 367 practice items with reading links; 25 dedicated items with option-specific rationales');

const auditedPriority=[...lessons.filter(l=>['medication','emergency','bls','acls','codepractice'].includes(l.group)),...scenarios.filter(s=>['case-breath','case-bls-collapse','case-bls-infant','case-acls-vf','case-acls-pea','case-code-role','case-code-quality'].includes(s.id))];
assert.equal(auditedPriority.length,51);
for(const item of auditedPriority){const [prompt,options,correct,explanation]=item.question;assert.ok(item.keyIdea?.length>=25,item.id);assert.equal(item.rationales.length,options.length,item.id);assert.ok(item.rationales.every(x=>typeof x==='string'&&x.length>=15),item.id);assert.equal(item.rationales[correct],explanation,item.id);assert.equal(new Set(item.rationales).size,options.length,item.id);assert.ok(prompt.endsWith('?'),item.id);}
console.log('PASS: 51 priority practice items have distinct option rationales and concept teaching');

const auditedClinicalFoundations=[...lessons.filter(l=>['assessment2','conditions','labs','skills'].includes(l.group)),...scenarios.filter(s=>['case-med','case-output','case-iv','case-lab','case-stroke'].includes(s.id))];
assert.equal(auditedClinicalFoundations.length,47);
for(const item of auditedClinicalFoundations){const [prompt,options,correct,explanation]=item.question;assert.ok(item.keyIdea?.length>=25,item.id);assert.equal(item.rationales.length,options.length,item.id);assert.ok(item.rationales.every(x=>typeof x==='string'&&x.length>=15),item.id);assert.equal(item.rationales[correct],explanation,item.id);assert.equal(new Set(item.rationales).size,options.length,item.id);assert.ok(prompt.endsWith('?'),item.id);}
console.log('PASS: 47 clinical foundation practice items have concept teaching and distinct option rationales');

// Final website-wide coverage, not a substitute for independent clinical validation.
for(const item of allPractice){const [prompt,options,correct,explanation]=item.question;assert.ok(item.keyIdea?.trim().length>=25,item.id+' concept missing');assert.equal(item.rationales?.length,options.length,item.id+' rationale count');assert.ok(item.rationales.every(x=>typeof x==='string'&&x.trim().length>=15),item.id+' rationale missing');assert.equal(item.rationales[correct],explanation,item.id+' correct explanation mismatch');assert.equal(new Set(item.rationales).size,options.length,item.id+' repeated explanation');assert.ok(prompt.trim().endsWith('?'),item.id+' stem punctuation');}
console.log('PASS: all 367 website practice items have concept teaching, correct-answer explanation, distinct distractor explanations and source links');

const importedBank=Array.from({length:13},(_,i)=>require('./question-bank/part-'+(i+1)+'.js')).flat();
assert.equal(importedBank.length,3354);
assert.equal(new Set(importedBank.map(q=>q.id)).size,3354);
// Prevent exact repeated imported stems, including whitespace and case variants.
const normalizedImportedStems=importedBank.map(q=>q.question[0].normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase());
assert.equal(new Set(normalizedImportedStems).size,importedBank.length,'Duplicate imported question stems');
for(const [i,q] of importedBank.entries()){const [stem,choices,correct,rationale]=q.question;assert.equal(q.id,'nf-'+(i+1));assert.equal(q.number,i+1);assert.ok(stem.endsWith('?'),q.id);assert.equal(choices.length,4);assert.equal(new Set(choices).size,4);assert.ok(correct>=0&&correct<4);assert.ok(q.keyIdea&&q.pdfSource,q.id);assert.equal(q.rationales.length,4);assert.equal(q.rationales[correct],rationale);assert.ok(q.rationales.every(x=>typeof x==='string'&&x.trim()),q.id);assert.ok(q.clinicalReferences.every(r=>r.url.startsWith('https://'))&&q.clinicalReferences.length,q.id);}
assert.equal(new Set([...allPractice,...importedBank].map(q=>q.id)).size,3721);
console.log('PASS: 3354 imported questions; all 3721 practice IDs are distinct; source, concept, answer and rationale structure preserved');

const generalIdeasAr={...require('./question-ideas-ar/anatomy.js'),...require('./question-ideas-ar/part-01.js'),...require('./question-ideas-ar/part-02.js'),...require('./question-ideas-ar/part-03.js'),...require('./question-ideas-ar/part-04.js'),...require('./question-ideas-ar/part-05.js'),...require('./question-ideas-ar/part-06.js'),...require('./question-ideas-ar/part-07.js'),...require('./question-ideas-ar/part-08.js'),...require('./question-ideas-ar/part-09.js'),...require('./question-ideas-ar/part-10.js'),...require('./question-ideas-ar/part-11.js'),...require('./question-ideas-ar/part-12.js'),...require('./question-ideas-ar/part-13.js'),...require('./question-ideas-ar/part-14.js'),...require('./question-ideas-ar/part-15.js'),...require('./question-ideas-ar/part-16.js'),...require('./question-ideas-ar/part-17.js'),...require('./question-ideas-ar/original-lessons-01.js'),...require('./question-ideas-ar/original-lessons-02.js'),...require('./question-ideas-ar/original-bank-cases.js'),...require('./question-ideas-ar/original-revisions.js')};
Object.assign(generalIdeasAr,Object.fromEntries(resuscitationBank.map(q=>[q.id,q.keyIdeaAr])));
for (const q of importedBank) {
  if (q.keyIdeaAr) generalIdeasAr[q.id]=q.keyIdeaAr;
  if (q.answerDistinction) answerDistinctions[q.id]=q.answerDistinction;
}
const recovered=importedBank.filter(q=>q.number>=2050&&q.number<=3280);
assert.equal(recovered.length,1231);
const recallRows=recovered.map(q=>Number(q.pdfSource.match(/data row (\d+)/)?.[1]));
assert.ok(recallRows.every(row=>Number.isInteger(row)&&row>=1&&row<=1801),'Invalid CSV row');
assert.equal(new Set(recallRows).size,recovered.length,'Duplicate CSV source row');
assert.equal(Object.keys(generalIdeasAr).length,3721);
const allIdeaItems=new Map([...allPractice,...importedBank].map(q=>[q.id,q]));
assert.equal(Object.keys(answerDistinctions).length,3721);
for(const item of [...allPractice,...importedBank])assert.ok(answerDistinctions[item.id],item.id+' missing decision comparison');
for(const [id,[english,arabic]] of Object.entries(answerDistinctions)){
 assert.ok(allIdeaItems.has(id),id+' comparison must belong to a question');
 assert.ok(english.length>25&&/\p{Script=Arabic}/u.test(arabic),id+' needs both comparison languages');
}

for(const [id,idea] of Object.entries(generalIdeasAr)){assert.ok(allIdeaItems.get(id)?.keyIdea,id+' missing English original');assert.ok(/\p{Script=Arabic}/u.test(idea),id+' missing Arabic text');}
console.log('PASS: Arabic general explanations have matching original English question IDs');

for(const q of importedBank)assert.ok(generalIdeasAr[q.id],q.id+' missing Arabic explanation');

for(const q of lessons)assert.ok(generalIdeasAr[q.id],q.id+' missing Arabic lesson-question explanation');

for(const q of allIdeaItems.values())assert.ok(generalIdeasAr[q.id],q.id+' missing Arabic general explanation');

// Every lesson has a complete Arabic body and title, while the English source remains canonical.
require('./lessons-ar.js');
const arabicLessonBodies=globalThis.NursingArabicLessons;
const arabicLessonTitles=require('./i18n.js').titles;
assert.equal(Object.keys(arabicLessonBodies).length,lessons.length);
assert.equal(Object.keys(arabicLessonTitles).length,lessons.length);
for(const lesson of lessons){
 const body=arabicLessonBodies[lesson.id];
 assert.ok(body,lesson.id+' missing Arabic lesson');
 for(const field of ['intro','example','safety','application'])assert.ok(typeof body[field]==='string'&&/\p{Script=Arabic}/u.test(body[field]),lesson.id+' missing Arabic '+field);
 assert.equal(body.points.length,lesson.points.length,lesson.id+' Arabic point count');
 assert.ok(body.points.every(p=>typeof p==='string'&&/\p{Script=Arabic}/u.test(p)),lesson.id+' missing Arabic teaching point');
 assert.ok(/\p{Script=Arabic}/u.test(arabicLessonTitles[lesson.id]||''),lesson.id+' missing Arabic title');
}
console.log('PASS: all 205 lesson titles and bodies have Arabic translations');

const curriculum = require('./curriculum.js');
const curriculumInventory = require('./docs/curriculum-inventory.json');
assert.deepEqual(curriculumInventory.map(row => row.id), lessons.map(lesson => lesson.id));
for (const row of curriculumInventory) {
  const expansion = curriculum[row.id];
  assert.equal(row.arabicExpansion, Boolean(expansion));
  assert.equal(row.englishWordsAdded, expansion?.en.join(' ').split(/\s+/).length ?? 0);
  if (!expansion) continue;
  for (const language of ['en', 'ar']) {
    assert.equal(expansion[language].length, 4, row.id + ' ' + language + ' lesson sections');
    assert.ok(expansion[language].every(section => section.trim().length > 0), row.id + ' empty section');
  }
  assert.match(expansion.ar.join(' '), /[\u0600-\u06ff]/u, row.id + ' Arabic content');
}
console.log('PASS: curriculum inventory matches lesson IDs and bilingual expansion coverage');
