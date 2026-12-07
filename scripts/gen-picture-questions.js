'use strict';
// Builds the picture questions (question-bank/part-11.js, Arabic ideas, answer notes) from the schematic art.
const fs=require('node:fs'),path=require('node:path');
const art=require('./gen-picture-questions-art.js');
const root=path.join(__dirname,'..');
const START=3281;
const uri=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg).replace(/%20/g,' ');
const ECG={
 nsr:{n:'Normal sinus rhythm',f:'a regular rhythm at 60–100/min with a P wave before every QRS, a normal PR interval and a narrow QRS'},
 brady:{n:'Sinus bradycardia',f:'a regular rhythm below 60/min with a normal P wave before each narrow QRS'},
 tachy:{n:'Sinus tachycardia',f:'a regular rhythm above 100/min with a normal P wave before each narrow QRS'},
 afib:{n:'Atrial fibrillation',f:'an irregularly irregular rhythm with no distinct P waves and a wavy, fibrillating baseline'},
 flutter:{n:'Atrial flutter',f:'a regular sawtooth baseline of flutter waves (about 300/min) with a QRS after some of them'},
 vt:{n:'Ventricular tachycardia',f:'a fast, regular, wide-complex rhythm with no visible P waves'},
 vf:{n:'Ventricular fibrillation',f:'a chaotic, disorganized baseline with no identifiable P waves, QRS complexes or T waves'},
 asystole:{n:'Asystole',f:'a flat line with no electrical activity (confirm in a second lead)'},
 av1:{n:'First-degree AV block',f:'a prolonged PR interval (over 0.20 s) that is the same on every beat, with every P wave followed by a QRS'},
 mobitz1:{n:'Second-degree AV block, Mobitz type I (Wenckebach)',f:'a PR interval that lengthens beat by beat until one QRS is dropped, giving grouped beating'},
 mobitz2:{n:'Second-degree AV block, Mobitz type II',f:'a constant PR interval with an occasional P wave that is not followed by a QRS'},
 chb:{n:'Third-degree (complete) AV block',f:'P waves and QRS complexes that march independently of each other, with a slow ventricular rate'},
 pvc:{n:'Sinus rhythm with a premature ventricular contraction (PVC)',f:'an underlying sinus rhythm interrupted by an early, wide, bizarre QRS with no P wave before it'},
 svt:{n:'Supraventricular tachycardia',f:'a very fast (often 150–250/min), regular, narrow-complex rhythm with P waves hard to see'},
 pea:{n:'Pulseless electrical activity',f:'organized electrical activity on the monitor while the patient has no pulse'},
 pac:{n:'Sinus rhythm with a premature atrial contraction',f:'an early beat with an abnormal P wave and a narrow QRS'}
};
const ECGQ=[
 ['nsr',['brady','tachy','afib'],'Normal sinus rhythm is regular at 60–100/min with a P wave before every narrow QRS.','Normal sinus rhythm: regular, 60–100 beats per minute, one P wave before each narrow QRS.','النظم الجيبي الطبيعي: منتظم بمعدل 60–100 نبضة في الدقيقة، وتسبق كل مركّب QRS ضيق موجة P واحدة.','If the rate were under 60 it would be sinus bradycardia, and over 100 sinus tachycardia. If P waves were missing and the spacing irregular, it would be atrial fibrillation.','لو كان المعدل أقل من 60 فهو بطء جيبي، وإن زاد على 100 فهو تسرّع جيبي. ولو غابت موجات P وكانت المسافات غير منتظمة فهو رجفان أذيني.'],
 ['brady',['nsr','av1','chb'],'Sinus bradycardia is a regular sinus rhythm slower than 60/min.','Sinus bradycardia: a normal-looking rhythm with a rate below 60 per minute.','بطء القلب الجيبي: نظم طبيعي الشكل بمعدل أقل من 60 نبضة في الدقيقة.','If the same strip ran at 60–100/min it would be normal sinus rhythm. A long PR interval would make it first-degree AV block, and P waves unrelated to the QRS would mean complete heart block.','لو كان المعدل نفسه بين 60 و100 فهو نظم جيبي طبيعي. وإطالة فترة PR تعني حصارًا أذينيًا بطينيًا من الدرجة الأولى، وانفصال موجات P عن QRS يعني حصارًا تامًا.'],
 ['tachy',['svt','vt','flutter'],'Sinus tachycardia is a regular rhythm above 100/min with a P wave before every narrow QRS.','Sinus tachycardia: a regular, narrow-complex rhythm above 100 per minute with P waves present.','التسرّع الجيبي: نظم منتظم ضيق المركّبات بمعدل يفوق 100 نبضة في الدقيقة مع وجود موجات P.','If the rate were 150–250 with P waves hidden it would suggest supraventricular tachycardia. Wide complexes would suggest ventricular tachycardia, and a sawtooth baseline would suggest atrial flutter.','لو كان المعدل بين 150 و250 مع اختفاء موجات P فهو تسرّع فوق بطيني. والمركّبات العريضة تعني تسرّعًا بطينيًا، والقاعدة المنشارية تعني رفرفة أذينية.'],
 ['afib',['flutter','pac','vf'],'Atrial fibrillation is irregularly irregular with no distinct P waves.','Atrial fibrillation: irregularly irregular beats, no clear P waves and a wavy baseline.','الرجفان الأذيني: نبضات غير منتظمة بشكل عشوائي دون موجات P واضحة وبقاعدة متموجة.','If the baseline were a regular sawtooth with a fixed pattern it would be atrial flutter. If a clear P wave sat before every QRS and only one beat came early, it would be a premature atrial contraction.','لو كانت القاعدة منشارية منتظمة بنمط ثابت فهي رفرفة أذينية. ولو سبقت كل QRS موجة P واضحة وجاءت نبضة واحدة مبكرة فهي انقباض أذيني مبكر.'],
 ['flutter',['afib','tachy','vt'],'Atrial flutter shows a regular sawtooth baseline of flutter waves.','Atrial flutter: sawtooth flutter waves in a regular pattern, often with a regular ventricular response.','الرفرفة الأذينية: موجات منشارية منتظمة في القاعدة، وغالبًا تكون الاستجابة البطينية منتظمة.','If the baseline were irregular and wavy with no pattern it would be atrial fibrillation. If wide QRS complexes replaced the sawtooth waves it would be ventricular tachycardia.','لو كانت القاعدة متموجة وغير منتظمة فهي رجفان أذيني. ولو حلّت مركّبات QRS عريضة محل الموجات المنشارية فهو تسرّع بطيني.'],
 ['vt',['vf','tachy','flutter'],'Ventricular tachycardia is a fast, regular, wide-complex rhythm without P waves.','Ventricular tachycardia: fast, regular, wide complexes with no P waves. Check for a pulse right away.','التسرّع البطيني: مركّبات عريضة منتظمة وسريعة دون موجات P. يجب فحص النبض فورًا.','With a pulse and a stable patient it is treated with medicines or, if unstable, synchronized cardioversion. Without a pulse it is treated like ventricular fibrillation with CPR and defibrillation.','مع وجود نبض ومريض مستقر يُعالج بالأدوية، وإن كان غير مستقر فبالصدمة المتزامنة. وبلا نبض يُعامل كالرجفان البطيني بالإنعاش وصدمة إزالة الرجفان.'],
 ['vf',['vt','asystole','afib'],'Ventricular fibrillation is chaotic electrical activity with no identifiable QRS complexes.','Ventricular fibrillation: chaotic baseline with no organized complexes. The patient has no pulse and needs CPR and defibrillation.','الرجفان البطيني: قاعدة فوضوية دون مركّبات منظمة. المريض بلا نبض ويحتاج إلى إنعاش قلبي رئوي وصدمة كهربائية.','If organized wide complexes were visible at a regular rate it would be ventricular tachycardia. A flat line would be asystole, which is not shocked.','لو ظهرت مركّبات عريضة منظمة بمعدل منتظم فهو تسرّع بطيني. والخط المستقيم يعني توقف القلب (asystole) الذي لا يُعالج بالصدمة.'],
 ['asystole',['vf','pea','chb'],'Asystole is a flat line with no electrical activity.','Asystole: a flat line. Confirm leads and gain, check the patient, start CPR; it is not a shockable rhythm.','توقف القلب الكهربائي: خط مستقيم. تأكد من الأسلاك والكسب وافحص المريض وابدأ الإنعاش؛ وهو نظم غير قابل للصدمة.','A very fine, wavy line instead of a flat one may be fine ventricular fibrillation. Organized complexes on the monitor with no pulse would be pulseless electrical activity.','الخط الدقيق المتموج بدل الخط المستقيم قد يكون رجفانًا بطينيًا ناعمًا. ووجود مركّبات منظمة على الشاشة دون نبض يعني نشاطًا كهربائيًا بلا نبض.'],
 ['av1',['nsr','mobitz1','mobitz2'],'First-degree AV block has a long, constant PR interval and every P is conducted.','First-degree AV block: a PR interval longer than 0.20 s, the same on every beat, with no dropped QRS.','الحصار الأذيني البطيني من الدرجة الأولى: فترة PR أطول من 0.20 ثانية وثابتة في كل نبضة دون سقوط أي QRS.','If the PR interval grew longer until a beat dropped it would be Mobitz I. If the PR stayed constant and a QRS dropped suddenly it would be Mobitz II.','لو ازدادت فترة PR تدريجيًا حتى سقطت نبضة فهو موبيتز I. ولو بقيت ثابتة وسقطت QRS فجأة فهو موبيتز II.'],
 ['mobitz1',['mobitz2','av1','chb'],'Mobitz type I shows progressive PR lengthening until a QRS is dropped.','Second-degree AV block, Mobitz I: PR lengthens beat by beat, then a P wave is not followed by a QRS, and the cycle repeats.','الحصار من الدرجة الثانية موبيتز I: تطول فترة PR نبضة بعد أخرى ثم تسقط QRS ويتكرر النمط.','If the PR interval were constant before the dropped beat it would be Mobitz II, which is more dangerous. If no beats were dropped and the PR were just long, it would be first-degree block.','لو كانت فترة PR ثابتة قبل النبضة الساقطة فهو موبيتز II وهو أخطر. ولو لم تسقط أي نبضة وكانت PR طويلة فقط فهو حصار من الدرجة الأولى.'],
 ['mobitz2',['mobitz1','chb','av1'],'Mobitz type II has a constant PR interval with sudden dropped QRS complexes.','Second-degree AV block, Mobitz II: constant PR with sudden non-conducted P waves. It can progress to complete block, so a pacemaker is often needed.','الحصار موبيتز II: فترة PR ثابتة مع سقوط مفاجئ لبعض المركّبات. قد يتطور إلى حصار تام ولذلك يُحتاج غالبًا إلى منظّم قلب.','If the PR interval lengthened before each dropped beat it would be Mobitz I. If P waves and QRS were completely unrelated it would be third-degree block.','لو طالت فترة PR قبل كل نبضة ساقطة فهو موبيتز I. ولو كانت موجات P والـQRS منفصلتين تمامًا فهو حصار من الدرجة الثالثة.'],
 ['chb',['mobitz2','mobitz1','brady'],'Complete heart block shows P waves and QRS complexes that are unrelated, with a slow ventricular rate.','Third-degree AV block: atria and ventricles beat independently, so P waves have no fixed relation to the QRS and the ventricular rate is slow.','الحصار الأذيني البطيني التام: تنبض الأذينان والبطينان باستقلال، فلا ترتبط موجات P بـQRS ويكون معدل البطين بطيئًا.','If every QRS had a P wave at a fixed PR interval with only occasional drops, it would be second-degree block. A symptomatic patient with complete block needs urgent pacing.','لو كان لكل QRS موجة P بفترة PR ثابتة مع سقوط عرضي فهو حصار من الدرجة الثانية. والمريض ذو الأعراض مع حصار تام يحتاج إلى تنظيم القلب العاجل.'],
 ['pvc',['pac','vt','av1'],'A PVC is an early, wide, bizarre QRS without a preceding P wave.','PVC: an early wide QRS with no P wave, usually followed by a pause, in an otherwise sinus rhythm.','الانقباض البطيني المبكر: مركّب QRS عريض مبكر دون موجة P ويتبعه عادةً توقف قصير ضمن نظم جيبي.','If the early beat were narrow with an abnormal P wave it would be a premature atrial contraction. Three or more PVCs in a row at a fast rate would be ventricular tachycardia.','لو كانت النبضة المبكرة ضيقة مع موجة P غير طبيعية فهي انقباض أذيني مبكر. وثلاثة انقباضات بطينية متتالية فأكثر بمعدل سريع تعني تسرّعًا بطينيًا.']
];
const STAGES={
 1:['Stage 1 pressure injury','intact skin with a red area that does not blanch when pressed'],
 2:['Stage 2 pressure injury','partial-thickness skin loss that reaches the dermis, with a shallow pink wound bed and no fat or deeper tissue visible'],
 3:['Stage 3 pressure injury','full-thickness skin loss that reaches the fat, with no exposed muscle or bone'],
 4:['Stage 4 pressure injury','full-thickness loss that reaches muscle, tendon or bone']
};
const POS={
 semi:['Semi-Fowler’s position','the head of the bed raised to about 30°'],
 fowler:['Fowler’s position','the head of the bed raised to about 45–60°'],
 high:['High Fowler’s position','the head of the bed raised to about 80–90° so the patient sits upright'],
 trend:['Trendelenburg position','the whole bed tilted with the head lower than the feet'],
 revtrend:['Reverse Trendelenburg position','the whole bed tilted with the head higher than the feet and no bend at the hips'],
 lith:['Lithotomy position','the patient supine with hips and knees flexed and the legs supported in stirrups']
};
const items=[];let n=0;
const REF={ecg:['MedlinePlus: Arrhythmia','https://medlineplus.gov/arrhythmia.html'],pi:['MedlinePlus: Pressure sores','https://medlineplus.gov/pressuresores.html'],burn:['MedlinePlus: Burns','https://medlineplus.gov/burns.html'],med:['MedlinePlus: Medication safety','https://medlineplus.gov/medicationsafety.html'],pain:['MedlinePlus: Pain','https://medlineplus.gov/pain.html'],pos:['MedlinePlus: Pressure sores','https://medlineplus.gov/pressuresores.html']};
function place(correct,distractors,k){const idx=(k*3+1)%4,opts=[...distractors];opts.splice(idx,0,correct);return {opts,idx};}
function add(o){
 const num=START+n,k=n;n++;
 const {opts,idx}=place(o.correct,o.wrong,k);
 const rationales=opts.map((t,i)=>i===idx?o.why:o.whyNot(t));
 const [label,url]=REF[o.ref];
 items.push({id:'nf-'+num,number:num,title:'Question '+num,topic:o.topic,question:[o.stem,opts,idx,o.why],keyIdea:o.idea,rationales,
  pdfSource:'Original picture question',clinicalReferences:[{label,url}],reference:url,
  image:{src:uri(o.svg),alt:o.alt,width:o.w||640,height:o.h||170},ar:o.ar,note:[o.noteEn,o.noteAr]});
}
// ECG
const alt='Schematic ECG rhythm strip';
ECGQ.forEach(([key,wrong,why,idea,ar,noteEn,noteAr],i)=>{
 const stems={vf:'Rhythm strip '+(i+1)+'. A patient is unresponsive, is not breathing normally and has no pulse. Which rhythm is on the monitor?',
  asystole:'Rhythm strip '+(i+1)+'. A patient found unresponsive has the trace shown after the leads were checked. Which rhythm is this?',
  vt:'Rhythm strip '+(i+1)+'. A patient on telemetry reports palpitations and feels faint. Which rhythm is shown?'};
 add({topic:'cardiac',ref:'ecg',svg:art.ecg(key),alt:alt+' for question '+(i+1),stem:stems[key]||'Rhythm strip '+(i+1)+'. Which rhythm does the strip show?',correct:ECG[key].n,wrong:wrong.map(w=>ECG[w].n),
  why:ECG[key].n+' shows '+ECG[key].f+'.',whyNot:t=>{const e=Object.values(ECG).find(x=>x.n===t);return t+' would show '+e.f+', which does not match this strip.';},idea:idea,ar:ar,noteEn:noteEn,noteAr:noteAr});
});
// Pressure injuries
const piLetters={1:'A',2:'B',3:'C',4:'D'};
[1,2,3,4].forEach(s=>{
 const [name,feat]=STAGES[s];
 add({topic:'fundamentals',ref:'pi',svg:art.pressure(s),alt:'Schematic skin cross-section of a pressure injury, illustration '+piLetters[s],w:420,h:260,
  stem:'Illustration '+piLetters[s]+' shows a cross-section through a pressure area over the sacrum. Which stage of pressure injury is shown?',
  correct:name,wrong:[1,2,3,4].filter(x=>x!==s).map(x=>STAGES[x][0]),
  why:name+' means '+feat+'. That matches the layers shown in the illustration.',whyNot:t=>{const x=Object.values(STAGES).find(v=>v[0]===t);return t+' means '+x[1]+', which is not the depth shown.';},
  idea:'Pressure injuries are staged by the deepest tissue involved: stage 1 is intact red skin, stage 2 reaches the dermis, stage 3 reaches fat, and stage 4 reaches muscle or bone.',
  ar:'تُصنَّف قرح الضغط بحسب أعمق نسيج متأثر: المرحلة 1 جلد سليم محمرّ، والمرحلة 2 تصل إلى الأدمة، والمرحلة 3 تصل إلى الدهون، والمرحلة 4 تصل إلى العضل أو العظم.',
  noteEn:'If the wound bed were covered by slough or eschar so that the depth could not be seen, it would be unstageable. Deep purple or maroon intact skin that does not blanch points to a deep tissue pressure injury, and a stage cannot be assigned until the tissue declares itself.',
  noteAr:'لو غطّى القشرة أو النسيج الميت قاعدة الجرح فلا يمكن رؤية العمق ويُصنَّف غير قابل للتصنيف. والجلد السليم الأرجواني الداكن الذي لا يبيضّ يوحي بإصابة ضغط في الأنسجة العميقة ولا تُحدَّد مرحلتها حتى يتضح عمق التلف.'});
});
// Syringes
const syr=[
 ['ml3',1.4,['1.4 mL','1.6 mL','2.4 mL','1.2 mL'],'3 mL syringe with marks every 0.1 mL'],
 ['ml3',2.3,['2.3 mL','2.7 mL','2.1 mL','3.3 mL'],'3 mL syringe with marks every 0.1 mL'],
 ['ml10',6.4,['6.4 mL','6.2 mL','7.4 mL','6.8 mL'],'10 mL syringe with marks every 0.2 mL'],
 ['ins',36,['36 units','38 units','34 units','46 units'],'100 units/mL insulin syringe with marks every 2 units'],
 ['ml3',0.7,['0.7 mL','0.9 mL','1.7 mL','0.07 mL'],'3 mL syringe with marks every 0.1 mL']
];
syr.forEach(([kind,val,o,desc],i)=>{
 const unit=kind==='ins'?'units':'mL';
 add({topic:'pharmacology',ref:'med',svg:art.syringe(kind,val),alt:'Drawing of a '+desc+' with the plunger drawn back',w:560,h:190,
  stem:'Syringe picture '+(i+1)+'. The nurse draws up medication into the syringe shown. What volume is in the syringe?',
  correct:o[0],wrong:o.slice(1),
  why:'Read at the edge of the black rubber stopper that is closest to the needle. In this picture that edge sits at '+o[0]+'.',whyNot:t=>t+' is read from the wrong mark, from the wrong edge of the stopper, or from the wrong scale; it does not line up with the stopper’s front edge.',
  idea:'Read a syringe at the front edge of the black stopper, the edge nearest the needle, and count the small marks on that specific syringe’s scale.',
  ar:'تُقرأ المحقنة عند الحافة الأمامية للسدادة المطاطية السوداء، أي الأقرب إلى الإبرة، مع عدّ الفواصل الصغيرة على تدريج هذه المحقنة تحديدًا.',
  noteEn:'Always check what each small mark is worth. On a 10 mL syringe the marks are 0.2 mL apart, on a 3 mL syringe 0.1 mL, and on an insulin syringe 1 or 2 units. Reading from the middle or the back of the stopper would change the answer, as would reading a different size of syringe.',
  noteAr:'تأكد دائمًا من قيمة كل فاصل صغير. في محقنة 10 مل تبعد الفواصل 0.2 مل، وفي محقنة 3 مل 0.1 مل، وفي محقنة الإنسولين وحدة أو وحدتين. وقراءة الوسط أو الخلف من السدادة أو استخدام محقنة بحجم آخر يغيّر الجواب.'});
});
// Burns
add({topic:'emergency',ref:'burn',svg:art.nines(),alt:'Adult rule of nines body diagram showing percentages for head, trunk, arms and legs',w:420,h:420,
 stem:'Burn picture 1. An adult has burns to the whole front of the trunk and the entire left arm. Using the diagram, what is the estimated total body surface area burned?',
 correct:'27%',wrong:['18%','36%','45%'],why:'The front of the trunk is 18% and one whole arm is 9%, so 18 + 9 = 27%.',whyNot:t=>t+' does not equal the front of the trunk (18%) plus one whole arm (9%).',
 idea:'The adult rule of nines gives head and neck 9%, each arm 9%, front of trunk 18%, back of trunk 18%, each leg 18% and perineum 1%.',
 ar:'تعطي قاعدة التسعات للبالغين: الرأس والعنق 9%، كل ذراع 9%، مقدمة الجذع 18%، خلف الجذع 18%، كل ساق 18%، والعجان 1%.',
 noteEn:'If the burn covered the back of the trunk instead of the front it would still be 18%. A child has a larger head and smaller legs, so the child’s chart (such as Lund and Browder) would change the percentages.',
 noteAr:'لو كان الحرق في خلف الجذع بدل مقدمته فالنسبة تبقى 18%. أما عند الأطفال فالرأس أكبر والساقان أصغر، لذلك يتغير الجدول (مثل لوند وبراودر) وتتغير النسب.'});
