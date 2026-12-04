'use strict';
(function(){
  // Source adaptations use separate IDs so saved answers and sessions retain their meaning.
  const items = [
    {
      "id": "nf-1688",
      "number": 1688,
      "title": "Question 1688",
      "topic": "cardiac",
      "question": [
        "Which rhythm is shown on this six-second lead II strip?",
        [
          "Normal sinus rhythm",
          "Sinus bradycardia",
          "Atrial fibrillation",
          "Ventricular tachycardia"
        ],
        0,
        "A regular rate of 60 to 100 per minute and one consistent P wave before each QRS support sinus rhythm."
      ],
      "keyIdea": "A regular rate of 60 to 100 per minute and one consistent P wave before each QRS support sinus rhythm.",
      "keyIdeaAr": "يُرجّح النظم الجيبي الطبيعي عندما يسبق كل مركّب موجة أذينية ثابتة ويكون المعدل بين 60 و100 في الدقيقة.",
      "rationales": [
        "A regular rate of 60 to 100 per minute and one consistent P wave before each QRS support sinus rhythm.",
        "The rate on this strip is above 60 per minute.",
        "The intervals are regular and discrete P waves are visible.",
        "The complexes are narrow and the rhythm is not fast."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 197, Q917; ملف غيث ، مع شرح إسلام.pdf, p. 174, Q1172; صور (1).pdf, p. 15",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-sinus.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "Seven to eight evenly spaced narrow complexes. Each is preceded by a similar small upright wave at a fixed interval."
      }
    },
    {
      "id": "nf-1689",
      "number": 1689,
      "title": "Question 1689",
      "topic": "cardiac",
      "question": [
        "Which rhythm best matches the strip?",
        [
          "Sinus bradycardia",
          "Normal sinus rhythm",
          "Atrial flutter",
          "Ventricular fibrillation"
        ],
        0,
        "The rate is below 60 per minute and sinus P waves conduct to each QRS."
      ],
      "keyIdea": "The rate is below 60 per minute and sinus P waves conduct to each QRS.",
      "keyIdeaAr": "بطء القلب الجيبي هو نظم جيبي منتظم بمعدل أقل من 60 في الدقيقة لدى البالغ.",
      "rationales": [
        "The rate is below 60 per minute and sinus P waves conduct to each QRS.",
        "The sinus origin fits, but the adult rate is below the normal range.",
        "There is no continuous organized flutter-wave pattern between complexes.",
        "Organized P waves and QRS complexes are visible."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 197, Q918",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-brady.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "Four evenly spaced narrow complexes over six seconds. A similar small upright wave precedes each complex at a fixed interval."
      }
    },
    {
      "id": "nf-1690",
      "number": 1690,
      "title": "Question 1690",
      "topic": "cardiac",
      "question": [
        "Which description best fits this monitor strip?",
        [
          "Sinus tachycardia",
          "Normal sinus rhythm",
          "Ventricular tachycardia",
          "Atrial fibrillation"
        ],
        0,
        "There are sinus P waves before each narrow QRS and a rate above 100 per minute."
      ],
      "keyIdea": "There are sinus P waves before each narrow QRS and a rate above 100 per minute.",
      "keyIdeaAr": "تسرّع القلب الجيبي يحافظ على موجة جيبية قبل كل مركّب مع زيادة المعدل عن 100 في الدقيقة عند البالغ.",
      "rationales": [
        "There are sinus P waves before each narrow QRS and a rate above 100 per minute.",
        "The adult rate is greater than 100 per minute.",
        "This strip has narrow QRS complexes with a consistent preceding P wave.",
        "An evenly spaced rhythm with discrete P waves does not fit fibrillation."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, pp. 197–198, Q917–924; ECG- AMANI BAHARI.pdf, p. 6",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-tachy.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "Twelve to thirteen evenly spaced narrow complexes over six seconds. A similar small upright wave precedes each QRS."
      }
    },
    {
      "id": "nf-1691",
      "number": 1691,
      "title": "Question 1691",
      "topic": "cardiac",
      "question": [
        "What is the best description of this tachycardia?",
        [
          "Regular narrow-complex tachycardia",
          "Atrial fibrillation with rapid response",
          "Ventricular fibrillation",
          "Sinus bradycardia"
        ],
        0,
        "The narrow, regularly spaced complexes describe the strip. A single lead does not prove the mechanism."
      ],
      "keyIdea": "The narrow, regularly spaced complexes describe the strip. A single lead does not prove the mechanism.",
      "keyIdeaAr": "انتظام المركّبات الضيقة مع ارتفاع المعدل يصف شريط التخطيط. تحديد الآلية يحتاج إلى معلومات إضافية.",
      "rationales": [
        "The narrow, regularly spaced complexes describe the strip. A single lead does not prove the mechanism.",
        "Atrial fibrillation has irregular ventricular timing in the usual setting.",
        "The QRS complexes are consistently identifiable.",
        "The rhythm is fast and the P waves are not clearly separate."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, pp. 197–198 and 201, Q919, Q924 and Q933; صور (1).pdf, pp. 5–7",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-svt.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "A rapid, highly regular rhythm with narrow QRS complexes spaced about a third of a second apart and no clear separate P waves."
      }
    },
    {
      "id": "nf-1692",
      "number": 1692,
      "title": "Question 1692",
      "topic": "cardiac",
      "question": [
        "Which rhythm best fits these findings?",
        [
          "Atrial fibrillation",
          "Atrial flutter with fixed conduction",
          "Sinus rhythm with one premature beat",
          "Ventricular fibrillation"
        ],
        0,
        "Irregular ventricular timing without consistent P waves is characteristic."
      ],
      "keyIdea": "Irregular ventricular timing without consistent P waves is characteristic.",
      "keyIdeaAr": "يدعم عدم انتظام المسافات بين المركّبات وغياب موجات أذينية واضحة تشخيص الرجفان الأذيني.",
      "rationales": [
        "Irregular ventricular timing without consistent P waves is characteristic.",
        "Fixed conduction usually yields regularly spaced ventricular complexes.",
        "Irregular timing persists across the entire strip and consistent P waves are absent.",
        "There are recognizable narrow QRS complexes throughout."
      ],
      "pdfSource": "صور (1).pdf, p. 6, Q11; RN. ZAHRA ACTIVITIES.pdf, p. 198, Q922–923",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-af.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "Narrow QRS complexes have repeatedly unequal intervals and no distinct consistent P waves. The baseline has fine irregular activity."
      }
    },
    {
      "id": "nf-1693",
      "number": 1693,
      "title": "Question 1693",
      "topic": "cardiac",
      "question": [
        "Which rhythm fits the repeating atrial activity in this strip?",
        [
          "Atrial flutter",
          "Atrial fibrillation",
          "Sinus rhythm",
          "Ventricular tachycardia"
        ],
        0,
        "The regular sawtooth atrial activity distinguishes flutter."
      ],
      "keyIdea": "The regular sawtooth atrial activity distinguishes flutter.",
      "keyIdeaAr": "تساعد موجات المنشار الأذينية المنتظمة على التمييز بين الرفرفة والرجفان الأذيني.",
      "rationales": [
        "The regular sawtooth atrial activity distinguishes flutter.",
        "Fibrillatory baseline activity lacks a regular repeating sawtooth shape.",
        "Sinus rhythm has individual P waves with an intervening baseline rather than continuous flutter waves.",
        "The prominent finding is organized atrial activity with narrow ventricular complexes."
      ],
      "pdfSource": "صور (1).pdf, p. 7, Q14; RN. ZAHRA ACTIVITIES.pdf, p. 198, Q922–923",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-flutter.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "The narrow ventricular complexes are regularly spaced. Identical small sawtooth waves repeat between them."
      }
    },
    {
      "id": "nf-1694",
      "number": 1694,
      "title": "Question 1694",
      "topic": "cardiac",
      "question": [
        "Which rhythm best fits this adult monitor trace?",
        [
          "Monomorphic ventricular tachycardia",
          "Ventricular fibrillation",
          "Sinus bradycardia",
          "Atrial fibrillation"
        ],
        0,
        "A regular wide-complex tachycardia with uniform morphology is consistent with monomorphic VT."
      ],
      "keyIdea": "A regular wide-complex tachycardia with uniform morphology is consistent with monomorphic VT.",
      "keyIdeaAr": "تسرّع واسع المركّبات ومنتظم مع شكل متشابه يدعم تسرّع البطين أحادي الشكل. وجود النبض يحدده فحص المريض.",
      "rationales": [
        "A regular wide-complex tachycardia with uniform morphology is consistent with monomorphic VT.",
        "There are repeated organized complexes of similar shape.",
        "This rhythm is rapid and the complexes are broad.",
        "The interval between these complexes is regular."
      ],
      "pdfSource": "صور (1).pdf, p. 5, Q10 and p. 15; RN. ZAHRA ACTIVITIES.pdf, p. 197, Q920; ملف غيث ، مع شرح إسلام.pdf, p. 105, Q658",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-vt.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "A fast regular run of broad, similar complexes with no consistently visible preceding P waves."
      }
    },
    {
      "id": "nf-1695",
      "number": 1695,
      "title": "Question 1695",
      "topic": "emergency",
      "question": [
        "A patient is unresponsive and pulseless. Which rhythm is shown?",
        [
          "Ventricular fibrillation",
          "Asystole",
          "Pulseless electrical activity",
          "Monomorphic ventricular tachycardia"
        ],
        0,
        "Chaotic electrical activity without organized QRS complexes fits VF in a pulseless patient."
      ],
      "keyIdea": "Chaotic electrical activity without organized QRS complexes fits VF in a pulseless patient.",
      "keyIdeaAr": "الرجفان البطيني نشاط كهربائي فوضوي دون مركّبات منظمة. يُفسَّر الشريط مع حالة المريض ووجود النبض.",
      "rationales": [
        "Chaotic electrical activity without organized QRS complexes fits VF in a pulseless patient.",
        "The trace shows substantial disorganized electrical activity instead of a near-flat baseline.",
        "PEA has organized electrical complexes despite the absence of a pulse.",
        "There are no regular repeating wide complexes."
      ],
      "pdfSource": "صور (1).pdf, p. 6, Q12 and p. 15; ملف غيث ، مع شرح إسلام.pdf, p. 9, Q20; RN. ZAHRA ACTIVITIES.pdf, p. 198, Q921",
      "clinicalReferences": [
        {
          "label": "American Heart Association: Adult advanced life support",
          "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
        }
      ],
      "reference": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support",
      "image": {
        "src": "assets/question-visuals/ecg-vf.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "The trace is chaotic with variable amplitude and no identifiable repeating P, QRS, or T waves."
      }
    },
    {
      "id": "nf-1696",
      "number": 1696,
      "title": "Question 1696",
      "topic": "cardiac",
      "question": [
        "Which finding interrupts the underlying rhythm?",
        [
          "Premature ventricular complex",
          "Premature atrial complex",
          "Ventricular tachycardia",
          "Atrial flutter"
        ],
        0,
        "An early wide complex without an immediately preceding P wave fits a ventricular premature beat."
      ],
      "keyIdea": "An early wide complex without an immediately preceding P wave fits a ventricular premature beat.",
      "keyIdeaAr": "المركّب البطيني المبكر يظهر قبل موعد النبضة المتوقعة ويكون عريضًا دون موجة أذينية تسبقه عادةً.",
      "rationales": [
        "An early wide complex without an immediately preceding P wave fits a ventricular premature beat.",
        "A premature atrial beat usually has an early altered P wave and a narrow QRS unless conduction is aberrant.",
        "Only one early wide beat is present, not a sustained sequence.",
        "The baseline lacks continuous organized flutter waves."
      ],
      "pdfSource": "صور (1).pdf, p. 6, Q13; New Questions 2022 2023 2024.docx, Q534; بدون الأجوبة EMS 1.pdf, p. 49, Q455",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-pvc.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "A series of evenly spaced narrow complexes is interrupted by one early, clearly wider complex without a preceding P wave, followed by a pause."
      }
    },
    {
      "id": "nf-1697",
      "number": 1697,
      "title": "Question 1697",
      "topic": "emergency",
      "question": [
        "After confirming a pulseless patient and checking the lead connections and another lead, which rhythm fits this trace?",
        [
          "Asystole",
          "Ventricular fibrillation",
          "Sinus bradycardia",
          "Pulseless ventricular tachycardia"
        ],
        0,
        "A verified near-flat trace without ventricular electrical activity fits asystole."
      ],
      "keyIdea": "A verified near-flat trace without ventricular electrical activity fits asystole.",
      "keyIdeaAr": "يدعم غياب النشاط البطيني بعد التحقق من الأقطاب والاشتقاقات تشخيص توقف النشاط الكهربائي.",
      "rationales": [
        "A verified near-flat trace without ventricular electrical activity fits asystole.",
        "VF typically retains irregular oscillations that should be assessed in more than one lead if uncertain.",
        "Even a slow sinus rhythm has distinct complexes.",
        "Pulseless VT still shows organized rapid wide complexes."
      ],
      "pdfSource": "ECG- AMANI BAHARI.pdf, p. 8; ملف غيث ، مع شرح إسلام.pdf, p. 9, CPR review",
      "clinicalReferences": [
        {
          "label": "American Heart Association: Adult advanced life support",
          "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
        }
      ],
      "reference": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support",
      "image": {
        "src": "assets/question-visuals/ecg-flat.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "A nearly flat six-second recording without discernible P waves or QRS complexes."
      }
    },
    {
      "id": "nf-1698",
      "number": 1698,
      "title": "Question 1698",
      "topic": "maternity",
      "question": [
        "Which category best fits this intrapartum tracing?",
        [
          "Category I",
          "Category II",
          "Category III",
          "Uninterpretable"
        ],
        0,
        "The baseline and variability are normal and there are no late or variable decelerations."
      ],
      "keyIdea": "The baseline and variability are normal and there are no late or variable decelerations.",
      "keyIdeaAr": "خط أساس طبيعي مع تذبذب متوسط ودون تباطؤات متأخرة أو متغيرة يوافق الفئة الأولى.",
      "rationales": [
        "The baseline and variability are normal and there are no late or variable decelerations.",
        "There is no indeterminate feature in the displayed interval.",
        "There is no absent variability paired with concerning features, or sinusoidal pattern.",
        "Both channels and the time relationship are visible."
      ],
      "pdfSource": "3-2MATERNITY,SNLE_KSA.pdf, pp. 33–36; RN. ZAHRA ACTIVITIES.pdf, pp. 204–205",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-normal.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "Baseline about 140 beats per minute, visible moderate variability, and no drops with or after the three contractions."
      }
    },
    {
      "id": "nf-1699",
      "number": 1699,
      "title": "Question 1699",
      "topic": "maternity",
      "question": [
        "How are the brief gradual fetal heart rate decreases classified?",
        [
          "Early decelerations",
          "Late decelerations",
          "Variable decelerations",
          "Prolonged decelerations"
        ],
        0,
        "The fetal heart rate change mirrors the contraction and its nadir coincides with the peak."
      ],
      "keyIdea": "The fetal heart rate change mirrors the contraction and its nadir coincides with the peak.",
      "keyIdeaAr": "يتزامن قاع التباطؤ المبكر عادةً مع ذروة التقلص وتكون العودة نحو خط الأساس مع انتهائه.",
      "rationales": [
        "The fetal heart rate change mirrors the contraction and its nadir coincides with the peak.",
        "The nadir would follow the contraction peak and recovery would be delayed.",
        "They are abrupt and need not mirror the contraction.",
        "The individual dips shown are brief, separate events."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 204, Q946",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-early.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "The fetal rate falls gradually for each contraction and returns as the contraction ends. The nadir coincides with the contraction peak."
      }
    },
    {
      "id": "nf-1700",
      "number": 1700,
      "title": "Question 1700",
      "topic": "maternity",
      "question": [
        "Moderate variability is still present. Which category best fits the repeated changes in this tracing?",
        [
          "Category II",
          "Category I",
          "Category III",
          "Unclassifiable"
        ],
        0,
        "Recurrent late decelerations with preserved moderate variability are indeterminate."
      ],
      "keyIdea": "Recurrent late decelerations with preserved moderate variability are indeterminate.",
      "keyIdeaAr": "التباطؤات المتأخرة المتكررة مع بقاء التذبذب المتوسط تندرج ضمن الفئة الثانية.",
      "rationales": [
        "Recurrent late decelerations with preserved moderate variability are indeterminate.",
        "Recurrent late decelerations exclude Category I.",
        "The tracing retains variability between decelerations.",
        "The two channels show the timing and the baseline is assessable."
      ],
      "pdfSource": "3-2MATERNITY,SNLE_KSA.pdf, p. 35, Q174; RN. ZAHRA ACTIVITIES.pdf, p. 205, Q952",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-late.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "Three gradual rate decreases have their nadirs after the contraction peaks. Variability between the decreases is moderate."
      }
    },
    {
      "id": "nf-1701",
      "number": 1701,
      "title": "Question 1701",
      "topic": "maternity",
      "question": [
        "Which category best fits the tracing when this pattern persists?",
        [
          "Category III",
          "Category I",
          "Category II",
          "Early decelerations with normal variability"
        ],
        0,
        "Absent baseline variability together with recurrent late decelerations meets Category III criteria."
      ],
      "keyIdea": "Absent baseline variability together with recurrent late decelerations meets Category III criteria.",
      "keyIdeaAr": "اجتماع غياب التذبذب الأساسي مع التباطؤات المتأخرة المتكررة يوافق الفئة الثالثة.",
      "rationales": [
        "Absent baseline variability together with recurrent late decelerations meets Category III criteria.",
        "Late decelerations and absent variability are outside Category I.",
        "The combination of recurrent late decelerations and absent variability meets Category III criteria.",
        "The nadirs lag behind the peaks and the baseline lacks appreciable variability."
      ],
      "pdfSource": "3-2MATERNITY,SNLE_KSA.pdf, pp. 33–36, Q171–174; بدون الأجوبة EMS 1.pdf, pp. 67–68, Q628–631",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-late-flat.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "Three gradual fetal rate decreases have nadirs after contraction peaks. The baseline between them is essentially flat."
      }
    },
    {
      "id": "nf-1702",
      "number": 1702,
      "title": "Question 1702",
      "topic": "maternity",
      "question": [
        "Which timing pattern is shown in the fetal heart rate trace?",
        [
          "Variable decelerations",
          "Early decelerations",
          "Late decelerations",
          "Accelerations"
        ],
        0,
        "The rapid fall and recovery and varying timing are characteristic."
      ],
      "keyIdea": "The rapid fall and recovery and varying timing are characteristic.",
      "keyIdeaAr": "التباطؤات المتغيرة تبدأ بشكل مفاجئ وقد يختلف توقيتها وعمقها بالنسبة للتقلصات.",
      "rationales": [
        "The rapid fall and recovery and varying timing are characteristic.",
        "Early dips are gradual and mirror contractions.",
        "Late dips are gradual and lag behind contraction peaks.",
        "The trace moves downward from baseline during these events."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 204, Q947; اهم_الصور_متكررة_باختبار_up_data.pdf, pp. 12 and 17",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-variable.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "Three abrupt, V-shaped decreases with different depths and a variable relationship to contraction peaks. The baseline returns between decreases."
      }
    },
    {
      "id": "nf-1703",
      "number": 1703,
      "title": "Question 1703",
      "topic": "maternity",
      "question": [
        "Which category fits the traced combination of changes?",
        [
          "Category III",
          "Category II",
          "Category I",
          "Normal early decelerations"
        ],
        0,
        "Recurrent variable decelerations plus absent baseline variability meet Category III criteria."
      ],
      "keyIdea": "Recurrent variable decelerations plus absent baseline variability meet Category III criteria.",
      "keyIdeaAr": "تَكرار التباطؤ المتغير مع غياب تذبذب خط الأساس يوافق الفئة الثالثة، بينما وجود التذبذب يغيّر التصنيف.",
      "rationales": [
        "Recurrent variable decelerations plus absent baseline variability meet Category III criteria.",
        "The same decelerations with preserved baseline variability would change the category.",
        "Recurrent variable decelerations are not part of a normal Category I tracing.",
        "The changes are abrupt and baseline variability is absent."
      ],
      "pdfSource": "3-2MATERNITY,SNLE_KSA.pdf, pp. 33–36, Q171–174; RN. ZAHRA ACTIVITIES.pdf, pp. 204–205",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-variable-flat.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "Abrupt V-shaped dips recur. Between them the fetal baseline has no visible fluctuations."
      }
    },
    {
      "id": "nf-1704",
      "number": 1704,
      "title": "Question 1704",
      "topic": "maternity",
      "question": [
        "If this baseline persists for ten minutes, which category applies?",
        [
          "Category III",
          "Category II",
          "Category I",
          "Normal baseline with accelerations"
        ],
        0,
        "Bradycardia together with absent variability meets Category III criteria."
      ],
      "keyIdea": "Bradycardia together with absent variability meets Category III criteria.",
      "keyIdeaAr": "بطء معدل القلب الجنيني المستمر مع غياب التذبذب الأساسي يحقق معايير الفئة الثالثة.",
      "rationales": [
        "Bradycardia together with absent variability meets Category III criteria.",
        "Bradycardia with retained variability would be classified differently.",
        "The baseline is below the expected range and variability is absent.",
        "The rate remains below the normal range and has no discrete accelerations."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 204, Q948; بدون الأجوبة EMS 1.pdf, p. 68",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-brady-flat.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "The fetal rate remains near 94 beats per minute with essentially no baseline variability; contractions are shown below."
      }
    },
    {
      "id": "nf-1705",
      "number": 1705,
      "title": "Question 1705",
      "topic": "maternity",
      "question": [
        "The tracing remains like this for ten minutes. Which category applies?",
        [
          "Category II",
          "Category I",
          "Category III",
          "Normal baseline with brief variable decelerations"
        ],
        0,
        "Bradycardia with preserved variability and no Category III feature is indeterminate."
      ],
      "keyIdea": "Bradycardia with preserved variability and no Category III feature is indeterminate.",
      "keyIdeaAr": "وجود تذبذب متوسط مع بطء خط الأساس يفرّق هذه الصورة عن البطء المصحوب بانعدام التذبذب.",
      "rationales": [
        "Bradycardia with preserved variability and no Category III feature is indeterminate.",
        "The baseline is below 110 beats per minute.",
        "The baseline still has moderate variability and the strip is not sinusoidal.",
        "The baseline itself is slow and there are no discrete drops."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 204, Q948; بدون الأجوبة EMS 1.pdf, p. 68, CTG comparison",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-brady.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "The fetal rate stays near 94 beats per minute with visible moderate variability and no recurrent decelerations."
      }
    },
    {
      "id": "nf-1706",
      "number": 1706,
      "title": "Question 1706",
      "topic": "maternity",
      "question": [
        "If this smooth wave persists for more than 20 minutes, which pattern should be recognized?",
        [
          "Sinusoidal pattern",
          "Recurrent early decelerations",
          "Moderate variability",
          "Prolonged deceleration"
        ],
        0,
        "Persistence of smooth regular oscillation without ordinary variability is characteristic."
      ],
      "keyIdea": "Persistence of smooth regular oscillation without ordinary variability is characteristic.",
      "keyIdeaAr": "الموجة الجيبية الحقيقية ناعمة ومنتظمة ومستمرة وتختلف عن التذبذب الطبيعي غير المنتظم.",
      "rationales": [
        "Persistence of smooth regular oscillation without ordinary variability is characteristic.",
        "The waves are not synchronized to the contraction channel.",
        "Ordinary variability is irregular, unlike these repeated smooth cycles.",
        "The trace oscillates around a baseline rather than showing a sustained drop below it."
      ],
      "pdfSource": "3-2MATERNITY,SNLE_KSA.pdf, pp. 33–36, CTG teaching figures",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-sinusoid.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "The upper channel has approximately three smooth, identical rounded cycles per minute without ordinary beat-to-beat variability or contraction-linked timing."
      }
    },
    {
      "id": "nf-1707",
      "number": 1707,
      "title": "Question 1707",
      "topic": "maternity",
      "question": [
        "Assuming the displayed fetal baseline persists, how should it be described?",
        [
          "Fetal tachycardia",
          "Fetal bradycardia",
          "Repeated accelerations from a normal baseline",
          "Normal baseline"
        ],
        0,
        "A sustained baseline above 160 beats per minute is tachycardia."
      ],
      "keyIdea": "A sustained baseline above 160 beats per minute is tachycardia.",
      "keyIdeaAr": "استمرار خط أساس أعلى من 160 نبضة في الدقيقة يدل على تسرّع القلب الجنيني.",
      "rationales": [
        "A sustained baseline above 160 beats per minute is tachycardia.",
        "Bradycardia has a baseline below 110 beats per minute.",
        "The baseline itself is elevated throughout the shown interval.",
        "The fetal baseline is above the usual upper limit."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, pp. 204–205, CTG classification set",
      "clinicalReferences": [
        {
          "label": "ACOG: Intrapartum fetal heart rate monitoring",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40966736/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/40966736/",
      "image": {
        "src": "assets/question-visuals/ctg-tachy.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated fetal heart rate and uterine activity tracing",
        "description": "The fetal baseline stays around 168 beats per minute with visible variability and no discrete decelerations."
      }
    },
    {
      "id": "nf-1708",
      "number": 1708,
      "title": "Question 1708",
      "topic": "fundamentals",
      "question": [
        "The discolored area persists with gentle pressure, and the surface is intact. What is the stage?",
        [
          "Stage 1 pressure injury",
          "Stage 2 pressure injury",
          "Stage 3 pressure injury",
          "Stage 4 pressure injury"
        ],
        0,
        "Intact skin with persistent nonblanching color change is consistent with Stage 1 in this scenario."
      ],
      "keyIdea": "Intact skin with persistent nonblanching color change is consistent with Stage 1 in this scenario.",
      "keyIdeaAr": "تتميز المرحلة الأولى بجلد سليم مع تغير لون موضعي لا يزول بالضغط. قارن الجلد المجاور ولا تعتمد على اللون وحده.",
      "rationales": [
        "Intact skin with persistent nonblanching color change is consistent with Stage 1 in this scenario.",
        "Stage 2 exposes the dermis or may appear as a serum-filled blister.",
        "Stage 3 involves full-thickness skin loss.",
        "Stage 4 includes exposed or directly palpable deeper structures."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 1, Q191; بدون الأجوبة EMS 1.pdf, p. 16, Q150",
      "clinicalReferences": [
        {
          "label": "CMS: Pressure injury stages and definitions",
          "url": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf"
        }
      ],
      "reference": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf",
      "image": {
        "src": "assets/question-visuals/pressure-1.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A skin cross-section shows intact surface layers with a localized band of red discoloration and no open wound."
      }
    },
    {
      "id": "nf-1709",
      "number": 1709,
      "title": "Question 1709",
      "topic": "fundamentals",
      "question": [
        "This pressure-related lesion has a viable pink base. What is the stage?",
        [
          "Stage 2 pressure injury",
          "Stage 1 pressure injury",
          "Stage 3 pressure injury",
          "Unstageable pressure injury"
        ],
        0,
        "Partial-thickness skin loss with exposed dermis and no visible fat fits Stage 2."
      ],
      "keyIdea": "Partial-thickness skin loss with exposed dermis and no visible fat fits Stage 2.",
      "keyIdeaAr": "فقدان الجلد الجزئي مع ظهور الأدمة دون دهون مرئية يوافق المرحلة الثانية.",
      "rationales": [
        "Partial-thickness skin loss with exposed dermis and no visible fat fits Stage 2.",
        "The skin is open in this case.",
        "The wound stops within the dermis and does not show fat.",
        "The shallow base and depth can both be assessed."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 1, Q192",
      "clinicalReferences": [
        {
          "label": "CMS: Pressure injury stages and definitions",
          "url": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf"
        }
      ],
      "reference": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf",
      "image": {
        "src": "assets/question-visuals/pressure-2.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The skin surface has a shallow opening extending into the dermis. No fat or muscle is visible."
      }
    },
    {
      "id": "nf-1710",
      "number": 1710,
      "title": "Question 1710",
      "topic": "fundamentals",
      "question": [
        "The illustrated pressure injury has no exposed or palpable fascia, tendon, muscle, or bone. What is the stage?",
        [
          "Stage 3 pressure injury",
          "Stage 2 pressure injury",
          "Stage 4 pressure injury",
          "Unstageable pressure injury"
        ],
        0,
        "Full-thickness skin loss with visible fat and no exposed deeper structure fits Stage 3."
      ],
      "keyIdea": "Full-thickness skin loss with visible fat and no exposed deeper structure fits Stage 3.",
      "keyIdeaAr": "تصل إصابة المرحلة الثالثة إلى الدهون تحت الجلد مع غياب انكشاف العضلات أو الأوتار أو العظم.",
      "rationales": [
        "Full-thickness skin loss with visible fat and no exposed deeper structure fits Stage 3.",
        "Subcutaneous fat is visible, so the loss extends beyond the dermis.",
        "No deeper supporting structure is exposed or palpable.",
        "The deepest visible layer can be identified."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 2, Q193; صور (1).pdf, p. 3, Q6",
      "clinicalReferences": [
        {
          "label": "CMS: Pressure injury stages and definitions",
          "url": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf"
        }
      ],
      "reference": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf",
      "image": {
        "src": "assets/question-visuals/pressure-3.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The open wound passes through the full dermis and yellow lobules are visible in the base. It stops above the muscle layer."
      }
    },
    {
      "id": "nf-1711",
      "number": 1711,
      "title": "Question 1711",
      "topic": "fundamentals",
      "question": [
        "Which stage fits this pressure injury if the pale structure at the base is confirmed to be bone?",
        [
          "Stage 4 pressure injury",
          "Stage 3 pressure injury",
          "Unstageable pressure injury",
          "Deep tissue pressure injury"
        ],
        0,
        "Exposed bone in a full-thickness pressure injury establishes Stage 4."
      ],
      "keyIdea": "Exposed bone in a full-thickness pressure injury establishes Stage 4.",
      "keyIdeaAr": "يدل ظهور العظم أو نسيج عميق مماثل في إصابة ضغط كاملة السماكة على المرحلة الرابعة.",
      "rationales": [
        "Exposed bone in a full-thickness pressure injury establishes Stage 4.",
        "Exposed bone extends past the defining limits of Stage 3.",
        "The base is visible and the exposed structure determines the depth.",
        "This is an open full-thickness wound with identified exposed bone."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 2, Q194",
      "clinicalReferences": [
        {
          "label": "CMS: Pressure injury stages and definitions",
          "url": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf"
        }
      ],
      "reference": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf",
      "image": {
        "src": "assets/question-visuals/pressure-4.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A deep depression crosses the skin, fat, and muscle layers. A firm pale structure continuous with the bottom layer is visible at the base."
      }
    },
    {
      "id": "nf-1712",
      "number": 1712,
      "title": "Question 1712",
      "topic": "fundamentals",
      "question": [
        "Which wound description matches the layers shown in the diagram?",
        [
          "Shallow partial-thickness loss with a pink dermal base",
          "Intact skin with nonblanching discoloration",
          "Full-thickness loss with exposed bone",
          "Depth obscured by eschar"
        ],
        0,
        "The figure shows a shallow defect with exposed dermis."
      ],
      "keyIdea": "The figure shows a shallow defect with exposed dermis.",
      "keyIdeaAr": "صف العمق والأنسجة المرئية في التوثيق. لا تضف لون إفراز أو قياسًا لم يقدمه السؤال.",
      "rationales": [
        "The figure shows a shallow defect with exposed dermis.",
        "The epidermal surface is interrupted.",
        "The defect is superficial and the lowest layers remain covered.",
        "The wound bed and depth are visible."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 11, wound documentation question",
      "clinicalReferences": [
        {
          "label": "CMS: Pressure injury stages and definitions",
          "url": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf"
        }
      ],
      "reference": "https://www.cms.gov/files/document/pocket-guidepressure-ulcers-and-injuries-stages-and-definitions.pdf",
      "image": {
        "src": "assets/question-visuals/pressure-2.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "Only the surface and part of the next layer are missing. The base is pink, with no visible deeper structures."
      }
    },
    {
      "id": "nf-1713",
      "number": 1713,
      "title": "Question 1713",
      "topic": "medical",
      "question": [
        "Which hormone group is most directly associated with the terminal hair pattern shown?",
        [
          "Androgens",
          "Insulin alone",
          "Thyroid hormone",
          "Progesterone"
        ],
        0,
        "Androgen excess or increased sensitivity can produce terminal hair in an androgen-dependent distribution."
      ],
      "keyIdea": "Androgen excess or increased sensitivity can produce terminal hair in an androgen-dependent distribution.",
      "keyIdeaAr": "نمو شعر خشن في مناطق تعتمد على الأندروجينات قد يحدث بسبب زيادة الأندروجينات أو زيادة حساسية بصيلات الشعر لها.",
      "rationales": [
        "Androgen excess or increased sensitivity can produce terminal hair in an androgen-dependent distribution.",
        "Insulin resistance may be associated with some underlying disorders, but insulin does not directly name the hormone group that drives this hair pattern.",
        "Thyroid disease affects hair quality and growth but is not the direct driver of male-pattern terminal hair.",
        "Progesterone is not the usual direct driver of this distribution."
      ],
      "pdfSource": "صور (1).pdf, p. 1, Q1",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: Excessive or unwanted hair in women",
          "url": "https://medlineplus.gov/ency/article/007622.htm"
        }
      ],
      "reference": "https://medlineplus.gov/ency/article/007622.htm",
      "image": {
        "src": "assets/question-visuals/hirsutism.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The schematic shows coarse hair along the chin and upper lip of an adult woman."
      }
    },
    {
      "id": "nf-1714",
      "number": 1714,
      "title": "Question 1714",
      "topic": "medical",
      "question": [
        "Which labeled line shows the traditional right subcostal incision for open gallbladder access?",
        [
          "Line A",
          "Line B",
          "Line C",
          "Line D"
        ],
        0,
        "This line runs parallel to the right costal margin, the classic right subcostal access."
      ],
      "keyIdea": "This line runs parallel to the right costal margin, the classic right subcostal access.",
      "keyIdeaAr": "يقع الشق التقليدي تحت الحافة الضلعية اليمنى وبموازاتها للوصول إلى المرارة.",
      "rationales": [
        "This line runs parallel to the right costal margin, the classic right subcostal access.",
        "This is an upper midline approach.",
        "This depicts a right lower quadrant incision.",
        "This is a low transverse incision, far below the right subcostal area."
      ],
      "pdfSource": "صور (1).pdf, p. 2, Q3",
      "clinicalReferences": [
        {
          "label": "NCBI Bookshelf: Surgical access incisions",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK541018/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK541018/",
      "image": {
        "src": "assets/question-visuals/abdominal-incisions.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A is below the right costal margin, B is upper midline, C is oblique in the right lower quadrant, and D is low transverse."
      }
    },
    {
      "id": "nf-1715",
      "number": 1715,
      "title": "Question 1715",
      "topic": "medical",
      "question": [
        "Which diagram line represents an upper midline incision that can provide open access to the stomach?",
        [
          "Line B",
          "Line A",
          "Line C",
          "Line D"
        ],
        0,
        "An upper midline incision gives broad upper abdominal access, including access to the stomach."
      ],
      "keyIdea": "An upper midline incision gives broad upper abdominal access, including access to the stomach.",
      "keyIdeaAr": "يوفر الشق المتوسط العلوي وصولًا واسعًا إلى أعلى البطن. قد يختلف الشق باختلاف العملية وطريقة الجراح.",
      "rationales": [
        "An upper midline incision gives broad upper abdominal access, including access to the stomach.",
        "This is a right subcostal incision with more targeted right upper abdominal exposure.",
        "The right lower quadrant is away from the target upper abdominal exposure.",
        "The low transverse incision is used for lower abdominal or pelvic access."
      ],
      "pdfSource": "صور (1).pdf, p. 2, Q4",
      "clinicalReferences": [
        {
          "label": "NCBI Bookshelf: Surgical access incisions",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK541018/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK541018/",
      "image": {
        "src": "assets/question-visuals/abdominal-incisions.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A is below the right costal margin, B is vertical in the midline above the umbilicus, C is oblique in the right lower quadrant, and D is low transverse."
      }
    },
    {
      "id": "nf-1716",
      "number": 1716,
      "title": "Question 1716",
      "topic": "medical",
      "question": [
        "Which line represents a traditional McBurney incision for open appendectomy?",
        [
          "Line C",
          "Line A",
          "Line B",
          "Line D"
        ],
        0,
        "A traditional McBurney incision is oblique in the right lower quadrant."
      ],
      "keyIdea": "A traditional McBurney incision is oblique in the right lower quadrant.",
      "keyIdeaAr": "يقع شق ماكبيرني التقليدي بشكل مائل في الربع السفلي الأيمن من بطن المريض.",
      "rationales": [
        "A traditional McBurney incision is oblique in the right lower quadrant.",
        "The subcostal line is much higher than the usual appendectomy site.",
        "The midline line does not represent the classic McBurney approach.",
        "The low transverse line crosses the midline and is not the classic right-sided oblique approach."
      ],
      "pdfSource": "صور (1).pdf, p. 3, Q5",
      "clinicalReferences": [
        {
          "label": "NCBI Bookshelf: Surgical access incisions",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK541018/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK541018/",
      "image": {
        "src": "assets/question-visuals/abdominal-incisions.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A is right subcostal, B is upper midline, C is oblique in the patient's lower right quadrant, and D is low transverse."
      }
    },
    {
      "id": "nf-1717",
      "number": 1717,
      "title": "Question 1717",
      "topic": "assessment",
      "question": [
        "When sensory changes extend down the lateral forearm to the thumb, which root level is most likely involved on a standard dermatome map?",
        [
          "C6",
          "C8",
          "T3",
          "L5"
        ],
        0,
        "The thumb and lateral forearm are standard C6 sensory landmarks."
      ],
      "keyIdea": "The thumb and lateral forearm are standard C6 sensory landmarks.",
      "keyIdeaAr": "يرتبط الإبهام والساعد الوحشي غالبًا بالجذر العنقي السادس مع وجود تداخل بين القطاعات الجلدية.",
      "rationales": [
        "The thumb and lateral forearm are standard C6 sensory landmarks.",
        "The little finger and ulnar hand are more typical C8 landmarks.",
        "A thoracic root at this level supplies the upper trunk rather than the thumb.",
        "The L5 dermatome is in the lower limb."
      ],
      "pdfSource": "صور (1).pdf, p. 4, Q7",
      "clinicalReferences": [
        {
          "label": "OpenStax: Anatomy and physiology",
          "url": "https://openstax.org/details/books/anatomy-and-physiology-2e"
        }
      ],
      "reference": "https://openstax.org/details/books/anatomy-and-physiology-2e",
      "image": {
        "src": "assets/question-visuals/dermatome.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The colored lateral forearm band continues toward the radial side of the hand and thumb."
      }
    },
    {
      "id": "nf-1718",
      "number": 1718,
      "title": "Question 1718",
      "topic": "assessment",
      "question": [
        "In a patient who also reports photosensitivity and joint pain, what condition is classically associated with the displayed rash distribution?",
        [
          "Systemic lupus erythematosus",
          "Molluscum contagiosum",
          "Psoriasis",
          "Atopic dermatitis"
        ],
        0,
        "The malar distribution with photosensitivity and joint symptoms raises suspicion for SLE and calls for clinical assessment."
      ],
      "keyIdea": "The malar distribution with photosensitivity and joint symptoms raises suspicion for SLE and calls for clinical assessment.",
      "keyIdeaAr": "قد يوجّه طفح الخدين وجسر الأنف مع حساسية الضوء وألم المفاصل إلى الذئبة، ولا تكفي الصورة للتشخيص.",
      "rationales": [
        "The malar distribution with photosensitivity and joint symptoms raises suspicion for SLE and calls for clinical assessment.",
        "Molluscum typically produces discrete dome-shaped papules with central dimpling.",
        "Typical psoriasis produces scaly plaques rather than this combination of findings.",
        "Eczema may affect the face, but the stated distribution plus systemic clues makes SLE more fitting."
      ],
      "pdfSource": "صور (1).pdf, p. 4, Q8",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: Lupus",
          "url": "https://medlineplus.gov/lupus.html"
        }
      ],
      "reference": "https://medlineplus.gov/lupus.html",
      "image": {
        "src": "assets/question-visuals/facial-rash.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A band of redness extends across the bridge of the nose and both cheeks."
      }
    },
    {
      "id": "nf-1719",
      "number": 1719,
      "title": "Question 1719",
      "topic": "assessment",
      "question": [
        "Which physical finding is shown on this side view of a fingertip?",
        [
          "Digital clubbing",
          "Central cyanosis",
          "Koilonychia",
          "Splinter hemorrhage"
        ],
        0,
        "The rounded distal digit and loss of the normal nail-fold angle support clubbing."
      ],
      "keyIdea": "The rounded distal digit and loss of the normal nail-fold angle support clubbing.",
      "keyIdeaAr": "تعجّر الأصابع يغيّر شكل طرف الإصبع وزاوية الظفر. يُبحث بعد ملاحظته عن السبب بدل افتراض مرض واحد.",
      "rationales": [
        "The rounded distal digit and loss of the normal nail-fold angle support clubbing.",
        "Cyanosis is a color finding that is best assessed at sites such as the lips and tongue.",
        "Spoon nails are concave rather than more convex.",
        "Splinter hemorrhages are linear marks under the nail rather than enlargement of the digit."
      ],
      "pdfSource": "صور (1).pdf, p. 5, Q9",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: Clubbing of the fingers or toes",
          "url": "https://medlineplus.gov/ency/article/003282.htm"
        }
      ],
      "reference": "https://medlineplus.gov/ency/article/003282.htm",
      "image": {
        "src": "assets/question-visuals/clubbing.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The distal fingertip is rounded and bulbous. The nail curves more than usual and the normal angle at the proximal nail fold is lost."
      }
    },
    {
      "id": "nf-1720",
      "number": 1720,
      "title": "Question 1720",
      "topic": "assessment",
      "question": [
        "Which movement is shown by the fingers moving away from the middle finger?",
        [
          "Abduction",
          "Adduction",
          "Flexion",
          "Opposition"
        ],
        0,
        "For the fingers, abduction is movement away from the axial line through the middle finger."
      ],
      "keyIdea": "For the fingers, abduction is movement away from the axial line through the middle finger.",
      "keyIdeaAr": "يبتعد الإصبع عن الخط المار بالإصبع الأوسط في حركة التبعيد ويقترب منه في التقريب.",
      "rationales": [
        "For the fingers, abduction is movement away from the axial line through the middle finger.",
        "Adduction brings the digits toward that line.",
        "Flexion bends the digit at the joint rather than spreading it sideways.",
        "Opposition refers to bringing the thumb across to meet another digit."
      ],
      "pdfSource": "صور (1).pdf, p. 7, Q15",
      "clinicalReferences": [
        {
          "label": "OpenStax: Anatomy and physiology",
          "url": "https://openstax.org/details/books/anatomy-and-physiology-2e"
        }
      ],
      "reference": "https://openstax.org/details/books/anatomy-and-physiology-2e",
      "image": {
        "src": "assets/question-visuals/hand-motion.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The arrows show the fingers fanning away from the middle digit."
      }
    },
    {
      "id": "nf-1721",
      "number": 1721,
      "title": "Question 1721",
      "topic": "emergency",
      "question": [
        "Which airway adjunct is shown?",
        [
          "Nasopharyngeal airway",
          "Oropharyngeal airway",
          "Endotracheal tube",
          "Oxygen nasal cannula"
        ],
        0,
        "A flexible tube with a flanged end is consistent with a nasopharyngeal airway."
      ],
      "keyIdea": "A flexible tube with a flanged end is consistent with a nasopharyngeal airway.",
      "keyIdeaAr": "المجرى الأنفي البلعومي أنبوب مرن ذو حافة خارجية، بينما يمر المجرى الفموي عبر الفم فوق اللسان.",
      "rationales": [
        "A flexible tube with a flanged end is consistent with a nasopharyngeal airway.",
        "An oropharyngeal airway is usually rigid and shaped to pass over the tongue.",
        "An endotracheal tube usually has a connector and is intended to pass into the trachea.",
        "A cannula has two short nasal prongs instead of a single long airway tube."
      ],
      "pdfSource": "صور (1).pdf, p. 8, Q17 and p. 9, Q19",
      "clinicalReferences": [
        {
          "label": "Scandinavian Society of Anaesthesiology and Intensive Care Medicine: Airway management guideline",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5089575/"
        }
      ],
      "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5089575/",
      "image": {
        "src": "assets/question-visuals/airway-device.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "Several curved, hollow, flexible tubes of different lengths have flanges at one end and an open beveled tip at the other."
      }
    },
    {
      "id": "nf-1722",
      "number": 1722,
      "title": "Question 1722",
      "topic": "medical",
      "question": [
        "Which interpretation is supported by this chart alone?",
        [
          "Ileocolitis is more frequent than ileitis in the displayed data",
          "Ileitis is the most frequent group shown",
          "The three distributions occur equally often",
          "The graph establishes world prevalence"
        ],
        0,
        "The mixed small-bowel and colon bar is higher than the isolated ileal bar."
      ],
      "keyIdea": "The mixed small-bowel and colon bar is higher than the isolated ileal bar.",
      "keyIdeaAr": "قارن ارتفاع الأعمدة داخل البيانات المعروضة. لا تعمّم النتيجة على جميع المرضى دون معرفة العينة.",
      "rationales": [
        "The mixed small-bowel and colon bar is higher than the isolated ileal bar.",
        "Its bar is the lowest of the three.",
        "Their bar heights are different.",
        "It gives a comparison in the displayed data without establishing global prevalence."
      ],
      "pdfSource": "صور (1).pdf, p. 10, Q21",
      "clinicalReferences": [
        {
          "label": "CDC: Principles of epidemiology",
          "url": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html"
        }
      ],
      "reference": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html",
      "image": {
        "src": "assets/question-visuals/bowel-chart.webp",
        "width": 1050,
        "height": 520,
        "alt": "Chart with data for this question",
        "description": "Three bars represent Crohn disease distributions. The mixed small-bowel and colon bar is tallest and the isolated ileal bar is lowest."
      }
    },
    {
      "id": "nf-1723",
      "number": 1723,
      "title": "Question 1723",
      "topic": "medical",
      "question": [
        "At which structure does the diagram show stomach contents moving back into the esophagus?",
        [
          "Lower esophageal sphincter",
          "Pyloric sphincter",
          "Ileocecal valve",
          "Upper esophageal sphincter"
        ],
        0,
        "The reflux shown crosses the junction normally guarded by the lower esophageal sphincter."
      ],
      "keyIdea": "The reflux shown crosses the junction normally guarded by the lower esophageal sphincter.",
      "keyIdeaAr": "يُظهر الشكل رجوع محتوى المعدة عبر اتصالها بالمريء. البواب يقع عند مخرج المعدة إلى الاثني عشر.",
      "rationales": [
        "The reflux shown crosses the junction normally guarded by the lower esophageal sphincter.",
        "The pylorus is the outlet from the stomach into the duodenum.",
        "This valve lies between the terminal ileum and cecum.",
        "The entry point shown is the lower junction, near the stomach."
      ],
      "pdfSource": "صور (1).pdf, p. 11, Q22; ملف غيث ، مع شرح إسلام.pdf, p. 147, Q978",
      "clinicalReferences": [
        {
          "label": "NIDDK: Symptoms and causes of GER and GERD",
          "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/symptoms-causes"
        }
      ],
      "reference": "https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/symptoms-causes",
      "image": {
        "src": "assets/question-visuals/reflux.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "Stomach contents travel up from the top of the stomach through its junction with the esophagus."
      }
    },
    {
      "id": "nf-1724",
      "number": 1724,
      "title": "Question 1724",
      "topic": "medical",
      "question": [
        "How does output from the transverse colostomy shown generally compare with output from the left-sided colostomy?",
        [
          "It is generally less formed",
          "It is always solid",
          "The site has no relationship to consistency",
          "It is urine"
        ],
        0,
        "Output from a more proximal colostomy generally has had less time for water absorption."
      ],
      "keyIdea": "Output from a more proximal colostomy generally has had less time for water absorption.",
      "keyIdeaAr": "يكون الخرج عادةً أقل تماسكًا كلما كان موضع فغر القولون أقرب لبداية القولون، مع اختلاف القوام من شخص لآخر.",
      "rationales": [
        "Output from a more proximal colostomy generally has had less time for water absorption.",
        "Form depends on the colonic segment and individual intake and transit.",
        "Remaining colonic length influences how much water is absorbed.",
        "A colostomy diverts stool rather than urine."
      ],
      "pdfSource": "New Questions 2022 2023 2024.docx, Q358–359; بدون الأجوبة EMS 1.pdf, p. 183, Q1612; ملف غيث ، مع شرح إسلام.pdf, p. 143, Q946",
      "clinicalReferences": [
        {
          "label": "NIDDK: Types of bowel ostomy surgery",
          "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/ostomy-surgery-bowel/types"
        }
      ],
      "reference": "https://www.niddk.nih.gov/health-information/digestive-diseases/ostomy-surgery-bowel/types",
      "image": {
        "src": "assets/question-visuals/colostomy.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The diagram shows a transverse opening higher in the colon and a left-sided opening farther downstream."
      }
    },
    {
      "id": "nf-1725",
      "number": 1725,
      "title": "Question 1725",
      "topic": "medical",
      "question": [
        "Which type of stoma is represented by point D?",
        [
          "Ileostomy",
          "Transverse colostomy",
          "Left colostomy",
          "Right colostomy"
        ],
        0,
        "An ileostomy is formed from the ileum, the distal small intestine."
      ],
      "keyIdea": "An ileostomy is formed from the ileum, the distal small intestine.",
      "keyIdeaAr": "يُنشأ فغر اللفائفي من الأمعاء الدقيقة، بينما يُنشأ فغر القولون من الأمعاء الغليظة.",
      "rationales": [
        "An ileostomy is formed from the ileum, the distal small intestine.",
        "A transverse colostomy is formed from the transverse colon.",
        "The left colostomy uses distal colon, not ileum.",
        "The colostomy uses the right colon even when the abdominal opening is near a possible ileostomy site."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 180, Q1580; ملف غيث ، مع شرح إسلام.pdf, p. 180, Q1212",
      "clinicalReferences": [
        {
          "label": "NIDDK: Types of bowel ostomy surgery",
          "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/ostomy-surgery-bowel/types"
        }
      ],
      "reference": "https://www.niddk.nih.gov/health-information/digestive-diseases/ostomy-surgery-bowel/types",
      "image": {
        "src": "assets/question-visuals/colostomy.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The figure shows openings in the right, transverse, and left colon and a fourth opening in the distal small bowel."
      }
    },
    {
      "id": "nf-1726",
      "number": 1726,
      "title": "Question 1726",
      "topic": "assessment",
      "question": [
        "Which portion of the small intestine follows the stomach at the highlighted area?",
        [
          "Duodenum",
          "Jejunum",
          "Terminal ileum",
          "Esophagus"
        ],
        0,
        "The duodenum begins just beyond the pylorus."
      ],
      "keyIdea": "The duodenum begins just beyond the pylorus.",
      "keyIdeaAr": "الاثنا عشر هو الجزء الأول من الأمعاء الدقيقة بعد البواب، ثم يأتي الصائم.",
      "rationales": [
        "The duodenum begins just beyond the pylorus.",
        "The jejunum follows the duodenum farther downstream.",
        "The terminal ileum is the end of the small bowel before the cecum.",
        "The esophagus enters the upper stomach rather than leaving it at the pylorus."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 180, Q1581; اهم_الصور_متكررة_باختبار_up_data.pdf, p. 16, Q302",
      "clinicalReferences": [
        {
          "label": "NIDDK: Symptoms and causes of GER and GERD",
          "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/symptoms-causes"
        }
      ],
      "reference": "https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/symptoms-causes",
      "image": {
        "src": "assets/question-visuals/stomach-area.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A green arrow points to the first curved segment immediately beyond the stomach outlet."
      }
    },
    {
      "id": "nf-1727",
      "number": 1727,
      "title": "Question 1727",
      "topic": "pharmacology",
      "question": [
        "Which needle path ends in the intended tissue for a routine subcutaneous insulin injection?",
        [
          "Path B",
          "Path A",
          "Path C",
          "Either path A or C"
        ],
        0,
        "Subcutaneous insulin goes into the layer beneath the dermis and above the muscle."
      ],
      "keyIdea": "Subcutaneous insulin goes into the layer beneath the dermis and above the muscle.",
      "keyIdeaAr": "تُعطى حقنة الأنسولين تحت الجلد في طبقة الدهون. تتأثر التقنية بطول الإبرة والجهاز والتعليمات.",
      "rationales": [
        "Subcutaneous insulin goes into the layer beneath the dermis and above the muscle.",
        "The tip shown in muscle is an intramuscular placement.",
        "The shallow tip remains in the skin rather than entering the subcutaneous layer.",
        "Neither shown endpoint is the subcutaneous layer."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 125, Q1085",
      "clinicalReferences": [
        {
          "label": "OpenStax: Dosing and medication calculations",
          "url": "https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing"
        }
      ],
      "reference": "https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing",
      "image": {
        "src": "assets/question-visuals/injection-paths.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "Path A extends into muscle, B ends in the fat layer under the dermis, and C ends in the superficial skin."
      }
    },
    {
      "id": "nf-1728",
      "number": 1728,
      "title": "Question 1728",
      "topic": "emergency",
      "question": [
        "Which labeled site is the best match for adult chest-compression hand placement?",
        [
          "Site C",
          "Site A",
          "Site B",
          "Site D"
        ],
        0,
        "Place the heel of the hand at the center of the chest on the lower half of the sternum for adult compressions."
      ],
      "keyIdea": "Place the heel of the hand at the center of the chest on the lower half of the sternum for adult compressions.",
      "keyIdeaAr": "في إنعاش البالغ يوضع كعب اليد في مركز الصدر على النصف السفلي من عظم القص.",
      "rationales": [
        "Place the heel of the hand at the center of the chest on the lower half of the sternum for adult compressions.",
        "This point is too high on the chest for the recommended position.",
        "The upper-central location does not match the lower half of the sternum.",
        "Adult compressions are centered on the sternum rather than on the lateral ribs."
      ],
      "pdfSource": "New Questions 2022 2023 2024.docx, Q482; اهم_الصور_متكررة_باختبار_up_data.pdf, p. 13",
      "clinicalReferences": [
        {
          "label": "American Heart Association: Adult basic life support",
          "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"
        }
      ],
      "reference": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support",
      "image": {
        "src": "assets/question-visuals/compression-sites.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A and B are higher on the central chest. C is on the lower half of the sternum, and D lies off the midline."
      }
    },
    {
      "id": "nf-1729",
      "number": 1729,
      "title": "Question 1729",
      "topic": "maternity",
      "question": [
        "When the leading bony presenting part aligns with the marked ischial spines, what station is documented?",
        [
          "0 station",
          "−2 station",
          "+2 station",
          "Full cervical dilation"
        ],
        0,
        "The level of the maternal ischial spines is the zero reference for fetal station."
      ],
      "keyIdea": "The level of the maternal ischial spines is the zero reference for fetal station.",
      "keyIdeaAr": "محاذاة الجزء العظمي المتقدم للأشواك الإسكية تعني المحطة صفر. الرقم السالب فوقها والموجب أسفلها.",
      "rationales": [
        "The level of the maternal ischial spines is the zero reference for fetal station.",
        "A negative station is above the spines.",
        "A positive station is below the spines toward delivery.",
        "Station measures descent relative to the spines rather than cervical dilation."
      ],
      "pdfSource": "MATERNITY SNLE_NURSING.pdf, p. 19",
      "clinicalReferences": [
        {
          "label": "OpenStax: Maternal-newborn nursing",
          "url": "https://openstax.org/details/books/maternal-newborn-nursing"
        }
      ],
      "reference": "https://openstax.org/details/books/maternal-newborn-nursing",
      "image": {
        "src": "assets/question-visuals/fetal-station.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "Two dots identify the paired ischial spines. They lie level with the middle reference line between the upper and lower lines."
      }
    },
    {
      "id": "nf-1730",
      "number": 1730,
      "title": "Question 1730",
      "topic": "assessment",
      "question": [
        "Which letter identifies the superficial vein on the medial side of the arm?",
        [
          "B",
          "A",
          "C",
          "The deep artery"
        ],
        0,
        "The basilic vein runs along the medial side of the upper limb."
      ],
      "keyIdea": "The basilic vein runs along the medial side of the upper limb.",
      "keyIdeaAr": "يسير الوريد البازيلي إنسيًا، بينما يسير الوريد الرأسي وحشيًا. قد يختلف شكل الأوردة السطحية بين الأشخاص.",
      "rationales": [
        "The basilic vein runs along the medial side of the upper limb.",
        "The lateral superficial vein corresponds to the cephalic course.",
        "The short connecting vein across the front of the elbow is a median cubital pattern.",
        "The question asks for the labeled medial superficial vein."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 144, Q949 and inset Q331",
      "clinicalReferences": [
        {
          "label": "OpenStax: Circulatory pathways",
          "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways"
        }
      ],
      "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways",
      "image": {
        "src": "assets/question-visuals/arm-veins.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A is on the lateral side of the arm, B is on the medial side, and C crosses the front of the elbow toward the medial vein."
      }
    },
    {
      "id": "nf-1731",
      "number": 1731,
      "title": "Question 1731",
      "topic": "maternity",
      "question": [
        "Which placental location is depicted?",
        [
          "Placenta previa",
          "Low-lying placenta without coverage",
          "Placental abruption",
          "Placenta accreta spectrum"
        ],
        0,
        "The placental tissue covers the internal cervical opening."
      ],
      "keyIdea": "The placental tissue covers the internal cervical opening.",
      "keyIdeaAr": "تغطي المشيمة المنزاحة الفوهة الداخلية لعنق الرحم. المشيمة المنخفضة تكون قرب الفوهة دون تغطيتها.",
      "rationales": [
        "The placental tissue covers the internal cervical opening.",
        "A low-lying placenta is near the opening but does not cover it.",
        "This drawing does not show a prematurely detached placenta or a retroplacental collection.",
        "The drawing describes location relative to the cervix rather than depth of invasion into the uterine wall."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, pp. 4–5 and 15",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: Placenta previa",
          "url": "https://medlineplus.gov/ency/article/000900.htm"
        }
      ],
      "reference": "https://medlineplus.gov/ency/article/000900.htm",
      "image": {
        "src": "assets/question-visuals/placental-location.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "Placental tissue spans directly across the internal cervical opening."
      }
    },
    {
      "id": "nf-1732",
      "number": 1732,
      "title": "Question 1732",
      "topic": "respiratory",
      "question": [
        "Which radiographic observation can raise concern for pulmonary TB in a patient with compatible symptoms?",
        [
          "Upper-lung cavitary abnormality",
          "Enlarged cardiac silhouette",
          "Isolated pleural fluid",
          "A normal film confirms active TB"
        ],
        0,
        "Upper-lung cavitation can suggest pulmonary TB in context. Microbiologic testing is needed for confirmation."
      ],
      "keyIdea": "Upper-lung cavitation can suggest pulmonary TB in context. Microbiologic testing is needed for confirmation.",
      "keyIdeaAr": "قد ترفع التجاويف في أعلى الرئتين الاشتباه بالسل حسب السياق، لكن الأشعة لا تؤكد الإصابة وحدها.",
      "rationales": [
        "Upper-lung cavitation can suggest pulmonary TB in context. Microbiologic testing is needed for confirmation.",
        "An enlarged heart is not the cavitary finding being highlighted.",
        "Pleural fluid typically collects in dependent regions and does not describe the upper-zone cavity.",
        "A normal radiograph does not establish active disease."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 16, Q219",
      "clinicalReferences": [
        {
          "label": "CDC: Laboratory and clinical diagnosis of tuberculosis",
          "url": "https://www.cdc.gov/tb/hcp/testing-diagnosis/clinical-and-laboratory-diagnosis.html"
        }
      ],
      "reference": "https://www.cdc.gov/tb/hcp/testing-diagnosis/clinical-and-laboratory-diagnosis.html",
      "image": {
        "src": "assets/question-visuals/chest-xray.webp",
        "width": 500,
        "height": 490,
        "alt": "Frontal chest radiograph for this question",
        "description": "An arrow on the frontal film points to a dark, rounded lucency in the right upper lung.",
        "credit": "CDC, Division of Tuberculosis Elimination",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:TB_CXR.jpg"
      }
    },
    {
      "id": "nf-1733",
      "number": 1733,
      "title": "Question 1733",
      "topic": "maternity",
      "question": [
        "Using this illustrative chart, where would a birth weight of 1,000 g at 24 weeks plot?",
        [
          "Above the 90th percentile curve",
          "Between the 50th and 90th percentile curves",
          "Between the 10th and 50th percentile curves",
          "Below the 10th percentile curve"
        ],
        0,
        "A point at 1,000 g lies above all three curves shown at 24 weeks."
      ],
      "keyIdea": "A point at 1,000 g lies above all three curves shown at 24 weeks.",
      "keyIdeaAr": "اقرأ عمر الحمل على المحور الأفقي والوزن على الرأسي، ثم قارن النقطة بالمنحنيات المرسومة. هذا الرسم مخصص للتمرين.",
      "rationales": [
        "A point at 1,000 g lies above all three curves shown at 24 weeks.",
        "At this gestation the 90th curve is below the stated weight.",
        "Both of these curves are well below 1,000 g at 24 weeks.",
        "The point is higher than the 10th percentile curve at this gestational age."
      ],
      "pdfSource": "New Questions 2022 2023 2024.docx, Q314; اهم_الصور_متكررة_باختبار_up_data.pdf, pp. 10–11 and 14",
      "clinicalReferences": [
        {
          "label": "University of Calgary: Preterm growth guidance",
          "url": "https://cumming.ucalgary.ca/research/neonatal-growth/growth/consensus-guidelines"
        }
      ],
      "reference": "https://cumming.ucalgary.ca/research/neonatal-growth/growth/consensus-guidelines",
      "image": {
        "src": "assets/question-visuals/growth.webp",
        "width": 1050,
        "height": 520,
        "alt": "Chart with data for this question",
        "description": "At 24 weeks, the displayed 10th, 50th, and 90th curves are near 410 g, 590 g, and 790 g respectively."
      }
    },
    {
      "id": "nf-1734",
      "number": 1734,
      "title": "Question 1734",
      "topic": "maternity",
      "question": [
        "Using this illustrative chart, how does a weight of 1,000 g compare with the 10th percentile at 30 weeks?",
        [
          "It is below the 10th percentile curve",
          "It is between the 10th and 50th curves",
          "It falls directly on the 50th curve",
          "It is above the 90th curve"
        ],
        0,
        "At 30 weeks the plotted 10th percentile is higher than 1,000 g."
      ],
      "keyIdea": "At 30 weeks the plotted 10th percentile is higher than 1,000 g.",
      "keyIdeaAr": "تتغير النسبة المئوية لوزن ثابت عندما يتغير عمر الحمل، لذا اقرأ العمود الموافق لعمر الطفل أولًا.",
      "rationales": [
        "At 30 weeks the plotted 10th percentile is higher than 1,000 g.",
        "The stated weight is below the lower boundary of this interval.",
        "The middle curve is substantially higher at 30 weeks.",
        "The upper curve is higher than the stated weight."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 175, Q1521; RN. ZAHRA ACTIVITIES.pdf, p. 167, Q776",
      "clinicalReferences": [
        {
          "label": "University of Calgary: Preterm growth guidance",
          "url": "https://cumming.ucalgary.ca/research/neonatal-growth/growth/consensus-guidelines"
        }
      ],
      "reference": "https://cumming.ucalgary.ca/research/neonatal-growth/growth/consensus-guidelines",
      "image": {
        "src": "assets/question-visuals/growth.webp",
        "width": 1050,
        "height": 520,
        "alt": "Chart with data for this question",
        "description": "At 30 weeks the 10th percentile curve is near 1,360 g. The other curves are higher."
      }
    },
    {
      "id": "nf-1735",
      "number": 1735,
      "title": "Question 1735",
      "topic": "maternity",
      "question": [
        "On this illustrative chart, where does 2,000 g at 32 weeks fall?",
        [
          "Between the 10th and 50th percentile curves",
          "Below the 10th percentile curve",
          "Between the 50th and 90th curves",
          "Above the 90th percentile curve"
        ],
        0,
        "At 32 weeks the point sits above the lower curve and below the middle one."
      ],
      "keyIdea": "At 32 weeks the point sits above the lower curve and below the middle one.",
      "keyIdeaAr": "يُقارن الوزن بخطوط النسبة المئوية عند العمر الصحيح. استخدم مخططًا سريريًا معتمدًا عند تقييم رضيع حقيقي.",
      "rationales": [
        "At 32 weeks the point sits above the lower curve and below the middle one.",
        "The point is higher than 1,800 g at 32 weeks.",
        "Both boundary curves are above 2,000 g at this age.",
        "The point lies well below the top curve."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 175, Q1522–1523; RN. ZAHRA ACTIVITIES.pdf, p. 168, Q777–778",
      "clinicalReferences": [
        {
          "label": "University of Calgary: Preterm growth guidance",
          "url": "https://cumming.ucalgary.ca/research/neonatal-growth/growth/consensus-guidelines"
        }
      ],
      "reference": "https://cumming.ucalgary.ca/research/neonatal-growth/growth/consensus-guidelines",
      "image": {
        "src": "assets/question-visuals/growth.webp",
        "width": 1050,
        "height": 520,
        "alt": "Chart with data for this question",
        "description": "At 32 weeks the three displayed curves are about 1,800 g, 2,200 g, and 2,480 g from bottom to top."
      }
    },
    {
      "id": "nf-1736",
      "number": 1736,
      "title": "Question 1736",
      "topic": "community",
      "question": [
        "Which statement is supported by the displayed training data?",
        [
          "Higher coverage coincides with fewer deaths",
          "Coverage and deaths both rise",
          "Coverage is constant while deaths fall",
          "Deaths stay constant while coverage rises"
        ],
        0,
        "The plotted series move in opposite directions over these years. A graph by itself does not establish causality."
      ],
      "keyIdea": "The plotted series move in opposite directions over these years. A graph by itself does not establish causality.",
      "keyIdeaAr": "يظهر الرسم ارتباطًا زمنيًا عكسيًا. لا يثبت وحده أن التغير في أحد المتغيرين سبب التغير في الآخر.",
      "rationales": [
        "The plotted series move in opposite directions over these years. A graph by itself does not establish causality.",
        "The bars decrease rather than increase.",
        "The line for coverage moves upward.",
        "The heights of the death bars change throughout the period."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, pp. 10 and 15",
      "clinicalReferences": [
        {
          "label": "CDC: Principles of epidemiology",
          "url": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html"
        }
      ],
      "reference": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html",
      "image": {
        "src": "assets/question-visuals/vaccination.webp",
        "width": 1050,
        "height": 520,
        "alt": "Chart with data for this question",
        "description": "Across five years, the line for vaccination coverage rises, while the bars for deaths fall."
      }
    },
    {
      "id": "nf-1737",
      "number": 1737,
      "title": "Question 1737",
      "topic": "community",
      "question": [
        "In this graph, which condition has the highest percentage for boys?",
        [
          "Asthma",
          "ADHD",
          "Other chronic illness",
          "The chart shows all three at the same percentage"
        ],
        0,
        "The boys' bar for asthma is taller than their ADHD or other chronic illness bars."
      ],
      "keyIdea": "The boys' bar for asthma is taller than their ADHD or other chronic illness bars.",
      "keyIdeaAr": "اقرأ مفتاح الألوان وحدد الفئة أولًا، ثم قارن أعمدة الفئة نفسها.",
      "rationales": [
        "The boys' bar for asthma is taller than their ADHD or other chronic illness bars.",
        "The boys’ ADHD bar is shorter than their asthma bar.",
        "This is the shortest of the three teal bars.",
        "The three teal bars have visibly different heights."
      ],
      "pdfSource": "صور (1).pdf, p. 16, first bar-chart question",
      "clinicalReferences": [
        {
          "label": "CDC: Principles of epidemiology",
          "url": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html"
        }
      ],
      "reference": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/index.html",
      "image": {
        "src": "assets/question-visuals/chronic-chart.webp",
        "width": 1050,
        "height": 520,
        "alt": "Chart with data for this question",
        "description": "The teal bars represent boys. Among ADHD, asthma, and other chronic illness, the central bar is the tallest teal bar."
      }
    },
    {
      "id": "nf-1738",
      "number": 1738,
      "title": "Question 1738",
      "topic": "pharmacology",
      "question": [
        "The practice solution concentration is 2 mg per mL. How much medication is in the displayed volume?",
        [
          "1.5 mg",
          "0.75 mg",
          "2 mg",
          "2.5 mg"
        ],
        0,
        "Multiplying 0.75 mL by 2 mg per mL gives 1.5 mg."
      ],
      "keyIdea": "Multiplying 0.75 mL by 2 mg per mL gives 1.5 mg.",
      "keyIdeaAr": "اضرب الحجم المقروء بالملليلتر في التركيز بوحدة ملغ لكل ملليلتر. تبقى وحدة الناتج ملغ.",
      "rationales": [
        "Multiplying 0.75 mL by 2 mg per mL gives 1.5 mg.",
        "This copies the numerical volume without converting it to mass.",
        "That would be contained in 1 mL of this solution.",
        "That would require 1.25 mL, more than the displayed volume."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 111, Q518; ملف غيث ، مع شرح إسلام.pdf, p. 30, Q152",
      "clinicalReferences": [
        {
          "label": "OpenStax: Dosing and medication calculations",
          "url": "https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing"
        }
      ],
      "reference": "https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing",
      "image": {
        "src": "assets/question-visuals/syringe-075.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The leading edge of the stopper is on the 0.75 mL graduation."
      }
    },
    {
      "id": "nf-1739",
      "number": 1739,
      "title": "Question 1739",
      "topic": "pharmacology",
      "question": [
        "The practice solution concentration is 2 mg per mL. How much medication is shown in this syringe?",
        [
          "1 mg",
          "0.5 mg",
          "2 mg",
          "4 mg"
        ],
        0,
        "Half a milliliter multiplied by 2 mg per mL gives 1 mg."
      ],
      "keyIdea": "Half a milliliter multiplied by 2 mg per mL gives 1 mg.",
      "keyIdeaAr": "اقرأ طرف السدادة الأقرب إلى رأس الحقنة، ثم استخدم العلاقة بين الحجم والتركيز لحساب كمية الدواء.",
      "rationales": [
        "Half a milliliter multiplied by 2 mg per mL gives 1 mg.",
        "This is the numerical volume with the wrong unit and no concentration conversion.",
        "That amount corresponds to a full milliliter.",
        "That amount would require 2 mL of the same concentration."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 112, Q519; ملف غيث ، مع شرح إسلام.pdf, p. 30, Q153",
      "clinicalReferences": [
        {
          "label": "OpenStax: Dosing and medication calculations",
          "url": "https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing"
        }
      ],
      "reference": "https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing",
      "image": {
        "src": "assets/question-visuals/syringe-050.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The leading edge of the stopper aligns with the 0.5 mL graduation."
      }
    },
    {
      "id": "nf-1740",
      "number": 1740,
      "title": "Question 1740",
      "topic": "cardiac",
      "question": [
        "Which region corresponds to the predominant ST elevation in this illustrative 12-lead tracing?",
        [
          "Anterior or anteroseptal region",
          "Inferior region",
          "Isolated high lateral region",
          "Isolated posterior region"
        ],
        0,
        "Predominant elevation in contiguous anterior precordial leads supports an anterior or anteroseptal pattern."
      ],
      "keyIdea": "Predominant elevation in contiguous anterior precordial leads supports an anterior or anteroseptal pattern.",
      "keyIdeaAr": "تشير تغيرات المقطع ST في الاشتقاقات الصدرية الأمامية المتجاورة إلى نمط أمامي. اربط التخطيط بالأعراض وبقية الاشتقاقات.",
      "rationales": [
        "Predominant elevation in contiguous anterior precordial leads supports an anterior or anteroseptal pattern.",
        "An inferior pattern is generally assessed in leads II, III, and aVF.",
        "High lateral findings are assessed mainly in leads I and aVL.",
        "A posterior pattern typically needs posterior leads or assessment of reciprocal anterior changes."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 199, Q1374; شرح المذكرات بدون الأجوبة.pdf, p. 199",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-precordial.webp",
        "width": 1050,
        "height": 520,
        "alt": "Simulated ECG tracing",
        "description": "The ST segments are elevated in contiguous leads V2 through V4, with no similar pattern in II, III, and aVF."
      }
    },
    {
      "id": "nf-1741",
      "number": 1741,
      "title": "Question 1741",
      "topic": "pediatric",
      "question": [
        "Which panel shows the response that helps a newborn find a nipple when the cheek is touched?",
        [
          "Panel B",
          "Panel A",
          "Panel C",
          "Panel D"
        ],
        0,
        "Turning toward a touch near the cheek or mouth is the rooting reflex."
      ],
      "keyIdea": "Turning toward a touch near the cheek or mouth is the rooting reflex.",
      "keyIdeaAr": "يدير الرضيع رأسه باتجاه لمس الخد عند منعكس البحث عن الحلمة. حركة الذراعين ترتبط بمنعكس مختلف.",
      "rationales": [
        "Turning toward a touch near the cheek or mouth is the rooting reflex.",
        "A hand response does not direct the infant toward a feeding stimulus.",
        "The bilateral arm response depicts a startle-type movement.",
        "A toe response follows stimulation of the foot, not the cheek."
      ],
      "pdfSource": "صور (1).pdf, p. 9, Q18",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: Infant reflexes",
          "url": "https://medlineplus.gov/ency/article/003292.htm"
        }
      ],
      "reference": "https://medlineplus.gov/ency/article/003292.htm",
      "image": {
        "src": "assets/question-visuals/infant-responses.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A shows movement of the hand, B shows the cheek being touched and the head turning toward that side, C shows both arms opening, and D shows a toe response."
      }
    },
    {
      "id": "nf-1742",
      "number": 1742,
      "title": "Question 1742",
      "topic": "fundamentals",
      "question": [
        "What position is illustrated for preparing a patient for lumbar puncture?",
        [
          "Lateral decubitus with knees flexed",
          "Prone with legs extended",
          "Supine with arms overhead",
          "Upright seated"
        ],
        0,
        "This position flexes the lumbar spine and improves access between spinous processes."
      ],
      "keyIdea": "This position flexes the lumbar spine and improves access between spinous processes.",
      "keyIdeaAr": "وضعية الاستلقاء الجانبي مع ثني الركبتين تُساعد على فتح المسافات بين الفقرات القطنية.",
      "rationales": [
        "This position flexes the lumbar spine and improves access between spinous processes.",
        "The patient is on the side and the legs are flexed.",
        "The back is not against the table in the image.",
        "A seated approach can also be used in some cases, but the figure shows a side-lying patient."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 13, lumbar puncture question",
      "clinicalReferences": [
        {
          "label": "MSD Manual: How to do lumbar puncture",
          "url": "https://www.msdmanuals.com/professional/neurologic-disorders/how-to-do-lumbar-puncture/how-to-do-lumbar-puncture"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/neurologic-disorders/how-to-do-lumbar-puncture/how-to-do-lumbar-puncture",
      "image": {
        "src": "assets/question-visuals/lumbar-flexion.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The patient lies on one side with hips and knees flexed and the back rounded."
      }
    },
    {
      "id": "nf-1743",
      "number": 1743,
      "title": "Question 1743",
      "topic": "respiratory",
      "question": [
        "Which position term best describes the torso in the drainage illustration?",
        [
          "Prone",
          "Supine",
          "High Fowler position",
          "Lateral decubitus"
        ],
        0,
        "The front of the torso faces downward toward the mattress."
      ],
      "keyIdea": "The front of the torso faces downward toward the mattress.",
      "keyIdeaAr": "في الوضعية البطنية يواجه الصدر والبطن السطح. تُختار أوضاع التصريف والعلاج بحسب تقييم المريض واستطبابه.",
      "rationales": [
        "The front of the torso faces downward toward the mattress.",
        "Supine places the back toward the bed and the face upward.",
        "High Fowler elevates the torso toward an upright seated position.",
        "In a lateral position, one side of the torso faces the mattress."
      ],
      "pdfSource": "صور (1).pdf, p. 11, Q23",
      "clinicalReferences": [
        {
          "label": "OpenStax: Clinical nursing skills",
          "url": "https://openstax.org/details/books/clinical-nursing-skills"
        }
      ],
      "reference": "https://openstax.org/details/books/clinical-nursing-skills",
      "image": {
        "src": "assets/question-visuals/drainage-position.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The patient has the chest and abdomen facing the bed, with supports under parts of the body."
      }
    },
    {
      "id": "nf-1744",
      "number": 1744,
      "title": "Question 1744",
      "topic": "fundamentals",
      "question": [
        "What action does the person at the head perform during the coordinated maneuver shown?",
        [
          "Maintains head and neck alignment",
          "Rotates the neck independently",
          "Lifts only the patient's lower legs",
          "Checks the hip for isolated abduction"
        ],
        0,
        "The rescuer at the head helps keep the head aligned and coordinates movement with the team."
      ],
      "keyIdea": "The rescuer at the head helps keep the head aligned and coordinates movement with the team.",
      "keyIdeaAr": "في النقل المنسّق يعمل الفريق على تحريك الجسم كوحدة واحدة مع الحفاظ على محاذاة الرأس والعنق حسب خطة الرعاية.",
      "rationales": [
        "The rescuer at the head helps keep the head aligned and coordinates movement with the team.",
        "Independent neck rotation defeats the purpose of coordinated alignment.",
        "Another person is positioned near the legs for that role.",
        "The head-end role is maintaining head and neck control."
      ],
      "pdfSource": "صور (1).pdf, p. 14, transfer-position prompt",
      "clinicalReferences": [
        {
          "label": "OpenStax: Clinical nursing skills",
          "url": "https://openstax.org/details/books/clinical-nursing-skills"
        }
      ],
      "reference": "https://openstax.org/details/books/clinical-nursing-skills",
      "image": {
        "src": "assets/question-visuals/transfer-position.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "Several people maintain contact at the shoulders, hips, and legs. A separate rescuer supports both sides of the head."
      }
    },
    {
      "id": "nf-1745",
      "number": 1745,
      "title": "Question 1745",
      "topic": "assessment",
      "question": [
        "Which term best describes the circumscribed lesion with material inside a capsule shown here?",
        [
          "Cyst",
          "Macule",
          "Vesicle",
          "Scale"
        ],
        0,
        "A circumscribed lesion with a sac or capsule containing material is consistent with a cyst."
      ],
      "keyIdea": "A circumscribed lesion with a sac or capsule containing material is consistent with a cyst.",
      "keyIdeaAr": "تُميّز طبيعة المحتوى ووجود الجدار الكيسة عن البقعة المسطحة أو الحويصلة السطحية.",
      "rationales": [
        "A circumscribed lesion with a sac or capsule containing material is consistent with a cyst.",
        "A macule is a flat change in skin color without a distinct subcutaneous capsule.",
        "A vesicle is a small superficial fluid-filled lesion.",
        "Scale consists of flakes of the outer skin rather than a deeper encapsulated lesion."
      ],
      "pdfSource": "RN. ZAHRA ACTIVITIES.pdf, p. 6, Q16; ملف غيث ، مع شرح إسلام.pdf, p. 117, Q734",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Description of skin lesions",
          "url": "https://www.msdmanuals.com/professional/dermatologic-disorders/approach-to-the-dermatologic-patient/description-of-skin-lesions"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/dermatologic-disorders/approach-to-the-dermatologic-patient/description-of-skin-lesions",
      "image": {
        "src": "assets/question-visuals/skin-lesion.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A rounded, enclosed structure is visible under the skin surface, with pale material and a distinct wall."
      }
    },
    {
      "id": "nf-1746",
      "number": 1746,
      "title": "Question 1746",
      "topic": "medical",
      "question": [
        "The operative note specifies reconstruction of the tympanic membrane together with repair of the middle-ear sound-conducting structures. What is the broader procedure called?",
        [
          "Tympanoplasty",
          "Myringoplasty",
          "Myringotomy",
          "Otoscopy"
        ],
        0,
        "Tympanoplasty may repair the tympanic membrane and reconstruct the middle-ear sound-conducting mechanism."
      ],
      "keyIdea": "Tympanoplasty may repair the tympanic membrane and reconstruct the middle-ear sound-conducting mechanism.",
      "keyIdeaAr": "يفيد وصف العملية في التمييز بين ترميم الغشاء وحده وترميم الغشاء مع تراكيب الأذن الوسطى. الصورة وحدها قد لا تكفي.",
      "rationales": [
        "Tympanoplasty may repair the tympanic membrane and reconstruct the middle-ear sound-conducting mechanism.",
        "This term refers to repair of the tympanic membrane alone.",
        "This creates a small opening in the membrane rather than reconstructing the middle ear.",
        "Otoscopy is inspection of the ear rather than surgical reconstruction."
      ],
      "pdfSource": "اهم_الصور_متكررة_باختبار_up_data.pdf, p. 9; بدون الأجوبة EMS 1.pdf, p. 138, Q1191; RN. ZAHRA ACTIVITIES.pdf, p. 5, Q14",
      "clinicalReferences": [
        {
          "label": "NCBI Bookshelf: Tympanoplasty",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK565863/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK565863/",
      "image": {
        "src": "assets/question-visuals/ear-procedure.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A schematic shows the angled membrane at the end of the external ear canal and the small linked bones in the middle ear."
      }
    },
    {
      "id": "nf-1747",
      "number": 1747,
      "title": "Question 1747",
      "topic": "medical",
      "question": [
        "Which structure contains the focal dilation in this abdominal diagram?",
        [
          "Abdominal aorta",
          "Thoracic aorta",
          "Femoral artery",
          "Inferior vena cava"
        ],
        0,
        "The dilated central artery below the renal branches is the abdominal aorta."
      ],
      "keyIdea": "The dilated central artery below the renal branches is the abdominal aorta.",
      "keyIdeaAr": "يقع التوسع الموضح في الأبهر البطني أسفل الشرايين الكلوية وقبل تفرعه إلى الشرايين الحرقفية.",
      "rationales": [
        "The dilated central artery below the renal branches is the abdominal aorta.",
        "The abnormal segment is below the diaphragm in the abdomen.",
        "Femoral arteries are downstream in the upper thighs.",
        "The highlighted vessel is arterial and supplies the bifurcation toward the legs."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 180, Q1582",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: Abdominal aortic aneurysm",
          "url": "https://medlineplus.gov/ency/article/000162.htm"
        }
      ],
      "reference": "https://medlineplus.gov/ency/article/000162.htm",
      "image": {
        "src": "assets/question-visuals/aortic-illustration.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The central artery descends between the kidneys and divides toward the legs. The bulge lies on it below the renal arteries."
      }
    },
    {
      "id": "nf-1748",
      "number": 1748,
      "title": "Question 1748",
      "topic": "mental",
      "question": [
        "In which panel does the removal of an unpleasant stimulus increase the behavior that preceded it?",
        [
          "Panel B",
          "Panel A",
          "Panel C",
          "Panel D"
        ],
        0,
        "If fastening the belt becomes more likely, removing the aversive tone reinforces the action."
      ],
      "keyIdea": "If fastening the belt becomes more likely, removing the aversive tone reinforces the action.",
      "keyIdeaAr": "التعزيز السلبي يزيد تكرار السلوك بإزالة شيء مزعج. العقاب يهدف إلى خفض تكرار السلوك.",
      "rationales": [
        "If fastening the belt becomes more likely, removing the aversive tone reinforces the action.",
        "A reward is added, which illustrates positive reinforcement if the behavior increases.",
        "An unwanted task is added to decrease a behavior, an example of positive punishment.",
        "A privilege is removed to decrease a behavior, an example of negative punishment."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 137, Q896",
      "clinicalReferences": [
        {
          "label": "OpenStax: Operant conditioning",
          "url": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning"
        }
      ],
      "reference": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning",
      "image": {
        "src": "assets/question-visuals/behavior-grid.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A adds a bonus after a task; B turns off a warning tone after a seat belt is fastened; C adds work after interrupting; D removes a privilege after rule-breaking."
      }
    },
    {
      "id": "nf-1749",
      "number": 1749,
      "title": "Question 1749",
      "topic": "emergency",
      "question": [
        "In a patient being assessed for diabetic ketoacidosis, which pair of observations should be escalated first?",
        [
          "C and E",
          "A and B",
          "B and D",
          "A and D"
        ],
        0,
        "Volume depletion and a new rhythm change with a potassium abnormality are immediate physiologic risks."
      ],
      "keyIdea": "Volume depletion and a new rhythm change with a potassium abnormality are immediate physiologic risks.",
      "keyIdeaAr": "في الحالة الحادة يُقدَّم تقييم نقص السوائل واضطراب النظم المرتبط بالبوتاسيوم على خطة التثقيف.",
      "rationales": [
        "Volume depletion and a new rhythm change with a potassium abnormality are immediate physiologic risks.",
        "Education and anxiety deserve attention after immediate threats have been assessed.",
        "Anxiety and learning needs do not account for the immediate circulatory and rhythm risks.",
        "Both are teaching needs that can be addressed after acute assessment."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 150, Q995; شرح المذكرات بدون الأجوبة.pdf, p. 150",
      "clinicalReferences": [
        {
          "label": "American Diabetes Association: Hyperglycemic crises in adults with diabetes",
          "url": "https://pubmed.ncbi.nlm.nih.gov/39052901/"
        }
      ],
      "reference": "https://pubmed.ncbi.nlm.nih.gov/39052901/",
      "image": {
        "src": "assets/question-visuals/priority-observations.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "A requests meal advice; B is anxious; C has dry mucosa and orthostatic symptoms; D needs diabetes education; E has a new irregular rhythm and an abnormal potassium result."
      }
    },
    {
      "id": "nf-1750",
      "number": 1750,
      "title": "Question 1750",
      "topic": "cardiac",
      "question": [
        "Which conduction finding is shown?",
        [
          "First-degree AV block",
          "Mobitz I second-degree AV block",
          "Mobitz II second-degree AV block",
          "Complete AV block"
        ],
        0,
        "The PR interval is prolonged and every atrial impulse still conducts to the ventricles."
      ],
      "keyIdea": "The PR interval is prolonged and every atrial impulse still conducts to the ventricles.",
      "keyIdeaAr": "في الحصار الأذيني البطيني من الدرجة الأولى تطول فترة PR مع استمرار توصيل كل موجة أذينية.",
      "rationales": [
        "The PR interval is prolonged and every atrial impulse still conducts to the ventricles.",
        "There is no progressive change in PR interval or dropped complex.",
        "There are no nonconducted P waves.",
        "A stable relationship still exists between every P wave and its QRS."
      ],
      "pdfSource": "ECG- AMANI BAHARI.pdf, p. 8, first-degree worked example; عرض تقديمي (2) 2.pdf, p. 12",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-block-first.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "Every P wave is followed by a narrow QRS. The PR interval is consistently about 0.28 seconds."
      }
    },
    {
      "id": "nf-1751",
      "number": 1751,
      "title": "Question 1751",
      "topic": "cardiac",
      "question": [
        "Which type of AV block fits the repeating sequence in this trace?",
        [
          "Second-degree AV block, Mobitz I",
          "First-degree AV block",
          "Second-degree AV block, Mobitz II",
          "Complete AV block"
        ],
        0,
        "Progressive PR lengthening before a dropped QRS with subsequent resetting describes Wenckebach conduction."
      ],
      "keyIdea": "Progressive PR lengthening before a dropped QRS with subsequent resetting describes Wenckebach conduction.",
      "keyIdeaAr": "يطول زمن PR تدريجيًا قبل سقوط مركب بطيني في موبتز الأول، ثم تبدأ السلسلة من جديد.",
      "rationales": [
        "Progressive PR lengthening before a dropped QRS with subsequent resetting describes Wenckebach conduction.",
        "In first-degree block every P wave still conducts.",
        "The preceding PR intervals change progressively in this figure.",
        "Within each conducted group there is a consistent sequence rather than complete dissociation."
      ],
      "pdfSource": "ECG- AMANI BAHARI.pdf, p. 8, Mobitz I worked example; عرض تقديمي (2) 2.pdf, p. 13",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-block-wenckebach.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "The PR interval gets longer over consecutive conducted beats. Then a P wave occurs without a QRS and the next PR is shorter."
      }
    },
    {
      "id": "nf-1752",
      "number": 1752,
      "title": "Question 1752",
      "topic": "cardiac",
      "question": [
        "Which AV conduction pattern is illustrated?",
        [
          "Second-degree AV block, Mobitz II",
          "Second-degree AV block, Mobitz I",
          "First-degree AV block",
          "Complete AV block"
        ],
        0,
        "An intermittently nonconducted P wave with constant PR intervals on conducted beats fits Mobitz II in this example."
      ],
      "keyIdea": "An intermittently nonconducted P wave with constant PR intervals on conducted beats fits Mobitz II in this example.",
      "keyIdeaAr": "في موبتز الثاني قد تسقط مركبات بطينية بشكل متقطع رغم ثبات PR في الضربات الموصّلة.",
      "rationales": [
        "An intermittently nonconducted P wave with constant PR intervals on conducted beats fits Mobitz II in this example.",
        "Mobitz I typically shows progressive PR lengthening before the dropped beat.",
        "First-degree block does not drop a ventricular complex.",
        "Several P waves clearly conduct with a fixed PR interval."
      ],
      "pdfSource": "ECG- AMANI BAHARI.pdf, p. 8, Mobitz II worked example; عرض تقديمي (2) 2.pdf, p. 14",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-block-mobitz2.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "P waves appear regularly. Conducted beats have the same PR interval, with occasional isolated P waves followed by no QRS."
      }
    },
    {
      "id": "nf-1753",
      "number": 1753,
      "title": "Question 1753",
      "topic": "cardiac",
      "question": [
        "Which conduction disturbance best fits the relationship between the atrial and ventricular rhythms?",
        [
          "Third-degree AV block",
          "First-degree AV block",
          "Atrial fibrillation",
          "Second-degree AV block, Mobitz I"
        ],
        0,
        "Independent atrial and slower ventricular rhythms with no evidence of conduction support complete AV block."
      ],
      "keyIdea": "Independent atrial and slower ventricular rhythms with no evidence of conduction support complete AV block.",
      "keyIdeaAr": "في الحصار الكامل يتكرر النشاط الأذيني والبطيني بشكل مستقل ولا توجد علاقة ثابتة بين موجات P ومركبات QRS.",
      "rationales": [
        "Independent atrial and slower ventricular rhythms with no evidence of conduction support complete AV block.",
        "A fixed prolonged PR interval would link each P wave to its corresponding QRS.",
        "The trace has discrete regular P waves rather than disorganized atrial activity.",
        "Conducted groups with PR progression are absent."
      ],
      "pdfSource": "ECG- AMANI BAHARI.pdf, p. 8, complete heart block worked example; عرض تقديمي (2) 2.pdf, p. 15",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Interpretation of abnormal ECGs",
          "url": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/multimedia/table/interpretation-of-abnormal-ecgs",
      "image": {
        "src": "assets/question-visuals/ecg-block-complete.webp",
        "width": 1050,
        "height": 300,
        "alt": "Simulated ECG tracing",
        "description": "The atrial waves are regularly spaced and faster than the QRS complexes. The QRS complexes are also evenly spaced, with no fixed relationship to the P waves."
      }
    },
    {
      "id": "nf-1754",
      "number": 1754,
      "title": "Question 1754",
      "topic": "pediatric",
      "question": [
        "Which common newborn skin finding is shown around the nose?",
        [
          "Milia",
          "Congenital dermal melanocytosis",
          "Nevus simplex",
          "Infantile hemangioma"
        ],
        0,
        "Tiny cream-white papules on the newborn nose are typical of milia and usually fade spontaneously."
      ],
      "keyIdea": "Tiny cream-white papules on the newborn nose are typical of milia and usually fade spontaneously.",
      "keyIdeaAr": "الدخينات حطاطات صغيرة بيضاء أو كريمية تظهر كثيرًا حول أنف حديث الولادة وتميل إلى الاختفاء تلقائيًا.",
      "rationales": [
        "Tiny cream-white papules on the newborn nose are typical of milia and usually fade spontaneously.",
        "This usually presents as a flat blue-gray patch, often on the lower back or buttocks.",
        "This is a flat pink or red vascular marking rather than multiple white papules.",
        "A hemangioma is a vascular lesion rather than scattered tiny white papules."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 78, Q475; شرح المذكرات بدون الأجوبة.pdf, p. 78",
      "clinicalReferences": [
        {
          "label": "Merck Manual: Common newborn skin markings",
          "url": "https://www.merckmanuals.com/home/children-s-health-issues/general-problems-in-newborns/common-birthmarks-and-minor-skin-markings-in-newborns"
        }
      ],
      "reference": "https://www.merckmanuals.com/home/children-s-health-issues/general-problems-in-newborns/common-birthmarks-and-minor-skin-markings-in-newborns",
      "image": {
        "src": "assets/question-visuals/newborn-nasal-papules.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The face has scattered pinpoint, raised, cream-white papules concentrated around the nose without surrounding redness."
      }
    },
    {
      "id": "nf-1755",
      "number": 1755,
      "title": "Question 1755",
      "topic": "pediatric",
      "question": [
        "Which benign birthmark best fits this flat, unchanged blue-gray patch documented over the sacrum on the initial newborn exam?",
        [
          "Congenital dermal melanocytosis",
          "Milia",
          "Nevus simplex",
          "Infantile hemangioma"
        ],
        0,
        "The flat blue-gray appearance and sacral location are characteristic. Document its appearance and location at the newborn exam."
      ],
      "keyIdea": "The flat blue-gray appearance and sacral location are characteristic. Document its appearance and location at the newborn exam.",
      "keyIdeaAr": "التصبغ الجلدي الخلقي قد يظهر كبقعة مسطحة زرقاء رمادية فوق العجز. يوثّق شكلها وموقعها في فحص المولود.",
      "rationales": [
        "The flat blue-gray appearance and sacral location are characteristic. Document its appearance and location at the newborn exam.",
        "Milia are tiny raised white papules, usually on the face.",
        "This is typically a flat pink or red mark.",
        "This is a vascular lesion that commonly becomes raised or changes as it grows."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 78, Q476; شرح المذكرات بدون الأجوبة.pdf, p. 78",
      "clinicalReferences": [
        {
          "label": "Merck Manual: Common newborn skin markings",
          "url": "https://www.merckmanuals.com/home/children-s-health-issues/general-problems-in-newborns/common-birthmarks-and-minor-skin-markings-in-newborns"
        }
      ],
      "reference": "https://www.merckmanuals.com/home/children-s-health-issues/general-problems-in-newborns/common-birthmarks-and-minor-skin-markings-in-newborns",
      "image": {
        "src": "assets/question-visuals/newborn-sacral-patch.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "An irregular, flat blue-gray patch spans the lower back above the upper buttocks. No raised mass is depicted."
      }
    },
    {
      "id": "nf-1756",
      "number": 1756,
      "title": "Question 1756",
      "topic": "pediatric",
      "question": [
        "In a child with unrepaired cyanotic tetralogy of Fallot, what does the fingertip finding shown most strongly suggest?",
        [
          "A chronic effect associated with cyanotic heart disease",
          "A brief, isolated fall in oxygen saturation",
          "Reduced perfusion caused by an acutely tight bandage",
          "An acute nail-bed infection"
        ],
        0,
        "Clubbing can accompany longstanding cyanotic congenital heart disease. The image alone does not establish the cause."
      ],
      "keyIdea": "Clubbing can accompany longstanding cyanotic congenital heart disease. The image alone does not establish the cause.",
      "keyIdeaAr": "قد يرافق تعجّر الأصابع مرض القلب الخلقي المزرق المزمن. لا يحدد شكل الإصبع وحده السبب.",
      "rationales": [
        "Clubbing can accompany longstanding cyanotic congenital heart disease. The image alone does not establish the cause.",
        "A short episode does not explain the chronic change in fingertip shape.",
        "Acute compression can alter color or perfusion without causing clubbing.",
        "Infection is more likely to produce localized pain, redness or swelling than the illustrated shape."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 108, Q677",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: Clubbing of the fingers or toes",
          "url": "https://medlineplus.gov/ency/article/003282.htm"
        }
      ],
      "reference": "https://medlineplus.gov/ency/article/003282.htm",
      "image": {
        "src": "assets/question-visuals/clubbing.webp",
        "width": 1050,
        "height": 520,
        "alt": "Clinical image for this question",
        "description": "The distal fingertip has a rounded, enlarged contour and an increased angle where the nail meets its base."
      }
    },
    {
      "id": "nf-1757",
      "number": 1757,
      "title": "Question 1757",
      "topic": "fundamentals",
      "question": [
        "Which setup finding should the nurse address because it prevents the prescribed traction from acting continuously?",
        [
          "The weight rests on the floor",
          "The rope passes over a pulley",
          "The pull is directed along the limb",
          "The setup has a suspended rope"
        ],
        0,
        "Prescribed traction weights should hang freely. Check the setup and alignment against the order and unit protocol."
      ],
      "keyIdea": "Prescribed traction weights should hang freely. Check the setup and alignment against the order and unit protocol.",
      "keyIdeaAr": "يجب أن يبقى ثقل الشد معلقًا بحرية وفق الوصفة. ملامسته للأرض تعيق استمرار قوة الشد المطلوبة.",
      "rationales": [
        "Prescribed traction weights should hang freely. Check the setup and alignment against the order and unit protocol.",
        "A pulley changes the direction of the line of pull and can be part of a correctly configured setup.",
        "Alignment with the prescribed line of pull is generally intended.",
        "The issue is the weight contacting the floor, rather than the presence of the rope."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 111, Q696; اهم_الصور_متكررة_باختبار_up_data.pdf, p. 14, Q238",
      "clinicalReferences": [
        {
          "label": "Open RN: Musculoskeletal system alterations",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK613072/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK613072/",
      "image": {
        "src": "assets/question-visuals/traction-weight-floor.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A rope passes over a pulley at the foot of the bed, but the attached rectangular weight rests on the floor."
      }
    },
    {
      "id": "nf-1758",
      "number": 1758,
      "title": "Question 1758",
      "topic": "pediatric",
      "question": [
        "A child who can understand a faces pain scale points to a choice as shown. Whose rating should the nurse record?",
        [
          "The choice selected by the child",
          "The rating that best matches the child's visible facial expression",
          "The rating chosen by the caregiver instead",
          "A score inferred from the child's pulse alone"
        ],
        0,
        "A faces pain scale is a self-report tool when the child can understand and use it."
      ],
      "keyIdea": "A faces pain scale is a self-report tool when the child can understand and use it.",
      "keyIdeaAr": "مقياس الوجوه أداة للتقرير الذاتي عندما يستطيع الطفل فهمها. يسجل الممرض اختيار الطفل بدل تخمينه من تعبير وجهه.",
      "rationales": [
        "A faces pain scale is a self-report tool when the child can understand and use it.",
        "The nurse should ask how the child feels rather than match the child's expression to a face.",
        "Caregiver observations can supplement the child's report but do not replace it in this situation.",
        "Physiologic changes may have many causes and do not directly quantify self-reported pain."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 169, Q1139",
      "clinicalReferences": [
        {
          "label": "IASP: Faces Pain Scale–Revised",
          "url": "https://www.iasp-pain.org/resources/faces-pain-scale-revised/"
        }
      ],
      "reference": "https://www.iasp-pain.org/resources/faces-pain-scale-revised/",
      "image": {
        "src": "assets/question-visuals/child-selects-pain-score.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The child points to a choice on a bedside pain rating card while the nurse observes."
      }
    },
    {
      "id": "nf-1759",
      "number": 1759,
      "title": "Question 1759",
      "topic": "cardiac",
      "question": [
        "Which marker identifies the usual site for auscultating an adult apical pulse?",
        [
          "A",
          "B",
          "C",
          "D"
        ],
        0,
        "The usual adult apical site is the fifth intercostal space at the patient's left midclavicular line."
      ],
      "keyIdea": "The usual adult apical site is the fifth intercostal space at the patient's left midclavicular line.",
      "keyIdeaAr": "يُسمع النبض القِمّي للبالغ عادةً عند المسافة الوربية الخامسة على الخط المنصف للترقوة اليسرى.",
      "rationales": [
        "The usual adult apical site is the fifth intercostal space at the patient's left midclavicular line.",
        "B is on the patient's right rather than the left.",
        "C is higher than the expected adult landmark.",
        "D is at the sternum rather than on the left midclavicular line."
      ],
      "pdfSource": "شرح المذكرات بدون الأجوبة.pdf, pp. 176–177, Q1187",
      "clinicalReferences": [
        {
          "label": "Toronto Metropolitan University: Apical pulse assessment",
          "url": "https://pressbooks.library.torontomu.ca/assessmentnursingmain/chapter/apical-pulse/"
        }
      ],
      "reference": "https://pressbooks.library.torontomu.ca/assessmentnursingmain/chapter/apical-pulse/",
      "image": {
        "src": "assets/question-visuals/apical-chest-landmarks.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "In a front view, A is at the left midclavicular line in the fifth intercostal space. B mirrors it on the right. C is higher on the left. D is on the midline."
      }
    },
    {
      "id": "nf-1760",
      "number": 1760,
      "title": "Question 1760",
      "topic": "fundamentals",
      "question": [
        "Which phase of wound healing is most closely associated with the newly formed red, pebbled tissue shown in this wound bed?",
        [
          "Proliferation",
          "Hemostasis",
          "Inflammation",
          "Remodeling"
        ],
        0,
        "Granulation tissue formation is a characteristic event in the proliferative phase."
      ],
      "keyIdea": "Granulation tissue formation is a characteristic event in the proliferative phase.",
      "keyIdeaAr": "يتشكل النسيج الحبيبي في مرحلة التكاثر ويساهم في ملء قاع الجرح.",
      "rationales": [
        "Granulation tissue formation is a characteristic event in the proliferative phase.",
        "Hemostasis is the early control of bleeding through platelet plug and clot formation.",
        "The inflammatory phase involves early immune cell recruitment and clearance of debris.",
        "Remodeling reorganizes and strengthens the scar after initial tissue formation."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 184, Q1238",
      "clinicalReferences": [
        {
          "label": "NCBI Bookshelf: Physiology of wound healing",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK535406/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK535406/",
      "image": {
        "src": "assets/question-visuals/wound-granulation-bed.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A wound cross-section shows a red, pebbled layer of new tissue filling part of the wound bed."
      }
    },
    {
      "id": "nf-1761",
      "number": 1761,
      "title": "Question 1761",
      "topic": "assessment",
      "question": [
        "Which bedside hearing test uses the tuning-fork placement shown and asks which ear hears the sound more loudly?",
        [
          "Weber test",
          "Rinne test",
          "Whispered voice test",
          "Otoscopy"
        ],
        0,
        "Weber uses midline placement to assess lateralization of sound."
      ],
      "keyIdea": "Weber uses midline placement to assess lateralization of sound.",
      "keyIdeaAr": "في اختبار ويبر توضع قاعدة الشوكة الرنانة على خط منتصف الرأس ويُسأل المريض في أي أذن يسمع الصوت أعلى.",
      "rationales": [
        "Weber uses midline placement to assess lateralization of sound.",
        "Rinne compares bone conduction at the mastoid with air conduction beside the ear canal.",
        "The whispered voice screen does not use a tuning fork at the head midline.",
        "Otoscopy examines the ear canal and tympanic membrane using an otoscope."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 185, Q1245; شرح المذكرات بدون الأجوبة.pdf, p. 185",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Hearing loss and tuning fork tests",
          "url": "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/hearing-loss/hearing-loss"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/hearing-loss/hearing-loss",
      "image": {
        "src": "assets/question-visuals/tuning-fork-midline.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The base of a tuning fork contacts the center of the forehead, at the midline."
      }
    },
    {
      "id": "nf-1762",
      "number": 1762,
      "title": "Question 1762",
      "topic": "assessment",
      "question": [
        "Which spinal curvature pattern is suggested by this posterior view?",
        [
          "Scoliosis",
          "Kyphosis",
          "Lordosis",
          "Normal symmetric alignment"
        ],
        0,
        "A lateral curve and asymmetry on the posterior view can suggest scoliosis and warrant assessment."
      ],
      "keyIdea": "A lateral curve and asymmetry on the posterior view can suggest scoliosis and warrant assessment.",
      "keyIdeaAr": "يُشتبه في الجنف عند ملاحظة انحناء جانبي للعمود الفقري وعدم تماثل الكتفين من الخلف.",
      "rationales": [
        "A lateral curve and asymmetry on the posterior view can suggest scoliosis and warrant assessment.",
        "Kyphosis describes posterior rounding assessed primarily from the side.",
        "Lordosis describes an inward curve assessed from the side.",
        "The diagram shows a visible lateral curve and unequal shoulder levels."
      ],
      "pdfSource": "ملف غيث ، مع شرح إسلام.pdf, p. 214, Q1482; شرح المذكرات بدون الأجوبة.pdf, p. 214",
      "clinicalReferences": [
        {
          "label": "Scoliosis Research Society: Scoliosis",
          "url": "https://etext.srs.org/patients-and-families/conditions-and-treatments/parents/scoliosis"
        }
      ],
      "reference": "https://etext.srs.org/patients-and-families/conditions-and-treatments/parents/scoliosis",
      "image": {
        "src": "assets/question-visuals/spine-posterior-curvature.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "From behind, the spine curves sideways and the shoulder levels are asymmetric."
      }
    },
    {
      "id": "nf-1763",
      "number": 1763,
      "title": "Question 1763",
      "topic": "maternity",
      "question": [
        "Which type of cord insertion is shown in this placental diagram?",
        [
          "Velamentous cord insertion",
          "Marginal cord insertion",
          "Central cord insertion",
          "Succenturiate placenta"
        ],
        0,
        "With velamentous insertion the cord attaches to the membranes and exposed vessels run toward the placental disc."
      ],
      "keyIdea": "With velamentous insertion the cord attaches to the membranes and exposed vessels run toward the placental disc.",
      "keyIdeaAr": "في الارتكاز الغشائي يتصل الحبل بالأغشية، ثم تسير أوعيته داخلها وصولًا إلى القرص المشيمي.",
      "rationales": [
        "With velamentous insertion the cord attaches to the membranes and exposed vessels run toward the placental disc.",
        "A marginal insertion enters the placental disc at or near its edge rather than ending in the membranes.",
        "A central insertion attaches directly near the center of the placental disc.",
        "This refers to an accessory placental lobe, which is not illustrated here."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 167, Q1421",
      "clinicalReferences": [
        {
          "label": "Cleveland Clinic: Velamentous cord insertion",
          "url": "https://my.clevelandclinic.org/health/diseases/24111-velamentous-cord-insertion"
        }
      ],
      "reference": "https://my.clevelandclinic.org/health/diseases/24111-velamentous-cord-insertion",
      "image": {
        "src": "assets/question-visuals/placenta-cord-membranes.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The umbilical cord ends in the membranes outside the placental disc. Individual vessels travel through the membranes before reaching the disc."
      }
    },
    {
      "id": "nf-1764",
      "number": 1764,
      "title": "Question 1764",
      "topic": "pediatric",
      "question": [
        "Which panel best matches severe wasting without bilateral pitting oedema?",
        [
          "Panel A",
          "Panel B",
          "Both panels demonstrate wasting without oedema",
          "Neither panel shows a nutritional assessment finding"
        ],
        0,
        "Severe wasting without oedema is the pattern historically called marasmus. Severity requires appropriate anthropometric assessment."
      ],
      "keyIdea": "Severe wasting without oedema is the pattern historically called marasmus. Severity requires appropriate anthropometric assessment.",
      "keyIdeaAr": "الهزال الشديد دون وذمة انطباعية ثنائية يختلف عن النمط الوذمي. يتطلب تقييم الشدة قياسات مناسبة.",
      "rationales": [
        "Severe wasting without oedema is the pattern historically called marasmus. Severity requires appropriate anthropometric assessment.",
        "Bilateral pitting oedema is the distinguishing feature in panel B.",
        "Panel B explicitly shows oedema in both feet.",
        "Marked wasting and bilateral pitting oedema are both relevant findings."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 28, Q119",
      "clinicalReferences": [
        {
          "label": "WHO: Identification of severe acute malnutrition",
          "url": "https://www.who.int/tools/elena/interventions/sam-identification"
        }
      ],
      "reference": "https://www.who.int/tools/elena/interventions/sam-identification",
      "image": {
        "src": "assets/question-visuals/nutrition-wasting-oedema.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "Panel A shows a child with marked muscle and fat loss and no swollen feet. Panel B shows bilateral pitting swelling of the feet."
      }
    },
    {
      "id": "nf-1765",
      "number": 1765,
      "title": "Question 1765",
      "topic": "pediatric",
      "question": [
        "Which illustrated finding supports an oedematous form of acute malnutrition once other causes of swelling have been considered?",
        [
          "Bilateral pitting oedema in panel B",
          "Marked wasting alone in panel A",
          "A single swollen foot",
          "Skin color by itself"
        ],
        0,
        "Bilateral pitting oedema is a defining sign of nutritional oedema after other causes are assessed."
      ],
      "keyIdea": "Bilateral pitting oedema is a defining sign of nutritional oedema after other causes are assessed.",
      "keyIdeaAr": "الوذمة الانطباعية في القدمين تدعم تشخيص الوذمة التغذوية بعد تقييم الأسباب الأخرى للتورم.",
      "rationales": [
        "Bilateral pitting oedema is a defining sign of nutritional oedema after other causes are assessed.",
        "Wasting alone does not identify the oedematous form.",
        "Unilateral swelling does not match bilateral nutritional oedema.",
        "Skin color alone is not sufficient to identify nutritional oedema."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 28, Q120",
      "clinicalReferences": [
        {
          "label": "WHO: Identification of severe acute malnutrition",
          "url": "https://www.who.int/tools/elena/interventions/sam-identification"
        }
      ],
      "reference": "https://www.who.int/tools/elena/interventions/sam-identification",
      "image": {
        "src": "assets/question-visuals/nutrition-wasting-oedema.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "Panel A shows marked wasting without foot swelling. Panel B shows pitting swelling in both feet."
      }
    },
    {
      "id": "nf-1766",
      "number": 1766,
      "title": "Question 1766",
      "topic": "pediatric",
      "question": [
        "A child has intermittent severe abdominal pain. Which condition is suggested by the bowel target pattern in this ultrasound-style schematic?",
        [
          "Intussusception",
          "Pyloric stenosis",
          "Appendicitis",
          "Hirschsprung disease"
        ],
        0,
        "A bowel-within-bowel pattern appears as concentric rings on transverse ultrasound and supports intussusception in this clinical setting."
      ],
      "keyIdea": "A bowel-within-bowel pattern appears as concentric rings on transverse ultrasound and supports intussusception in this clinical setting.",
      "keyIdeaAr": "تُظهر علامة الهدف حلقات متراكزة بسبب انغلاف جزء من الأمعاء داخل جزء آخر، وتدعم الاشتباه بالانغلاف المعوي.",
      "rationales": [
        "A bowel-within-bowel pattern appears as concentric rings on transverse ultrasound and supports intussusception in this clinical setting.",
        "Pyloric stenosis affects the gastric outlet and typically presents in early infancy with nonbilious vomiting.",
        "An inflamed appendix is usually assessed as a blind-ending, noncompressible tubular structure rather than telescoped bowel.",
        "This involves absent enteric ganglion cells and is not diagnosed from this bowel target pattern."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 218, Q999",
      "clinicalReferences": [
        {
          "label": "Royal Children’s Hospital: Intussusception guideline",
          "url": "https://www.rch.org.au/clinicalguide/guideline_index/intussusception/"
        }
      ],
      "reference": "https://www.rch.org.au/clinicalguide/guideline_index/intussusception/",
      "image": {
        "src": "assets/question-visuals/bowel-target-pattern.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A bowel cross-section shows alternating concentric rings, representing one segment of bowel telescoped inside another."
      }
    },
    {
      "id": "nf-1767",
      "number": 1767,
      "title": "Question 1767",
      "topic": "respiratory",
      "question": [
        "Which primary acid–base disturbance is shown in the arterial blood gas panel?",
        [
          "Metabolic alkalosis",
          "Respiratory alkalosis",
          "Metabolic acidosis",
          "Respiratory acidosis"
        ],
        0,
        "The pH and bicarbonate are elevated. The higher PaCO₂ is consistent with respiratory compensation."
      ],
      "keyIdea": "The pH and bicarbonate are elevated. The higher PaCO₂ is consistent with respiratory compensation.",
      "keyIdeaAr": "ارتفاع الرقم الهيدروجيني والبيكربونات يدعم القلاء الاستقلابي. ارتفاع ثاني أكسيد الكربون هنا يتوافق مع التعويض التنفسي.",
      "rationales": [
        "The pH and bicarbonate are elevated. The higher PaCO₂ is consistent with respiratory compensation.",
        "A primary respiratory alkalosis has a low PaCO₂, which is not present here.",
        "A primary metabolic acidosis lowers bicarbonate.",
        "A primary rise in PaCO₂ lowers pH. It does not explain the alkalemia in this pattern."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 55, Q249",
      "clinicalReferences": [
        {
          "label": "Merck Manual: Primary changes in acid-base disorders",
          "url": "https://www.merckmanuals.com/professional/multimedia/table/primary-changes-and-compensations-in-simple-acid-base-disorders"
        }
      ],
      "reference": "https://www.merckmanuals.com/professional/multimedia/table/primary-changes-and-compensations-in-simple-acid-base-disorders",
      "image": {
        "src": "assets/question-visuals/abg-alkalosis-values.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The panel shows pH 7.50, PaCO₂ 48 mmHg and HCO₃⁻ 36 mmol/L."
      }
    },
    {
      "id": "nf-1768",
      "number": 1768,
      "title": "Question 1768",
      "topic": "cardiac",
      "question": [
        "Which electrical event is represented by the small deflection marked X on this simulated ECG?",
        [
          "Atrial depolarization",
          "Ventricular depolarization",
          "Ventricular repolarization",
          "Ventricular mechanical ejection"
        ],
        0,
        "The P wave is the small early deflection and represents atrial depolarization."
      ],
      "keyIdea": "The P wave is the small early deflection and represents atrial depolarization.",
      "keyIdeaAr": "الموجة الصغيرة التي تسبق مركب QRS هي موجة P وتمثل إزالة استقطاب الأذينين.",
      "rationales": [
        "The P wave is the small early deflection and represents atrial depolarization.",
        "Ventricular depolarization is represented by the QRS complex.",
        "Ventricular repolarization is primarily represented by the T wave after the QRS.",
        "ECG waves represent electrical activity rather than directly recording mechanical blood flow."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 202, Q938",
      "clinicalReferences": [
        {
          "label": "MSD Manual: Electrocardiography",
          "url": "https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiovascular-tests-and-procedures/electrocardiography"
        }
      ],
      "reference": "https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiovascular-tests-and-procedures/electrocardiography",
      "image": {
        "src": "assets/question-visuals/ecg-first-deflection.webp",
        "width": 960,
        "height": 510,
        "alt": "Simulated ECG tracing",
        "description": "X points to the small rounded deflection before the tall narrow QRS complex. A later broad wave follows the QRS."
      }
    },
    {
      "id": "nf-1769",
      "number": 1769,
      "title": "Question 1769",
      "topic": "assessment",
      "question": [
        "Assuming all three components are testable, what is the Glasgow Coma Scale total for the responses shown?",
        [
          "14",
          "15",
          "13",
          "12"
        ],
        0,
        "Eye opening to sound is E3, oriented speech is V5, and obeying commands is M6. The total is 14."
      ],
      "keyIdea": "Eye opening to sound is E3, oriented speech is V5, and obeying commands is M6. The total is 14.",
      "keyIdeaAr": "فتح العينين للصوت يساوي ٣، والتوجه الكامل في الاستجابة اللفظية يساوي ٥، وتنفيذ الأوامر يساوي ٦. المجموع ١٤.",
      "rationales": [
        "Eye opening to sound is E3, oriented speech is V5, and obeying commands is M6. The total is 14.",
        "A score of 15 would require spontaneous eye opening in addition to the verbal and motor responses shown.",
        "Eye opening to voice receives 3 points rather than 2.",
        "The patient is oriented and follows commands, so neither of those components is reduced."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 209, Q964",
      "clinicalReferences": [
        {
          "label": "Glasgow Coma Scale: Structured assessment",
          "url": "https://www.glasgowcomascale.org/"
        }
      ],
      "reference": "https://www.glasgowcomascale.org/",
      "image": {
        "src": "assets/question-visuals/gcs-observation-panel.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The patient opens their eyes to voice, is oriented to person, place and time, and follows a two-step command."
      }
    },
    {
      "id": "nf-1770",
      "number": 1770,
      "title": "Question 1770",
      "topic": "pediatric",
      "question": [
        "Which panel shows the anatomy expected in infantile hypertrophic pyloric stenosis?",
        [
          "Panel B",
          "Panel A",
          "Both panels show the same degree of narrowing",
          "Neither panel shows the gastric outlet"
        ],
        0,
        "Hypertrophy of pyloric muscle narrows the pyloric channel and obstructs the gastric outlet."
      ],
      "keyIdea": "Hypertrophy of pyloric muscle narrows the pyloric channel and obstructs the gastric outlet.",
      "keyIdeaAr": "يؤدي تضخم العضلة البوابية إلى تضيق قناة البواب وإعاقة خروج محتويات المعدة نحو الاثني عشر.",
      "rationales": [
        "Hypertrophy of pyloric muscle narrows the pyloric channel and obstructs the gastric outlet.",
        "Panel A shows an open channel without the marked thickening shown in B.",
        "The outlet passage in B is narrower than in A.",
        "Each panel shows the junction between the stomach and proximal duodenum."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 216, Q990",
      "clinicalReferences": [
        {
          "label": "NCBI Bookshelf: Pyloric stenosis",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK555931/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK555931/",
      "image": {
        "src": "assets/question-visuals/pyloric-outlet-comparison.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "Panel A has a patent gastric outlet. Panel B shows thicker muscle around the outlet and a much narrower passage into the duodenum."
      }
    },
    {
      "id": "nf-1771",
      "number": 1771,
      "title": "Question 1771",
      "topic": "pediatric",
      "question": [
        "Which disorder is explained by the absence of ganglion cells in the distal bowel segment shown?",
        [
          "Hirschsprung disease",
          "Intussusception",
          "Pyloric stenosis",
          "Appendicitis"
        ],
        0,
        "Congenital absence of enteric ganglion cells in an affected distal segment impairs passage of stool."
      ],
      "keyIdea": "Congenital absence of enteric ganglion cells in an affected distal segment impairs passage of stool.",
      "keyIdeaAr": "في داء هيرشسبرونغ تغيب الخلايا العقدية المعوية من جزء بعيد من الأمعاء، مما يعيق مرور البراز.",
      "rationales": [
        "Congenital absence of enteric ganglion cells in an affected distal segment impairs passage of stool.",
        "Intussusception is telescoping of one bowel segment into another.",
        "Pyloric stenosis obstructs the stomach outlet rather than involving distal colonic ganglion cells.",
        "Appendicitis involves inflammation of the appendix rather than the illustrated absence of enteric ganglion cells."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 226, Q1025",
      "clinicalReferences": [
        {
          "label": "NIDDK: Definition and facts for Hirschsprung disease",
          "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/hirschsprung-disease/definition-facts"
        }
      ],
      "reference": "https://www.niddk.nih.gov/health-information/digestive-diseases/hirschsprung-disease/definition-facts",
      "image": {
        "src": "assets/question-visuals/colon-ganglion-distribution.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "Dots represent ganglion cells along the more proximal colon. The highlighted distal segment ending at the rectum has no dots."
      }
    },
    {
      "id": "nf-1772",
      "number": 1772,
      "title": "Question 1772",
      "topic": "assessment",
      "question": [
        "Which condition best matches this recurring digit color change during cold exposure and subsequent rewarming?",
        [
          "Raynaud phenomenon",
          "Cellulitis",
          "Digital clubbing",
          "Jaundice"
        ],
        0,
        "Reversible, cold-triggered color change reflects episodic narrowing of the digital blood vessels."
      ],
      "keyIdea": "Reversible, cold-triggered color change reflects episodic narrowing of the digital blood vessels.",
      "keyIdeaAr": "ظاهرة رينو تسبب تغيرًا عابرًا في لون الأصابع مع التعرض للبرد أو التوتر. قد تعود الأصابع إلى اللون الأحمر مع التدفئة.",
      "rationales": [
        "Reversible, cold-triggered color change reflects episodic narrowing of the digital blood vessels.",
        "Cellulitis typically produces persistent local warmth and redness rather than transient cold-triggered changes.",
        "Clubbing changes nail and fingertip shape rather than producing an episodic sequence of color changes.",
        "Jaundice produces yellow discoloration rather than this digit-specific sequence."
      ],
      "pdfSource": "شرح المذكرات بدون الأجوبة.pdf, p. 213, Q1474",
      "clinicalReferences": [
        {
          "label": "Mayo Clinic: Raynaud disease",
          "url": "https://www.mayoclinic.org/diseases-conditions/raynauds-disease/multimedia/raynauds-disease/img-20005860"
        }
      ],
      "reference": "https://www.mayoclinic.org/diseases-conditions/raynauds-disease/multimedia/raynauds-disease/img-20005860",
      "image": {
        "src": "assets/question-visuals/digits-cold-color-series.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The same fingertips become pale in the cold, then bluish, and redden during rewarming."
      }
    },
    {
      "id": "nf-1773",
      "number": 1773,
      "title": "Question 1773",
      "topic": "respiratory",
      "question": [
        "Which oxygen delivery device is illustrated by the mask with an air-entrainment adapter?",
        [
          "Venturi mask",
          "Non-rebreather mask",
          "Nasal cannula",
          "Bag-valve mask"
        ],
        0,
        "A Venturi adapter mixes oxygen with entrained room air to deliver a specified concentration when used as directed."
      ],
      "keyIdea": "A Venturi adapter mixes oxygen with entrained room air to deliver a specified concentration when used as directed.",
      "keyIdeaAr": "يخلط قناع فنتوري الأكسجين بهواء الغرفة عبر محوّل خاص لتقديم تركيز محدد عند استخدامه وفق التعليمات.",
      "rationales": [
        "A Venturi adapter mixes oxygen with entrained room air to deliver a specified concentration when used as directed.",
        "A non-rebreather uses a reservoir bag and one-way valve arrangement.",
        "A nasal cannula uses small prongs in the nostrils rather than a face mask.",
        "A bag-valve mask uses a squeezable ventilation bag."
      ],
      "pdfSource": "شرح المذكرات بدون الأجوبة.pdf, p. 214, Q1480",
      "clinicalReferences": [
        {
          "label": "British Thoracic Society: Guideline for oxygen use",
          "url": "https://thorax.bmj.com/content/72/Suppl_1/ii1"
        }
      ],
      "reference": "https://thorax.bmj.com/content/72/Suppl_1/ii1",
      "image": {
        "src": "assets/question-visuals/oxygen-air-entrainment-mask.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A face mask connects to oxygen tubing through an adapter with side ports that entrain room air. There is no reservoir bag."
      }
    },
    {
      "id": "nf-1774",
      "number": 1774,
      "title": "Question 1774",
      "topic": "pediatric",
      "question": [
        "Which orthopedic device is illustrated on this infant?",
        [
          "Pavlik harness",
          "Hip spica cast",
          "Skeletal traction",
          "Cervical collar"
        ],
        0,
        "A Pavlik harness uses soft straps and stirrups to support the infant's hips in flexion and abduction under specialist supervision."
      ],
      "keyIdea": "A Pavlik harness uses soft straps and stirrups to support the infant's hips in flexion and abduction under specialist supervision.",
      "keyIdeaAr": "حزام بافليك جهاز لين يدعم وركي الرضيع في وضع الثني والتبعيد وفق ضبط الفريق المختص.",
      "rationales": [
        "A Pavlik harness uses soft straps and stirrups to support the infant's hips in flexion and abduction under specialist supervision.",
        "A spica cast is rigid and does not use the pictured soft straps and stirrups.",
        "Skeletal traction applies a line of pull through a pin, rope and weight system.",
        "A cervical collar supports the neck rather than the hips."
      ],
      "pdfSource": "شرح المذكرات بدون الأجوبة.pdf, p. 218, Q1503",
      "clinicalReferences": [
        {
          "label": "Saudi Ministry of Health: Guide to developmental dysplasia of the hip",
          "url": "https://www.moh.gov.sa/Documents/Guide-DDH.pdf"
        }
      ],
      "reference": "https://www.moh.gov.sa/Documents/Guide-DDH.pdf",
      "image": {
        "src": "assets/question-visuals/infant-soft-hip-harness.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A soft chest band and adjustable fabric straps connect to foot stirrups on both legs. The infant’s hips are held flexed and apart."
      }
    },
    {
      "id": "nf-1775",
      "number": 1775,
      "title": "Question 1775",
      "topic": "cardiac",
      "question": [
        "Under the 2025 AHA/ACC adult guideline, which category does this office reading fall into?",
        [
          "Stage 2 hypertension range",
          "Stage 1 hypertension range",
          "Elevated blood pressure range",
          "Normal range"
        ],
        0,
        "The systolic value is at least 140 mmHg, so this reading falls in the higher category. One reading alone does not establish the diagnosis."
      ],
      "keyIdea": "The systolic value is at least 140 mmHg, so this reading falls in the higher category. One reading alone does not establish the diagnosis.",
      "keyIdeaAr": "تُصنّف هذه القراءة حسب الفئة الأعلى للمكوّنين. الضغط الانقباضي ١٤٦ يقع في مجال المرحلة الثانية وفق هذا الدليل.",
      "rationales": [
        "The systolic value is at least 140 mmHg, so this reading falls in the higher category. One reading alone does not establish the diagnosis.",
        "The diastolic value fits stage 1, but the higher systolic category takes precedence.",
        "This category requires a systolic value of 120–129 and a diastolic value below 80 mmHg.",
        "Both values would need to be below the normal cutoffs."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 16, Q63",
      "clinicalReferences": [
        {
          "label": "AHA and ACC: 2025 adult blood pressure guideline",
          "url": "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356"
        }
      ],
      "reference": "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356",
      "image": {
        "src": "assets/question-visuals/bp-office-reading.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The display shows 146 mmHg systolic and 86 mmHg diastolic."
      }
    },
    {
      "id": "nf-1776",
      "number": 1776,
      "title": "Question 1776",
      "topic": "leadership",
      "question": [
        "Which Blake–Mouton leadership style corresponds to point X on the grid?",
        [
          "Team leadership",
          "Country-club management",
          "Authority–compliance management",
          "Impoverished management"
        ],
        0,
        "The 9,9 position represents high concern for people and production."
      ],
      "keyIdea": "The 9,9 position represents high concern for people and production.",
      "keyIdeaAr": "يمثل الموقع ٩،٩ اهتمامًا مرتفعًا بالأفراد والإنتاج، وهو نمط قيادة الفريق.",
      "rationales": [
        "The 9,9 position represents high concern for people and production.",
        "This style emphasizes people more than production.",
        "This style emphasizes production more than people.",
        "This style rates low on both axes."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 83, Q383",
      "clinicalReferences": [
        {
          "label": "APA: Blake–Mouton managerial grid",
          "url": "https://dictionary.apa.org/blake-mouton-managerial-grid"
        }
      ],
      "reference": "https://dictionary.apa.org/blake-mouton-managerial-grid",
      "image": {
        "src": "assets/question-visuals/leadership-grid-marker.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "X lies at 9 on the concern-for-production axis and 9 on the concern-for-people axis."
      }
    },
    {
      "id": "nf-1777",
      "number": 1777,
      "title": "Question 1777",
      "topic": "assessment",
      "question": [
        "Which examination sign is demonstrated by this involuntary response?",
        [
          "Brudzinski sign",
          "Kernig sign",
          "Babinski sign",
          "Romberg sign"
        ],
        0,
        "Involuntary hip and knee flexion with passive neck flexion is the Brudzinski response."
      ],
      "keyIdea": "Involuntary hip and knee flexion with passive neck flexion is the Brudzinski response.",
      "keyIdeaAr": "علامة برودزينسكي هي ثني الوركين والركبتين لا إراديًا عند ثني الرقبة سلبيًا.",
      "rationales": [
        "Involuntary hip and knee flexion with passive neck flexion is the Brudzinski response.",
        "Kernig testing looks for pain or resistance during knee extension with the hip flexed.",
        "A Babinski response involves great toe extension after plantar stimulation.",
        "Romberg testing assesses standing balance."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 211, Q970",
      "clinicalReferences": [
        {
          "label": "NHS Education for Scotland: Examination for signs of meningism",
          "url": "https://www.cpdconnect.nhs.scot/media/2792/paeds-emergencies-appendices.pdf"
        }
      ],
      "reference": "https://www.cpdconnect.nhs.scot/media/2792/paeds-emergencies-appendices.pdf",
      "image": {
        "src": "assets/question-visuals/meningeal-flexion-response.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "While the patient lies supine, passive neck flexion triggers involuntary flexion of both hips and knees."
      }
    },
    {
      "id": "nf-1778",
      "number": 1778,
      "title": "Question 1778",
      "topic": "pediatric",
      "question": [
        "Which spinal defect best matches the anatomy shown in the diagram?",
        [
          "Spina bifida occulta",
          "Meningocele",
          "Myelomeningocele",
          "Scoliosis"
        ],
        0,
        "A vertebral gap without a protruding sac is consistent with spina bifida occulta."
      ],
      "keyIdea": "A vertebral gap without a protruding sac is consistent with spina bifida occulta.",
      "keyIdeaAr": "السنسنة المشقوقة الخفية تظهر كفجوة عظمية دون كيس بارز مع بقاء الجلد سليمًا.",
      "rationales": [
        "A vertebral gap without a protruding sac is consistent with spina bifida occulta.",
        "A meningocele involves a protruding sac containing meninges.",
        "A myelomeningocele involves protruding neural tissue and meninges.",
        "Scoliosis describes lateral curvature rather than the posterior bony gap shown here."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, pp. 220–221, Q1005",
      "clinicalReferences": [
        {
          "label": "CDC: About spina bifida",
          "url": "https://www.cdc.gov/spina-bifida/about/index.html"
        }
      ],
      "reference": "https://www.cdc.gov/spina-bifida/about/index.html",
      "image": {
        "src": "assets/question-visuals/spine-closed-bony-gap.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The posterior vertebral elements have a gap. The overlying skin is intact and no sac protrudes through the gap."
      }
    },
    {
      "id": "nf-1779",
      "number": 1779,
      "title": "Question 1779",
      "topic": "pediatric",
      "question": [
        "What abnormal connection does X mark in this infant airway diagram?",
        [
          "A distal tracheoesophageal fistula",
          "An isolated esophageal atresia with no fistula",
          "A proximal tracheoesophageal fistula",
          "A patent ductus arteriosus"
        ],
        0,
        "The illustrated channel joins the trachea to the distal esophagus below the blind upper pouch."
      ],
      "keyIdea": "The illustrated channel joins the trachea to the distal esophagus below the blind upper pouch.",
      "keyIdeaAr": "يشير X إلى ناسور يصل الرغامى بالجزء البعيد من المريء أسفل الجيب العلوي المغلق.",
      "rationales": [
        "The illustrated channel joins the trachea to the distal esophagus below the blind upper pouch.",
        "This would lack the airway-to-esophagus channel at X.",
        "A proximal fistula would connect the upper pouch to the airway.",
        "This is a vascular connection rather than a connection between the airway and esophagus."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 223, Q1016",
      "clinicalReferences": [
        {
          "label": "CDC: Esophageal atresia and tracheoesophageal fistula",
          "url": "https://archive.cdc.gov/www_cdc_gov/ncbddd/birthdefects/surveillancemanual/quick-reference-handbook/oesophageal-atresia-tracheo-fesophageal-fistula.html"
        }
      ],
      "reference": "https://archive.cdc.gov/www_cdc_gov/ncbddd/birthdefects/surveillancemanual/quick-reference-handbook/oesophageal-atresia-tracheo-fesophageal-fistula.html",
      "image": {
        "src": "assets/question-visuals/distal-airway-connection.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The upper esophagus ends blindly. X marks a channel from the trachea to the lower esophagus."
      }
    },
    {
      "id": "nf-1780",
      "number": 1780,
      "title": "Question 1780",
      "topic": "assessment",
      "question": [
        "What finding does the arrow indicate during the forward-bend screen?",
        [
          "Asymmetric rib prominence",
          "Symmetric rib elevation",
          "An exaggerated lumbar curve viewed from the side",
          "Equal shoulder height while upright"
        ],
        0,
        "A rib prominence during forward bending can suggest trunk rotation and warrants assessment rather than establishing a diagnosis by itself."
      ],
      "keyIdea": "A rib prominence during forward bending can suggest trunk rotation and warrants assessment rather than establishing a diagnosis by itself.",
      "keyIdeaAr": "بروز الأضلاع في جهة واحدة عند الانحناء للأمام قد يشير إلى دوران الجذع ويستدعي التقييم.",
      "rationales": [
        "A rib prominence during forward bending can suggest trunk rotation and warrants assessment rather than establishing a diagnosis by itself.",
        "The silhouette shows unequal height on the two sides.",
        "The diagram is a posterior view focused on rib cage asymmetry.",
        "The patient is bending forward, and the arrow points to the rib contour."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 89, item 815",
      "clinicalReferences": [
        {
          "label": "Scoliosis Research Society: Scoliosis",
          "url": "https://etext.srs.org/patients-and-families/conditions-and-treatments/parents/scoliosis"
        }
      ],
      "reference": "https://etext.srs.org/patients-and-families/conditions-and-treatments/parents/scoliosis",
      "image": {
        "src": "assets/question-visuals/forward-bend-rib-asymmetry.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A posterior view during forward bending shows one side of the rib cage standing higher than the other."
      }
    },
    {
      "id": "nf-1781",
      "number": 1781,
      "title": "Question 1781",
      "topic": "pediatric",
      "question": [
        "Which examination maneuver is associated with the reduction shown by the sequence?",
        [
          "Ortolani maneuver",
          "Barlow maneuver",
          "Galeazzi assessment",
          "Trendelenburg assessment"
        ],
        0,
        "Ortolani detects reduction of a displaced femoral head into the acetabulum."
      ],
      "keyIdea": "Ortolani detects reduction of a displaced femoral head into the acetabulum.",
      "keyIdeaAr": "تُظهر مناورة أورتولاني عودة رأس عظم الفخذ المزاح إلى الحُق أثناء فحص المختص.",
      "rationales": [
        "Ortolani detects reduction of a displaced femoral head into the acetabulum.",
        "Barlow assesses instability of a hip that starts reduced, the opposite direction from the illustrated sequence.",
        "Galeazzi compares knee height with the hips and knees flexed.",
        "Trendelenburg assesses pelvic drop during single-leg stance."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 92, item 830",
      "clinicalReferences": [
        {
          "label": "AAP: Evaluation and referral for developmental dysplasia of the hip",
          "url": "https://publications.aap.org/pediatrics/article/138/6/e20163107/52541/Evaluation-and-Referral-for-Developmental"
        }
      ],
      "reference": "https://publications.aap.org/pediatrics/article/138/6/e20163107/52541/Evaluation-and-Referral-for-Developmental",
      "image": {
        "src": "assets/question-visuals/infant-hip-reduction-sequence.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A shows the femoral head outside the socket. B shows it seated in the socket after gentle abduction during a clinician’s exam."
      }
    },
    {
      "id": "nf-1782",
      "number": 1782,
      "title": "Question 1782",
      "topic": "maternity",
      "question": [
        "Which description best fits this newborn stool sequence?",
        [
          "Meconium followed by transitional stool",
          "Transitional stool followed by meconium",
          "Two examples of mature yellow milk stool",
          "Two examples of pale acholic stool"
        ],
        0,
        "The first dark stool is consistent with meconium. Green-brown stool during increasing intake can represent transition."
      ],
      "keyIdea": "The first dark stool is consistent with meconium. Green-brown stool during increasing intake can represent transition.",
      "keyIdeaAr": "يظهر العقي أولًا بلون داكن ثم قد يصبح البراز أخضر أو بنيًا خلال المرحلة الانتقالية مع ازدياد تناول الحليب.",
      "rationales": [
        "The first dark stool is consistent with meconium. Green-brown stool during increasing intake can represent transition.",
        "This reverses the expected chronological sequence.",
        "The swatches show dark and green-brown stool, not mature yellow stool.",
        "Neither swatch is pale, gray-white, or clay colored."
      ],
      "pdfSource": "بدون الأجوبة EMS 1.pdf, p. 133, Q1152",
      "clinicalReferences": [
        {
          "label": "AAP: First office visit, 3–5 days",
          "url": "https://www.aap.org/en/patient-care/newborn-infant-and-early-childhood-nutrition/newborn-and-infant-health-assessment-and-promotion/first-office-visit-3-5-days/"
        }
      ],
      "reference": "https://www.aap.org/en/patient-care/newborn-infant-and-early-childhood-nutrition/newborn-and-infant-health-assessment-and-promotion/first-office-visit-3-5-days/",
      "image": {
        "src": "assets/question-visuals/newborn-stool-swatch-pair.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "A is the first stool after birth and appears near-black. B appears green-brown on day 3 as milk intake increases."
      }
    },
    {
      "id": "nf-1783",
      "number": 1783,
      "title": "Question 1783",
      "topic": "assessment",
      "question": [
        "Which sign is illustrated by the hand response during cuff inflation?",
        [
          "Trousseau sign",
          "Chvostek sign",
          "Brudzinski sign",
          "Babinski sign"
        ],
        0,
        "Cuff-associated carpal spasm is the Trousseau response and can occur with latent tetany."
      ],
      "keyIdea": "Cuff-associated carpal spasm is the Trousseau response and can occur with latent tetany.",
      "keyIdeaAr": "التشنج الرسغي مع نفخ كفة الضغط هو علامة تروسو وقد يظهر مع التكزز الكامن.",
      "rationales": [
        "Cuff-associated carpal spasm is the Trousseau response and can occur with latent tetany.",
        "Chvostek sign is a facial twitch elicited by tapping over the facial nerve.",
        "Brudzinski sign is hip and knee flexion triggered by passive neck flexion.",
        "Babinski sign is a plantar reflex involving extension of the great toe."
      ],
      "pdfSource": "شرح المذكرات بدون الأجوبة.pdf, p. 19, item 80",
      "clinicalReferences": [
        {
          "label": "Merck Manual: Hypocalcemia",
          "url": "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypocalcemia"
        }
      ],
      "reference": "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypocalcemia",
      "image": {
        "src": "assets/question-visuals/cuff-associated-carpal-spasm.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "An upper-arm pressure cuff is inflated and the same hand develops carpal spasm with wrist flexion."
      }
    },
    {
      "id": "nf-1784",
      "number": 1784,
      "title": "Question 1784",
      "topic": "assessment",
      "question": [
        "Which sign is illustrated by the facial response to the tap?",
        [
          "Chvostek sign",
          "Trousseau sign",
          "Kernig sign",
          "Romberg sign"
        ],
        0,
        "Tapping over the facial nerve can produce an ipsilateral facial twitch, the Chvostek response."
      ],
      "keyIdea": "Tapping over the facial nerve can produce an ipsilateral facial twitch, the Chvostek response.",
      "keyIdeaAr": "ترتبط علامة شفوستك بارتعاش عضلات الوجه في جهة الطرق فوق مسار العصب الوجهي.",
      "rationales": [
        "Tapping over the facial nerve can produce an ipsilateral facial twitch, the Chvostek response.",
        "Trousseau sign involves carpal spasm in response to cuff inflation.",
        "Kernig sign is assessed by extending the knee with the hip flexed.",
        "Romberg testing evaluates standing balance."
      ],
      "pdfSource": "شرح المذكرات بدون الأجوبة.pdf, p. 19, item 81",
      "clinicalReferences": [
        {
          "label": "Merck Manual: Hypocalcemia",
          "url": "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypocalcemia"
        }
      ],
      "reference": "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypocalcemia",
      "image": {
        "src": "assets/question-visuals/facial-tap-twitch-response.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The examiner taps just in front of the ear and the facial muscles twitch on that same side."
      }
    },
    {
      "id": "nf-1785",
      "number": 1785,
      "title": "Question 1785",
      "topic": "medical",
      "question": [
        "Which device follows the drainage path marked X?",
        [
          "Percutaneous nephrostomy tube",
          "Indwelling urethral catheter",
          "Suprapubic catheter",
          "Internal ureteral stent"
        ],
        0,
        "A nephrostomy drains urine directly from the kidney into an external bag through a catheter placed through the skin."
      ],
      "keyIdea": "A nephrostomy drains urine directly from the kidney into an external bag through a catheter placed through the skin.",
      "keyIdeaAr": "يُصرّف أنبوب فغر الكلية البول مباشرةً من الكلية إلى كيس خارجي عبر الجلد.",
      "rationales": [
        "A nephrostomy drains urine directly from the kidney into an external bag through a catheter placed through the skin.",
        "A urethral catheter enters the bladder through the urethra and drains urine from the bladder.",
        "A suprapubic catheter enters the bladder through the lower abdominal wall.",
        "An internal ureteral stent keeps the passage from the kidney to the bladder open and typically has no external bag."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, pp. 44–45, Q202–205",
      "clinicalReferences": [
        {
          "label": "University Hospital Southampton: Caring for nephrostomy tubes",
          "url": "https://www.uhs.nhs.uk/Media/UHS-website-2019/Patientinformation/Digestionandurinaryhealth/Caring-for-your-nephrostomy-tubes-1042-PIL.pdf"
        }
      ],
      "reference": "https://www.uhs.nhs.uk/Media/UHS-website-2019/Patientinformation/Digestionandurinaryhealth/Caring-for-your-nephrostomy-tubes-1042-PIL.pdf",
      "image": {
        "src": "assets/question-visuals/kidney-external-drain.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The diagram shows a tube that enters one kidney directly and runs to an external collection bag without passing through the bladder."
      }
    },
    {
      "id": "nf-1786",
      "number": 1786,
      "title": "Question 1786",
      "topic": "fundamentals",
      "question": [
        "Which precaution uses the room airflow pattern shown as an engineering control?",
        [
          "Airborne precautions",
          "Droplet precautions",
          "Contact precautions",
          "Protective environment"
        ],
        0,
        "An airborne infection isolation room uses negative pressure relative to adjacent areas so air moves into the room. This limits movement of potentially infectious air toward the hallway."
      ],
      "keyIdea": "An airborne infection isolation room uses negative pressure relative to adjacent areas so air moves into the room. This limits movement of potentially infectious air toward the hallway.",
      "keyIdeaAr": "يدخل الهواء من الممر إلى غرفة العزل ذات الضغط السلبي. يساعد ذلك في الحد من خروج الهواء الملوث إلى الممر ضمن احتياطات الانتقال عبر الهواء.",
      "rationales": [
        "An airborne infection isolation room uses negative pressure relative to adjacent areas so air moves into the room. This limits movement of potentially infectious air toward the hallway.",
        "Routine droplet precautions do not require a negative-pressure isolation room.",
        "Contact precautions focus on preventing spread through direct contact or contaminated surfaces and equipment.",
        "A protective environment uses positive pressure relative to the corridor to reduce exposure to airborne contaminants entering the room."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 61, Q277–279",
      "clinicalReferences": [
        {
          "label": "CDC: Isolation precautions glossary",
          "url": "https://www.cdc.gov/infection-control/hcp/isolation-precautions/glossary.html"
        }
      ],
      "reference": "https://www.cdc.gov/infection-control/hcp/isolation-precautions/glossary.html",
      "image": {
        "src": "assets/question-visuals/isolation-inward-airflow.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The patient room has lower pressure than the hallway. Arrows point from the hallway under the door and into the patient room."
      }
    },
    {
      "id": "nf-1787",
      "number": 1787,
      "title": "Question 1787",
      "topic": "maternity",
      "question": [
        "What is the 5-minute Apgar score for the newborn whose observations are shown?",
        [
          "9",
          "10",
          "8",
          "7"
        ],
        0,
        "Appearance scores 1 for a pink trunk with blue extremities. Pulse, reflex response, activity, and respiration each score 2. The total is 9."
      ],
      "keyIdea": "Appearance scores 1 for a pink trunk with blue extremities. Pulse, reflex response, activity, and respiration each score 2. The total is 9.",
      "keyIdeaAr": "لون الجذع الوردي مع زرقة الأطراف يعطي نقطة واحدة. النبض والاستجابة للمثير والحركة والتنفس تعطي نقطتين لكل بند، فيكون المجموع تسع نقاط.",
      "rationales": [
        "Appearance scores 1 for a pink trunk with blue extremities. Pulse, reflex response, activity, and respiration each score 2. The total is 9.",
        "A score of 10 would require 2 points for appearance, including pink extremities.",
        "Only appearance loses a point in this panel. The cough with stimulation and strong cry each earn 2 points.",
        "A total of 7 would require three fewer points than the maximum. The pictured observations reduce the score by one point."
      ],
      "pdfSource": "بدون الأجوبة RN. ZAHRA ACTIVITIES.pdf, p. 206, Q953–954",
      "clinicalReferences": [
        {
          "label": "AAP and ACOG: The Apgar score",
          "url": "https://publications.aap.org/pediatrics/article-pdf/136/4/819/1060316/peds_2015-2651.pdf"
        }
      ],
      "reference": "https://publications.aap.org/pediatrics/article-pdf/136/4/819/1060316/peds_2015-2651.pdf",
      "image": {
        "src": "assets/question-visuals/five-minute-newborn-observations.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "At 5 minutes the newborn has a pink trunk with blue hands and feet, a heart rate of 132 beats per minute, a cough with stimulation, active movement, and a strong cry."
      }
    },
    {
      "id": "nf-1788",
      "number": 1788,
      "title": "Question 1788",
      "topic": "respiratory",
      "question": [
        "Which component does X identify on the chest drainage unit?",
        [
          "Water-seal chamber",
          "Collection chamber",
          "Suction-control chamber",
          "Pleural space"
        ],
        0,
        "The water seal acts as a one-way barrier that lets air leave the pleural space and helps prevent air from flowing back toward the patient."
      ],
      "keyIdea": "The water seal acts as a one-way barrier that lets air leave the pleural space and helps prevent air from flowing back toward the patient.",
      "keyIdeaAr": "حجرة الختم المائي تعمل كصمام أحادي الاتجاه يسمح بخروج الهواء ويحد من رجوعه نحو الحيز الجنبي.",
      "rationales": [
        "The water seal acts as a one-way barrier that lets air leave the pleural space and helps prevent air from flowing back toward the patient.",
        "The collection chamber receives drainage from the patient and is the first chamber shown.",
        "The suction-control chamber is the third chamber shown. It regulates applied suction when used.",
        "The pleural space lies inside the chest. X is a component of the external drainage system."
      ],
      "pdfSource": "Chest tube SNLE .pdf, p. 2",
      "clinicalReferences": [
        {
          "label": "Open RN: Manage chest tube drainage systems",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK594490/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK594490/",
      "image": {
        "src": "assets/question-visuals/chest-drain-middle-chamber.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "X points to the fluid-filled middle chamber, between the collection chamber and suction control. The line from the collection chamber ends below the water level in the chamber marked X."
      }
    },
    {
      "id": "nf-1789",
      "number": 1789,
      "title": "Question 1789",
      "topic": "pharmacology",
      "question": [
        "Which intramuscular injection site is identified by the marked lateral hip landmarks?",
        [
          "Ventrogluteal site",
          "Dorsogluteal site",
          "Vastus lateralis site",
          "Deltoid site"
        ],
        0,
        "The marked region lies over the lateral gluteal muscles and is located using the greater trochanter, anterior superior iliac spine, and iliac crest."
      ],
      "keyIdea": "The marked region lies over the lateral gluteal muscles and is located using the greater trochanter, anterior superior iliac spine, and iliac crest.",
      "keyIdeaAr": "تقع المنطقة البطنية الألوية على الجانب الوحشي للورك، وتُحدّد بالمدور الكبير والشوكة الحرقفية الأمامية العلوية والعرف الحرقفي.",
      "rationales": [
        "The marked region lies over the lateral gluteal muscles and is located using the greater trochanter, anterior superior iliac spine, and iliac crest.",
        "The dorsogluteal site is in the posterior buttock, whereas the pictured landmarks define a lateral hip site.",
        "The vastus lateralis site is on the anterolateral thigh below the region marked here.",
        "The deltoid site is in the upper arm and is identified using shoulder landmarks."
      ],
      "pdfSource": "Medication administration SNLE.pdf, pp. 12–13",
      "clinicalReferences": [
        {
          "label": "OpenStax: Drug administration routes",
          "url": "https://openstax.org/books/pharmacology/pages/2-3-drug-administration-routes-preparation-and-administration"
        }
      ],
      "reference": "https://openstax.org/books/pharmacology/pages/2-3-drug-administration-routes-preparation-and-administration",
      "image": {
        "src": "assets/question-visuals/lateral-hip-landmarks.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "X lies within a triangle on the lateral hip. The diagram labels the anterior superior iliac spine, iliac crest, and greater trochanter around it."
      }
    },
    {
      "id": "nf-1790",
      "number": 1790,
      "title": "Question 1790",
      "topic": "fundamentals",
      "question": [
        "Which position is illustrated by the placement of the patient’s legs and trunk?",
        [
          "Left Sims position",
          "Supine position",
          "Prone position",
          "Lithotomy position"
        ],
        0,
        "Left Sims positions the patient on the left side with the upper leg flexed forward over the lower leg and the trunk partly turned forward."
      ],
      "keyIdea": "Left Sims positions the patient on the left side with the upper leg flexed forward over the lower leg and the trunk partly turned forward.",
      "keyIdeaAr": "في وضعية سيمز اليسرى يستلقي المريض على جانبه الأيسر ويثني الورك والركبة اليمنى للأمام فوق الساق السفلى مع دوران الجذع قليلًا للأمام.",
      "rationales": [
        "Left Sims positions the patient on the left side with the upper leg flexed forward over the lower leg and the trunk partly turned forward.",
        "A supine patient lies flat on the back with the face upward.",
        "A prone patient lies face down rather than resting primarily on one side with the upper leg advanced.",
        "Lithotomy positions the patient on the back with both hips and knees flexed and the legs supported apart."
      ],
      "pdfSource": "Patient position SNLE 1.pdf, pp. 7–8; Positioning,SNLE_KSA (2).pdf, p. 10",
      "clinicalReferences": [
        {
          "label": "Open RN: Administration of enteral medications",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK593215/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK593215/",
      "image": {
        "src": "assets/question-visuals/side-lying-upper-leg-forward.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The patient rests on the left side with the trunk partly turned toward the bed. The upper right hip and knee are flexed forward over the more extended left leg."
      }
    },
    {
      "id": "nf-1791",
      "number": 1791,
      "title": "Question 1791",
      "topic": "pharmacology",
      "question": [
        "The nurse gently draws the lower eyelid down before giving prescribed eye drops. Which structure is marked X?",
        [
          "Lower conjunctival sac",
          "Cornea",
          "Lower punctum",
          "Lower eyelash margin"
        ],
        0,
        "Drawing down the lower lid exposes the lower conjunctival sac, where routine prescribed eye drops are instilled without touching the dropper tip to the eye or lid."
      ],
      "keyIdea": "Drawing down the lower lid exposes the lower conjunctival sac, where routine prescribed eye drops are instilled without touching the dropper tip to the eye or lid.",
      "keyIdeaAr": "يُكشف كيس الملتحمة السفلي بسحب الجفن السفلي برفق. توضع القطرات في هذا الجيب مع تجنب ملامسة طرف القطارة للعين أو الجفن.",
      "rationales": [
        "Drawing down the lower lid exposes the lower conjunctival sac, where routine prescribed eye drops are instilled without touching the dropper tip to the eye or lid.",
        "The cornea is the clear central surface over the iris and pupil. X points into the pocket below it.",
        "The lower punctum is a small tear drainage opening near the inner corner of the eyelid.",
        "The eyelashes are on the lid edge. X points inside the pocket behind that edge."
      ],
      "pdfSource": "Medication administration SNLE.pdf, p. 22",
      "clinicalReferences": [
        {
          "label": "Open RN: Administration of medications via other routes",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK596720/"
        }
      ],
      "reference": "https://www.ncbi.nlm.nih.gov/books/NBK596720/",
      "image": {
        "src": "assets/question-visuals/eye-lower-lid-pocket.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The eye is open and the lower eyelid is drawn downward. X points into the pocket between the inner lower lid and the eye below the iris."
      }
    },
    {
      "id": "nf-1792",
      "number": 1792,
      "title": "Question 1792",
      "topic": "pharmacology",
      "question": [
        "Which panel shows the direction of pinna traction for prescribed ear drops in a 2-year-old child?",
        [
          "Panel B only",
          "Panel A only",
          "Both panels",
          "Neither panel"
        ],
        0,
        "For a child younger than 3 years, the pinna is drawn gently down and back to help open the ear canal."
      ],
      "keyIdea": "For a child younger than 3 years, the pinna is drawn gently down and back to help open the ear canal.",
      "keyIdeaAr": "عند إعطاء قطرات الأذن لطفل عمره أقل من ثلاث سنوات، يُسحب صيوان الأذن برفق إلى الأسفل والخلف. عند البالغ يُسحب إلى الأعلى والخلف.",
      "rationales": [
        "For a child younger than 3 years, the pinna is drawn gently down and back to help open the ear canal.",
        "The upward and backward pull is used for adults. The pictured patient in the question is 2 years old.",
        "Both panels show a backward pull, but the vertical direction differs by age.",
        "Panel B shows the downward and backward direction used in children under 3."
      ],
      "pdfSource": "Medication administration SNLE.pdf, p. 23",
      "clinicalReferences": [
        {
          "label": "MedlinePlus: How to use ear drops",
          "url": "https://medlineplus.gov/druginfo/meds/a601169.html"
        }
      ],
      "reference": "https://medlineplus.gov/druginfo/meds/a601169.html",
      "image": {
        "src": "assets/question-visuals/ear-pinna-traction-pair.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "Both faces point left. Panel A shows a pull upward and backward. Panel B shows a pull downward and backward."
      }
    },
    {
      "id": "nf-1793",
      "number": 1793,
      "title": "Question 1793",
      "topic": "respiratory",
      "question": [
        "Which structure is marked X on the chest cross-section?",
        [
          "Visceral pleura",
          "Parietal pleura",
          "Pleural space",
          "Lung parenchyma"
        ],
        0,
        "The visceral pleura covers the lung. X is the membrane directly adjacent to lung tissue."
      ],
      "keyIdea": "The visceral pleura covers the lung. X is the membrane directly adjacent to lung tissue.",
      "keyIdeaAr": "يغطي غشاء الجنب الحشوي سطح الرئة، بينما يبطن غشاء الجنب الجداري جدار الصدر. يقع الحيز الجنبي بين الطبقتين.",
      "rationales": [
        "The visceral pleura covers the lung. X is the membrane directly adjacent to lung tissue.",
        "The parietal pleura lines the inside of the chest wall on the other side of the pleural space.",
        "The pleural space is the potential space between the two pleural layers. X points to a layer bordering it.",
        "Lung parenchyma is the tissue beneath the membrane marked X."
      ],
      "pdfSource": "Chest tube SNLE .pdf, p. 1",
      "clinicalReferences": [
        {
          "label": "OpenStax: The lungs and pleura",
          "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-2-the-lungs"
        }
      ],
      "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-2-the-lungs",
      "image": {
        "src": "assets/question-visuals/pleural-layer-cross-section.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "From left to right, the diagram shows chest wall, a thin lining, the pleural space, a second thin layer marked X, and lung tissue. X lies directly against the lung surface."
      }
    },
    {
      "id": "nf-1794",
      "number": 1794,
      "title": "Question 1794",
      "topic": "medical",
      "question": [
        "Which pattern is more characteristic of untreated ulcerative colitis?",
        [
          "Panel A",
          "Panel B",
          "Both panels equally",
          "Neither panel"
        ],
        0,
        "Untreated ulcerative colitis typically begins in the rectum and extends proximally through the colon in a continuous pattern."
      ],
      "keyIdea": "Untreated ulcerative colitis typically begins in the rectum and extends proximally through the colon in a continuous pattern.",
      "keyIdeaAr": "يبدأ التهاب القولون التقرحي غير المعالج عادةً من المستقيم ويمتد بصورة متصلة نحو أجزاء أعلى من القولون. أما المناطق الملتهبة المتقطعة فتُشاهد أكثر في داء كرون.",
      "rationales": [
        "Untreated ulcerative colitis typically begins in the rectum and extends proximally through the colon in a continuous pattern.",
        "Separated inflamed areas with intervening unaffected bowel are skip lesions, a pattern more characteristic of Crohn disease.",
        "The continuous rectum-first pattern in A is more characteristic of untreated ulcerative colitis than the discontinuous pattern in B.",
        "Panel A depicts a classic distribution of untreated ulcerative colitis."
      ],
      "pdfSource": "NCLEX Flash Notes by NURSING.com.pdf, pp. 31, 33",
      "clinicalReferences": [
        {
          "label": "Merck Manual: Differentiating Crohn disease and ulcerative colitis",
          "url": "https://www.merckmanuals.com/professional/multimedia/table/differentiating-crohn-disease-and-ulcerative-colitis"
        }
      ],
      "reference": "https://www.merckmanuals.com/professional/multimedia/table/differentiating-crohn-disease-and-ulcerative-colitis",
      "image": {
        "src": "assets/question-visuals/colon-inflammation-patterns.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "In A, inflammation is continuous from the rectum into the colon. In B, separate inflamed segments are separated by unaffected bowel, with the rectum spared."
      }
    },
    {
      "id": "nf-1795",
      "number": 1795,
      "title": "Question 1795",
      "topic": "medical",
      "question": [
        "What type of hemodialysis access is marked X?",
        [
          "Arteriovenous fistula",
          "Arteriovenous graft",
          "Tunneled central venous catheter",
          "Peritoneal dialysis catheter"
        ],
        0,
        "A surgically created AV fistula directly connects a native artery to a native vein, increasing blood flow through the vein for hemodialysis access."
      ],
      "keyIdea": "A surgically created AV fistula directly connects a native artery to a native vein, increasing blood flow through the vein for hemodialysis access.",
      "keyIdeaAr": "يصل الناسور الشرياني الوريدي شريانًا بوريد من أوعية المريض مباشرةً، مما يزيد تدفق الدم عبر الوريد لاستخدامه في غسيل الكلى الدموي.",
      "rationales": [
        "A surgically created AV fistula directly connects a native artery to a native vein, increasing blood flow through the vein for hemodialysis access.",
        "An AV graft connects the artery and vein using an intervening artificial conduit.",
        "A tunneled dialysis catheter enters a central vein and does not form an artery-to-vein connection in the forearm.",
        "This catheter enters the abdominal cavity and does not connect blood vessels."
      ],
      "pdfSource": "NCLEX Flash Notes by NURSING.com.pdf, p. 41",
      "clinicalReferences": [
        {
          "label": "NIDDK: Hemodialysis and vascular access",
          "url": "https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/hemodialysis"
        }
      ],
      "reference": "https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/hemodialysis",
      "image": {
        "src": "assets/question-visuals/forearm-native-vessel-connection.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "An artery and a vein in the forearm are connected directly at X. Both are the patient’s own vessels, with no separate graft segment."
      }
    },
    {
      "id": "nf-1796",
      "number": 1796,
      "title": "Question 1796",
      "topic": "medical",
      "question": [
        "Which treatment and phase does this setup show?",
        [
          "Peritoneal dialysis fill phase",
          "Peritoneal dialysis dwell phase",
          "Peritoneal dialysis drain phase",
          "Hemodialysis treatment"
        ],
        0,
        "During the fill phase, fresh dialysis solution enters the peritoneal cavity through the abdominal catheter."
      ],
      "keyIdea": "During the fill phase, fresh dialysis solution enters the peritoneal cavity through the abdominal catheter.",
      "keyIdeaAr": "في مرحلة الملء من الغسيل البريتوني يدخل محلول الغسيل إلى التجويف البريتوني عبر القسطرة. يبقى المحلول خلال مرحلة المكوث ثم يخرج في مرحلة التصريف.",
      "rationales": [
        "During the fill phase, fresh dialysis solution enters the peritoneal cavity through the abdominal catheter.",
        "During the dwell phase, the solution remains in the abdomen. The arrow in this diagram shows fresh solution flowing into the abdomen.",
        "During draining, used solution flows out of the abdomen into a drainage bag, the opposite direction to the arrow.",
        "Hemodialysis circulates the patient’s blood through an external dialyzer using vascular access."
      ],
      "pdfSource": "NCLEX Flash Notes by NURSING.com.pdf, p. 42",
      "clinicalReferences": [
        {
          "label": "NIDDK: Peritoneal dialysis",
          "url": "https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/peritoneal-dialysis"
        }
      ],
      "reference": "https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/peritoneal-dialysis",
      "image": {
        "src": "assets/question-visuals/dialysate-abdominal-catheter.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "Fresh dialysis solution flows from a bag through a catheter into the abdominal cavity. The arrow points toward the patient."
      }
    },
    {
      "id": "nf-1797",
      "number": 1797,
      "title": "Question 1797",
      "topic": "assessment",
      "question": [
        "Which burn depth is represented by the shaded injury in this skin cross-section?",
        [
          "Full-thickness burn",
          "Superficial burn",
          "Superficial partial-thickness burn",
          "Deep partial-thickness burn"
        ],
        0,
        "The injury destroys the epidermis and the full depth of the dermis. Extension into subcutaneous tissue is unnecessary for this classification."
      ],
      "keyIdea": "The injury destroys the epidermis and the full depth of the dermis. Extension into subcutaneous tissue is unnecessary for this classification.",
      "keyIdeaAr": "يصيب الحرق كامل السماكة البشرة وكامل الأدمة. قد يصل إلى الأنسجة الأعمق، لكن وصوله إليها ليس شرطًا لهذا التصنيف.",
      "rationales": [
        "The injury destroys the epidermis and the full depth of the dermis. Extension into subcutaneous tissue is unnecessary for this classification.",
        "A superficial burn involves the epidermis only.",
        "A superficial partial-thickness burn involves the epidermis and upper dermis while sparing deeper dermis.",
        "A deep partial-thickness burn reaches deep dermis but leaves some dermis intact."
      ],
      "pdfSource": "NCLEX Flash Notes by NURSING.com.pdf, p. 55",
      "clinicalReferences": [
        {
          "label": "American Burn Association: Burn depth and referral guidance",
          "url": "https://www.ameriburn.org/burn-care-team/resources/guidelines-for-burn-patient-referral"
        }
      ],
      "reference": "https://www.ameriburn.org/burn-care-team/resources/guidelines-for-burn-patient-referral",
      "image": {
        "src": "assets/question-visuals/burn-skin-layer-depth.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The shaded injury crosses the epidermis and extends through the entire dermis. It stops at the top of the subcutaneous fat layer."
      }
    },
    {
      "id": "nf-1798",
      "number": 1798,
      "title": "Question 1798",
      "topic": "medical",
      "question": [
        "Which fracture classification is demonstrated by the connection shown in the cross-section?",
        [
          "Open fracture",
          "Closed fracture",
          "Joint dislocation",
          "Soft-tissue contusion without fracture"
        ],
        0,
        "The wound communicates with the fracture. The injury is open even when no bone is visible at the skin surface."
      ],
      "keyIdea": "The wound communicates with the fracture. The injury is open even when no bone is visible at the skin surface.",
      "keyIdeaAr": "يُعد الكسر مفتوحًا عند وجود جرح يتصل بموضع الكسر، حتى لو لم يظهر العظم خارج الجلد.",
      "rationales": [
        "The wound communicates with the fracture. The injury is open even when no bone is visible at the skin surface.",
        "In a closed fracture there is no wound communicating with the fracture site.",
        "A dislocation involves loss of alignment between joint surfaces. This figure shows a break in the shaft of a bone.",
        "A contusion alone would lack the illustrated break in the bone and its connection to the wound."
      ],
      "pdfSource": "NCLEX Flash Notes by NURSING.com.pdf, p. 73",
      "clinicalReferences": [
        {
          "label": "AAOS OrthoInfo: Open fractures",
          "url": "https://www.orthoinfo.org/diseases--conditions/broken-bones/open-fractures/"
        }
      ],
      "reference": "https://www.orthoinfo.org/diseases--conditions/broken-bones/open-fractures/",
      "image": {
        "src": "assets/question-visuals/fracture-communicating-wound.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The sketch shows a broken lower-leg bone beneath the skin. A wound channel runs from a break in the skin to the fracture, while the bone fragments stay below the skin surface."
      }
    },
    {
      "id": "nf-1799",
      "number": 1799,
      "title": "Question 1799",
      "topic": "assessment",
      "question": [
        "Which finding can the nurse document from the static pupil comparison shown?",
        [
          "Anisocoria",
          "Bilateral miosis",
          "Bilateral mydriasis",
          "Absent pupillary light reflexes"
        ],
        0,
        "Anisocoria describes unequal pupil diameters. The image shows a size difference but does not establish its cause or the pupils’ response to light."
      ],
      "keyIdea": "Anisocoria describes unequal pupil diameters. The image shows a size difference but does not establish its cause or the pupils’ response to light.",
      "keyIdeaAr": "يعني تفاوت الحدقتين اختلاف قطر الحدقة بين العينين. لا تكفي الصورة الثابتة لتحديد السبب أو تقييم الاستجابة للضوء.",
      "rationales": [
        "Anisocoria describes unequal pupil diameters. The image shows a size difference but does not establish its cause or the pupils’ response to light.",
        "Bilateral miosis describes small pupils on both sides. The illustration shows a clear difference between the two pupils.",
        "Bilateral mydriasis describes dilation of both pupils. Only one pupil is clearly larger in the illustration.",
        "A static image cannot establish whether either pupil constricts when illuminated."
      ],
      "pdfSource": "NCLEX Flash Notes by NURSING.com.pdf, pp. 84–85",
      "clinicalReferences": [
        {
          "label": "Merck Manual: Anisocoria",
          "url": "https://www.merckmanuals.com/professional/eye-disorders/symptoms-of-ophthalmologic-disorders/anisocoria"
        }
      ],
      "reference": "https://www.merckmanuals.com/professional/eye-disorders/symptoms-of-ophthalmologic-disorders/anisocoria",
      "image": {
        "src": "assets/question-visuals/pupil-size-comparison.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "In the same room lighting, the left pupil is visibly larger than the right. The illustration does not show a light stimulus or a change over time."
      }
    },
    {
      "id": "nf-1800",
      "number": 1800,
      "title": "Question 1800",
      "topic": "pediatric",
      "question": [
        "Which structure is indicated by X in the overhead view of the newborn skull?",
        [
          "Anterior fontanelle",
          "Posterior fontanelle",
          "Sagittal suture",
          "Lambdoid suture"
        ],
        0,
        "The anterior fontanelle is the diamond-shaped junction of the two frontal bones and the two parietal bones."
      ],
      "keyIdea": "The anterior fontanelle is the diamond-shaped junction of the two frontal bones and the two parietal bones.",
      "keyIdeaAr": "اليافوخ الأمامي فجوة على شكل معين عند التقاء عظمتَي الجبهة وعظمتَي الجداري. اليافوخ الخلفي أصغر ويقع قرب مؤخرة الرأس.",
      "rationales": [
        "The anterior fontanelle is the diamond-shaped junction of the two frontal bones and the two parietal bones.",
        "The posterior fontanelle is the smaller opening near the back of the head, typically triangular.",
        "The sagittal suture runs along the midline between the parietal bones. X points to the wider opening at a suture junction.",
        "The lambdoid suture joins the parietal bones to the occipital bone at the back of the skull."
      ],
      "pdfSource": "NCLEX Flash Notes by NURSING.com.pdf, p. 111",
      "clinicalReferences": [
        {
          "label": "Stanford Medicine Children’s Health: Anatomy of a newborn skull",
          "url": "https://www.stanfordchildrens.org/en/topic/default?id=anatomy-of-a-newborn-babys-skull-90-P01840"
        }
      ],
      "reference": "https://www.stanfordchildrens.org/en/topic/default?id=anatomy-of-a-newborn-babys-skull-90-P01840",
      "image": {
        "src": "assets/question-visuals/newborn-skull-fontanelle.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "X points to a diamond-shaped gap near the forehead where four skull bones meet. A smaller triangular gap lies nearer the back of the head."
      }
    },
    {
      "id": "nf-1801",
      "number": 1801,
      "title": "Question 1801",
      "topic": "pediatric",
      "question": [
        "Which anatomical finding is shown by these two views of a newborn?",
        [
          "Cleft lip with cleft palate",
          "Isolated cleft lip",
          "Isolated cleft palate",
          "Bifid uvula alone"
        ],
        0,
        "The upper lip has an opening, and the palate also has an opening. Either can occur separately, but both structures are involved here."
      ],
      "keyIdea": "The upper lip has an opening, and the palate also has an opening. Either can occur separately, but both structures are involved here.",
      "keyIdeaAr": "تُظهر الصورتان فتحة في الشفة العليا وفتحة في سقف الفم، ولذلك توجد شفة مشقوقة مع شق في الحنك.",
      "rationales": [
        "The upper lip has an opening, and the palate also has an opening. Either can occur separately, but both structures are involved here.",
        "An isolated cleft lip would explain the lip gap but would leave the palate intact.",
        "An isolated cleft palate would explain the opening in the roof of the mouth but would leave the lip intact.",
        "A bifid uvula is a split uvula. The two views show wider defects of the upper lip and palate."
      ],
      "pdfSource": "Pediatric 2.pdf, pp. 2–3",
      "clinicalReferences": [
        {
          "label": "CDC: Cleft lip and cleft palate",
          "url": "https://www.cdc.gov/birth-defects/about/cleft-lip-cleft-palate.html"
        }
      ],
      "reference": "https://www.cdc.gov/birth-defects/about/cleft-lip-cleft-palate.html",
      "image": {
        "src": "assets/question-visuals/newborn-lip-and-palate-views.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "In the front view, the arrow points to a gap in one side of the upper lip. In the mouth view, the arrow points to a separate view of an opening in the roof of the mouth."
      }
    },
    {
      "id": "nf-1802",
      "number": 1802,
      "title": "Question 1802",
      "topic": "pediatric",
      "question": [
        "Which mechanism best explains the poorly expanded alveoli in the preterm newborn illustration?",
        [
          "Low surfactant raises alveolar surface tension",
          "Low surfactant lowers alveolar surface tension",
          "Upper airway obstruction from a blocked trachea",
          "Air accumulation in the pleural space"
        ],
        0,
        "In a preterm infant, insufficient surfactant increases alveolar surface tension, making alveoli more likely to collapse at end expiration."
      ],
      "keyIdea": "In a preterm infant, insufficient surfactant increases alveolar surface tension, making alveoli more likely to collapse at end expiration.",
      "keyIdeaAr": "نقص المادة الخافضة للتوتر السطحي عند الخديج يزيد التوتر السطحي داخل الحويصلات الهوائية، فيجعلها أكثر عرضة للانخماص في نهاية الزفير.",
      "rationales": [
        "In a preterm infant, insufficient surfactant increases alveolar surface tension, making alveoli more likely to collapse at end expiration.",
        "This reverses the mechanism. Surfactant lowers surface tension, so too little surfactant allows tension to rise.",
        "The diagram shows open conducting airways. The depicted change is at the alveoli.",
        "Pleural air can compress the lung, but the diagram shows a comparison of alveolar expansion and does not depict pleural air."
      ],
      "pdfSource": "Pediatric 2.pdf, p. 7",
      "clinicalReferences": [
        {
          "label": "NHLBI: Newborn respiratory distress syndrome",
          "url": "https://www.nhlbi.nih.gov/health/respiratory-distress-syndrome"
        }
      ],
      "reference": "https://www.nhlbi.nih.gov/health/respiratory-distress-syndrome",
      "image": {
        "src": "assets/question-visuals/preterm-alveolar-expansion.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The diagram compares open alveoli with flattened, poorly expanded alveoli at the end of expiration. The larger airways are shown as open in both panels."
      }
    },
    {
      "id": "nf-1803",
      "number": 1803,
      "title": "Question 1803",
      "topic": "pediatric",
      "question": [
        "Which newborn scalp finding is most consistent with the layer and boundary shown?",
        [
          "Cephalohematoma",
          "Caput succedaneum",
          "Subgaleal hemorrhage",
          "Cranial molding"
        ],
        0,
        "A cephalohematoma is a subperiosteal blood collection. It is bounded by the sutures of the involved skull bone."
      ],
      "keyIdea": "A cephalohematoma is a subperiosteal blood collection. It is bounded by the sutures of the involved skull bone.",
      "keyIdeaAr": "الورم الدموي الرأسي تجمع دم تحت السمحاق فوق عظم من عظام الجمجمة، تحدّه الدروز المحيطة بذلك العظم.",
      "rationales": [
        "A cephalohematoma is a subperiosteal blood collection. It is bounded by the sutures of the involved skull bone.",
        "Caput is superficial scalp edema and can extend across sutures. The pictured collection is beneath the periosteum.",
        "Subgaleal blood collects in a different tissue plane and can spread across sutures.",
        "Molding changes the shape of the head as skull bones overlap. The illustration shows a localized fluid collection over a bone."
      ],
      "pdfSource": "Pediatric 2.pdf, p. 18",
      "clinicalReferences": [
        {
          "label": "Stanford Newborn Nursery: Head examination",
          "url": "https://med.stanford.edu/newborns/professional-education/photo-gallery/head.html"
        }
      ],
      "reference": "https://med.stanford.edu/newborns/professional-education/photo-gallery/head.html",
      "image": {
        "src": "assets/question-visuals/newborn-scalp-collection-layers.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The collection lies between a skull bone and its periosteum on one side. It stops at the cranial suture."
      }
    },
    {
      "id": "nf-1804",
      "number": 1804,
      "title": "Question 1804",
      "topic": "pediatric",
      "question": [
        "Which congenital heart defect is represented by the four structural changes in the diagram?",
        [
          "Tetralogy of Fallot",
          "Isolated ventricular septal defect",
          "Patent ductus arteriosus",
          "Transposition of the great arteries"
        ],
        0,
        "Tetralogy of Fallot combines right ventricular outflow obstruction, right ventricular hypertrophy, an overriding aorta, and a ventricular septal defect."
      ],
      "keyIdea": "Tetralogy of Fallot combines right ventricular outflow obstruction, right ventricular hypertrophy, an overriding aorta, and a ventricular septal defect.",
      "keyIdeaAr": "تجمع رباعية فالو بين تضيق مخرج البطين الأيمن وتضخمه وتراكب الشريان الأبهر فوق الحاجز ووجود عيب في الحاجز بين البطينين.",
      "rationales": [
        "Tetralogy of Fallot combines right ventricular outflow obstruction, right ventricular hypertrophy, an overriding aorta, and a ventricular septal defect.",
        "An isolated septal defect explains the ventricular gap alone. The figure shows three associated abnormalities.",
        "Patent ductus arteriosus is a persistent vessel between the aorta and pulmonary artery. It does not account for the four changes shown.",
        "Transposition is defined by the aorta arising from the right ventricle and the pulmonary artery from the left ventricle. The illustrated combination matches a different defect."
      ],
      "pdfSource": "Pediatric 2.pdf, p. 22",
      "clinicalReferences": [
        {
          "label": "CDC: Tetralogy of Fallot",
          "url": "https://www.cdc.gov/heart-defects/about/tetralogy-of-fallot.html"
        }
      ],
      "reference": "https://www.cdc.gov/heart-defects/about/tetralogy-of-fallot.html",
      "image": {
        "src": "assets/question-visuals/four-defect-heart-schematic.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The diagram marks a narrowed right ventricular outflow toward the pulmonary artery, a thickened right ventricular wall, an aorta positioned over the septum, and a gap in the ventricular septum."
      }
    },
    {
      "id": "nf-1805",
      "number": 1805,
      "title": "Question 1805",
      "topic": "pediatric",
      "question": [
        "What is the purpose of the item marked X during overhead phototherapy for neonatal jaundice?",
        [
          "Shield the eyes from the treatment light",
          "Block phototherapy from reaching all exposed skin",
          "Replace follow-up bilirubin measurements",
          "Keep the infant’s temperature in range without checks"
        ],
        0,
        "Properly fitted eye protection shields the infant’s eyes during overhead phototherapy. Routine eye care is also needed during treatment."
      ],
      "keyIdea": "Properly fitted eye protection shields the infant’s eyes during overhead phototherapy. Routine eye care is also needed during treatment.",
      "keyIdeaAr": "يُستخدم غطاء العينين لحمايتهما من ضوء العلاج الضوئي العلوي، مع تقديم العناية المعتادة للعينين أثناء العلاج.",
      "rationales": [
        "Properly fitted eye protection shields the infant’s eyes during overhead phototherapy. Routine eye care is also needed during treatment.",
        "Phototherapy needs light to reach the skin. The cover is intended for the eyes.",
        "Eye protection is a safety measure and does not indicate how bilirubin is changing.",
        "The cover protects the eyes. Temperature monitoring is a separate aspect of phototherapy care."
      ],
      "pdfSource": "Pediatric 2.pdf, pp. 9–10",
      "clinicalReferences": [
        {
          "label": "NICE: Jaundice in newborn babies under 28 days",
          "url": "https://www.nice.org.uk/guidance/CG98/chapter/recommendations"
        }
      ],
      "reference": "https://www.nice.org.uk/guidance/CG98/chapter/recommendations",
      "image": {
        "src": "assets/question-visuals/newborn-phototherapy-eye-cover.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The figure shows a newborn under an overhead phototherapy lamp. The arrow at X points to an opaque cover worn over the eyes."
      }
    },
    {
      "id": "nf-1806",
      "number": 1806,
      "title": "Question 1806",
      "topic": "pediatric",
      "question": [
        "How can the red cells shown in panel B contribute to a vaso-occlusive episode?",
        [
          "They become less flexible and can obstruct small vessels",
          "They become more flexible and pass through small vessels more readily",
          "They produce additional platelets inside the vessels",
          "They enlarge the vessel opening and increase downstream blood flow"
        ],
        0,
        "Sickled cells can become rigid and sticky. This impedes passage through small vessels and can reduce tissue perfusion."
      ],
      "keyIdea": "Sickled cells can become rigid and sticky. This impedes passage through small vessels and can reduce tissue perfusion.",
      "keyIdeaAr": "تفقد الكريات الحمراء المنجلية جزءًا من مرونتها وقد تلتصق داخل الأوعية الصغيرة وتعيق تدفق الدم إلى الأنسجة.",
      "rationales": [
        "Sickled cells can become rigid and sticky. This impedes passage through small vessels and can reduce tissue perfusion.",
        "Sickling reduces cell flexibility, which makes passage through small vessels harder.",
        "Platelets come from megakaryocytes. A change in red cell shape does not produce platelets.",
        "The sickled cells can impair downstream blood flow by obstructing small vessels."
      ],
      "pdfSource": "Pediatric 2.pdf, p. 12",
      "clinicalReferences": [
        {
          "label": "CDC: About sickle cell disease",
          "url": "https://www.cdc.gov/sickle-cell/about/index.html"
        }
      ],
      "reference": "https://www.cdc.gov/sickle-cell/about/index.html",
      "image": {
        "src": "assets/question-visuals/red-cell-shapes-comparison.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "Panel A shows round red cells with pale centers. Panel B shows elongated red cells with a curved crescent shape and pointed ends."
      }
    },
    {
      "id": "nf-1807",
      "number": 1807,
      "title": "Question 1807",
      "topic": "assessment",
      "question": [
        "Which structure is marked X during the oral examination?",
        [
          "Palatine tonsil",
          "Uvula",
          "Pharyngeal tonsil",
          "Lingual tonsil"
        ],
        0,
        "The palatine tonsils are paired lymphoid structures on the lateral sides of the oropharynx and can be seen during an oral examination."
      ],
      "keyIdea": "The palatine tonsils are paired lymphoid structures on the lateral sides of the oropharynx and can be seen during an oral examination.",
      "keyIdeaAr": "اللوزتان الحنكيتان نسيج لمفاوي مزدوج على جانبي البلعوم الفموي. تتدلى اللهاة في الخط الأوسط بينهما.",
      "rationales": [
        "The palatine tonsils are paired lymphoid structures on the lateral sides of the oropharynx and can be seen during an oral examination.",
        "The uvula hangs from the soft palate in the midline, away from the arrow.",
        "The pharyngeal tonsil, or adenoid, is in the nasopharynx above the soft palate.",
        "Lingual tonsillar tissue is at the base of the tongue rather than on the lateral wall indicated by X."
      ],
      "pdfSource": "Pediatric 2.pdf, p. 25",
      "clinicalReferences": [
        {
          "label": "OpenStax: Anatomy of the lymphatic and immune systems",
          "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems"
        }
      ],
      "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems",
      "image": {
        "src": "assets/question-visuals/oral-exam-palatine-tonsils.webp",
        "width": 960,
        "height": 510,
        "alt": "Clinical image for this question",
        "description": "The arrow points to one of the paired rounded tissues on the sides of the oropharynx. The uvula hangs in the midline between them."
      }
    }
  ];
  if(typeof module!=='undefined'&&module.exports)module.exports=items;
  else globalThis.nursingImportedBank=(globalThis.nursingImportedBank||[]).concat(items);
})();