add({topic:'emergency',ref:'burn',svg:art.nines(),alt:'Adult rule of nines body diagram showing percentages for head, trunk, arms and legs',w:420,h:420,
 stem:'Burn picture 2. An adult has burns to the head and neck, the whole front of the trunk and the entire right arm. Using the diagram, what is the estimated total body surface area burned?',
 correct:'36%',wrong:['27%','45%','54%'],why:'Head and neck are 9%, the front of the trunk is 18% and one whole arm is 9%, so 9 + 18 + 9 = 36%.',whyNot:t=>t+' does not equal the sum of head and neck (9%), front of trunk (18%) and one whole arm (9%).',
 idea:'Add the regions from the rule of nines that are burned: head and neck 9, front of trunk 18, one arm 9.',
 ar:'اجمع المناطق المحروقة من قاعدة التسعات: الرأس والعنق 9، مقدمة الجذع 18، ذراع واحدة 9.',
 noteEn:'If only the front of the right arm were burned, that arm would count as about 4.5% instead of 9%, and the total would drop to about 31.5%.',
 noteAr:'لو كان الحرق في مقدمة الذراع اليمنى فقط لاحتُسبت نحو 4.5% بدل 9% وانخفض المجموع إلى نحو 31.5%.'});
// Pain faces
add({topic:'assessment',ref:'pain',svg:art.faces(8),alt:'Row of six faces from smiling to crying, one outlined in orange',w:640,h:190,
 stem:'Pain scale picture. A 6-year-old points to the outlined face on a 0–10 faces pain scale. Which pain score does this face represent?',
 correct:'8',wrong:['4','6','10'],why:'The faces are scored 0, 2, 4, 6, 8 and 10 from left to right. The outlined face is the fifth face, which is 8.',whyNot:t=>'A score of '+t+' belongs to a different face on the scale than the one outlined.',
 idea:'On a faces pain scale the six faces are scored 0, 2, 4, 6, 8 and 10 from the smiling face to the crying face, and the child chooses the face that matches their pain.',
 ar:'في مقياس الألم بالوجوه تُعطى الوجوه الستة الدرجات 0 و2 و4 و6 و8 و10 من الوجه المبتسم إلى الباكي، ويختار الطفل الوجه الذي يطابق ألمه.',
 noteEn:'If the outlined face were the fourth face the score would be 6, and the last face is 10. Faces scales are used from about age 3 and are not suitable for a child who cannot point or choose.',
 noteAr:'لو كان الوجه المحدد هو الرابع لكانت الدرجة 6، والوجه الأخير يساوي 10. تُستخدم مقاييس الوجوه من نحو سن 3 سنوات ولا تناسب الطفل الذي لا يستطيع الإشارة أو الاختيار.'});
// Positions
const posQ=[
 ['semi',['fowler','high','trend']],['fowler',['semi','high','revtrend']],['high',['fowler','semi','lith']],['trend',['revtrend','lith','semi']],['revtrend',['trend','fowler','high']],['lith',['trend','high','fowler']]
];
const posIdeaEn={semi:'Semi-Fowler’s position raises the head of the bed to about 30° to ease breathing and reduce aspiration risk.',fowler:'Fowler’s position raises the head of the bed to about 45–60°, which helps breathing and eating.',high:'High Fowler’s position sits the patient upright at about 80–90°, often for severe breathing difficulty.',trend:'Trendelenburg tilts the whole bed with the head lower than the feet.',revtrend:'Reverse Trendelenburg tilts the whole bed with the head higher than the feet.',lith:'Lithotomy places the patient supine with hips and knees flexed and the legs in stirrups.'};
const posIdeaAr={semi:'وضعية شبه فاولر ترفع رأس السرير نحو 30° لتسهيل التنفس وتقليل خطر الاستنشاق.',fowler:'وضعية فاولر ترفع رأس السرير نحو 45–60° وتساعد على التنفس وتناول الطعام.',high:'وضعية فاولر العالية تُجلس المريض منتصبًا بزاوية 80–90°، وغالبًا لصعوبة التنفس الشديدة.',trend:'وضعية ترندلنبرغ تميل السرير كله بحيث يكون الرأس أخفض من القدمين.',revtrend:'وضعية ترندلنبرغ المعكوسة تميل السرير كله بحيث يكون الرأس أعلى من القدمين.',lith:'وضعية الاستلقاء المبسوط للفحص (lithotomy): استلقاء على الظهر مع ثني الوركين والركبتين ووضع الساقين في الركابين.'};
const posKey={semi:'fowler:semi',fowler:'fowler:fowler',high:'fowler:high',trend:'trend',revtrend:'revtrend',lith:'lith'};
posQ.forEach(([key,wrong],i)=>{
 add({topic:'fundamentals',ref:'pos',svg:art.bed(posKey[key]),alt:'Side-view diagram of a patient on a hospital bed, position picture '+(i+1),w:520,h:300,
  stem:'Position picture '+(i+1)+'. Which position is the patient in?',correct:POS[key][0],wrong:wrong.map(w=>POS[w][0]),
  why:POS[key][0]+' means '+POS[key][1]+', which is what the picture shows.',whyNot:t=>{const e=Object.values(POS).find(v=>v[0]===t);return t+' means '+e[1]+', which is not what the picture shows.';},
  idea:posIdeaEn[key],ar:posIdeaAr[key],
  noteEn:'Positions are named by the angle and which part of the bed moves. If the head of the bed were raised to 30° it would be semi-Fowler’s, to 45–60° Fowler’s, and to 90° high Fowler’s. If the whole bed tilted instead of bending at the hips, it would be Trendelenburg or reverse Trendelenburg. Some sources give slightly different angle ranges.',
  noteAr:'تُسمّى الوضعيات بحسب الزاوية والجزء المتحرك من السرير. فرفع الرأس إلى 30° هو شبه فاولر، وإلى 45–60° فاولر، وإلى 90° فاولر العالية. وإذا مال السرير كله بدل الانثناء عند الورك فهو ترندلنبرغ أو ترندلنبرغ المعكوسة. وبعض المصادر تعطي مدى زوايا مختلفًا قليلًا.'});
});
// ---- write output ----
const bankItems=items.map(({ar,note,...q})=>({...q,keyIdeaAr:ar,answerDistinction:note}));
const body=JSON.stringify(bankItems,null,2).split('\n').join('\n  ');
fs.writeFileSync(path.join(root,'question-bank','part-12.js'),"'use strict';\n(function(){\n  const items = "+body+";\n  if(typeof module!=='undefined'&&module.exports)module.exports=items;else (globalThis.nursingImportedBank??=[]).push(...items);\n})();\n");
console.log('wrote',items.length,'picture questions from',items[0].id,'to',items[items.length-1].id);
