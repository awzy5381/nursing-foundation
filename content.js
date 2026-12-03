'use strict';
// Original beginner-level explanations. References are reading links, not reproduced textbook text.
const sources={fastingConsensus:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13161736/",recordAccuracy:"https://www.ncbi.nlm.nih.gov/books/NBK610828/",incidentLearning:"https://www.ahrq.gov/patient-safety/settings/hospital/candor/modules/checklist4.html",fatigueSafety:"https://www.cdc.gov/niosh/bulletin/2020/fatigue-crisis.html",reflectiveLearning:"https://www.nmc.org.uk/revalidation/requirements/written-reflective-accounts/",handoverActions:"https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/ipass.html",studentLearning:"https://www.nmc.org.uk/supporting-information-on-standards-for-student-supervision-and-assessment/student-empowerment/what-to-expect/a-safe-and-effective-learning-experience/",childPharmacy:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6027974/",mealSkills:"https://www.ncbi.nlm.nih.gov/sites/books/NBK599385/",familySafeguard:"https://www.ncbi.nlm.nih.gov/books/NBK574946/",sleepOpenRN:"https://www.ncbi.nlm.nih.gov/books/NBK591812/",woundGeneralMOH:"https://www.moh.gov.sa/en/healthawareness/educationalcontent/firstaid/pages/017.aspx",homeWorkerSafety:"https://www.cdc.gov/niosh/bulletin/2020/home-healthcare-workers.html",hygienePractice:"https://openstax.org/books/fundamentals-nursing/pages/25-3-the-nurses-role-in-hygiene",bowelAssessment:"https://www.ncbi.nlm.nih.gov/sites/books/NBK610825/",weightSkills:"https://www.ncbi.nlm.nih.gov/books/NBK599391/",bedSafety:"https://www.ncbi.nlm.nih.gov/books/NBK599385/?report=printable",drainExample:"https://www.cuh.nhs.uk/patient-information/going-home-with-a-j-vac-wound-drain-after-surgery/",toyHygiene:"https://www.cdc.gov/infection-control/hcp/isolation-precautions/recommendations.html",immuneBarrier:"https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response",chestSafety:"https://www.nhs.uk/symptoms/chest-pain/",preceptorshipNmc:"https://www.nmc.org.uk/standards/guidance/preceptorship/",preceptorshipNhs:"https://www.england.nhs.uk/long-read/national-preceptorship-framework-for-nursing/",medOptimisation:"https://www.nice.org.uk/guidance/ng5/chapter/Recommendations",accessibleInfo:"https://www.england.nhs.uk/long-read/accessible-information-standard-implementation-guidance/",ivSafetyHse:"https://www2.healthservice.hse.ie/organisation/nqpsd/pst/safety-supplements/preventing-extravasation-tissue-infiltration-injury/",oxygenBts:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/",woundNhs:"https://www.gloshospitals.nhs.uk/your-visit/patient-information-leaflets/surgical-wounds-and-preventing-infections/",sepsisTemp2025:"https://www.nice.org.uk/guidance/NG253/chapter/could-this-be-sepsis",glucoseMethods:"https://www.ncbi.nlm.nih.gov/books/NBK555976/",mentalLanguage:"https://www.cdc.gov/niosh/healthcare/communication-resources/stigma-free.html",bedsideRef1:"https://publications.aap.org/pediatrics/article/157/2/e2025075319/206123/Pediatric-Readiness-in-the-Emergency-Department",bedsideRef3:"https://www.southtees.nhs.uk/services/pathology/form-and-specimen-labelling/",bedsideRef4:"https://www.nottinghamshirehealthcare.nhs.uk/ipc-42-aseptic-non-touch-technique",bedsideRef5:"https://leedscommunityhealthcare.nhs.uk/our-services-a-z/adults-speech-and-language-therapy-2/i-work-in-a-care-home/e-learning-toolkit-and-resources-for-swallowing-difficulties/supporting-oral-care-advice-for-health-and-care-professionals/",bedsideRef6:"https://www.medlineplus.gov/ency/article/003400.htm",safetyRecheck1:"https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/symptoms-causes",safetyRecheck2:"https://openstax.org/books/medical-surgical-nursing/pages/27-4-postoperative-nursing-care-plan",safetyRecheck3:"https://www.dgft.nhs.uk/pil/dysphagia-swallowing-problems/",safetyRecheck4:"https://www.cdc.gov/uti/hcp/clinical-guidance/culture-stewardship-without-catheter.html",safetyRecheck5:"https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/",safetyRecheck6:"https://www.kentcht.nhs.uk/leaflet/home-oxygen-treatment-and-your-safety/",safetyRecheck8:"https://www.medlineplus.gov/ency/patientinstructions/000738.htm",safetyRecheck9:"https://www.hopkinsmedicine.org/health/conditions-and-diseases/liver-anatomy-and-functions",finalInitialRef1:"https://www.resus.org.uk/library/abcde-approach",finalInitialRef2:"https://openstax.org/books/clinical-nursing-skills/pages/9-1-assessing-functional-ability",finalInitialRef3:"https://openstax.org/books/anatomy-and-physiology-2e/pages/1-4-requirements-for-human-life",finalInitialRef4:"https://www.nmc.org.uk/standards/guidance/supporting-information-for-our-education-and-training-standards/simulated-practice-learning/",finalInitialRef5:"https://www.cdc.gov/niosh/work-hour-training-for-nurses/longhours/mod5/10.html",finalInitialRef6:"https://openstax.org/books/microbiology/pages/1-summary",finalInitialRef7:"https://nclex.com/prepare",finalInitialRef8:"https://www.cdc.gov/infection-control/hcp/environmental-control/laundry-bedding.html",finalInitialRef9:"https://www.asha.org/practice-portal/clinical-topics/adult-dysphagia/",specialtyCheck1:"https://www.jointcommission.org/en-us/knowledge-library/support-center/standards-interpretation/standards-faqs/000001463",specialtyCheck2:"https://openstax.org/books/fundamentals-nursing/pages/13-4-focus-of-the-planning-phase",specialtyCheck3:"https://www.nmc.org.uk/supporting-information-on-standards-for-student-supervision-and-assessment/student-empowerment/what-to-expect/",specialtyCheck5:"https://www.nice.org.uk/guidance/QS86/chapter/Quality-statement-4-Checks-for-injury-after-an-inpatient-fall",specialtyCheck7:"https://openstax.org/books/fundamentals-nursing/pages/8-1-patient-admission",specialtyCheck8:"https://openstax.org/books/clinical-nursing-skills/pages/25-2-physical-assessment",specialtyCheck9:"https://openstax.org/books/fundamentals-nursing/pages/27-4-common-conditions-affecting-bowel-elimination",specialtyCheck10:"https://www.nice.org.uk/guidance/ng204/chapter/Recommendations",specialtyCheck11:"https://openstax.org/books/fundamentals-nursing/pages/11-1-medication-orders",specialtyCheck12:"https://openstax.org/books/maternal-newborn-nursing/pages/10-4-fetal-growth-and-development",specialtyCheck13:"https://www.cdc.gov/infant-toddler-nutrition/mealtime/signs-your-child-is-hungry-or-full.html",specialtyCheck17:"https://openstax.org/books/medical-surgical-nursing/pages/6-2-effective-communication-in-the-nurse-patient-relationship",specialtyCheck18:"https://www.nia.nih.gov/health/healthy-aging/10-common-misconceptions-about-aging",specialtyCheck21:"https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/handoff.html",foundationRef3:"https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system",foundationRef4:"https://openstax.org/books/anatomy-and-physiology-2e/pages/5-3-functions-of-the-integumentary-system",foundationRef5:"https://openstax.org/books/anatomy-and-physiology-2e/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems",foundationRef7:"https://www.cdc.gov/vaccines/basics/explaining-how-vaccines-work.html",foundationRef9:"https://openstax.org/books/anatomy-and-physiology-2e/pages/9-4-synovial-joints",foundationRef10:"https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis",foundationRef11:"https://openstax.org/books/clinical-nursing-skills/pages/7-3-assisting-with-hygiene-and-health-promotion",foundationRef12:"https://openstax.org/books/clinical-nursing-skills/pages/7-1-hygiene-practices",foundationRef13:"https://openstax.org/books/clinical-nursing-skills/pages/18-4-management-of-impaired-cardiopulmonary-functioning",foundationRef14:"https://openstax.org/books/clinical-nursing-skills/pages/10-1-urine-specimen",foundationRef15:"https://openstax.org/books/clinical-nursing-skills/pages/8-summary",foundationRef16:"https://openstax.org/books/clinical-nursing-skills/pages/9-3-transferring-patients",foundationRef18:"https://openstax.org/books/fundamentals-nursing/pages/30-4-pain-assessment",medRights:"https://openstax.org/books/clinical-nursing-skills/pages/11-1-rights-of-medication-administration",medRoutes:"https://openstax.org/books/pharmacology/pages/2-3-drug-administration-routes-preparation-and-administration",medDosage:"https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing",spsCrush:"https://sps.nhs.uk/articles/checking-if-tablets-can-be-crushed-or-capsules-opened/",cdcAntibiotics:"https://www.cdc.gov/antibiotic-use/about/",diureticMonitoring:"https://medlineplus.gov/ency/patientinstructions/000112.htm",plateletCount:"https://medlineplus.gov/ency/article/003647.htm",ahaBLS2025:"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support",ahaPBLS2025:"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support",ahaALS2025:"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support",ahaROSC2025:"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/post-cardiac-arrest-care",ahaTeam2025:"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/systems-of-care",ahaEducation2025:"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/resuscitation-education-science",ahaAlgorithms2025:"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms",gasExchange:"https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange",kidneyFunction:"https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work",urinaryTract:"https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-tract-how-it-works",digestiveFunction:"https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works",fluidAssessment:"https://openstax.org/books/clinical-nursing-skills/pages/19-2-nursing-assessment-for-fluid-and-electrolytes",peripheralIV:"https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infections/summary-recommendations.html",matchToolkit:"https://www.ahrq.gov/patient-safety/settings/hospital/match/chapter-3.html",nutritionSupport:"https://www.nice.org.uk/guidance/cg32/chapter/Recommendations",nutritionScreen:"https://www.nice.org.uk/guidance/qs24/chapter/Quality-statement-1-Screening-for-the-risk-of-malnutrition",nmcCode:"https://www.nmc.org.uk/standards/code/read-the-code-online/",teamCommunication:"https://www.ahrq.gov/teamstepps-program/resources/modules/index.html",handoffGuidance:"https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html",oedemaWarning:"https://www.nhs.uk/conditions/oedema/",whoSurgery:"https://www.ncbi.nlm.nih.gov/sites/books/NBK143244/",nicePeriop:"https://www.nice.org.uk/guidance/ng180/chapter/Recommendations",niceSSI:"https://www.nice.org.uk/guidance/ng125/chapter/Recommendations",drainReading:"https://medlineplus.gov/ency/patientinstructions/000039.htm",ahrqDischarge:"https://www.ahrq.gov/patient-safety/patients-families/engagingfamilies/strategy4/index.html",ahrqTeach:"https://www.ahrq.gov/patient-safety/reports/engage/interventions/teachback.html",niceDelirium:"https://www.nice.org.uk/guidance/cg103/chapter/Recommendations",niceFalls:"https://www.nice.org.uk/guidance/ng249/chapter/Recommendations",niceDementia:"https://www.nice.org.uk/guidance/ng97/chapter/Recommendations",niaHearing:"https://www.nia.nih.gov/health/hearing-and-hearing-loss/hearing-loss-common-problem-older-adults",nimhDepression:"https://www.nimh.nih.gov/health/publications/depression",nimhHelp:"https://www.nimh.nih.gov/health/publications/my-mental-health-do-i-need-help",whoPromotion:"https://www.who.int/health-topics/health-promotion",whoScreen:"https://www.who.int/publications/i/item/9789289054782",whoVaccine:"https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-what-is-vaccination",whoDeterminants:"https://www.who.int/news-room/fact-sheets/detail/social-determinants-of-health",whoScreenLimits:"https://www.who.int/europe/news-room/02-02-2022-when-is-screening-for-cancer-the-right-course-of-action",childMilestones:"https://www.cdc.gov/act-early/about/developmental-monitoring-and-screening.html",childRanges:"https://www.rch.org.au/clinicalguide/guideline_index/Normal_Ranges_for_Physiological_Variables/",childPainSpecific:"https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/Pain_assessment_and_measurement/",childUrgent:"https://www.nhs.uk/baby/health/when-to-get-urgent-medical-help-for-babies-and-children-under-5/",maternalWarning:"https://www.cdc.gov/hearher/maternal-warning-signs/index.html",laborSpecific:"https://medlineplus.gov/childbirth.html",newbornThermal:"https://www.nhs.uk/pregnancy/labour-and-birth/what-happens-straight-after/",newbornSleep:"https://www.cdc.gov/sudden-infant-death/sleep-safely/index.html",adultBls2025:"https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines",firstAid2025:"https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/first-aid-guidelines",strokeSigns:"https://www.cdc.gov/stroke/signs-symptoms/",lowGlucoseCare:"https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html",seizureAid:"https://www.cdc.gov/epilepsy/first-aid-for-seizures/",deteriorationAdults:"https://www.nice.org.uk/guidance/cg50/chapter/Recommendations",cdcGlucose:"https://www.cdc.gov/injection-safety/hcp/infection-control/",urineSpecific:"https://medlineplus.gov/ency/article/003579.htm",drugAllergy:"https://medlineplus.gov/ency/article/000819.htm",cdcCore:"https://www.cdc.gov/infection-control/hcp/core-practices/",cdcTransmission:"https://www.cdc.gov/infection-control/hcp/basics/transmission-based-precautions.html",cdcExposure:"https://www.cdc.gov/niosh/healthcare/risk-factors/bloodborne-infectious-diseases.html",cdcCatheter:"https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html",fdaPulseOx:"https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics",nicePressure:"https://www.nice.org.uk/guidance/cg179/chapter/Recommendations",nursingSafety:"https://openstax.org/books/fundamentals-nursing/pages/9-1-safety-individual-and-environmental",nursingPain:"https://openstax.org/books/fundamentals-nursing/pages/30-summary",nursingCommunication:"https://openstax.org/books/fundamentals-nursing/pages/2-3-effective-communication",nursingRecords:"https://openstax.org/books/fundamentals-nursing/pages/14-5-guidelines-for-effective-documentation",nursingAssessment:"https://openstax.org/books/fundamentals-nursing/pages/12-1-the-nurses-role-in-assessment",nursingMobility:"https://openstax.org/books/fundamentals-nursing/pages/22-1-importance-of-activity-movement-and-alignment",nursingFluid:"https://openstax.org/books/fundamentals-nursing/pages/20-3-the-nurses-role-in-patient-care-management",nursingSleep:"https://openstax.org/books/fundamentals-nursing/pages/28-4-nursing-care-to-promote-sleep-and-rest",nursingDischarge:"https://openstax.org/books/fundamentals-nursing/pages/8-3-patient-discharge",nursingEducation:"https://openstax.org/books/fundamentals-nursing/pages/17-3-the-nurses-role-in-patient-and-family-education",nursingPriorities:"https://openstax.org/books/fundamentals-nursing/pages/14-2-types-of-interventions",nursingOlder:"https://openstax.org/books/fundamentals-nursing/pages/41-4-the-nurses-role-in-preventing-illness",nursingTherapeutic:"https://openstax.org/books/fundamentals-nursing/pages/2-4-therapeutic-communication",heartAnatomy:"https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy",urinaryAnatomy:"https://openstax.org/books/anatomy-and-physiology-2e/pages/25-introduction",skinAnatomy:"https://openstax.org/books/anatomy-and-physiology-2e/pages/5-chapter-review",endocrineAnatomy:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-chapter-review",labCulture:"https://medlineplus.gov/lab-tests/bacteria-culture-test/",labResults:"https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/",labPreparation:"https://medlineplus.gov/lab-tests/how-to-prepare-for-a-lab-test/",teachBackSource:"https://www.ahrq.gov/patient-safety/reports/engage/teachback.html",medicineLists:"https://www.ahrq.gov/patient-safety/reports/engage/choosing.html",topic_diabetes:"https://medlineplus.gov/diabetes.html",topic_hypertension:"https://medlineplus.gov/highbloodpressure.html",topic_asthma:"https://medlineplus.gov/asthma.html",topic_pneumonia:"https://medlineplus.gov/pneumonia.html",topic_anemia:"https://medlineplus.gov/anemia.html",topic_constipation:"https://medlineplus.gov/constipation.html",topic_heartfailure:"https://medlineplus.gov/heartfailure.html",topic_copdbasic:"https://medlineplus.gov/copd.html",topic_vomiting:"https://medlineplus.gov/nauseaandvomiting.html",topic_antibiotic:"https://medlineplus.gov/antibiotics.html",topic_diuretic:"https://medlineplus.gov/ency/article/007484.htm",topic_digestion:"https://openstax.org/books/anatomy-and-physiology-2e/pages/23-1-overview-of-the-digestive-system",topic_blood:"https://openstax.org/books/anatomy-and-physiology-2e/pages/18-1-an-overview-of-blood",topic_cells:"https://openstax.org/books/anatomy-and-physiology-2e/pages/1-2-structural-organization-of-the-human-body",topic_liver:"https://openstax.org/books/anatomy-and-physiology-2e/pages/23-2-digestive-system-processes-and-regulation",communityref:"https://medlineplus.gov/healthtopics.html",vaccineref:"https://www.who.int/health-topics/vaccines-and-immunization",olderref:"https://medlineplus.gov/olderadulthealth.html",dementiaref:"https://medlineplus.gov/dementia.html",fallsref:"https://www.cdc.gov/steadi/",nutritionref:"https://medlineplus.gov/nutrition.html",swallowref:"https://medlineplus.gov/swallowingdisorders.html",chestref:"https://medlineplus.gov/chestpain.html",strokeref:"https://medlineplus.gov/stroke.html",hyporef:"https://medlineplus.gov/lowbloodsugar.html",allergyref:"https://medlineplus.gov/anaphylaxis.html",seizureref:"https://medlineplus.gov/seizures.html",child:"https://medlineplus.gov/childrenshealth.html",pregnancyref:"https://medlineplus.gov/pregnancy.html",postpartumref:"https://medlineplus.gov/postpartumcare.html",newbornref:"https://medlineplus.gov/infantandnewborncare.html",mentalref:"https://medlineplus.gov/mentalhealth.html",depressionref:"https://medlineplus.gov/depression.html",anxietyref:"https://medlineplus.gov/anxiety.html",deliriumref:"https://medlineplus.gov/delirium.html",diabetesref:"https://medlineplus.gov/diabetesmedicines.html",anticoagref:"https://medlineplus.gov/bloodthinners.html",cbc:"https://medlineplus.gov/lab-tests/complete-blood-count-cbc/",electrolytes:"https://medlineplus.gov/lab-tests/electrolyte-panel/",creatinine:"https://medlineplus.gov/lab-tests/creatinine-test/",glucosetest:"https://medlineplus.gov/lab-tests/blood-glucose-test/",urinalysis:"https://medlineplus.gov/lab-tests/urinalysis/",labtests:"https://medlineplus.gov/lab-tests/",health:'https://medlineplus.gov/healthtopics.html',uti:'https://medlineplus.gov/urinarytractinfections.html',dehydration:'https://medlineplus.gov/dehydration.html',assessment:'https://openstax.org/books/fundamentals-nursing/pages/12-1-the-nurses-role-in-assessment',medprocess:'https://openstax.org/books/fundamentals-nursing/pages/11-3-the-medication-administration-process',anatomy:'https://openstax.org/details/books/anatomy-and-physiology-2e',fundamentals:'https://openstax.org/books/fundamentals-nursing/pages/1-introduction',skills:'https://openstax.org/details/books/clinical-nursing-skills',vitals:'https://openstax.org/books/fundamentals-nursing/pages/7-2-how-to-perform-vital-signs',hand:'https://www.cdc.gov/clean-hands/hcp/clinical-safety/',precautions:'https://www.cdc.gov/infection-control/hcp/basics/standard-precautions.html',meds:'https://openstax.org/books/fundamentals-nursing/pages/11-2-fundamental-principles-of-medication-administration'};
const groups=[{"id":"basics","name":"Nursing basics","desc":"Start with everyday patient care."},{"id":"body","name":"Understand the body","desc":"Learn how the body works, in plain language."},{"id":"skills","name":"Basic nursing skills","desc":"Build confidence for your clinical placement."},{"id":"shift","name":"Your first shift","desc":"Safe habits for students and new nurses."},{"id":"medication","name":"Medication basics","desc":"Understand medicine names, routes and safety."},{"id":"comfort","name":"Comfort and daily care","desc":"Support everyday patient needs."},{"id":"conditions","name":"Common conditions","desc":"Understand frequent health problems in simple language."},{"id":"assessment2","name":"Patient observations","desc":"Understand basic measurements and what to report."},{"id":"labs","name":"Basic laboratory tests","desc":"Understand common tests without complex interpretation."},{"id":"surgical","name":"Medical-surgical care","desc":"Learn everyday care before and after surgery."},{"id":"infection","name":"Infection prevention","desc":"Practice safe habits to reduce infection risk."},{"id":"pediatric","name":"Children's nursing","desc":"Learn the basics of caring for children and families."},{"id":"maternity","name":"Maternity and newborn care","desc":"Understand pregnancy, birth and early newborn care."},{"id":"mental","name":"Mental health basics","desc":"Learn respectful communication and recognize concerns."},{"id":"community","name":"Community nursing","desc":"Learn prevention, patient education and access to care."},{"id":"older","name":"Older adult care","desc":"Support safety, dignity and independence."},{"id":"nutrition2","name":"Nutrition basics","desc":"Understand food, nutrition and safe feeding."},{"id":"emergency","name":"Recognizing emergencies","desc":"Notice warning signs and seek appropriate help."},{"id":"bls","name":"Basic life support (BLS)","desc":"Adult and pediatric CPR, AEDs and choking."},{"id":"acls","name":"ACLS introduction","desc":"Adult rhythm-guided resuscitation awareness."},{"id":"codepractice","name":"Resuscitation team practice","desc":"Safe roles, communication and code response."}];
// Each question: prompt, answer options, correct index, explanation.
const lessons=[
["role","basics","What does a nurse do?","Nurses help people stay safe, recover and understand their care.",["Observe the patient and notice changes. For example, noticing that a patient needs more help walking than yesterday gives the team a change they can follow up.","Work within your training, assessed competence, authorization and required supervision.","Explain care in a way the patient can understand."],"A student should ask their supervisor before doing an unfamiliar task.","Never perform a task outside your training or authorization.","nmcCode",["During placement, you are assigned an unfamiliar bedside skill. How should you prepare?",["Watch a demonstration online and perform the skill independently","Explain your experience to the supervisor and arrange suitable guidance","Proceed if a colleague says the skill is usually straightforward"],1,"Being assigned a skill does not establish competence; clarify authorization and supervision before care."],"A patient says they normally walk to the bathroom alone but need help today. Record what changed and tell the nurse responsible for their care."],
["hand","basics","Hand hygiene","Clean hands protect patients and staff from infection.",["Clean hands before touching a patient or doing a clean or aseptic task.","Clean hands after patient contact, contact with the patient surroundings, body-fluid exposure risk and glove removal.","Alcohol-based hand rub is usually preferred in healthcare; use soap and water when visibly soiled or when local instructions require it. When using hand rub, cover fingertips, thumbs and the spaces between fingers, and rub until dry."],"After removing gloves, clean your hands.","Gloves do not replace hand hygiene.","hand",["After helping one patient, your gloves are off and your hands look clean. You are about to help another patient. What should you do?",["Perform hand hygiene before the next contact","Wait until your hands become visibly dirty","Put on fresh gloves and omit hand hygiene"],0,"Hands can carry germs even when visibly clean; glove removal and the next patient contact require hand hygiene."],"You straighten the bed rail and leave without touching the patient. Clean your hands after contact with the patient’s surroundings."],
["ppe","basics","Standard precautions","Standard precautions are safety habits used for every patient.",["Choose gloves, masks or other protection according to the task and risk. Think through what you might touch and whether anything could splash before choosing protection.","Follow the rules for disposing of needles and cleaning equipment.","Use additional infection precautions when indicated."],"If splashing is expected, choose protective equipment that protects the eyes, face and clothing as appropriate.","Do not wash or reuse disposable gloves. Follow approved instructions for other protective equipment.","precautions",["A patient has no known infection. You are preparing a task with a risk of body-fluid splash. Which approach is appropriate?",["Use protective equipment only if infection is subsequently confirmed","Use the same protection for every task regardless of exposure risk","Use standard precautions and select protection for the splash risk"],2,"Standard precautions apply to everyone, with protective equipment chosen according to the task."],"Before an assisted wash, consider which tasks might expose you to body fluids and what protection each task requires."],
["identity","basics","Patient identification","Checking identity helps prevent giving care to the wrong person.",["Use at least two approved person-specific identifiers, such as name and date of birth. When the patient can answer, ask them to say their identifiers in their own words. A bed or room number can change during a shift.","Compare those identifiers with the correct record or authorized order before care.","If identity cannot be confirmed or details do not match, stop and seek guidance before proceeding."],"Two patients have the same surname: check their approved identifiers rather than relying on the name alone.","A room or bed number is not a patient identifier.","specialtyCheck1",["The patient's stated name matches the medicine record, but the date of birth differs. What is the safest next step?",["Proceed because the name matches","Pause and clarify the discrepancy using approved identifiers","Use the bed number as the second identifier instead"],1,"Two approved identifiers must match; the bed number cannot resolve an identity discrepancy."],"The wristband and request form show different birth dates. Pause, keep the documents together and ask the supervising nurse to resolve the mismatch."],
["heart","body","The heart and circulation","The heart pumps blood to deliver oxygen and nutrients to the body.",["The right side sends blood toward the lungs.","The left side sends blood around the body.","Blood vessels carry blood between the heart and tissues. Arteries carry blood away from the heart, veins bring it back, and capillaries are where oxygen and nutrients pass to tissues."],"When you feel a pulse, you are feeling pressure waves created by the heartbeat.","A pulse alone does not tell you everything about circulation.","heartAnatomy",["A student traces blood leaving the right side of the heart. Where does it go next?",["To the lungs","To the body's tissues directly","To the left side of the heart without passing through the lungs"],0,"The right heart sends blood to the lungs; the left heart pumps blood around the body."],"Trace a drop of blood from the right ventricle to the lungs, then back to the left side of the heart. The left ventricle next pumps it out to the body."],
["lungs","body","Breathing and oxygen","The lungs bring oxygen into the body and remove carbon dioxide.",["Air travels to tiny air sacs called alveoli.","Oxygen moves into blood. Carbon dioxide moves from blood into the air sacs to be breathed out. Tiny blood vessels called capillaries surround the air sacs. Their thin walls allow gases to pass between air and blood.","Breathing rate and effort help nurses recognize changes."],"If a patient becomes newly breathless, alert your supervisor promptly.","Do not delay reporting breathing difficulty while completing routine tasks.","gasExchange",["At the alveoli, which direction does gas exchange normally take?",["Carbon dioxide enters blood and oxygen moves into the air sacs","Both gases move only from blood into the air sacs","Oxygen enters blood and carbon dioxide moves into the air sacs"],2,"Alveoli allow oxygen to enter the bloodstream and carbon dioxide to move into the air for exhalation."],"Air reaching the air sacs and blood flowing past them are both needed for gas exchange. Use the picture to trace the two paths."],
["kidneys","body","Kidneys and urine","The kidneys remove waste from blood and help balance water and salts.",["The kidneys remove waste and excess water to form urine. Each kidney contains tiny filtering units called nephrons. They return most of the filtered water and other useful substances to the blood.","Urine travels down tubes called ureters to the bladder.","The kidneys also help maintain the body's water and mineral balance."],"Document urine output when ordered and report unexpected changes according to policy.","Do not diagnose kidney disease from a single observation.","kidneyFunction",["Which sequence correctly describes where urine is made and where it goes?",["Bladder → ureters → kidneys","Kidneys → ureters → bladder","Kidneys → bladder → ureters"],1,"The kidneys form urine; ureters carry it to the bladder for storage."],"Follow the path from kidney to ureter, bladder and urethra. The kidneys form urine, the bladder stores it and the urethra carries it out of the body."],
["digestion","body","Food and digestion","The digestive system breaks food down and absorbs nutrients.",["Digestion begins in the mouth with chewing and saliva.","The stomach mixes food with digestive juices. Muscle contractions called peristalsis push food through the digestive tract. You can think of them as waves that move food forward.","Most nutrients are absorbed in the small intestine; the large intestine absorbs water and helps form stool."],"Ask about prescribed diet and swallowing precautions before assisting with a meal.","Never offer food or drink when a patient is fasting or has restrictions without checking.","digestiveFunction",["Which part of the digestive system absorbs most nutrients after food is broken down?",["Small intestine","Stomach","Large intestine"],0,"Most nutrients are absorbed in the small intestine; the large intestine absorbs water and helps form stool."],"Think of a meal with bread and beans. Digestion breaks large nutrients into smaller parts that can be absorbed through the intestine."],
["vitals","skills","Vital signs","Vital signs are measurements that help describe how a patient is doing.",["Temperature describes body warmth; pulse and blood pressure provide information about circulation. A baseline is the patient's starting or usual measurement. Comparing later readings with it helps you see the direction of change.","Respiratory rate counts breaths per minute; also notice the effort of breathing.","Oxygen saturation estimates the percentage of hemoglobin carrying oxygen; consider the patient as well as the number."],"An unexpected measurement should be checked appropriately and reported in the context of the patient’s condition.","If the patient is unwell, seek help immediately rather than repeatedly measuring.","vitals",["A nurse wants to document how often a patient breathes. Which observation is needed?",["Oxygen saturation","Pulse rate","Respiratory rate"],2,"Respiratory rate counts breaths per minute; oxygen saturation and pulse rate describe different aspects of the patient's condition."],"A second observation differs from the first. In your report, give both values, the times and what the patient was doing during each check."],
["pain","skills","Pain assessment","Pain is an individual experience; ask and listen to the patient.",["Ask where pain is, when it began and how the patient describes it. Ask what makes it better or worse and whether it affects activities such as walking, sleeping or taking a deep breath.","Use a pain assessment scale appropriate to the patient; consider nonverbal cues if they cannot describe their pain.","Document the findings and report new, severe or worsening pain."],"Ask the patient to describe their pain rather than assuming how much pain they have.","Do not dismiss a patient’s report of pain.","foundationRef18",["A patient describes new pain during care. Which information should you establish first as part of your assessment?",["Where the pain is, when it began and how the patient describes it","Whether pain relief helped on a previous unrelated admission","Only the pain score without asking about the new symptom"],0,"Location, onset and an appropriate pain scale help describe pain; new or worsening pain should be reported."],"A patient says their pain is manageable at rest but stops them turning. Record both findings so the team understands how movement is affected."],
["mobility","skills","Helping patients move","Safe movement helps preserve independence and reduces injuries.",["Check the current mobility plan, restrictions and fall risk before assisting.","Use the prescribed equipment and number of trained staff; secure equipment before transfer as appropriate. Before starting, explain the move and decide with the patient what they can do themselves, within the mobility plan.","Stop and seek assistance if the planned transfer is unsafe or the patient's condition changes."],"A patient who becomes dizzy when sitting up should not be encouraged to walk alone.","Do not lift or transfer patients alone when the required assistance is greater than you can safely provide.","foundationRef16",["Before helping a patient walk, what information is most important?",["How far the patient walked last month, without checking today's plan","The mobility plan and required assistance","Whether the patient usually walks at home, without checking restrictions"],1,"Use the current mobility plan and assess the assistance required."],"Before a transfer, ask the patient to explain how they usually move from bed to chair, then check that this matches the current plan."],
["meds","skills","Medication safety","Medication safety means giving the right medicine safely, with the required supervision.",["Confirm the order, approved patient identifiers and allergy information. Work from the current authorized order so that a recent change is picked up before preparation.","Verify medicine, dose, route, timing and any required checks.","Explain the medicine, respect refusal, document administration and assess response as required."],"A medicine label does not match the order: stop and ask for clarification.","Students must follow required supervision and must not independently change an order.","meds",["The package strength differs from the authorized medicine order. What should a student do?",["Adjust the amount independently until the numbers match","Use the previous dose as a substitute for checking the order","Stop preparation and ask the supervising nurse to clarify"],2,"Any discrepancy requires authorized clarification before administration, even when a previous dose is known."],"A patient asks why a familiar tablet looks different today. Pause and verify the product with the supervising nurse or pharmacist before continuing."],
["communication","shift","Talking with patients","Good communication helps patients feel respected and understood.",["Introduce yourself, explain your role and listen to the patient's concerns. An open question such as “What worries you most about today?” lets the patient decide what to bring up first.","Explain proposed care in familiar words and respect the patient's choices.","Check understanding and use an approved interpreter or communication support if needed."],"Ask the patient to explain instructions in their own words, without making them feel tested.","Use an approved interpreter when needed, according to policy.","nmcCode",["After explaining a care plan, the patient says they understand. How can you check the explanation was clear?",["Ask them to describe the plan in their own words","Ask whether they have received the printed information","Repeat the explanation using the same words without asking a question"],0,"Teach-back helps identify misunderstandings so the explanation can be improved."],"A patient gives a short answer and looks away. Give them a moment, then invite them to explain anything they are worried about."],
["documentation","shift","Nursing documentation","Nursing documentation is the written record of the care you give and what you observe.",["Record facts, relevant observations, actions and outcomes promptly.","Use approved records and identify the author and time according to workplace policy.","Correct errors using the approved process without concealing the original record."],"Record what the patient said and what you observed, not an unsupported diagnosis. For example, write “Patient said ‘I feel dizzy’ after sitting up; supervising nurse notified.”","Never enter information for care you did not provide or observe.","nmcCode",["You notice a mistake in a nursing record you entered earlier. What is appropriate?",["Replace the entry without retaining any trace of the correction","Correct it using the approved process without concealing the original entry","Leave the incorrect entry because the original was already signed"],1,"Records must be accurate and corrections must follow the approved traceable process."],"Write the observation, the time, the action taken and who was informed. Those details help the next nurse reconstruct what happened."],
["priorities","shift","What to do first","Deal with urgent safety concerns before routine work.",["Notice sudden changes in breathing, alertness or circulation.","Call for help using the local procedure.","Routine tasks can wait if a patient's immediate safety is at risk. Once help is on the way, tell the coordinating nurse which routine care will need to be picked up."],"A patient develops sudden breathing difficulty while you are delivering linens: seek help immediately.","Do not try to manage an emergency beyond your training.","specialtyCheck2",["While completing routine observations, you notice another patient suddenly struggling to breathe. What should take priority?",["Finish the observation round before seeking help","Document the symptom and wait for the routine handover","Activate appropriate help for the breathing difficulty"],2,"Immediate breathing concerns take priority over scheduled tasks and paperwork."],"When two routine tasks are due while a patient is becoming unwell, call for help and tell the coordinator which tasks are still outstanding."],
["placement","shift","Preparing for clinical placement","A little preparation helps you learn more during your clinical placement.",["Know what you need to learn and who will supervise you. At the start of the shift, name one task you hope to observe or practice and ask when it might fit.","Confirm the placement's own induction requirements, including uniform and equipment.","Think about what you learned without recording patient details."],"At the end of a shift, ask for feedback on one skill you practiced.","Do not store patient names, photos or record numbers in personal study notes.","specialtyCheck3",["Which personal learning note is suitable after a placement?",["An anonymized note about what you learned","A patient chart photo with their name visible","A list of patient record numbers to review at home"],0,"Personal learning notes must protect patient confidentiality."],"Tell your supervisor which part of a skill you have practiced in simulation and which part you would like them to demonstrate first."],
["consent","basics","Consent and dignity","Patients have a right to understand and participate in their care.",["Explain the care in language the person understands. Include what the patient can expect to feel and give them time to ask questions.","Check that the person understands the proposed care, seek consent and respect refusal; document as required.","If capacity, consent or immediate safety is uncertain, seek guidance from the responsible clinician."],"Before a bed bath, explain what you will do and offer choices.","Tell the assigned nurse if the patient refuses care; do not pressure them.","nmcCode",["A patient declines a planned bed bath. What response respects their choice?",["Listen to their concern, discuss alternatives and inform the assigned nurse","Proceed because the bath is included in the care plan","Ask again repeatedly until they agree"],0,"A planned task is not a substitute for consent; respect refusal and seek guidance if needed."],"A patient agrees to a wash but asks you to wait until a visitor leaves. Acknowledge the request and agree when to return."],
["sharps","basics","Sharps safety","Used needles and other sharp objects can cause injuries and transmit infection.",["Put used sharps in the approved puncture-resistant container as soon as possible. Plan where the used sharp will go before opening the sterile package, so disposal is straightforward once the task is done.","Use safety features as trained; do not bend or break used needles.","Immediately report any sharps or blood exposure and follow the workplace assessment procedure."],"Check that a suitable sharps container is available before a supervised procedure.","Avoid recapping used needles. Never reach into a sharps container.","cdcExposure",["After a supervised injection, where should the used sharp be placed?",["On the procedure tray until the next equipment-cleaning round","Directly into the approved puncture-resistant sharps container","In the clinical waste bag after replacing the needle cap"],1,"Place used sharps immediately into a suitable puncture-resistant sharps container at the point of use; do not routinely recap."],"In a skills lab, check where the sharps bin is and whether there is room to use it before setting out your equipment."],
["isolation","basics","Understanding isolation signs","Some infections require extra precautions in addition to routine infection prevention.",["Check the door sign and approved instructions before entering. The sign may also tell you what to do with shared equipment after care.","Use the required protection for contact, droplet or airborne precautions.","Ask the supervisor or infection prevention team if the instructions are unclear."],"Before entering a room marked for airborne precautions, check the required respiratory protection.","A surgical mask is not a substitute for a required respirator.","cdcTransmission",["A door sign requires additional respiratory precautions, but you are unsure which protection is needed. What should you do?",["Enter using your usual surgical mask and clarify afterward","Ask the patient whether the additional precautions are still necessary","Clarify the required precautions before entry"],2,"Required protection must be established before exposure; a surgical mask is not a substitute for a required respirator."],"A patient on transmission-based precautions is due to leave for a test. Check what the receiving team needs to know using the facility’s process."],
["privacy","basics","Keeping patient information private","Health information should be used only for authorized care and learning.",["Access information only for an authorized purpose and only as needed.","Share relevant information securely with the authorized care team according to policy.","Use fictional or appropriately anonymized learning examples; removing a name alone may not prevent identification. A rare diagnosis, an exact date and a ward name together may identify a person even when their name is omitted."],"Discuss an assigned patient's care with your supervisor in a suitable clinical area.","Never share identifiable patient information on social media.","nmcCode",["You want to discuss what you learned during placement with a classmate. Which approach protects confidentiality?",["Use a fictional or appropriately anonymized example without identifiers","Share a photograph of the record after covering only the name","Share the record number instead of the patient's name"],0,"Record numbers and clinical photographs may identify patients; personal learning examples must not contain identifiable information."],"A friend asks whether someone you know is on your ward. Direct them to the approved enquiry route and keep the patient’s information confidential."],
["cells","body","Cells and tissues","Cells are the small living units that make up the body.",["Cells perform the basic jobs that keep the body alive.","Tissues are groups of cells and surrounding material working together. For example, muscle tissue contracts and nervous tissue carries signals. Each type has a structure suited to its job.","Organs contain different tissues that perform particular functions."],"The heart contains muscle tissue that contracts to move blood.","Learning normal structure helps you understand disease later.","topic_cells",["How are cells, tissues and organs related?",["Organs combine to form individual cells","Cells form tissues, and tissues work together within organs","Tissues are groups of complete organ systems"],1,"Body organization proceeds from cells to tissues to organs, with tissues cooperating to perform functions."],"Compare a single heart muscle cell, cardiac muscle tissue and the whole heart. Each step adds another level of organization."],
["brain","body","The brain and nerves","The nervous system receives information and helps coordinate the body.",["The brain processes information and coordinates body functions. Different areas have different jobs. The cerebellum helps coordinate movement and balance, while the brainstem helps regulate breathing.","The brain and spinal cord make up the central nervous system.","Peripheral nerves carry signals between the central nervous system and the rest of the body."],"A new change in speech or movement may be important to report.","Sudden changes in speech, movement or alertness need urgent help.","foundationRef3",["Which statement best describes the spinal cord?",["It is responsible for filtering waste from the blood","It replaces the brain's role in processing all information","It carries signals between the brain and many peripheral nerves"],2,"The spinal cord is a major communication pathway between the brain and nerves in the body."],"Trace the signal when you decide to pick up a cup. The brain sends instructions through the spinal cord and peripheral nerves to muscles in your arm."],
["skin","body","Skin and its protective role","Skin forms a protective barrier between the body and its environment.",["Intact skin helps protect against infection.","Skin helps regulate temperature. Sweat cools the body as it evaporates. Blood vessels near the skin can widen to release more heat.","Skin changes can provide clues about health."],"Notice skin color changes that do not go away or new skin damage during care.","Assess skin across different skin tones and report concerning changes.","foundationRef4",["Which pair describes two normal functions of skin?",["Protecting underlying tissue and helping regulate temperature","Producing urine and regulating blood pressure directly","Digesting food and absorbing most nutrients"],0,"Skin provides a protective barrier and helps regulate body temperature."],"Compare two ways skin helps you on a hot day. Sweat evaporates from its surface and blood flow near the surface can help release heat."],
["muscles","body","Bones and muscles","Bones support the body while muscles help produce movement.",["Bones provide support and protect organs.","Muscles attached to bones pull on them to produce movement. Tendons connect muscles to bones. When a muscle contracts, the tendon transfers that pull to the bone.","Joints allow movement between bones."],"A patient with limited movement may require assistance with everyday activities.","Follow movement restrictions after injury or surgery.","foundationRef5",["A patient bends their elbow. How do skeletal muscles contribute to this movement?",["They push blood through the joint to move the bones","They pull on bones across the joint","They replace the support normally provided by the bones"],1,"Skeletal muscles produce movement by pulling on bones at joints."],"Bend and straighten your elbow. Different groups of muscles pull in opposite directions to move the joint."],
["assessment","skills","A simple patient assessment","Assessment means finding out how a patient is doing.",["Ask how the patient feels and what worries them.","Observe appearance, breathing and comfort.","Compare findings with the patient's usual condition and report changes. Pair what the patient tells you with what you observe. For example, note both their report of breathlessness and whether they pause to breathe while speaking."],"A patient says they feel different today: listen, observe and notify the appropriate nurse.","Call for help early if the patient appears seriously unwell; do not delay escalation to finish routine observations.","finalInitialRef1",["A patient says they feel different from usual. What information is useful in the initial assessment?",["Their diagnosis alone, without asking about the new symptom","The previous observation chart alone, without checking the current condition","Their description of the change together with current observations and baseline"],2,"Assessment combines the patient's report with observations and comparison to their usual state."],"Compare what the patient says with what you can observe. “I feel weak” and “needed help to sit up” give the team different pieces of information."],
["oralcare","skills","Mouth care","Mouth care supports comfort, cleanliness and dignity.",["Ask about preferences and ability to participate; explain care and obtain consent. Ask whether the person can hold a toothbrush or would prefer help with part of the task.","Use the individualized mouth and denture care plan, including swallowing precautions if applicable. Patients who are nil by mouth still need appropriate mouth care.","Observe the mouth and report new sores, swelling, bleeding, pain or other concerning changes."],"Offer assistance to a patient who cannot comfortably brush their own teeth.","If swallowing is impaired, confirm safe oral-care methods and required assistance before starting; do not independently offer water or mouth rinse.","bedsideRef5",["A patient needs help brushing their teeth. What should guide your care?",["The usual mouth-care routine for another patient","Their ability to participate and swallowing precautions","The supplies available, without checking the patient's needs"],1,"Adapt care to the patient's ability and safety needs."],"A patient wants to brush their own teeth but cannot open the toothpaste. Offer help with setup and let them do the part they can manage safely."],
["pressure","skills","Preventing pressure injuries","Pressure and sliding against a surface can damage skin and the tissue underneath.",["Check skin and pressure-injury risk as assigned, including changes in color, warmth or firmness. Pay attention to places such as the heels and tailbone, where bone sits close to the skin.","Help the patient reposition at intervals in their individual care plan.","Use prescribed pressure-relieving equipment and report areas of concern."],"A patient who cannot reposition independently may need scheduled assistance.","Report persistent color changes or skin damage. Do not rub or massage skin to prevent pressure injuries.","nicePressure",["A patient cannot change position independently. Which plan helps protect their skin?",["Keep the same position until they ask to move","Use the previous patient's repositioning schedule","Follow their individualized repositioning plan"],2,"Pressure prevention is individualized and includes appropriate repositioning."],"During assigned skin checks, describe a change by its location and what you feel or see. Changes in warmth or firmness may be easier to notice than color alone."],
["fluidchart","skills","Recording intake and output","A fluid chart records how much fluid a patient takes in and loses.",["Record measured fluids taken in and lost, using millilitres and the approved chart.","Include assigned oral, tube and IV fluids and measurable losses such as urine, vomit or drain output.","Record unmeasured losses as such and report incomplete or concerning records."],"Record a measured drink and urine output when fluid monitoring is prescribed. If a cup held 200 mL and 50 mL remains, the patient drank 150 mL. Record the amount taken.","Do not estimate unmeasured values as if they were measured.","fluidAssessment",["A urine collection was emptied before it could be measured. How should you record it?",["Record zero because there is no measurement","Enter the patient's usual output as a measured amount","Record that the output was not measured and report the limitation"],2,"Unmeasured output is not necessarily zero; accurate records identify missing measurements."],"An intake chart has a blank entry for lunch. Clarify whether intake was zero or simply unrecorded before adding the shift total."],
["handover","shift","Giving a clear handover","Handover means sharing important care information with the person taking over.",["Use approved patient identifiers and the local handover format.","Share current concerns, relevant recent changes and actions already taken.","State outstanding tasks and who is responsible; allow questions and confirm understanding. Include the timing of the next action, such as a repeat set of observations due in 15 minutes."],"Tell the receiving nurse about a new symptom and what action has already been taken.","Use a private approved handover process; urgent concerns should not wait for routine handover.","handoffGuidance",["A patient developed new dizziness and a repeat observation is still due. What should handover include?",["The change, actions already taken and who will complete the remaining check","Only the diagnosis because the observation chart is available","Only the completed tasks because the next nurse will find the outstanding check"],0,"Useful handover communicates current concerns, prior actions and outstanding care."],"End handover by confirming who will act on a pending result and what should happen if it is still missing at the agreed time."],
["falls","shift","When a patient falls","A patient fall needs prompt attention, even if the patient seems fine.",["Call for help and follow the workplace fall procedure.","If an injury is possible, avoid moving the patient unnecessarily unless there is immediate danger.","Report and record what happened as required. If you found the patient after the fall, record when and where you found them and what they told you happened."],"If you discover a patient on the floor, stay with them and summon help.","Do not attempt an unsupported lift or conceal the event.","specialtyCheck5",["You find a patient on the floor after an unwitnessed fall. They ask you to lift them back into bed. What should you do?",["Help them stand first because they can speak normally","Call for help and follow the fall-response procedure before unnecessary movement","Use a nearby chair to move them before reporting the fall"],1,"Possible injury requires assessment; do not attempt an unsupported lift or unnecessary movement unless immediate danger requires it."],"When reporting a fall, say whether it was witnessed and whether the patient describes hitting their head. Separate what you saw from what you were told."],
["team","shift","Working with the care team","Patient care is shared by people with different skills and responsibilities.",["Know which tasks you are trained and authorized to do.","Ask the appropriate team member if you need help.","Communicate important changes promptly and confirm that delegated instructions are understood. If a colleague asks you to repeat an observation, confirm which one, when it is due and whom to tell about the result."],"Ask the assigned nurse to clarify who is responsible for an unfamiliar task.","Do not assume delegation authorizes you to perform a skill beyond your competence.","nmcCode",["A colleague delegates a task outside your training. Which response supports safe teamwork?",["Accept because delegation establishes competence","Complete the task and discuss your uncertainty afterward","Clarify your competence and arrange appropriate assistance"],2,"Delegation does not remove the need for competence, authorization and supervision."],"When a colleague asks you to cover a task, repeat the assignment back and confirm who is following up the outcome."],
["reflection","shift","Learning from feedback","Reflection means thinking about an experience to learn from it.",["Think about what went well.","Choose one thing to improve next time. Make the goal specific, such as asking one open question before starting a supervised assessment.","Ask your supervisor for specific feedback."],"After a supervised assessment, write an anonymous learning point and a goal for next time.","Focus reflections on what you learned; omit details that could identify any person.","reflectiveLearning",["After supervised practice, which goal is useful?",["Repeat the same activity without reviewing feedback","Practice explaining vital signs and ask for feedback","Attempt a new unfamiliar task without supervision"],1,"Choose an achievable improvement goal with feedback."],"After a fictional scenario, write what you noticed, what you did and one thing you would do earlier next time."],
["drugnames","medication","Medicine names","A medicine may have a generic name and one or more brand names.",["A generic name identifies the active medicine; a brand name identifies a marketed product.","Products with the same generic name can have different strengths or release formulations. A modified-release version is designed to release medicine over a different period. Check the full name and formulation on the label.","Check the medicine, strength, form and route against the authorized order; ask a pharmacist if unsure."],"Ask a pharmacist or nurse when two packages look different but may contain the same medicine.","Never substitute a product without authorized verification.","medRights",["Two medicine packages show different brand names. Which information helps identify whether they contain the same active medicine?",["The similarity of their packaging","The generic name, checked against the authorized record","The brand name alone"],1,"The generic name identifies the active medicine, but any substitution still requires authorized verification."],"Compare two labels with the same generic name. Check whether the strength and release type are the same before treating the products as interchangeable."],
["routes","medication","How medicines enter the body","The route tells you how a medicine is given.",["Oral means taken by mouth. Sublingual means placed under the tongue, where the medicine is absorbed through the lining of the mouth.","Topical medicines are applied to a body surface as directed.","Injection routes deliver medicines into specified tissues or blood vessels."],"Check whether a medicine is prescribed orally or by another route before preparation.","Do not change the route or crush a medicine without authorized confirmation.","medRoutes",["A medicine is prescribed for oral administration. What does the route specify?",["It is to be applied to a body surface","It is to be delivered into a vein","It is to be taken by mouth"],2,"Oral describes administration by mouth; the route cannot be changed independently."],"Use the order to identify whether a medicine is meant to be swallowed, applied to the skin or given by another route."],
["allergy","medication","Allergies and side effects","A medicine allergy is a reaction involving the immune system. Unwanted effects of medicines are not always allergies.",["Confirm recorded allergies and ask what reaction occurred. Record the person's description of what happened, such as hives or swelling, along with the medicine name if known.","Document and communicate new or suspected allergies according to policy.","Seek immediate help for signs of a serious reaction."],"A patient reports a previous serious reaction: stop and clarify before administration.","New difficulty breathing, throat or tongue swelling, or collapse after a medicine needs emergency help.","drugAllergy",["Before medication administration, the patient describes a previous reaction that is not listed in the record. What should you do?",["Pause and communicate the reaction for clarification before proceeding","Proceed because the record contains no allergy entry","Decide independently that the reaction was not an allergy"],0,"The reported reaction must be clarified and communicated according to policy before administration."],"When someone recalls a reaction but cannot name the drug, document their description and bring the uncertainty to the team before administration."],
["labels","medication","Reading medication labels","A medicine label tells you which medicine it contains and its strength.",["Check the medicine name, strength and form. On a liquid medicine, the label may show how much medicine is in each millilitre. That is its concentration.","Check the expiry date and storage instructions.","Compare the label with the authorized order and clarify discrepancies before preparing or giving it."],"Two bottles have different strengths: verify which one matches the order.","Do not use unreadable, expired or improperly stored medication.","medRights",["The medicine name and dose appear correct, but its expiry date has passed. What is appropriate?",["Use it because the active medicine is correct","Do not use it and seek an approved replacement","Use it if the packaging remains sealed"],1,"Medication checks include expiry and storage, not only name and strength."],"Find the drug name, strength, form and expiry on a mock label. Then check each item against the practice order."],
["nutrition","comfort","Helping with meals","Food provides energy and nutrients and eating should remain as comfortable as possible.",["Confirm identity, diet order, fasting status and swallowing instructions before offering food or drink.","Check the person is alert and positioned as specified in the swallowing plan; allow time to chew and swallow.","Observe intake; stop feeding and seek help if swallowing becomes unsafe, and report poor intake. When reporting how much someone ate, add what made the meal difficult, such as fatigue or needing help opening packages."],"Offer meal assistance only after checking the care plan.","Clarify uncertain swallowing or fasting instructions promptly; follow the authorized plan rather than extending fasting on your own.","mealSkills",["A meal arrives for a patient whose swallowing instructions are unclear. What should you do?",["Offer a small portion to test whether swallowing is safe","Give the usual ward meal while waiting for clarification","Confirm the prescribed diet and swallowing plan before offering food"],2,"Food and fluids should not be offered until relevant swallowing and diet instructions are confirmed."],"A patient eats very little lunch. Ask whether the difficulty was appetite, discomfort, access to the meal or something else, and report what you learned."],
["hydration","comfort","Understanding hydration","Water supports circulation, temperature control and other body functions.",["Fluid needs depend on the person, illness and care plan.","When assigned, record drinks, other prescribed fluids and measurable losses.","Report reduced intake, unexpected changes or signs of fluid imbalance. When reporting poor intake, mention any barrier the patient describes, such as nausea or difficulty reaching their drink."],"A patient asks for more water: check for fluid restrictions before offering it.","Do not encourage extra fluid when restrictions or swallowing precautions are unclear.","fluidAssessment",["A patient asks for a second glass of water. What should you check first?",["How much the patient in the next bed drank","Their fluid and swallowing instructions","The usual daily fluid advice for healthy adults"],1,"Some patients have fluid restrictions or swallowing precautions."],"If someone needs help reaching their water, ask how they would prefer you to assist and check their current fluid and swallowing plan."],
["sleep","comfort","Supporting rest and sleep","Rest helps patients recover and cope with illness.",["Reduce unnecessary noise and light when possible.","Respect usual preferences and comfort needs. Ask what usually helps them settle at night and whether hospital routines have interrupted their usual sleep.","Coordinate routine care to limit unnecessary awakenings while maintaining all required checks."],"Ask a patient whether light or noise is disturbing their sleep.","Never skip prescribed checks simply to avoid waking someone.","sleepOpenRN",["A patient asks not to be woken overnight, but scheduled observations are required. What is appropriate?",["Cancel scheduled observations to support uninterrupted sleep","Reduce avoidable disturbance while maintaining required checks and discussing concerns","Combine all observations at the end of the night without checking the plan"],1,"Rest matters, but prescribed safety observations must be maintained unless the authorized plan changes."],"Ask which part of the night is hardest for the patient. A noisy room and difficulty falling asleep point to different support needs."],
["hygiene","comfort","Personal hygiene and comfort","Personal care helps maintain cleanliness, dignity and comfort.",["Ask about the patient's preferences and abilities.","Let the patient do what they can safely do themselves. Set supplies within reach and ask which part of the task the person would like help with.","Protect privacy and observe skin during care."],"Offer a choice of washing supplies to a patient who can assist with their own care.","Check mobility needs and water safety before assisting with washing.","foundationRef12",["A patient can wash their face but needs help bathing. What approach preserves independence?",["Let them wash their face safely and assist where needed","Complete every part of the bath without involving them","Leave all bathing to the patient without checking their abilities"],0,"Offer only the assistance needed for safe care."],"Offer the patient a choice of when and how to wash if the care plan allows. Set out the supplies they can reach independently."],
["diabetes","conditions","Diabetes","Diabetes means the body has trouble controlling blood sugar (glucose).",["Insulin helps regulate blood glucose.","In type 1 diabetes the body produces little or no insulin; in type 2 it responds less effectively to insulin and may not make enough.","Prescribed treatment and glucose monitoring help manage the condition. Meal timing and illness can affect glucose readings, so the context of the measurement helps the team interpret it."],"A patient may need glucose checks before meals.","Report unexpected results and symptoms promptly.","topic_diabetes",["Which statement distinguishes type 1 from type 2 diabetes?",["In type 1 the body responds poorly to insulin but always makes enough; in type 2 insulin is never produced","In type 1 the body makes little or no insulin; in type 2 it responds less effectively and may not make enough","Both types involve identical insulin production and response"],1,"Type 1 usually involves severe insulin deficiency; type 2 involves insulin resistance and relative or progressive insulin deficiency. Both may require insulin treatment."],"Compare a glucose reading before breakfast with one taken after lunch. Include the meal timing when discussing why the numbers may differ."],
["hypertension","conditions","High blood pressure","Hypertension means blood pressure stays higher than recommended over time.",["A person may not feel any symptoms.","Correct measurement matters.","Long-term management can reduce complications. Over time, high blood pressure can damage blood vessels and raise the risk of stroke and heart disease."],"A patient may feel well despite raised blood pressure.","Do not diagnose hypertension from a single routine reading.","topic_hypertension",["A patient feels well but has repeated raised blood pressure readings. Which statement is correct?",["High blood pressure always causes a headache","Feeling well confirms the reading is incorrect","High blood pressure can occur without symptoms"],2,"Hypertension can be present even without symptoms; appropriate assessment is needed."],"When discussing a high reading, include the measurement conditions and any earlier readings so the team can judge the pattern."],
["asthma","conditions","Asthma","Asthma affects the tubes that carry air into and out of the lungs.",["The airways can swell and become narrow. Symptoms can come and go. Exercise, smoke or a respiratory infection can trigger symptoms in some people.","Wheezing and cough may occur.","Prescribed inhalers may help control symptoms."],"A patient with asthma may report chest tightness.","Escalate significant or worsening breathing difficulty immediately.","topic_asthma",["A patient asks why asthma can make breathing difficult. Which explanation is most accurate?",["The airways can become swollen and narrowed","The main problem is reduced hemoglobin in the blood","The main problem is fluid loss from the digestive tract"],0,"Asthma involves variable airway narrowing and inflammation, which can obstruct airflow."],"When reporting breathlessness, include what the patient was doing when it started and whether it resembles their usual symptoms."],
["pneumonia","conditions","Pneumonia","Pneumonia is an infection of lung tissue.",["Cough, fever and difficulty breathing can occur.","Older adults may have few typical symptoms and may develop new confusion.","Observe breathing and alertness; report new or worsening symptoms. If breathing has changed, describe when it began and what you can see, such as faster breathing or more effort."],"A patient with pneumonia becomes more breathless.","Seek urgent help for significant breathing difficulty or other serious deterioration.","topic_pneumonia",["A patient with pneumonia becomes significantly more breathless during routine care. What should you do?",["Seek urgent help and report the breathing change","Wait for the next scheduled temperature measurement","Assume the change is expected because pneumonia affects the lungs"],0,"Pneumonia can affect breathing; significant new difficulty needs urgent assessment."],"In an observation report, compare current breathing effort, alertness and ability to talk or move with the previous check."],
["uti","conditions","Urinary tract infection","A urinary tract infection (UTI) affects part of the system that makes, stores or passes urine.",["Painful or frequent urination can occur with a urinary infection. Ask what changed from the patient's usual pattern, such as suddenly needing to pass urine more often.","Fever with new flank or back pain may indicate kidney infection and requires prompt assessment.","Report symptoms and follow the authorized testing plan; cloudy or strong-smelling urine alone is not enough to diagnose infection."],"Record and report new urinary symptoms.","Cloudy urine alone does not confirm infection.","safetyRecheck4",["Which finding warrants prompt assessment for a possible upper urinary tract infection?",["Cloudy urine without other findings","Fever with new side or back pain","An unchanged usual urinary pattern"],1,"Fever with flank or back pain may indicate pyelonephritis; cloudy urine alone does not establish urinary infection."],"When taking a urinary symptom history, state separately what the patient feels, what you observed and which samples were requested."],
["anemia","conditions","Anemia","Anemia means the blood has too little hemoglobin for the person's appropriate reference range.",["Hemoglobin carries oxygen in red blood cells.","Anemia has many possible causes.","Fatigue and breathlessness can occur. Ask which everyday activities now cause fatigue or breathlessness, such as walking to the bathroom."],"Unusual fatigue may warrant clinical assessment.","Do not assume all anemia is caused by iron deficiency.","topic_anemia",["A patient with anemia feels tired and breathless. Which blood component is directly related to oxygen transport?",["Hemoglobin in red blood cells","Platelets involved in clotting","White blood cells involved in immunity"],0,"Hemoglobin carries oxygen. Anemia has multiple causes and should not automatically be attributed to iron deficiency."],"In class, explain why a person with less hemoglobin may tire during activity. Hemoglobin helps carry oxygen to tissues."],
["dehydration","conditions","Dehydration","Dehydration means the body loses more water than it takes in.",["Vomiting, diarrhea and reduced intake can contribute to fluid loss.","Thirst, dry mouth and reduced urine output may occur.","Record intake and output as assigned and report concerns; confusion, fainting or absent urine need urgent assessment. Include when losses started and what the person has managed to drink since then."],"Record ongoing fluid losses when assigned.","Check restrictions and swallowing safety before offering fluids; escalate serious deterioration promptly.","dehydration",["A patient has repeated vomiting, poor intake and reduced urine output. Which concern should you report?",["Possible fluid loss exceeding intake","Adequate hydration because urine output is reduced","A confirmed diagnosis of kidney disease from urine output alone"],0,"Vomiting and poor intake may lead to dehydration; reduced output is a possible sign, not a diagnosis."],"Report when the patient last managed to drink and whether there have been ongoing losses, such as repeated vomiting."],
["constipation","conditions","Constipation","Constipation means passing stool is difficult or happens less often than usual for that person.",["Normal bowel habits differ between people.","Diet, activity and medicines can affect bowel habits. A change such as moving less after surgery can be relevant when you take a bowel history.","Report persistent or concerning changes."],"Ask about the patient's usual bowel pattern.","Report persistent abdominal pain, vomiting, inability to pass gas, blood in the stool or other serious symptoms promptly for assessment.","safetyRecheck1",["A patient reports a change in bowel habits. Which information helps establish whether the pattern is unusual for them?",["The bowel pattern of a patient of the same age","The time of the last meal without checking the usual bowel pattern","Their usual bowel pattern, recent changes and relevant symptoms"],2,"Normal bowel patterns vary, and persistent or concerning changes should be reported."],"Ask about changes in stool consistency or effort as well as frequency. A change can matter even when the person still passes stool."],
["temp","assessment2","Temperature","Temperature tells us how warm the body is.",["Use an approved thermometer and measurement site suited to the patient.","Record the reading, units, time and measurement site according to policy. For example, record that the reading was taken in the ear so a later result can be compared in context.","Interpret trends in context; different sites and devices may give different readings, so do not apply an assumed fixed correction."],"Report chills with an unexpected temperature.","A normal temperature does not exclude sepsis; report concerning symptoms or deterioration promptly.","sepsisTemp2025",["Two temperature readings were taken at different body sites. What is important before interpreting the change?",["Treat the numbers as directly comparable regardless of site","Assume the higher reading is necessarily an error","Consider the measurement sites, symptoms and trend"],2,"Temperature interpretation depends on the method, site and clinical context."],"When comparing two temperatures, check whether the same site and type of thermometer were used before interpreting a small difference."],
["pulse","assessment2","Pulse rate","Pulse rate tells us how many pulse beats occur in one minute.",["Assess the pulse rate as well as its regularity and strength. Regularity describes the spacing between beats. Strength describes how clearly each beat can be felt.","Use the approved counting method; if irregular, follow local instructions for a full-minute count or further assessment.","Compare with previous findings and the patient's condition."],"Report a new irregular pulse.","Escalate changes accompanied by serious symptoms.","vitals",["While measuring a pulse, you notice the beats are irregular. What should you do?",["Follow the approved irregular-pulse assessment method and report relevant changes","Record only a short count and omit the irregularity","Assume a regular rhythm because the average rate seems usual"],0,"Pulse assessment includes rhythm and strength as well as rate; irregular findings need appropriate assessment."],"When you report an irregular pulse, give the measured rate and how you checked it so the team can interpret the observation."],
["rr","assessment2","Respiratory rate","Respiratory rate is the number of breaths a person takes in one minute.",["Count breaths without unnecessarily changing the patient's breathing.","Notice the depth, regularity and effort of breathing. One rise and fall of the chest counts as one breath. Watch for extra movement around the neck or ribs.","Report significant changes or signs of respiratory distress."],"A patient uses extra effort to breathe.","Do not delay seeking help for breathing distress.","vitals",["A patient's respiratory rate is unchanged, but breathing now looks much harder. What is appropriate?",["Treat the breathing as unchanged because the count is the same","Recognize the increased effort and seek help as indicated","Wait for the rate to change before reporting the effort"],1,"Breathing effort, depth and pattern matter alongside respiratory rate; distress requires timely help."],"Observe quietly and describe whether the effort is the same throughout the measurement or varies from breath to breath."],
["bp","assessment2","Blood pressure","Blood pressure is the force of blood pushing against artery walls.",["Systolic is the upper number, reflecting pressure as the heart contracts.","Diastolic is the lower number, reflecting pressure between beats.","Use a correctly sized cuff and supported arm at heart level when appropriate. When taking a routine seated reading, support the patient's back and ask them to keep their feet flat on the floor."],"Choose the appropriate approved cuff.","Follow escalation policy for concerning readings or symptoms.","vitals",["Which description correctly matches the two numbers of a blood pressure reading?",["Diastolic reflects contraction; systolic reflects pressure between beats","Both numbers describe pulse frequency at different times","Systolic reflects pressure during contraction; diastolic reflects pressure between beats"],2,"The upper systolic and lower diastolic values reflect arterial pressure at different parts of the heartbeat."],"In skills practice, compare cuff sizes and identify the manufacturer’s fit markings before placing the cuff."],
["spo2","assessment2","Oxygen saturation","A pulse oximeter estimates how much hemoglobin in arterial blood is carrying oxygen, expressed as a percentage.",["The reading is an estimate, not a complete assessment of breathing.","Poor circulation, skin pigmentation, movement and nail polish may affect accuracy. Cold fingers can also interfere with the signal. Consider signal quality when a reading jumps or seems unexpected.","Consider the patient's symptoms, the reading and their prescribed oxygen target together."],"Check signal quality and report a concerning reading.","Never let a reassuring number override obvious breathing distress.","fdaPulseOx",["A patient is visibly struggling to breathe but the pulse oximeter reading looks reassuring. What should you do?",["Wait until the oxygen saturation falls before reporting","Seek urgent help based on the patient's condition","Repeat the measurement indefinitely before calling for help"],1,"A reassuring oxygen reading does not rule out serious breathing difficulty."],"When a patient looks unwell, describe their symptoms and breathing effort alongside the displayed saturation so the reading has context."],
["glucose","assessment2","Blood glucose checks","A blood glucose check measures blood sugar at that moment.",["Use an approved device and follow required patient checks. Record the time and relevant meal timing when required, so the care team can interpret the result.","For assisted testing use a disposable auto-disabling fingerstick device; never share lancing devices.","Use a dedicated meter when possible; if a professional meter is shared, clean and disinfect it after each use as instructed."],"A student performs an assigned check under supervision.","Wear gloves, clean hands, discard used lancets safely and report results as required. Seek urgent help for reduced consciousness; do not give oral intake when swallowing is unsafe.","cdcGlucose",["You are preparing assisted fingerstick glucose testing for a second patient. Which approach is appropriate?",["Reuse the same lancing device with a changed lancet","Use a new single-use fingerstick device and follow meter disinfection instructions","Use the shared meter without cleaning if there is no visible blood"],1,"Never share lancing devices; use approved single-use devices and disinfect shared professional meters as instructed."],"A patient has an unexpected bedside reading. Report the result with the time, symptoms and any recent meals or prescribed treatment you know about."],
["edema","assessment2","Recognizing swelling","Edema is swelling caused by extra fluid in body tissues.",["Swelling may affect one area or several areas.","There are several possible causes.","Observe location and changes. Describe whether swelling is on one side or both, where it starts and whether it has changed since the last check."],"Report new leg swelling.","New unexplained one-sided painful swelling needs prompt assessment. Swelling with new breathing difficulty or chest pain needs emergency help.","oedemaWarning",["A patient develops new swelling together with chest pain and breathing difficulty. What is appropriate?",["Activate emergency help","Wait until the next routine skin assessment","Record the swelling and review it at the end of the shift"],0,"Swelling associated with new chest pain or breathing difficulty requires emergency assessment."],"Describe the location precisely, such as whether swelling reaches the ankle or extends higher, so the next check can use the same landmarks."],
["conscious","assessment2","Alertness and responsiveness","A change in how awake or responsive a patient is may be a sign of illness.",["Know the patient's usual level of alertness and responsiveness. A report is clearer when it describes what is new, such as a patient who usually answers immediately now needing repeated prompts.","Notice new confusion, unusual drowsiness or difficulty waking; report significant changes promptly.","For sudden unresponsiveness, activate emergency help immediately and follow the local BLS assessment and response. Do not wait to complete a routine chart."],"A normally alert patient becomes unusually drowsy.","Sudden major changes in responsiveness require urgent help.","finalInitialRef1",["A previously alert patient becomes suddenly unresponsive. What should take priority?",["Activate emergency help and follow the local emergency procedure","Complete a routine assessment chart before seeking help","Recheck at the next scheduled observation time"],0,"Sudden unresponsiveness is an emergency; urgent help should not be delayed."],"Use observable words such as “opened eyes when called” to describe responsiveness and make the change easier to compare."],
["antibiotic","medication","Antibiotics","Antibiotics are medicines that treat certain infections caused by bacteria.",["They do not treat viruses themselves.","The care team chooses an antibiotic based on the infection and assessment.","Follow the authorized prescription. If a patient asks about a missed dose, check the instructions for that medicine with the supervising nurse or pharmacist."],"Help a patient obtain an explanation of their prescribed antibiotic.","Never suggest leftover antibiotics or independently change a course.","cdcAntibiotics",["A patient with a suspected viral illness asks whether to use leftover antibiotics. What is the best explanation?",["Any previous antibiotic can be reused if the symptoms are similar","Antibiotics treat susceptible bacteria, not viruses themselves, and require appropriate prescribing","Antibiotics are appropriate for all infections regardless of cause"],1,"Antibiotic choice depends on the infection and authorized prescription; leftover treatment is not appropriate."],"If a patient asks how long to take their medicine, check the written plan with the care team so the answer matches their prescription."],
["analgesic","medication","Pain-relieving medicines","Analgesics are medicines that help relieve pain.",["Different pain medicines have different benefits and risks.","Pain assessment guides evaluation. Ask what activity the pain limits. Being able to take a deeper breath or move more easily can help show whether treatment helped.","Check the order and monitor as required."],"Reassess pain after prescribed treatment.","Do not give extra doses without authorization.","medprocess",["A patient has received their prescribed pain relief. What is an important follow-up?",["Reassess their pain and monitor as required","Record the dose without assessing its effect","Decide on the next dose solely from the original pain score"],0,"Reassessment helps determine the effect of pain relief and guides authorized follow-up."],"At reassessment, use the same pain scale if suitable and ask whether the activity that was limited earlier is any easier."],
["diuretic","medication","Diuretics","Diuretics are medicines that usually help the kidneys remove extra salt and water in urine.",["They are prescribed for different conditions; monitoring depends on the medicine and patient.","Observe fluid balance and blood pressure as assigned. When fluid monitoring is assigned, the timing of urine output helps the team interpret it alongside the medication schedule.","Kidney function and blood electrolytes, including potassium, may need monitoring."],"Record output if ordered for a patient taking a diuretic.","Do not independently change medication or fluid restrictions.","diureticMonitoring",["A patient is prescribed a diuretic. Which observation is particularly relevant to its expected effects?",["Urine output and fluid balance","Swallowing ability as the primary measure of effect","Temperature alone as the primary measure of effect"],0,"Diuretics usually increase salt and water loss in urine; fluid balance, blood pressure and electrolytes may need monitoring."],"In a case discussion, connect the timing of the medicine, urine output and any reported dizziness so the team can review the whole picture."],
["prn","medication","As-needed medicines","PRN means a medicine may be given as needed, within the written order.",["Check the reason the medicine is prescribed and whether it applies now.","Check the previous dose, permitted interval and maximum amount in the order.","Reassess and record the response as required. For pain relief, ask whether the patient can now do something pain made difficult, such as changing position."],"Assess pain before a prescribed as-needed analgesic.","PRN does not mean a medicine may be given at any time.","medprocess",["A patient requests a prescribed as-needed medicine. What should you check before preparing it?",["Only whether the medicine remains on the active order","Current indication, previous dose, permitted interval and maximum amount","Only the time of the last scheduled medicine"],1,"PRN administration depends on assessment and the complete written order, not simply on a request."],"Two patients ask for the same as-needed medicine. Each patient’s own order, symptoms and previous dose time guide the required checks."],
["wound","skills","Observing wounds","Looking at a wound helps the care team notice healing and possible problems.",["Observe the wound or dressing as assigned, without disturbing it unnecessarily. Describe what changed since the last check, such as a larger area of drainage on the dressing.","Report increasing pain, redness, swelling, new or increased drainage (especially pus), spreading redness or fever. These findings need assessment and do not alone establish infection.","Follow the prescribed wound-care plan and infection prevention measures."],"Document changes during supervised dressing care.","Do not remove dressings or apply products without authorization.","woundGeneralMOH",["During assigned wound observation, you notice new redness, increasing drainage and pain. What should you do?",["Apply a different wound product independently","Record the wound as unchanged until the next dressing change","Report the new findings and follow the wound-care plan"],2,"New wound changes require appropriate assessment; products and dressing changes must follow authorization."],"Give a timed description of the dressing and compare it with the previous check. Specific observations are easier for the team to follow over time."],
["specimen","skills","Collecting specimens","A specimen is a sample, such as blood or urine, sent for testing.",["Confirm the test order and verify identity using the approved patient identifiers before collection.","Use the specimen-specific container and label it in the patient's presence with all required identifiers and collection details.","Match the label to the request and follow the required handling and transport procedure. Some tests need the collection time to interpret the result, so capture it when required."],"Check the container before urine collection.","If specimen identity is uncertain, stop and seek guidance through the laboratory's discrepancy procedure; never guess or independently amend identifiers.","bedsideRef3",["A collected specimen has no patient label, and you cannot verify its identity. What should you do?",["Stop and follow the approved specimen identification procedure","Label it using the bed nearest the collection area","Use the name of the patient whose test was most recently ordered"],0,"A specimen with uncertain identity must not be assigned to a patient by guessing."],"Before leaving the bedside, compare the sample label with the request and check which collection details the laboratory requires."],
["bedspace","comfort","A safe bedside","A well-organized bedside supports comfort and safety.",["Keep the call bell and needed personal items within easy reach. After moving the table or repositioning the patient, check again that they can reach the bell from their new position.","Check that the patient can use the call bell and understands how to request help.","Follow the individualized fall-prevention plan; bed rails require an individual safety assessment."],"Check that the patient can call for help before leaving.","Bed rails are not a universal fall-prevention solution.","finalInitialRef2",["A patient needs assistance to stand. Which check is important before leaving the bedside?",["The call bell is attached to the bed but cannot be reached","The bed rails are raised for every patient regardless of the plan","The call bell is within reach and the individual safety plan is followed"],2,"Patients need a way to obtain help; fall-prevention measures are individualized."],"Sit at the patient’s eye level and check whether the call bell and essential items are reachable from the position they will stay in."],
["anxiety","comfort","Supporting an anxious patient","Anxiety can affect comfort and communication.",["Listen and take the patient's worries seriously. Try an open question such as “Which part of the examination is worrying you most?”","Explain care simply.","Offer appropriate support and report changes."],"Ask what worries the patient before an examination.","Report new chest pain or breathlessness promptly; seek emergency help for severe symptoms according to local protocol. Do not assume anxiety is the cause.","chestSafety",["A patient says they are worried about a planned test. Which response is supportive?",["Ask what worries them and listen","Explain the schedule without asking about their concern","Tell them that most patients are not worried about this test"],0,"Listening and simple explanations support an anxious patient."],"Explain the next step in one short sentence and allow time for the patient’s question before giving more information."],
["cbc","labs","Complete blood count","A complete blood count (CBC) measures different parts of the blood.",["Hemoglobin and red cell measurements provide information about oxygen-carrying capacity. Hematocrit is the proportion of the blood made up of red blood cells. It is usually reported as a percentage.","White cell measurements help assess immune cells.","A platelet count measures the number of platelets, which help form blood clots."],"Review the CBC with your supervising nurse.","Interpret results in context; one result does not establish a diagnosis.","cbc",["A CBC reports a platelet count. Which function is most closely related to platelets?",["Helping form blood clots","Carrying most oxygen in the blood","Providing the main immune-cell count"],0,"Platelets contribute to clot formation; red cells carry oxygen and white cells have immune roles."],"Pick out the hemoglobin, white cell and platelet entries on a fictional report. Explain what each measures in one sentence."],
["electrolytes","labs","Electrolytes","Electrolytes are minerals with an electrical charge in body fluids.",["Sodium helps balance body fluids.","Potassium is important for nerves and muscles.","Blood tests help assess electrolyte levels. An electrolyte panel reports several substances separately. Check which electrolyte is flagged before reporting it."],"Report a flagged result using the local escalation pathway.","Never administer electrolyte replacement independently.","electrolytes",["Which substance is an electrolyte involved in nerve and muscle function?",["Hemoglobin","Potassium","Insulin"],1,"Potassium is a charged mineral in body fluids that supports normal nerve and muscle function."],"When a value is flagged, check the name of the electrolyte and the result’s units before discussing it with the nurse."],
["creatinine","labs","Creatinine","Creatinine is a waste product measured in blood to help check how the kidneys are working.",["Creatinine comes partly from normal muscle activity and is cleared mainly by the kidneys.","Muscle mass and other factors influence the result. The estimated glomerular filtration rate, or eGFR, uses creatinine and other information to estimate how well the kidneys filter blood.","A normal creatinine alone does not rule out kidney disease."],"Compare a new result with previous results when assigned.","Report significant changes; do not diagnose kidney failure from creatinine alone.","creatinine",["A patient's creatinine result is within the laboratory reference interval. Which interpretation is appropriate?",["Conclude that all kidney functions are normal","Ignore future changes as long as this result is normal","Consider the result with trends and other findings; it does not exclude all kidney disease"],2,"Creatinine is influenced by several factors and must be interpreted in context; one result does not exclude kidney disease."],"Compare two fictional results with their collection dates. A trend is easier to recognize when the values are kept in time order."],
["labglucose","labs","Laboratory glucose","A laboratory glucose test measures sugar in a blood sample.",["Glucose provides energy for the body.","Food intake, fasting status and illness can affect glucose results.","Check whether the ordered test is fasting or random. Bedside meter and laboratory values may differ; report unexpected differences and follow the local confirmation procedure. A random sample can be taken regardless of the last meal. A fasting sample has specific preparation instructions."],"Record whether a sample was fasting when required.","Follow prescribed escalation thresholds for abnormal results.","glucoseMethods",["Two blood glucose results were taken at different times relative to meals. What should you consider when comparing them?",["Meal timing, illness and the clinical context","Only which result was entered first in the chart","The two numbers without considering the circumstances"],0,"Meal timing and illness can affect glucose; interpret the results using the relevant clinical context."],"On a fictional report, identify the test name, collection time and whether fasting was documented before discussing the number."],
["urinalysis","labs","Urinalysis","Urinalysis is a test that looks at what is in a urine sample.",["Urine may be assessed by appearance, chemical tests or microscopy. A dipstick has small pads that change color in response to substances in the urine.","Use the collection method requested for the test.","Results need interpretation with symptoms and other findings."],"Use the approved specimen container and instructions.","Do not diagnose an infection from a dipstick finding alone.","urineSpecific",["A urine dipstick is abnormal. Which interpretation is appropriate?",["Diagnose a urinary infection from the dipstick alone","Consider the result alongside symptoms and other findings","Treat every abnormal dipstick as proof of the same condition"],1,"Urinalysis provides useful information, but a dipstick result alone does not establish a urinary infection."],"Practice checking the collection method before you obtain a sample. The team needs to know how it was collected when interpreting the result."],
["culture","labs","Understanding cultures","A culture is a laboratory test that can help grow and identify microorganisms from a sample.",["The type of sample depends on the suspected infection.","Follow the approved collection instructions to reduce contamination.","Cultures take time to grow. The team interprets results with symptoms and other findings. When bacteria grow, a lab may also test which antibiotics are likely to work against them."],"Check collection instructions for an ordered specimen.","Do not delay urgent care while awaiting a culture result.","labCulture",["A culture has been collected from a patient who is becoming seriously unwell. What matters while waiting for the result?",["Wait for the culture result before reporting the deterioration","Assume the organism is known from the sample type","Continue urgent assessment and care according to the clinical plan"],2,"Cultures may take time and must not delay urgent care."],"A preliminary result and a final culture report may be issued at different times. Say which one you are passing on during handover."],
["labflags","labs","Reading a laboratory report","A lab report may mark a result outside its reference range.",["Use the units and reference interval printed on the report. Different labs can use different methods and units. Check those details when comparing a new result with an older one.","Results outside the range do not always indicate disease, and normal results do not exclude it.","Follow the urgent reporting procedure for critical values."],"Check the patient identity, test name and units before reporting.","A normal result does not rule out all illness.","labResults",["A laboratory reports a critical result. What should a student do?",["Wait for a repeat result before informing anyone","Follow the urgent reporting process and inform the responsible team","Treat it as a routine result until the next handover"],1,"Critical results require the approved urgent reporting process; the clinical team interprets them in context."],"Try a mock report using the exact test, value, units and collection time. Use the local critical-result process when it applies."],
["labprep","labs","Preparing for a lab test","Different laboratory tests may need different kinds of preparation.",["Check the order and patient identity.","Some tests require specific timing or fasting. If the patient has already eaten or the collection time has passed, ask the team to confirm what to do before collecting.","Explain the process within your role."],"Clarify whether fasting is required before an ordered blood test.","Do not withhold meals or medicines without authorized instructions.","labPreparation",["A patient asks whether to take their morning medicines before a fasting blood test, but instructions are unclear. What should you do?",["Tell them to omit all medicines until after the test","Clarify the authorized test-specific instructions","Tell them to take everything without checking the test instructions"],1,"Some tests need specific preparation. Students should not independently withhold medicines or food."],"Ask the patient to repeat the approved preparation instructions in their own words so the team can identify any misunderstanding."],
["preop","surgical","Before surgery","Preoperative means before surgery. Nurses help patients prepare safely.",["Confirm the patient's identity and check the planned operation, site and consent as assigned.","Confirm allergy information and report any discrepancy or incomplete preparation.","Follow the prescribed fasting instructions and the local surgical checklist. During a fasting check, record what the patient last ate or drank and when, using the approved process."],"A patient reports a new allergy during preparation.","Notify the team about discrepancies; do not independently clear a patient for surgery.","whoSurgery",["During preparation for surgery, the patient describes an allergy not recorded in the checklist. What is appropriate?",["Mark the allergy check complete because the record has no entry","Leave clarification until the patient returns from surgery","Report the discrepancy to the surgical team before transfer"],2,"Accurate allergy information and completed safety checks matter before surgery."],"The patient mentions that a planned preparation step was missed. Record what they said and tell the perioperative team before moving forward."],
["postop","surgical","After surgery","Postoperative means after surgery. Nurses watch recovery and help patients stay comfortable.",["Complete planned observations, including respiratory rate, oxygenation, circulation and alertness.","Assess pain, comfort and the surgical site; notice unexpected bleeding or changes from baseline. Ask whether pain makes it hard to breathe deeply, cough or move. That tells the team how pain is affecting recovery.","Escalate serious breathing problems, new reduced responsiveness or circulatory changes immediately rather than waiting for routine checks."],"A patient becomes unusually drowsy after returning to the ward.","Escalate a significant change promptly rather than waiting for routine observations.","safetyRecheck2",["After surgery, a previously responsive patient becomes difficult to wake. What is the priority?",["Escalate the change immediately","Wait for the next scheduled observation to confirm the change","Assume the patient is sleeping normally after surgery"],0,"A new reduction in responsiveness can be deterioration and requires immediate escalation."],"Before handing over a change after surgery, note the last observations, the time of the change and who has been informed."],
["dressings","surgical","Surgical dressings","A dressing covers and protects a wound and may soak up fluid.",["Check the wound-care plan before touching the dressing.","Observe and report new heat, redness, swelling, pain or unexpected drainage. Describe the location and amount of drainage and whether it has increased since the previous observation.","When assigned to change a surgical dressing, use the approved aseptic non-touch method under required supervision."],"A dressing develops increasing bloody drainage.","Report unexpected bleeding; do not independently remove a surgical dressing.","niceSSI",["During a surgical dressing check, you notice increasing bloody drainage. What should you do?",["Cover the drainage and wait for the next planned dressing change","Report the finding promptly and follow the wound-care plan","Remove the dressing independently to investigate the bleeding"],1,"Unexpected bleeding needs clinical assessment; dressing management must follow the authorized plan."],"If the outside of a dressing looks different from the earlier check, compare the documented size and appearance of the mark with what you see now."],
["drains","surgical","Understanding surgical drains","A surgical wound drain helps remove fluid from an operation site. Different devices require different care.",["Identify the type of drain and read its care plan.","Observe the amount and appearance of drainage when assigned. Use the agreed recording interval so the team can tell which period each measured amount covers.","Keep the drain secure and report new leakage, disconnection or unexpected changes."],"Notify the nurse if a drain becomes disconnected.","Do not clamp, strip or remove a drain without authorization.","drainExample",["A surgical drain becomes disconnected during routine care. What is the safest response within a student's role?",["Reconnect it without checking the device or procedure","Clamp and remove the drain independently","Seek help and follow the device-specific instructions"],2,"Drain disconnection requires prompt help and management according to the specific device and care plan."],"When two drains are present, check which drain each output belongs to before entering the readings on the chart."],
["postmobility","surgical","Moving after surgery","Moving safely after surgery can support recovery.",["Check current orders for movement, weight-bearing and required assistance before mobilizing. Before the first walk, confirm how far the patient is expected to go and which staff or equipment should be ready.","Assess the patient's current ability and use prescribed equipment and staff assistance.","Stop and report dizziness, new pain or unexpected symptoms; reassess before proceeding."],"Arrange supervised help for an initial walk when required.","Do not mobilize someone against restrictions or when unsafe.","specialtyCheck8",["A postoperative patient wants to walk for the first time. What should you establish beforehand?",["Current movement restrictions and required assistance","The distance they usually walk at home without checking the current plan","Whether they feel confident enough to walk alone"],0,"Safe postoperative mobility depends on current restrictions, ability and assistance."],"Ask how the patient felt during the first assisted walk and record the distance and help used when the care plan requires it."],
["discharge","surgical","Preparing for discharge","Discharge preparation helps patients know what to do after leaving hospital.",["Review approved home-care instructions, medicines, follow-up and warning signs with the team. Make sure the instructions say who to contact for a question and which service to call if a warning sign develops.","Use simple language and ask the patient to explain important instructions in their own words.","Report concerns about understanding or the ability to manage care at home before discharge."],"Ask a patient to repeat how they will obtain follow-up care.","Do not invent instructions or independently change the treatment plan.","ahrqDischarge",["A patient cannot explain their home-care instructions in their own words. What should you do?",["Assume the written instructions are enough","Clarify the explanation and report unresolved concerns before discharge","Ask them to repeat the exact words without checking meaning"],1,"Teach-back identifies gaps in understanding; unresolved concerns should reach the responsible team."],"Ask the patient or agreed caregiver to tell you what they will do first when they get home and whom they will contact if they need help."],
["chain","infection","How infections spread","Infection can spread when germs reach someone who may become infected.",["Hands and objects carrying germs can spread infection. For example, germs can move from a touched bed rail to a hand and then to shared equipment.","Some organisms spread through droplets or airborne particles.","Precautions depend on the organism and task."],"Clean shared equipment as directed before using it for another patient.","Follow standard and additional precautions as indicated.","cdcCore",["A reusable item is moved from one patient's bedside to another. Which action helps interrupt infection transmission?",["Use fresh gloves but skip equipment cleaning","Clean only the visibly marked part without checking the approved procedure","Clean or disinfect the item according to policy and perform hand hygiene as indicated"],2,"Hands and shared objects can spread microorganisms; appropriate cleaning and hand hygiene reduce that risk."],"In a skills scenario, trace how microorganisms could travel from a bedside surface to shared equipment and identify where hand hygiene breaks that route."],
["gloves","infection","Using gloves safely","Gloves reduce exposure during tasks that require them.",["Wear gloves when indicated by the task and exposure risk.","Change gloves between patients and when moving from contaminated to clean tasks as required. When a task changes, pause and ask yourself whether your gloves have touched anything that could contaminate the next item.","Clean hands before putting gloves on and after taking them off."],"Remove contaminated gloves before touching clean supplies.","Gloves never replace hand hygiene.","hand",["You finish a contaminated task and need to begin a clean task for the same patient. What should you do?",["Change gloves and perform hand hygiene as required before the clean task","Keep the same gloves because the patient is unchanged","Wipe the gloves and use them for the clean task"],0,"Gloves can transfer contamination between tasks even with the same patient."],"Before touching a clean supply drawer after a care task, check whether the gloves you are wearing could transfer contamination."],
["cleanaseptic","infection","Clean and aseptic technique","Clean and aseptic techniques help reduce contamination during care.",["Choose the approved technique based on the procedure and its infection risk.","Keep vulnerable body sites and the equipment surfaces that contact them protected from contamination. A sterile dressing surface that will touch the wound is an example of a part that needs protection.","Perform hand hygiene and use the prescribed protective equipment and aseptic field; follow supervised training."],"Ask which technique is required before dressing care.","If an equipment part that must remain aseptic is contaminated, stop and obtain guidance on replacing it before continuing.","bedsideRef4",["An item that must remain aseptic touches a contaminated surface. What is appropriate?",["Continue because the contact was brief","Stop and obtain guidance on replacing the contaminated item","Use the item if no dirt is visible"],1,"An item can become contaminated without visible dirt; follow the approved replacement procedure."],"Before supervised practice, identify which part of the dressing will contact the wound and how you will keep it protected."],
["equipment","infection","Cleaning shared equipment","Shared equipment can carry microorganisms between patients.",["Use the approved cleaning and disinfection process for the equipment.","Follow product instructions, including the required wet contact time where applicable. Wet contact time means how long the surface needs to stay wet with the disinfectant for it to work as intended.","Clean and reprocess reusable equipment between patients or when soiled, as required."],"Follow local guidance for cleaning a reusable blood pressure cuff.","Do not mix cleaning chemicals or use unapproved products.","cdcCore",["A disinfectant's instructions specify a wet contact time. What should you do when cleaning shared equipment?",["Wipe it dry immediately regardless of the instructions","Use a stronger unapproved chemical instead","Follow the approved product instructions, including the contact time"],2,"Approved cleaning and disinfection depend on following the product and equipment instructions."],"Find the product’s required wet contact time in a simulation. Explain how you know when the shared item is ready to use again."],
["linen","infection","Handling used linen","Used linen may contain microorganisms or body fluids.",["Use appropriate precautions when handling used linen.","Handle linen gently and avoid shaking it against yourself or the environment.","Place used linen directly in the approved collection container according to policy. Check where the collection bag is before starting so used linen can go directly into it."],"Place used linen in the approved container.","Do not place contaminated linen on clean supplies or the floor.","finalInitialRef8",["You remove used bedding during patient care. Which approach is appropriate?",["Avoid shaking it and place it in the approved collection container","Shake it out before placing it in the container","Place it temporarily with clean supplies"],0,"Handle used linen in a way that reduces spread of contamination."],"Decide in advance where used linen will be collected so you can handle it directly into the approved container."],
["exposure","infection","Reporting an occupational exposure","Needlestick or body-fluid exposure needs timely attention.",["Wash a needlestick or cut with soap and water; rinse exposed mucous membranes with water and irrigate eyes with clean water or saline.","Report the exposure immediately to your supervisor or occupational health team. Be ready to describe what happened, when it occurred and which part of your body was exposed.","Get prompt medical assessment through the approved exposure procedure."],"Report a sharps injury immediately rather than waiting until shift end.","Do not wait for symptoms or the end of the shift before reporting an exposure.","cdcExposure",["A student has a needlestick injury and has completed immediate first aid. What is the next step?",["Wait until the end of the shift to report if the injury still hurts","Report immediately and obtain prompt exposure assessment","Arrange assessment only if symptoms appear"],1,"Exposure assessment can be time-sensitive, even if there are no symptoms."],"In a drill, locate the occupational health instructions and practice stating the time, type of exposure and body area involved."],
["oxygenintro","skills","Understanding oxygen therapy","Supplemental oxygen is extra oxygen given when clinically needed.",["Different devices deliver oxygen in different ways. Record the oxygen device, flow and saturation as required by policy. A nasal cannula sits at the nostrils, while a mask covers the nose and mouth. Include the actual device when reporting an oxygen saturation.","Follow the prescribed oxygen saturation target, device and monitoring plan or the authorized emergency protocol.","Oxygen intensifies combustion. Keep it away from smoking, flames and other ignition sources, and follow local safety rules."],"Check the prescribed device and report concerns to the nurse.","Do not independently adjust oxygen outside authorized protocols; escalate respiratory distress.","oxygenBts",["A patient is receiving supplemental oxygen. What should guide its use and monitoring?",["The same oxygen setting used for all patients","The device type alone without considering the prescribed target","The authorized prescription or emergency protocol and prescribed target"],2,"Oxygen delivery and monitoring depend on the clinical plan and authorized protocols."],"When handing over an oxygen saturation, add whether it was measured on room air or with oxygen and name the delivery device if one was in use."],
["ivintro","skills","Understanding peripheral IV access","A peripheral IV is a small tube placed in a vein for prescribed treatment.",["Observe the IV site and dressing when assigned. Compare the appearance of the skin around the IV with nearby skin and ask about any new discomfort.","Report new pain, warmth, redness, swelling, leakage or device malfunction promptly.","Keep the site protected and do not touch or manipulate the catheter unnecessarily."],"Tell the nurse if the patient reports new pain at an IV site.","If IV leakage into tissue is suspected, alert the supervising nurse immediately and stop the infusion promptly within your authorized role and local procedure. Do not flush a suspected extravasation or remove the cannula independently.","ivSafetyHse",["During an IV-site check, you notice new pain, swelling and leakage. What should a student do?",["Stop use of the affected IV, seek prompt assessment and follow the authorized local procedure","Continue using the IV until the dressing is due for a change","Flush the IV independently to check whether it works"],0,"Pain, swelling or leakage may indicate infiltration or extravasation. Stop the infusion and obtain prompt assessment; do not flush the affected IV."],"A patient says an IV site started stinging during treatment. Pass on when the discomfort began and any site changes you noticed."],
["catheterintro","skills","Understanding urinary catheters","A urinary catheter is a tube that drains urine from the bladder.",["Observe urine output and the drainage system as assigned.","Keep the drainage system closed, the tubing free of kinks and the bag below bladder level, off the floor. After repositioning a patient, check that the tubing is free of kinks and the bag is still in the correct position.","Report leakage, unexpected changes or a break in the drainage system promptly."],"Report leakage or a new unexpected change in output.","Do not disconnect, insert or manipulate a catheter without the required training and authorization.","cdcCatheter",["During assigned catheter care, you notice the drainage bag is above bladder level. What should guide your response?",["Disconnect the tubing to reposition the bag","Maintain the bag below bladder level, off the floor, within the approved care plan","Leave the bag above the bladder until the next shift"],1,"The drainage system should remain closed and the bag should be below bladder level and off the floor."],"After a bed-to-chair transfer, check that the tubing has room to move without pulling and the bag is still below bladder level."],
["bedbath","comfort","Helping with a bed bath","A bed bath can support hygiene when a patient cannot wash independently.",["Explain the care and ask permission.","Let the patient help with washing when it is safe.","Maintain privacy and comfort; report observed skin changes to the supervising nurse. Ask about water temperature and comfort during the bath, particularly when the patient is tired or in pain."],"Offer appropriate choices and cover areas not being washed.","Check movement restrictions and required assistance before repositioning.","hygienePractice",["During a bed bath, a patient can safely wash some areas themselves. Which approach supports dignity?",["Complete every part without involving the patient to save time","Leave the patient uncovered while gathering supplies","Ask permission, preserve privacy and support their participation"],2,"Respecting choices, privacy and safe independence supports dignity."],"Pause periodically to check how the patient feels and whether they want a rest or a change in position."],
["bowelcare","comfort","Supporting bowel care","Bowel care helps patients pass stool comfortably and safely.",["Ask about usual bowel habits, the last bowel movement and recent changes. Ask whether stools have become harder to pass or whether the person is going less often than usual.","Provide safe access to toilet facilities.","Record and report changes as assigned."],"Arrange appropriate assistance for a patient needing the toilet.","Do not administer laxatives or perform rectal procedures without authorization.","bowelAssessment",["A patient needs help accessing the toilet. Which action supports safe bowel care?",["Check assistance needs and provide safe toilet access","Encourage independent walking without checking mobility restrictions","Give a laxative independently instead of checking the care plan"],0,"Bowel care includes safe toilet access, observation and reporting within the authorized plan."],"Ask how the patient usually manages toileting and whether privacy, mobility or pain is making it harder today."],
["childgrowth","pediatric","Growth and development","Children grow in size and learn new skills as they get older.",["Growth describes changes in size, such as height and weight. Plotting measurements over time helps the team see the child's growth pattern.","Development includes movement, communication, thinking and social skills.","Report concerns about missed milestones or loss of previously learned skills; milestone lists are not diagnostic tests."],"Discuss a caregiver's concerns about a child's development with the team.","Do not diagnose a developmental delay from a single observation.","childMilestones",["A caregiver reports that a child has lost a skill they previously learned. What is the appropriate response?",["Assume all developmental changes are normal","Report the concern for assessment rather than diagnose from a checklist","Use a single missed milestone to confirm a diagnosis"],1,"Loss of an acquired skill warrants assessment; milestones alone do not establish a diagnosis."],"Look at several measurements plotted over time. Ask the supervising nurse what the pattern shows and how the child’s age is accounted for."],
["childcommunication","pediatric","Talking with children","Talk to children in ways they can understand at their age.",["Use words and explanations suited to the child's age and understanding. Try a short explanation about what the child will see or feel, such as a cuff giving their arm a gentle squeeze.","Explain what will happen before care; take the child's report of discomfort seriously.","Listen to the child and involve their caregiver appropriately, respecting individual communication needs."],"Show a child a blood pressure cuff before an observation.","Never promise that a procedure will not hurt if you cannot know that.","specialtyCheck10",["A child asks whether a planned procedure will hurt. What is a helpful response?",["Explain honestly in familiar words and listen to the child's concerns","Promise that there will be no pain regardless of the procedure","Avoid discussing the procedure until it is finished"],0,"Honest, age-appropriate explanations support trust and reduce uncertainty."],"Offer a small choice a child can safely make, such as which arm to show first, and explain the part that still needs to happen."],
["childvitals","pediatric","Children's vital signs","Normal vital sign ranges are different for children of different ages.",["Compare observations with the approved age-specific chart.","Use equipment appropriate to the child's size.","Consider trends, activity, distress and the child's overall condition. If a child was crying during the reading, include that detail when you report it. It helps the team interpret the result."],"Check the child's age before comparing a pulse reading with a reference.","Do not apply adult thresholds automatically; follow pediatric escalation policy.","childRanges",["A child's pulse differs from the adult reference range. What should guide interpretation?",["The usual adult range without adjustment","The approved age-specific range, current condition and trends","The child's age alone without checking observations"],1,"Pediatric observations require age-appropriate interpretation in clinical context."],"In a practice scenario, compare observations from a child at rest and while upset. Note the conditions alongside each result."],
["childpain","pediatric","Pain in children","Children may show pain in different ways.",["Ask the child to describe pain when they can communicate it.","Choose an approved self-report or behavior-based tool appropriate to age and ability.","Observe behavior, ask caregivers about changes and reassess after care. A caregiver may recognize that their child is unusually still or harder to comfort than usual."],"Use the assigned pediatric pain scale with supervision.","Do not assume a quiet child has no pain.","childPainSpecific",["A child is unable to describe their pain using numbers. What should guide assessment?",["An adult numeric scale used regardless of communication ability","The caregiver's estimate without observing the child","An approved age- and ability-appropriate tool with observation and caregiver input"],2,"Choose a suitable pain assessment method and consider behavior, self-report when possible and caregiver observations."],"Ask what the child usually does when uncomfortable. Use that information alongside the approved scale and your own observations."],
["childfluid","pediatric","Fluid balance in children","Babies and children can lose too much body water when they are ill.",["Notice reduced drinking and fewer wet diapers or less urine. If a caregiver reports fewer wet diapers, ask how many there have been and when the last one was.","Look for unusual sleepiness or other changes in behavior.","Record intake and losses when assigned; report concerning changes."],"A caregiver reports fewer wet diapers than usual.","Get urgent help if a baby is difficult to wake, has marked reduction in intake or appears seriously unwell.","childUrgent",["An infant who has been ill is drinking less and has fewer wet diapers than usual. What concern should you report?",["Adequate hydration because the infant is drinking some fluid","A confirmed diagnosis of kidney disease from diaper count alone","Possible dehydration and a change from usual intake and output"],2,"Reduced drinking and urine output can suggest dehydration and require appropriate assessment."],"In a handover drill, describe drinking, urine or wet diapers and any vomiting together, along with when each changed."],
["childmed","pediatric","Medication safety in children","Giving medicine to children requires extra safety checks.",["Confirm the child's identity and verify a current documented weight in kilograms for weight-based medication checks.","Check the medicine, formulation, concentration, dose units and route against the authorized order; ask the supervising nurse or pharmacist about discrepancies. Read both the dose unit and the concentration on the label. Liquid products can look similar while containing different amounts per millilitre.","Clarify missing or inconsistent information and follow required independent checks and supervision."],"Clarify an order if the recorded weight is uncertain.","Never calculate or administer an unfamiliar pediatric dose independently.","childPharmacy",["A child's prescribed medicine requires a weight-based check, but the recorded weight is missing. What should you do?",["Stop and clarify the current documented weight with the supervising team","Estimate weight from age without checking","Use the dose given to another child of similar age"],0,"Weight-dependent medication checks need reliable current information and required supervision."],"Check that the recorded weight includes its unit and date. Ask the supervising nurse to clarify any weight that is uncertain."],
["childfamily","pediatric","Family-centered care","Parents and caregivers often know what is normal for their child.",["Listen when caregivers describe changes. Ask what the child usually does when tired, uncomfortable or frightened. The answer gives you a baseline for comparison.","Involve the child in decisions in a way they can understand.","Respect cultural preferences and the child's privacy; involve caregivers as appropriate to the child's needs and applicable rules."],"Ask a caregiver what usually comforts the child.","Report safety concerns promptly through the designated safeguarding process; follow local rules on confidentiality and information sharing.","specialtyCheck10",["A caregiver says their child is much quieter than usual even though the child has not complained. How should you respond?",["Use the caregiver's report alone to confirm a diagnosis","Dismiss it because the child has not described a symptom","Take the concern seriously and include it in assessment"],2,"Caregivers may recognize meaningful changes from the child's usual behavior."],"Invite the caregiver to describe the child’s normal routine, then ask the child directly about preferences when they can answer."],
["childbreath","pediatric","Recognizing breathing difficulty in children","A child with breathing difficulty may breathe harder or behave differently.",["Notice unusually fast or difficult breathing, grunting or pulling in of the chest under the ribs. When you call for help, describe whether the effort is visible at rest or mainly when the child is feeding or active.","Observe feeding, alertness and changes in skin or lip color.","Call for help promptly if the child shows signs of breathing difficulty."],"A child has visibly increased breathing effort and cannot feed normally.","Severe difficulty breathing, blue or grey lips or reduced responsiveness requires emergency help.","childUrgent",["A child develops grunting and pulling in of the chest under the ribs. What is appropriate?",["Wait for the child to describe being breathless","Assume the effort is normal if the child is still awake","Recognize breathing difficulty and seek urgent assessment"],2,"Grunting and chest retractions suggest respiratory distress and require urgent assessment."],"In a simulation, practice reporting breathing effort, alertness and the ability to feed or speak in a single brief update."],
["pregnancy","maternity","Understanding pregnancy","During pregnancy the body changes to support the growing baby.",["The uterus (womb) grows as pregnancy progresses.","The placenta transfers oxygen and nutrients to the fetus and removes waste and carbon dioxide; the two blood supplies normally remain separate. The umbilical cord carries fetal blood between the baby and the placenta.","Pregnancy checkups monitor the health and wellbeing of the pregnant person and baby."],"A patient attends routine antenatal follow-up.","Report concerning symptoms to the maternity team rather than assuming they are normal pregnancy changes.","specialtyCheck12",["Which structure supports oxygen and nutrient exchange between the pregnant person and the fetus?",["Placenta","Cervix","Uterine muscle"],0,"The placenta supports exchange of oxygen, nutrients and waste between the circulations."],"Draw two separate loops for the pregnant person’s and fetus’s circulation, then mark the placenta between them where exchange takes place."],
["antenatal","maternity","Antenatal appointments","Antenatal care means healthcare during pregnancy.",["Follow the planned pregnancy checks.","Blood pressure and other tests may be checked.","Give the patient a chance to ask questions. A simple question to invite discussion is “What would you like to understand before your next visit?”"],"Help a patient understand the purpose of a scheduled appointment.","Urgently escalate severe headache, vision changes, significant bleeding, fluid leakage or reduced fetal movement when movements are established.","maternalWarning",["At an antenatal visit, a patient reports a new severe headache and visual disturbance. What should you do?",["Wait for the next routine antenatal visit","Urgently escalate the symptoms to the maternity team","Assume these symptoms are normal pregnancy changes"],1,"Severe headache and visual changes are maternal warning signs requiring urgent assessment."],"Explain what will happen at the appointment within your role and check whether the person needs support with communication or access."],
["labor","maternity","Understanding labor","Labor is the process that leads to birth.",["During labor, uterine contractions help the cervix open. The cervix is the opening at the lower end of the uterus. It opens gradually during the first stage of labor.","The baby is delivered during the second stage; the placenta follows in the third stage.","The maternity team monitors the parent and baby's wellbeing."],"Provide reassurance and help a patient contact the assigned midwife or nurse.","Do not perform vaginal examinations or make delivery decisions without authorization.","laborSpecific",["Which sequence describes the basic stages of labor taught in this lesson?",["Birth of the baby, cervical opening, delivery of the placenta","Delivery of the placenta, cervical opening, birth of the baby","Cervical opening, birth of the baby, delivery of the placenta"],2,"The cervix opens during the first stage, the baby is born during the second, and the placenta follows in the third."],"Practice explaining the three stages in everyday words, then identify which questions you would refer to the midwife."],
["postpartum","maternity","Care after birth","Postpartum means the period after birth. Care supports recovery and adjustment.",["Observe the parent's health according to the care plan. Ask about symptoms such as a severe headache that persists or changes in vision. Both can be urgent warning signs after birth.","Offer appropriate comfort and feeding support.","Report unexpected symptoms or concerns."],"Ask the patient about pain and how they are feeling.","Urgently escalate heavy bleeding, fainting, severe headache, chest pain or difficulty breathing. Serious pregnancy-related problems may occur during the year after birth.","maternalWarning",["A patient develops heavy bleeding and feels faint after birth. What is appropriate?",["Activate emergency maternity help immediately","Wait for the next scheduled observations","Assume this is expected without further assessment"],0,"Heavy bleeding with faintness after birth may indicate postpartum hemorrhage and shock; activate emergency help immediately."],"If someone reports a new symptom after birth, pass on when it started, how it has changed and any associated symptoms. Follow the local urgent response pathway as indicated."],
["newbornwarm","maternity","Keeping a newborn warm","Newborn babies can lose body heat easily.",["Dry and keep the baby warm after birth according to the maternity care plan. A wet baby loses heat as the moisture evaporates, which is why drying after birth matters.","Support supervised skin-to-skin care when appropriate, keeping the baby's airway visible and clear.","Monitor temperature and wellbeing as assigned; avoid overheating."],"Help the team prepare appropriate dry clothing and blankets.","Do not use unapproved heat sources or leave a newborn unattended in unsafe positions.","newbornThermal",["During approved supervised skin-to-skin care, what is an important safety check?",["Cover the baby's face to prevent heat loss","Keep the baby's airway visible and clear while maintaining warmth","Use an unapproved heat source if the baby feels cool"],1,"Newborn thermal care must preserve a clear airway and avoid unsafe heat sources."],"During newborn care practice, talk through how you will prepare warm dry materials and observe the baby during supervised skin-to-skin care."],
["feeding","maternity","Supporting infant feeding","Help families feed their babies safely and respectfully.",["Respect the family's feeding goals and follow the individualized feeding plan.","Notice hunger and fullness cues, such as turning toward or away from the breast or bottle; do not force feeding. Pause when the baby turns away or stops sucking, and use the feeding plan to guide what happens next.","Report poor feeding promptly. Difficulty waking, breathing problems or markedly reduced wet nappies require urgent assessment."],"Arrange help from a qualified feeding professional when needed.","Do not pressure families or independently change a prescribed feeding plan.","specialtyCheck13",["A family reports that their newborn is having feeding difficulties. What is appropriate?",["Listen, report the concern and arrange appropriate feeding support","Change the prescribed feeding plan independently","Recommend the same feeding approach to every family"],0,"Feeding assistance should follow the individual care plan and respect family preferences."],"When discussing feeding with the team, describe how the baby behaved during the feed and what the caregiver says is usual."],
["newbornsafety","maternity","Safe newborn handling","Newborn babies need gentle handling and support.",["Support the baby's head and neck during handling and follow identity checks.","For routine sleep, place a well infant on their back on a firm, flat sleep surface, unless a clinician directs otherwise for a medical reason.","Keep loose bedding, pillows and soft objects out of the sleep space. Check the sleep space for items brought in for comfort, such as a blanket or soft toy, before placing the baby down."],"Check identity before returning a newborn to a caregiver.","Never shake a baby or leave one unattended on a raised surface.","newbornSleep",["Which arrangement is appropriate for routine sleep in a well infant without a different medical instruction?",["On their back, on a firm, flat, noninclined sleep surface without loose bedding","On their side with pillows for support","On a soft surface surrounded by loose blankets"],0,"Routine safe sleep means a back position on a firm flat surface with no soft objects or loose bedding."],"In a simulated room check, identify the baby’s separate, flat sleep surface and remove loose items before putting the baby down to sleep."],
["maternalmental","maternity","Emotional wellbeing after birth","Feelings and mood can change during pregnancy and after birth.",["Listen without judging.","Encourage the person to talk about distress that continues. Ask how long the person has felt this way and how it is affecting sleep or everyday activities.","Report significant changes or safety concerns."],"A new parent describes ongoing low mood and difficulty coping.","Thoughts of harming oneself or the baby require urgent professional assessment and support.","maternalWarning",["A patient describes persistent emotional distress after childbirth. What is a supportive nursing response?",["Reassure them that persistent distress never needs assessment","Listen without judgment and help arrange appropriate assessment","Advise them to wait for symptoms to resolve without telling the team"],1,"Persistent distress deserves professional assessment; safety concerns require urgent support."],"Give the parent space to describe how they are coping. Ask who supports them and bring significant distress or safety concerns to the maternity team."],
["mentalintro","mental","Mental health in nursing","Mental health affects how a person feels, thinks and manages daily life.",["Physical and mental health can affect each other.","Use respectful words that describe the person, not just a diagnosis. Use the words the person prefers when discussing their experience and ask if you are unsure.","Listen without making assumptions."],"Ask a patient how they have been coping.","Do not label a person based on their diagnosis.","mentalLanguage",["During handover, which approach respects a patient living with mental illness?",["Use respectful person-centered language and describe relevant individual needs","Refer to the patient only by their psychiatric diagnosis","Assume their care needs from the diagnosis without listening"],0,"Person-centered language recognizes the person rather than reducing them to a diagnosis."],"Ask how the person’s current concerns affect ordinary activities such as sleeping, working or keeping up their routine."],
["therapeutic","mental","Therapeutic communication","Therapeutic communication means talking and listening in ways that support the patient.",["Ask questions that invite more than a yes or no answer.","Listen carefully. Reflect back what you heard, for example, “It sounds like you're worried about managing at home.” Give the patient time to respond.","Avoid judging the patient or making promises you cannot keep."],"Ask what has been most difficult for the patient today.","Maintain professional boundaries and confidentiality within safety requirements.","nursingTherapeutic",["A patient appears worried but has not explained why. Which question invites them to describe their experience?",["You are feeling better now, aren't you?","What has been worrying you most today?","Are you worried, yes or no?"],1,"Open questions give the patient room to explain concerns in their own words."],"During role-play, allow a pause after the patient finishes speaking, then summarize the concern and ask whether you understood it correctly."],
["depression","mental","Understanding depression","Depression can affect mood, interest, energy and daily life.",["Persistent low mood or loss of interest may occur, sometimes with changes in sleep, appetite or energy.","Symptoms vary and may affect daily activities. Ask how mood or loss of interest affects a familiar activity, such as preparing meals or keeping in touch with others.","Professional assessment and treatment can help."],"Listen when a patient describes persistent loss of interest.","Take thoughts of self-harm or suicide seriously and obtain immediate appropriate support if safety is at risk.","nimhDepression",["A patient reports persistent loss of interest and low energy that affect daily activities. What is appropriate?",["Interpret the symptoms as a lack of effort","Take the symptoms seriously and support professional assessment","Confirm a diagnosis from this report alone"],1,"Persistent loss of interest and energy can occur with depression, but diagnosis requires assessment."],"If the patient brings up loss of interest, ask what they used to enjoy and whether support would make an ordinary task easier today."],
["anxietydisorder","mental","Understanding anxiety","Anxiety can involve worry, fear and physical feelings such as a racing heart.",["Some anxiety is a normal response to stress.","Anxiety that is severe or continues may affect daily life. Ask when the worry is strongest and what activities it makes harder.","Listen and help the patient access appropriate assessment."],"A patient describes ongoing worry affecting sleep.","New serious physical symptoms still need assessment; do not assume anxiety is the cause.","anxietyref",["A patient with a history of anxiety develops new serious physical symptoms. What should you do?",["Attribute the symptoms to anxiety because of their history","Wait for the patient to become calm before reporting concerning symptoms","Arrange appropriate assessment without assuming anxiety is the cause"],2,"Anxiety can coexist with physical illness; new serious symptoms still require assessment."],"Ask which situations are hardest for the person and what support has helped them get through those situations before."],
["confusion","mental","Confusion and delirium","Delirium is a sudden change in attention and awareness that can develop over hours or days.",["Delirium can fluctuate over hours or days.","Some people become restless; others become unusually quiet, withdrawn or slow to respond.","Report new changes in attention, behavior or alertness promptly."],"A patient becomes newly confused compared with their usual state. Ask someone who knows the patient when they last seemed like themselves. A change from their usual attention or behavior helps the team understand what is new.","Report sudden confusion promptly; do not assume dementia or psychiatric illness.","niceDelirium",["An older patient becomes unusually quiet and slow to respond over several hours. What should you do?",["Report the new change promptly for assessment","Assume delirium requires visible restlessness","Treat the change as normal aging without checking the baseline"],0,"Delirium can present with reduced activity or alertness, not only agitation."],"In a case exercise, write down when the change began and whether it has been constant or fluctuating. Include what the person was usually like."],
["boundaries","mental","Professional boundaries","Professional boundaries are limits that keep the nurse-patient relationship safe and respectful.",["Keep communication appropriate to your nursing role. If someone wants to contact you after discharge, explain the approved ways to reach the care team.","Do not take advantage of a patient's trust.","Ask a supervisor if you are unsure about a boundary."],"A patient asks to contact you through a personal social media account.","Follow local policy and seek supervisor guidance about inappropriate contact.","specialtyCheck17",["A patient asks to communicate with you privately outside your professional role. You are uncertain about the boundary. What should you do?",["Agree to private contact before checking workplace policy","Keep communication professional and seek supervisor guidance","Avoid discussing the request with a supervisor"],1,"Professional boundaries protect patients and staff; seek guidance when unsure."],"If a patient asks to keep in touch personally, acknowledge the request and explain the approved route for follow-up care."],
["endocrine","body","Hormones and glands","Hormones are chemical messengers that help regulate body functions.",["Endocrine glands release hormones. The hormones travel in the blood and act on cells that can respond to them, sometimes far from the gland that made them.","Insulin helps regulate blood glucose.","Thyroid hormones help control how the body uses energy."],"A glucose result relates partly to hormonal regulation.","Symptoms alone do not establish a hormonal diagnosis.","endocrineAnatomy",["Which example illustrates how hormones help regulate the body?",["Platelets release urine into the bladder","Bones regulate breathing by exchanging gases","Insulin helps regulate blood glucose"],2,"Hormones are chemical messengers; insulin is an example involved in glucose regulation."],"When blood glucose rises after a meal, insulin helps many cells take up glucose. This is an example of a hormone coordinating a response across the body."],
["immunity","body","The immune system","The immune system helps defend the body against harmful organisms.",["Skin provides a physical barrier.","Immune cells help recognize and respond to threats. Innate defenses respond quickly to many threats. Adaptive defenses target specific threats and can remember them for future encounters.","Vaccines help train immune defenses against specific infections."],"Hand hygiene complements the body's defenses.","Use standard precautions for every patient and additional precautions when indicated.","immuneBarrier",["Which example shows a physical barrier that helps protect the body against infection?",["Intact skin","Circulating antibodies","Immune cells responding to germs"],0,"Intact skin is a physical barrier; immune cells and antibodies are other forms of defense."],"The lining of the nose traps particles in mucus. This is one example of a barrier working before the immune system needs a more targeted response."],
["liver","body","The liver","The liver performs many functions needed for health.",["The liver produces bile, which supports fat digestion. The gallbladder stores bile and releases it into the small intestine when it is needed for digestion.","It helps process nutrients and many medicines.","It produces proteins involved in blood clotting."],"A liver test may be ordered to investigate a health concern.","Do not infer the cause of liver disease from a single result.","safetyRecheck9",["Which substance is produced by the liver and supports digestion?",["Saliva","Bile","Stomach acid"],1,"The liver produces bile, which helps digestion."],"Trace bile from where it is made in the liver to where it helps digest fat in the small intestine."],
["insulinbasic","medication","Understanding insulin","Insulin is a hormone made by the body. It can also be prescribed as a medicine.",["Insulin lowers blood glucose and different products act for different lengths of time. The time an insulin starts working and how long it lasts help explain why products have different schedules.","Check the exact product, concentration, prescribed dose and monitoring requirements.","Insulin pens belong to one patient only, even if a fresh needle is used."],"A nurse checks the authorized insulin order before administration.","Do not independently change insulin doses. Follow required checks and supervision; report low glucose or concerning symptoms promptly.","diabetesref",["Two patients use the same type of insulin pen. Which practice is appropriate?",["Share a pen if the needle is replaced","Share a pen if the medicine and prescribed dose match","Keep each insulin pen dedicated to its own patient"],2,"Insulin pens are single-patient devices even when the needle is changed."],"Before a supervised insulin task, match the full product name and concentration to the order. Bring any mismatch to the supervising nurse."],
["anticoag","medication","Anticoagulants","Anticoagulants are medicines that reduce the blood's tendency to form clots.",["These medicines reduce clot formation; they do not directly dissolve existing clots.","They may increase bleeding risk. Report what you observed, such as new bruising or bleeding gums, and when it started.","Monitoring differs according to the medicine and patient."],"Report unexplained bleeding in a patient receiving an anticoagulant.","Report unexplained or significant bleeding promptly. Do not independently start, stop or change treatment.","anticoagref",["A patient taking an anticoagulant reports unexpected bleeding. What should you do?",["Report the bleeding promptly for assessment","Assume bleeding is unrelated to the medicine","Independently stop the medicine without clinical guidance"],0,"Anticoagulants increase bleeding risk; medication decisions require authorized assessment."],"When asking about medicines, include prescriptions and over-the-counter products. The team uses the full list when reviewing bleeding risk and interactions."],
["medrecon","medication","Medication reconciliation","Medication reconciliation means comparing medicine lists when a patient moves between care settings.",["Gather an accurate list of current medicines, including nonprescription products where relevant. Ask how the person actually takes each medicine at home. Their usual schedule may differ from the written list.","Compare the list with the new orders during transitions in care.","Bring differences to the authorized clinician for clarification and document the agreed outcome according to policy."],"A patient's home medication list differs from the admission record.","Do not independently resolve discrepancies by changing prescriptions.","matchToolkit",["A patient's reported home medicine is missing from the new orders after transfer. What is appropriate?",["Add the home medicine to the order independently","Bring the discrepancy to the authorized clinician for clarification","Assume the omission was intentional without checking"],1,"Medication reconciliation identifies and clarifies differences; only authorized clinicians resolve prescribing discrepancies."],"If a patient says they stopped a medicine at home, record what they said and pass the difference to the clinician responsible for reconciliation."],
["prevention","community","Health promotion","Health promotion helps people build habits that support their health.",["Help people set realistic goals that fit their preferences and circumstances. Agree on one change the person feels able to try and ask what would make it easier to keep up.","Discuss practical ways to improve health and prevent illness.","Recognize barriers such as cost, living conditions and access to services."],"Discuss a patient's own goal for physical activity.","Avoid presenting education as a substitute for individual medical care.","whoPromotion",["A person wants to improve their health but faces transport and cost barriers. What is a helpful approach?",["Set the same goal used for everyone regardless of access","Assume the person is unwilling to improve their health","Agree on a realistic goal that considers their circumstances"],2,"Health promotion should account for personal goals, circumstances and access to services."],"Ask the patient to suggest a small health goal that fits their usual day. Agree how they will tell whether it is working."],
["screening","community","Understanding screening","Screening looks for possible health problems before symptoms appear.",["Recommended screening depends on the condition, age, risk and local programme.","An abnormal result may need further assessment; it is not automatically a diagnosis. Explain how the person will receive the result and who will help arrange the next assessment if needed.","Screening can miss disease or raise a false alarm, so explain benefits and limitations."],"Help someone understand their scheduled screening appointment.","Do not reassure a symptomatic patient solely because a previous screen was negative.","whoScreen",["A patient receives an abnormal screening result. Which explanation is appropriate?",["It may indicate a concern that requires further assessment","It establishes the diagnosis without any further assessment","It can be ignored because the person has no symptoms"],0,"Screening can identify possible problems, but abnormal results may require confirmation."],"Explain that a screening result can lead to further assessment and ask the person to describe how they will find out what happens next."],
["vaccines","community","Vaccination basics","Vaccines help the immune system prepare to fight specific infections.",["Vaccines help immune defenses prepare for particular infections. Some vaccines need more than one dose to build protection, and some need a booster to maintain it.","Eligibility and schedules depend on age, health and local guidance.","Some people need to delay or avoid particular vaccines; refer concerns to the vaccination team."],"Direct a patient with vaccine questions to the relevant clinical service.","Check local eligibility and contraindications rather than making independent recommendations.","whoVaccine",["A patient asks why vaccination is offered before an infection occurs. Which explanation is appropriate?",["Vaccines are used to treat every existing infection","Vaccines help prepare immune defenses against particular infections","Vaccines remove the need for all other infection precautions"],1,"Vaccination helps prepare the immune system; local eligibility and other precautions still apply."],"If someone is unsure what they previously received, suggest checking their vaccination record with the team responsible for immunization."],
["teachback","community","Teaching patients simply","Patient education helps people understand and take part in their care.",["Explain one or two key ideas at a time in familiar language.","Ask the person to describe what they will do in their own words.","If the explanation was unclear, explain differently and check again without blaming the patient."],"Ask a patient to explain their follow-up plan in their own words. Try saying “I want to make sure I explained that clearly. How will you arrange your follow-up?”","Use approved interpreters and materials when required.","ahrqTeach",["A patient explains their instructions incorrectly during teach-back. What should you do?",["Ask them to memorize the original wording without further discussion","Record that they understand because written instructions were provided","Explain the information differently and check understanding again"],2,"Teach-back checks whether the explanation was clear and provides a chance to correct misunderstandings."],"After explaining a plan, ask what the person will do at home. If they miss a step, explain it another way and check again."],
["homecare","community","Safety during home care","Home care means providing healthcare in the place where a person lives.",["Respect the person's preferences and home environment.","Notice trip hazards, lighting problems and access to appropriate walking aids. Ask the person to describe their usual route from bed to the bathroom so you can discuss difficulties along the way.","Discuss possible improvements with the person and care team instead of making changes without permission."],"Report a tripping hazard that affects safe mobility.","Do not undertake tasks outside your role. If the home environment presents a safety threat, follow your service's safety plan and seek help.","homeWorkerSafety",["During a home visit, you notice a loose rug across the patient's usual walking route. What is appropriate?",["Discuss the potential trip hazard and possible changes with the person and care team","Remove belongings without discussing them with the person","Ignore the hazard because the patient is familiar with the home"],0,"Home safety includes recognizing hazards while respecting the person's preferences and involving them in decisions."],"Walk through a daily routine with the person and ask which part of their home setup makes the task easier or harder."],
["access","community","Barriers to healthcare","People may have difficulty reaching or using healthcare services.",["Cost, transport and living conditions can affect access to healthcare.","Language, disability and other barriers may affect communication or access.","Ask respectfully about difficulties and connect the person to available support. Ask whether the patient can get to the next appointment and how they would prefer to receive instructions."],"Help a patient find an appropriate service through the care team.","Do not promise assistance that has not been arranged.","whoDeterminants",["A patient has missed appointments because transport is difficult. Which response is appropriate?",["Assume they do not value their appointments","Explore the barrier respectfully and connect them with available support","Promise transport before arranging it"],1,"Access barriers should be explored without judgment; assistance must be based on available resources."],"If someone has missed appointments, ask what got in the way and discuss practical support with the care team."],
["aging","older","Understanding normal aging","Aging can bring body changes, but each person is different.",["Muscle strength and balance may change. Ask how the person usually moves around at home before deciding what help they need today.","Hearing and vision may change.","Older adults can still be active and independent."],"Ask what the person usually manages without help.","Do not assume illness, pain or confusion is a normal part of aging.","specialtyCheck18",["An older adult is admitted to the ward. What helps you understand their mobility needs?",["Ask about their usual abilities and current needs","Assume they require the same help as every older patient","Use their age alone to decide how much help they need"],0,"Age alone does not determine an individual's ability."],"Compare today’s abilities with what the person usually manages at home. This helps the team recognize a new change that needs attention."],
["dementia","older","Understanding dementia","Dementia describes a decline in thinking abilities that affects daily life.",["Dementia can affect memory, communication and daily activities.","Adapt communication to the person's abilities and allow time for a response. Try offering one simple choice at a time and give the person a moment to respond.","Support routines, meaningful activities and independence when safe."],"Give a person time to respond to a simple question.","A sudden change from baseline may be delirium and needs prompt assessment.","niceDementia",["A patient living with dementia needs extra time to answer a question. What is appropriate?",["Use clear language and allow time for the person to respond","Direct all questions to the caregiver without involving the person","Repeat several new questions quickly before they can answer"],0,"Adapt communication to the person's abilities and support participation and dignity."],"Introduce yourself, explain one task and wait for a response. If the person is distressed, pause and check what might be making care uncomfortable."],
["olderfalls","older","Falls prevention in older adults","A fall can injure an older person and affect their confidence.",["Falls can have several causes, including mobility, medicines, dizziness and environmental hazards. Ask what the person was doing just before a previous fall and whether they felt dizzy. This can help the team identify what needs assessment.","Follow an individual fall-prevention and mobility plan.","Keep prescribed walking aids accessible and support safe activity."],"Check that walking aids and the call bell are accessible.","Do not restrict movement unnecessarily or use restraints as a routine prevention measure.","niceFalls",["An older adult uses a prescribed walking aid and needs assistance. What supports safe activity?",["Remove the walking aid to prevent them from trying to walk","Keep the aid accessible and follow their individual mobility plan","Encourage unsupported walking because activity is beneficial"],1,"Fall prevention balances individualized assistance with safe activity and independence."],"Ask which situations make the person feel unsteady and compare their answers with the current mobility and fall-prevention plan."],
["polypharmacy","older","Understanding multiple medicines","Polypharmacy means using multiple medicines.",["Several medicines can increase the risk of interactions and unwanted effects.","Keep an accurate list of prescribed medicines, over-the-counter products and complementary remedies. A medicine review is easier when the list includes what the person actually takes and any recent changes.","Report dizziness, falls or other new symptoms for appropriate medication review."],"Report a new symptom after a medication change.","Never stop prescribed medicines independently.","medOptimisation",["An older patient taking several medicines reports new dizziness. What is an appropriate response?",["Stop all medicines independently until the dizziness resolves","Assume the dizziness is normal aging without assessment","Report the symptom and provide an accurate current medicine list for review"],2,"Multiple medicines can contribute to unwanted effects; new symptoms should be assessed rather than treated by unauthorized changes."],"At a review, group recent changes together with when any new symptoms appeared. Pass the information to the clinician reviewing the medicines."],
["sensory","older","Supporting hearing and vision","Changes in hearing or vision can affect communication and safety.",["Check that the person's usual hearing or vision aids are available and working as appropriate.","Face the person, speak clearly and reduce background noise. Sit where the patient can see your face clearly and check whether they heard you before moving on.","Ask which format works best, such as large print or audio for someone with reduced vision."],"Face a patient who has difficulty hearing while speaking clearly.","Do not assume hearing difficulty means impaired understanding.","accessibleInfo",["A patient has hearing difficulty. What communication change may help?",["Talk while facing away toward the computer","Face them and reduce background noise","Continue speaking from the corridor"],1,"Clear communication and reduced noise can help."],"Check the person’s preferred communication method before teaching. Make sure their glasses, hearing aids or other supports are available when needed."],
["independence","older","Supporting independence","Good care helps people do what they can safely do for themselves.",["Ask what the person can safely do and what assistance they prefer.","Provide the necessary equipment, supervision or help without taking over unnecessarily. Set up the equipment and let the person begin the part they can do safely, offering help where they need it.","Include the person in decisions and reassess if their ability changes."],"Allow time for a patient to dress with appropriate assistance.","Do not perform every task for a person merely because it is faster.","finalInitialRef2",["An older patient can dress with a little assistance. Which action supports independence?",["Dress them completely because it is quicker","Leave them unsupported without checking safety","Allow time for them to dress with appropriate help"],2,"Support what a person can safely do themselves."],"Ask the patient to choose a daily task they want to do for themselves. Agree what help will make it possible within the current plan."],
["nutrients","nutrition2","Carbohydrates, proteins and fats","Carbohydrates, proteins and fats supply energy or materials the body needs.",["Carbohydrates are an important source of energy.","Proteins supply amino acids that help build and maintain body tissues.","Fats supply energy and help the body absorb vitamins A, D, E and K."],"Recognize that a meal may contain all three nutrient groups. In a meal of rice, lentils and vegetables dressed with olive oil, rice provides carbohydrate, lentils supply protein, and olive oil provides fat.","Special diets require individual guidance.","finalInitialRef3",["Which nutrient supplies amino acids used in body tissues?",["Carbohydrate","Fat","Protein"],2,"Proteins provide amino acids. Carbohydrates and fats have other important nutritional roles."],"Pick a meal and identify where its carbohydrate, protein and fat come from. A single food can contribute to more than one group."],
["nutritionrisk","nutrition2","Recognizing nutrition risk","A person who is ill or eats too little may be at risk of poor nutrition.",["Unintentional weight loss and reduced food intake can indicate nutrition risk. Ask whether clothes have become looser or whether someone has been eating less than usual. This gives context for formal screening.","Use the approved screening tool, which may consider BMI, recent weight loss and how long intake has been reduced.","Report screening results and follow the approved referral process."],"Tell the nurse when a patient repeatedly eats very little.","Do not diagnose malnutrition from appearance alone.","nutritionScreen",["A patient has unintentionally lost weight and has been eating less. What is appropriate?",["Use the approved nutrition screening and referral process","Diagnose malnutrition from appearance alone","Wait until the person becomes visibly underweight before reporting"],0,"Unplanned weight loss and reduced intake can indicate nutrition risk and warrant screening."],"Give the team a concrete picture of intake, such as how many recent meals were only partly eaten and whether that differs from usual."],
["swallow","nutrition2","Swallowing safety","Dysphagia is the medical word for difficulty swallowing.",["Confirm the prescribed food texture, drink consistency and assistance plan before feeding; ensure the person is alert and appropriately upright.","Watch for coughing, choking or a wet voice during or after eating or drinking; absence of coughing does not guarantee safe swallowing. A wet voice can sound gurgly after a sip. Describe what you heard and when it happened when you report it.","If feeding appears unsafe, stop and seek nursing assessment. For severe choking or breathing difficulty, activate emergency help and follow the trained response."],"A patient coughs repeatedly while drinking.","Stop unsafe feeding and seek help; do not independently trial different textures.","safetyRecheck3",["During a meal, a patient with swallowing difficulties starts coughing and appears unsafe to continue feeding. What should you do?",["Try a different food or drink texture without authorization","Stop feeding and seek help according to the swallowing care plan","Continue feeding at a slower rate without seeking assessment"],1,"Coughing and other changes may indicate unsafe swallowing; stop unsafe feeding and obtain appropriate help."],"Before meal assistance, read the current swallowing plan and check the tray. Stop and ask the team if the texture or instructions differ."],
["dietorders","nutrition2","Understanding prescribed diets","A diet order describes which food and drinks meet a patient's medical and nutrition needs.",["Match the meal to the patient's identity and current diet order, including food texture, drink consistency and any fluid restriction. Check drinks and snacks as well as the main tray because the same restrictions may apply throughout the day.","Respect cultural and personal preferences within the plan.","Refer questions to the appropriate team."],"Check a tray against the patient's diet order.","Do not change therapeutic diets without authorization.","mealSkills",["A meal tray arrives with a diet that differs from the patient's current order. What should you do?",["Offer it because the patient recognizes the food","Change the diet order independently to match the tray","Clarify the discrepancy before offering the meal"],2,"Verify identity and the current authorized diet before providing meals."],"A tray arrives with a snack that is missing from the patient’s diet plan. Confirm that it is suitable before offering it."],
["weight","nutrition2","Measuring weight","Body weight can help the team notice changes in nutrition or body fluids.",["Use a suitable scale (standing, chair or bed scale as appropriate) and the assistance required for safe weighing.","Record weight in kilograms or the approved unit, with the date and time.","For comparisons, use similar conditions, such as the same scale and time of day when feasible. Record details that may affect comparisons, such as weighing in a wheelchair or using a different scale."],"Compare serial weights recorded under similar conditions.","Report unexpected changes and avoid unsafe unsupported standing.","weightSkills",["You are asked to compare today's weight with yesterday's. Which approach improves comparability?",["Use a different scale and omit the measurement conditions","Use similar weighing conditions when feasible and record the units and time","Record the change without checking whether the units match"],1,"Consistent measurement conditions and documentation make trends easier to interpret."],"In a comparison exercise, identify which readings were taken on different scales or at different times and flag those differences when sharing the trend."],
["foodrecord","nutrition2","Recording food intake","A food chart helps the team know how much a patient actually eats.",["Record observed food intake using the approved chart and units or portions; include supplements if required by the care plan.","Note refusal, assistance needs or difficulty eating. If you know why the patient ate less, include it, such as needing help opening packages or feeling too tired to finish.","Report unexpectedly poor intake; distinguish observed amounts from intake that could not be checked."],"Document that a patient ate approximately half a meal using the facility's method.","Record facts only; mark unobserved intake according to the approved chart, never as a guessed amount.","mealSkills",["A meal tray was removed before you could observe how much the patient ate. What should you record?",["The amount the patient usually eats as though it was observed","That intake was not observed, following the approved recording process","That the full meal was eaten because the tray was removed"],1,"Food records should distinguish observed intake from unknown amounts."],"Record observed portions using the approved categories. If a family member helped with a meal you did not see, mark who reported the intake as required."],
["emerghelp","emergency","Recognizing an emergency","A sudden serious change in a patient's condition may need emergency help.",["Recognize sudden collapse or serious changes in breathing or awareness.","Activate the hospital emergency response immediately. Give the exact location early so the response team can find the patient quickly.","An unresponsive adult who is not breathing normally may be in cardiac arrest: start CPR and obtain an AED according to your training and local protocol."],"A patient suddenly collapses during routine care.","Gasping is not normal breathing. Do not delay emergency help or indicated CPR for routine observations.","adultBls2025",["An adult collapses, is unresponsive and is only gasping. What should take priority?",["Wait for the next routine observations because gasping counts as normal breathing","Complete routine documentation before calling for help","Activate emergency help and begin the indicated CPR/AED response according to training and protocol"],2,"Gasping is not normal breathing. Activate the emergency response and do not delay indicated CPR."],"In a simulation, practice calling for help while giving the exact location and a brief description of what you found."],
["chestpain","emergency","Recognizing concerning chest pain","Chest pain has many possible causes, and some can be serious.",["Recognize concerning new chest pain, especially with breathlessness, sweating or faintness.","Get urgent clinical help and keep the patient at rest in a comfortable position.","Remain with the patient when safe and follow local emergency instructions. If known, include when the pain started and what the patient was doing when it began. Give that information while help is being arranged."],"A patient develops new chest pressure and feels faint.","Treat concerning new chest pain as urgent; do not independently diagnose the cause.","firstAid2025",["A patient suddenly develops chest pressure with sweating and faintness. What is appropriate?",["Seek urgent clinical help and keep the patient at rest","Wait until the next scheduled observation before reporting","Assume indigestion and arrange a routine review"],0,"Concerning new chest pain with other symptoms needs urgent assessment."],"Once help is being arranged, be ready to describe when the symptoms began, where the pain is and what else the patient reported."],
["stroke","emergency","Recognizing possible stroke","A stroke happens when blood flow to part of the brain is interrupted, or a blood vessel in or around the brain bleeds.",["Notice new facial droop, arm weakness or speech problems; sudden loss of balance or vision can also be warning signs.","Activate the local stroke or emergency response without delay, even if symptoms improve.","Note when symptoms began or when the patient was last known to be well, without delaying help. If someone wakes with symptoms, report when they were last seen without symptoms, which may have been before sleep."],"A patient suddenly develops difficulty speaking.","Activate the appropriate emergency or stroke pathway promptly; do not give food or drink when swallowing safety is uncertain.","strokeSigns",["A patient develops sudden speech difficulty that improves a few minutes later. What should you do?",["Cancel escalation because the symptom has improved","Activate the stroke or emergency pathway without delay and note onset time if possible","Wait until the speech difficulty returns before reporting it"],1,"Possible stroke symptoms need urgent assessment even if they improve; note symptom onset without delaying help."],"In a drill, practice saying when the person was last known to be well and which new changes you observed while the emergency response is activated."],
["hypoglycemia","emergency","Recognizing possible low blood glucose","Hypoglycemia means the blood glucose level is too low according to the relevant clinical threshold.",["Sweating, shaking or confusion can occur when glucose is low.","Check glucose and follow the local hypoglycemia procedure promptly. When reporting the result, include the time and the symptoms you noticed.","Oral glucose is only appropriate if the person is sufficiently alert and able to swallow safely; severe episodes need urgent help."],"A patient with diabetes becomes sweaty and confused.","Seek prompt help; never give oral food or drink to someone unable to swallow safely.","lowGlucoseCare",["A patient with suspected low glucose has reduced consciousness and cannot swallow safely. What is appropriate?",["Give a sweet drink immediately despite the swallowing concern","Wait for the person to become fully alert before reporting","Seek urgent help and follow the local hypoglycemia response procedure without giving oral intake"],2,"Oral glucose is only appropriate when the patient is sufficiently alert and able to swallow safely."],"In case practice, report the glucose reading, symptoms and level of alertness together. Those details help the team follow the appropriate local pathway."],
["allergicemergency","emergency","Recognizing a serious allergic reaction","A serious allergic reaction can affect breathing or blood circulation.",["Suspect anaphylaxis with sudden severe breathing problems or circulatory collapse, sometimes with skin changes.","Activate emergency help immediately; serious reactions may occur without a rash. If a possible trigger is known, such as a medicine just given, tell the responding team what it was and when it was given.","Adrenaline (epinephrine) is the first-line medicine for anaphylaxis; support timely administration under authorized emergency protocols."],"A patient develops sudden breathing difficulty after a medicine.","Activate emergency help promptly and follow authorized emergency protocols.","firstAid2025",["After a medicine, a patient develops sudden severe breathing difficulty without a rash. What is appropriate?",["Activate emergency help immediately and follow the authorized protocol","Wait for a rash before considering a serious allergic reaction","Observe until the next medication round before seeking help"],0,"Anaphylaxis can occur without a rash; severe breathing problems require emergency response."],"In an anaphylaxis drill, have one person activate help while another communicates the suspected trigger and onset to the responding team."],
["seizure","emergency","Recognizing a seizure","A seizure can cause unusual movements, awareness or behavior.",["Call for appropriate help, stay with the person and move nearby hazards away if safe.","Time the seizure and watch breathing and recovery. Note when the movements stopped and when the person began to respond again. Both times help describe the recovery.","A seizure lasting five minutes or more, repeated seizures without recovery, or breathing difficulty requires emergency help."],"A patient develops sudden uncontrolled movements and altered awareness.","Never restrain the person or put anything in their mouth. Do not offer food or drink until fully alert and safe to swallow.","seizureAid",["A patient has an ongoing convulsive seizure that has reached five minutes. What is appropriate?",["Wait until the seizure stops before reporting its duration","Activate emergency help, protect the person and monitor breathing","Restrain the person's movements to stop the seizure"],1,"A seizure lasting five minutes or more requires emergency help; do not restrain the person."],"Use a simulation timer to practice noting when activity begins and ends. Also describe responsiveness and breathing during recovery."],
["bleeding","emergency","Recognizing significant bleeding","Heavy bleeding can affect blood circulation and needs prompt assessment.",["Recognize heavy bleeding or signs of poor circulation such as faintness.","Activate urgent help. Describe where the bleeding is and whether it is increasing so the responding team can assess the urgency.","For visible external bleeding, apply firm direct pressure when appropriate, within your training and local first-aid procedure."],"A surgical patient has rapidly increasing bloody drainage and feels faint.","Do not delay escalation or attempt unfamiliar procedures independently.","firstAid2025",["A patient has heavy visible external bleeding and feels faint. What should take priority?",["Wait to measure the exact amount of blood before seeking help","Complete the routine observations before addressing the bleeding","Activate urgent help and apply appropriate direct pressure within training and protocol"],2,"Heavy bleeding with faintness needs urgent help; direct pressure is a basic first-aid action when appropriate."],"When calling for help in a drill, state where blood is coming from, what changed and whether there is faintness or reduced responsiveness."],
["deterioration","emergency","Recognizing deterioration","Deterioration means a patient's condition is getting worse.",["Notice changes in observations and compare with the patient's usual condition.","Listen to concerns raised by the patient, family or staff. A caregiver who says a patient is behaving differently may be describing an important change from baseline.","Escalate concerning changes using the local observation and response system."],"A patient looks increasingly unwell despite a previously normal observation.","Do not let one reassuring number override concerning clinical changes.","deteriorationAdults",["A patient looks increasingly unwell, but one observation remains within its usual range. What should you do?",["Escalate the concerning clinical change using the local response system","Wait until every observation becomes abnormal","Assume the patient is stable based on the single reassuring value"],0,"Clinical deterioration can occur despite one reassuring measurement."],"Read a set of fictional observations in time order and explain which change concerns you. Include how the patient looks and what they report."],
["studyplan","shift","Planning your final clinical placement","A simple study plan helps you prepare for supervised clinical practice.",["Review what you need to learn during placement.","Choose skills relevant to your current learning stage and agreed placement outcomes.","Agree on realistic goals with your supervisor. Set a goal you can check afterward, such as explaining a set of vital signs to your supervisor by the end of the week."],"Choose one assessment skill to practice with feedback.","A learning goal does not authorize independent care.","studentLearning",["What should a student do when setting placement goals?",["Use goals from another placement without discussing them","Choose tasks based only on what looks interesting","Agree on achievable goals with the supervisor"],2,"A supervised learning plan helps focus practice safely."],"Turn “get better at observations” into a goal you can demonstrate, such as accurately recording and explaining one supervised set of observations."],
["prioritization","shift","Organizing routine care","A simple plan helps you organize the care assigned to you.",["Find out which assigned tasks need to happen soon.","Check your priorities with your supervising nurse.","Change your plan when the patient's needs change. For example, a newly reported symptom may change the order of your tasks. Confirm the revised plan with your supervising nurse."],"Discuss which assigned observations are due first.","Urgent clinical concerns take priority over a routine checklist.","nursingPriorities",["While doing routine care, a student notices a sudden worrying change. What takes priority?",["Escalate the concern and reassess the task plan","Finish all assigned routine tasks first","Wait for the planned handover to raise the concern"],0,"Urgent clinical concerns take priority over routine work."],"Mark which tasks have fixed times and which can move. Review the list with your supervisor when a patient’s needs change."],
["handoverpractice","shift","Preparing a short handover","A good handover shares the information the next nurse needs.",["Review only information needed for the assigned handover.","Practice a clear summary of current concerns, actions and pending care using fictional details. Try one sentence for the main concern and one for what the receiving nurse needs to do next.","Ask for feedback and check whether the receiver understood."],"Practice a brief handover using a fictional patient.","Never include identifiable details in personal practice notes.","handoffGuidance",["What makes a handover useful?",["Unrelated personal details","A long list without priorities","Relevant changes and pending care"],2,"Clear relevant information supports continuity of care."],"Ask your practice partner to tell you the main concern and next action they understood from your handover."],
["examrevision","shift","Preparing for a practical assessment","Practical exams check whether you can perform a skill safely and explain your actions.",["Review the learning outcomes and approved skill checklist. As you rehearse, say out loud why a step matters. This helps you explain your reasoning during the exam.","Practice using approved simulation equipment under appropriate supervision.","Ask for feedback, repeat the skill as needed and reflect on safety and communication."],"Rehearse patient identification before a simulated skill.","Passing a simulation does not replace clinical supervision requirements.","finalInitialRef4",["Which is a useful way to prepare?",["Practice an approved skill checklist with feedback","Skip safety checks to save time","Memorize answers without practicing"],0,"Supervised practice and feedback help build safe habits."],"Run through the opening of a simulated procedure aloud. Explain how you would introduce yourself, verify identity and seek consent."],
["escalationpractice","emergency","Practicing escalation","Escalation means telling someone who can respond when you have a concern.",["Notice the concerning change.","Use the local procedure to contact the right person.","Explain your concern clearly and check that help is coming. Say what has changed, when you noticed it and what you need now, such as an immediate bedside review."],"Practice describing a fictional patient's sudden breathing difficulty.","Do not delay calling for help while preparing a perfect report.","deteriorationAdults",["What matters most when escalating a serious concern?",["Wait for a complete written report","Promptly communicate the concern through the approved pathway","Only discuss it with another student"],1,"Prompt communication helps the team respond to possible deterioration."],"Rehearse a concise request for help that states what changed, your immediate concern and what you need the receiver to do."],
["orientation","shift","Your first day on a new ward","Orientation helps you learn how a new ward works.",["Find emergency contacts and emergency equipment. Practice giving the ward and bed location using the local format so a responding team can find you quickly.","Review workplace rules and your assigned responsibilities.","Complete the required local induction and identify your assigned support person."],"Find out how to call the local emergency team before starting assigned care.","Do not assume a new ward uses the same procedures as a previous placement.","preceptorshipNmc",["On a new ward, what should a nurse establish before starting assigned patient care?",["Assume all procedures are the same as on their previous ward","How to get emergency help, follow local procedures and obtain supervision or support","Learn only the routine shift timetable before beginning care"],1,"Orientation includes local emergency procedures, responsibilities and sources of support."],"During a ward tour, practice finding the emergency call instructions and the equipment you may be asked to bring."],
["workload","shift","Managing a busy shift","Organizing your tasks helps you respond when patients' needs change.",["Review tasks that need to happen soon with the team.","Tell the person coordinating care promptly if your workload becomes unsafe. Name the tasks that are competing, when they are due and what help would keep care on time.","Check your priorities again during the shift."],"Ask for support when competing tasks cannot be completed safely.","Communicate missed or delayed care promptly; record only what has actually been done and use the approved reporting process.","nmcCode",["A nurse cannot safely complete several time-sensitive tasks alone. What is the best response?",["Delay the tasks without informing the team","Record the tasks as completed to avoid concern","Communicate the workload concern and seek support"],2,"Early communication helps the team address unsafe workload."],"If you cannot complete two time-sensitive tasks, tell the coordinator which tasks they are and when each is due."],
["speakingup","shift","Speaking up about safety","Speaking up about safety helps prevent avoidable harm.",["Explain the safety concern clearly and promptly to the appropriate person. Start with what you observed, then say what you are concerned could happen if it is left unresolved.","Use the workplace escalation and reporting process.","If a serious concern is unresolved, seek further help rather than assuming it has been addressed."],"Clarify a suspected mismatch before a medication is given.","Do not ignore an unresolved safety concern because someone is senior.","nmcCode",["A serious safety concern is not resolved after speaking to a colleague. What should happen next?",["Seek further help through the approved pathway","Assume that raising it once is enough","Wait for the next shift to decide"],0,"Unresolved safety concerns need appropriate escalation."],"Try the words “I’m concerned because these details differ. Can we check them before continuing?”"],
["incident","shift","Learning from a safety incident","Reporting a safety incident helps the team understand what happened and prevent harm.",["Protect the patient and obtain immediate help if required.","Inform the appropriate team and document the relevant clinical facts.","Use the separate approved incident-reporting process to support learning and prevention. A near miss is an event that could have harmed someone but did not reach them. Reporting it gives the team a chance to improve the process."],"Report a near miss according to facility policy.","Never falsify or conceal an incident; correct documentation only through the approved process.","incidentLearning",["A safety incident has just occurred and the patient may be harmed. What is the first priority?",["Complete the incident form before assessing the patient","Determine who was responsible before notifying the team","Protect the patient and obtain appropriate immediate help"],2,"Immediate safety comes before incident reporting; document and report facts through the approved processes afterward."],"In a near-miss exercise, describe where the process caught the problem and where a similar problem might slip through next time."],
["wellbeing","shift","Building healthy working habits","Starting nursing work can be demanding, so appropriate support matters.",["Use available supervision, mentoring and feedback.","Arrange rest breaks with safe coverage and protect recovery time between shifts. At handover for a break, tell the covering nurse which patients need time-sensitive checks.","Report fatigue that affects safe work promptly and seek appropriate support for ongoing distress."],"Talk to a mentor if you feel overwhelmed by new responsibilities.","Do not work beyond safe capacity without communicating concerns.","fatigueSafety",["What is a constructive response to persistent overwhelm?",["Seek appropriate support and discuss workload","Hide every concern","Avoid all supervision"],0,"Support and communication help maintain safe practice and wellbeing."],"Before the shift, think of whom you can contact for support if fatigue starts to affect your concentration or decision-making."],
["blood","body","What is blood made of?","Blood carries substances around the body and helps protect it.",["Red blood cells carry most of the oxygen in blood. Hemoglobin is the protein inside red blood cells that binds oxygen in the lungs and helps deliver it to tissues.","White blood cells help defend against infection.","Platelets help form clots; plasma is the liquid that carries blood components."],"A blood test may measure these different cells.","A blood test needs interpretation by the care team.","topic_blood",["Which component is the liquid that carries blood cells and other blood components?",["Plasma","Platelets","Red blood cells"],0,"Plasma is the liquid part of blood; red cells, white cells and platelets have different functions."],"Imagine blood as separate components. The liquid part is plasma, and the cells and platelets suspended in it each have different roles."],
["joints","body","How joints work","A joint is where two or more bones meet.",["Some joints allow little movement; others, such as the shoulder, allow a wide range.","In many movable joints, cartilage cushions the ends of bones and helps them move smoothly.","Muscles and ligaments help move and stabilize joints. Ligaments connect bone to bone and help keep a joint steady as it moves."],"Your knee bends at a joint.","Never force movement against pain or a prescribed restriction.","foundationRef9",["Which statement describes a joint?",["A type of muscle that pulls on blood vessels","A place where bones meet, with movement varying between joints","A tissue that connects only organs of the digestive system"],1,"Joints are places where bones meet, and some allow a wide range of movement."],"Compare how your elbow bends with how your shoulder moves. Each joint’s shape and supporting structures affect the movement it allows."],
["homeostasis","body","Keeping the body balanced","Homeostasis means keeping things inside the body, such as temperature and water balance, within a healthy range.",["The body regulates temperature. When body temperature rises, sweating helps bring it back toward its usual range. This kind of correction is called negative feedback.","The body adjusts water and salt balance.","Hormones and nerves help control these processes."],"Sweating can help cool the body when it is hot.","A person's symptoms still need assessment even when one measurement looks normal.","foundationRef10",["Which body response is an example of temperature regulation?",["Blood glucose rising after eating","Muscles shortening when lifting an object","Sweating when the body gets too warm"],2,"Sweating helps the body cool through evaporation."],"When you are cold, shivering creates heat. This is a response to a change in temperature that helps move it back toward its usual range."],
["microbes","infection","What are microorganisms?","Microorganisms are tiny living organisms, such as bacteria and fungi. Viruses are also very small and can cause infections.",["Many microbes are harmless or helpful; others can cause disease. The usual microorganisms living on or in the body are often called the normal microbiota.","Bacteria and microscopic fungi are living organisms; viruses need a host to reproduce.","Use infection-prevention measures as directed. Antibiotics treat certain bacterial infections, not viral infections themselves."],"Some bacteria normally live on healthy skin.","Do not assume all microorganisms require antibiotics.","finalInitialRef6",["Which statement about bacteria is correct?",["Many are harmless or helpful, while some cause disease","Every bacterium causes disease when present in the body","All bacteria require antibiotic treatment"],0,"Microorganisms have different roles; the presence of bacteria alone does not establish a need for antibiotics."],"Compare normal skin microorganisms with contamination of a clean care item. The location helps explain why infection precautions matter."],
["bedmaking","comfort","Preparing a clean bed","A clean and comfortable bed supports rest and dignity.",["Use clean sheets; avoid shaking used linen and follow local handling rules.","Keep bedding smooth and comfortable. Check for creases under areas where the patient rests most, such as their heels.","Check that the patient can reach and use the call bell."],"Prepare a bed before an assigned patient returns from a test.","Do not reposition a patient without checking assistance needs.","bedSafety",["After changing a patient's bedding, what is important before leaving?",["Leave the call bell out of reach until the next observation","Check comfort, safe positioning and access to the call bell","Reposition the patient without checking their assistance needs"],1,"A clean bed should also support comfort and safety, including the ability to request help."],"As the final check, look for loose linen and make sure personal items and the call bell are back where the patient can reach them."],
["respect","basics","Respecting culture and preferences","People may have different beliefs, routines and preferences about care.",["Ask rather than assume. For example, ask whether a patient prefers a particular way to be addressed or wants more privacy during care.","Respect personal choices when safe.","Arrange approved language or communication support if needed."],"Ask whether the patient has preferences about personal care.","Do not pressure patients to share personal beliefs.","nmcCode",["A patient's personal care preference differs from the usual ward routine. What is appropriate?",["Assume the usual routine is suitable for every patient","Require the patient to explain all of their personal beliefs","Ask about the preference and accommodate it when safe and consistent with the care plan"],2,"Respectful care recognizes individual preferences without making assumptions."],"A patient declines a food choice for personal reasons. Ask what would suit them and check which options fit their diet plan."],
["heartfailure","conditions","Heart failure","Heart failure means the heart has difficulty filling or pumping well enough to meet the body's needs, or can do so only at increased filling pressures.",["It does not mean the heart has stopped.","Breathlessness and swelling can occur.","Treatment and monitoring depend on the person's care plan."],"A patient with heart failure may have prescribed daily weights. A weight trend gives the team another clue about fluid changes alongside symptoms such as swelling or breathlessness.","Report new or worsening breathing difficulty promptly.","topic_heartfailure",["A patient asks whether heart failure means their heart has stopped. Which explanation is appropriate?",["The heart has difficulty filling or pumping effectively; this is not the same as cardiac arrest","It means the heart has stopped beating in every case","It describes a disorder of the airways rather than heart function"],0,"Heart failure involves impaired filling or pumping and may cause breathlessness and swelling."],"When a patient is followed with daily weights, compare measurements taken under similar conditions and describe any accompanying change in symptoms."],
["copdbasic","conditions","COPD","COPD is a long-term lung condition that makes it harder for air to flow in and out.",["Cough and breathlessness can happen.","Symptoms and treatment differ among people. Compare breathlessness with the patient's usual level and ask which activities are harder today.","Prescribed inhalers and other care may help."],"A patient may need rest breaks during personal care.","Report increased breathlessness promptly; severe breathing difficulty or new confusion requires emergency help. Follow the authorized oxygen plan.","safetyRecheck5",["A patient with COPD develops new worsening breathlessness. What should you do?",["Assume the change is expected because COPD is long-term","Seek help and follow the prescribed oxygen targets and care plan","Independently change oxygen settings without following the plan"],1,"New or worsening breathlessness requires assessment even in a person with chronic lung disease."],"Ask which part of personal care usually makes the patient breathless and what is different today. That helps describe change from their baseline."],
["vomiting","conditions","Nausea and vomiting","Nausea means feeling sick to your stomach. Vomiting means bringing stomach contents up.",["Vomiting has many possible causes.","Repeated vomiting can cause fluid loss and dehydration.","Record symptoms and losses as assigned; report poor intake or signs of dehydration. Note when vomiting started, how often it occurred and whether the patient has kept any fluids down."],"Tell the nurse when a patient cannot keep fluids down.","Blood in vomit, severe abdominal pain or serious dehydration symptoms require urgent assessment.","topic_vomiting",["A patient has repeated vomiting and poor intake. What should you observe and report?",["Only the time of the last meal, without noting losses","Assume hydration is adequate without assessing intake","Symptoms and fluid losses according to the care plan"],2,"Repeated vomiting can cause fluid loss; record symptoms and losses and report concerns."],"During handover, distinguish between the number of episodes you observed and those the patient reported."],
["medforms","medication","Tablets, liquids and other medicine forms","Medicines come in different forms, such as tablets, capsules or liquids.",["Medicines come as tablets, capsules, liquids and other forms; check the exact prescribed product.","Liquid products may have different concentrations.","Crushing a modified-release tablet can release the medicine too quickly; some protective coatings also must remain intact. If a patient has trouble swallowing a tablet, ask the nurse or pharmacist to check whether a suitable alternative form is available."],"Check the exact form on the medication record.","Never crush or open a medicine without checking that it is safe and authorized.","spsCrush",["A patient has difficulty swallowing a tablet that releases medicine slowly. What should you do before altering it?",["Check an approved reference and obtain authorized guidance","Crush it because swallowing is difficult","Open or divide it without checking its formulation"],0,"Some formulations must not be crushed or opened because this can affect how the medicine is released."],"Compare a tablet and an oral liquid on a mock order. Check the form and concentration before deciding which product matches."],
["medunits","medication","Understanding medicine units","Units tell us the amount of medicine or the volume of a liquid.",["Milligrams (mg) and micrograms (mcg) measure mass; millilitres (mL) measure volume.","One milligram equals 1,000 micrograms. Concentration describes the amount of medicine per volume. For example, mg/mL tells you how many milligrams of medicine are in each millilitre of liquid.","Check the order and product label carefully; do not treat mg and mL as interchangeable."],"Notice whether an order uses milligrams or micrograms.","Ask about unclear units and follow required independent checks.","medDosage",["A liquid medicine label lists a strength in milligrams per millilitre. What does that describe?",["A volume that is always equal to the mass in milligrams","The amount of medicine in a stated liquid volume","The timing between prescribed doses"],1,"Concentration relates medicine mass to liquid volume; mg and mL are not interchangeable."],"Read “milligrams per millilitre” aloud. The first unit is the amount of medicine and the second is the volume containing that amount."],
["sodiumbasic","labs","Understanding sodium","Sodium is a mineral in body fluids that helps with water balance and nerve function.",["A blood test measures sodium levels.","Levels can be too high or too low.","Results need to be interpreted with other information. Check the units and compare with earlier results when asked. A result over time can help show whether it is changing."],"Report a flagged sodium result as required.","Do not recommend salt or fluid changes based on a lab result alone.","electrolytes",["A patient's sodium result is outside the laboratory reference interval. What is appropriate?",["Recommend extra salt or fluid based only on the result","Assume the result alone identifies the exact cause","Report and interpret it with the patient's other clinical information"],2,"Sodium is involved in fluid balance and nerve function; abnormal results need context and authorized assessment."],"Use a fictional lab report to practice finding the sodium result and checking whether it was taken before or after an earlier result."],
["potassiumbasic","labs","Understanding potassium","Potassium is a mineral in body fluids that helps muscles and nerves work.",["It also helps the heart work normally.","Both high and low levels can be concerning.","Follow the local reporting pathway for abnormal results. When reporting a flagged result, give the exact value, units and collection time so the team can identify it quickly."],"Tell the nurse about an unexpected flagged potassium result.","Never independently administer potassium replacement.","electrolytes",["Why does an unexpected potassium result require appropriate reporting?",["Potassium is important for normal muscle, nerve and heart function","Potassium results describe only the patient's fluid intake","An abnormal potassium result always identifies the same cause"],0,"Both high and low potassium levels can be concerning; follow the local reporting procedure."],"In a handover drill, name both the collection time and the time you received the flagged result so the next nurse can follow its status."],
["surgerycomfort","surgical","Comfort after surgery","Comfort care helps people feel more comfortable while recovering after surgery.",["Ask about pain, comfort and the patient's ability to move safely.","Support prescribed pain relief and suitable positioning within the care plan.","Reassess pain and function after care and report unexpected or worsening symptoms. Ask whether the patient can now cough, reposition or rest more comfortably after the intervention."],"Offer an appropriate pillow and ask about comfort.","Do not dismiss severe or unexpected pain as normal after surgery.","nicePeriop",["After prescribed postoperative pain relief, what should the nurse reassess?",["Only whether the medicine was documented","Pain, comfort and the ability to move safely","Only the original pain score before treatment"],1,"Reassessment helps evaluate comfort and function and identify unexpected or worsening symptoms."],"Ask the patient what position helps them rest and whether they can follow their breathing and movement plan comfortably."],
["play","pediatric","Play and comfort in hospital","Play can help children feel more comfortable in hospital.",["Choose activities that suit the child's age and ability. Let the child choose between suitable activities when possible. A choice can give them some control during a hospital visit.","Involve family members when appropriate.","Use age-appropriate clean toys; separate shared toys needing cleaning from those ready for use."],"Offer a suitable activity during a waiting period.","Avoid small objects or other hazards inappropriate for the child's age.","toyHygiene",["You are choosing an activity for a child in hospital. Which factors should guide the choice?",["The same activity for every child regardless of development","The activity that is easiest to organize without checking safety","Age, ability, safety and preferences"],2,"Suitable play should match the child's abilities and avoid age-inappropriate hazards."],"Ask what usually calms or interests the child and choose a clean activity that fits their age and current care restrictions."],
["newbornchecks","maternity","Understanding newborn observations","Newborn observations help the maternity team check how a baby is doing.",["Observe feeding, alertness and breathing as assigned. Ask the caregiver what they noticed during the last feed and how it compared with the baby's usual behavior.","Check temperature using the approved method.","Report poor feeding, unusual sleepiness or a concerning temperature promptly."],"Tell the team if a newborn is unusually sleepy and not feeding well.","A newborn who is difficult to wake or has severe breathing difficulty needs emergency help.","childUrgent",["A newborn is unusually sleepy and feeding poorly compared with earlier observations. What is appropriate?",["Report the changes promptly and seek urgent help if difficult to wake","Wait until the next day to see if feeding improves","Assume every newborn has the same feeding and alertness pattern"],0,"Changes in feeding and alertness may signal illness and require timely assessment."],"When giving a report, add the time of the last feed and the specific change you observed in feeding, responsiveness or breathing."],
["stress","mental","Understanding stress","Stress is the body's and mind's response to demands or challenges.",["Stress can affect sleep, mood, concentration and everyday activities.","Listen respectfully and support practical coping strategies within your role. Start by asking about the immediate difficulty and what has helped the person manage similar situations before.","Persistent or worsening symptoms that interfere with daily life deserve professional help."],"Ask what support a patient would find helpful.","Persistent severe distress or safety concerns need professional assessment.","nimhHelp",["A patient says stress has been affecting their sleep and daily activities for a prolonged period. What is a helpful response?",["Dismiss the problem because stress is common","Listen and help them access appropriate professional support","Advise them to hide the symptoms from the care team"],1,"Persistent distress affecting daily life deserves support and professional assessment."],"Help a person identify one immediate demand they can address and who might support them. Refer ongoing difficulty through the appropriate service."],
["familyeducation","community","Involving families in care","Families can help a patient learn and recover if the patient agrees.",["With the patient's permission, involve their chosen family member or caregiver. Ask the patient which parts of the care plan they want help with and whose support they would like.","Use clear language and explain agreed care, follow-up and warning signs.","Check understanding using teach-back and refer unresolved questions to the care team."],"Invite an agreed caregiver to hear approved discharge guidance.","Do not share private information without appropriate consent or legal authorization.","ahrqDischarge",["A family member asks for private information about a patient. What should you check before sharing it?",["Whether the family member has the same surname","Whether the information would be convenient for the family","The patient's permission or applicable legal authorization and privacy requirements"],2,"Involve chosen family members with appropriate consent and protect confidential information."],"Ask the chosen caregiver to demonstrate or describe the part they will help with. Invite the patient to confirm that this matches their preferences."],
["olderhydration","older","Supporting hydration in older adults","Some older adults need help to drink enough safely.",["Offer permitted drinks regularly and provide assistance when needed. Check whether the person can reach, lift and hold the cup and ask what assistance they prefer.","Check fluid restrictions and swallowing instructions before offering fluids.","Record intake when assigned and report poor intake or concerning changes."],"Help a patient access a permitted drink.","Check fluid restrictions and swallowing precautions first.","niceDelirium",["An older adult needs help drinking and has a prescribed swallowing plan. What is appropriate?",["Offer permitted fluids with the required assistance and check restrictions","Offer unrestricted fluids because older adults can become dehydrated","Change drink consistency independently to encourage intake"],0,"Hydration support must follow both fluid restrictions and the swallowing plan."],"Notice whether the person drinks more easily with repositioning or their usual cup, within the swallowing plan."],
["clinicalnotes","shift","Reading the nursing care plan","A care plan explains a patient's agreed needs, goals and nursing care.",["Read the current plan for your assigned patient. Look for the goal as well as the task, such as helping the patient move to a chair with the agreed level of support.","Check which care is due and who should provide it.","Clarify unclear or outdated instructions and report changes in the patient's condition before proceeding."],"Review mobility and diet instructions before helping a patient.","Do not change the care plan independently as a student.","specialtyCheck2",["A care-plan instruction is unclear before you begin an assigned task. What should you do?",["Follow the plan used for a previous patient instead","Clarify the instruction with the supervisor before proceeding","Change the instruction independently based on your preference"],1,"Use the current patient's care plan and clarify uncertain instructions within your role."],"After a change in the mobility plan, confirm that you know which help is required and where the current instruction is recorded."],
["skillcheck","shift","Practicing a skill safely","A skill checklist helps you remember important steps during practice.",["Review the approved checklist before starting.","Check the patient's identity using approved identifiers, obtain consent and follow infection precautions.","Ask for feedback after supervised practice. Ask which step was easiest to miss and repeat that step in supervised practice."],"Rehearse a basic observation using simulation equipment.","A completed checklist is not proof of independent competence.","specialtyCheck3",["You have completed a skill checklist in simulation. What is an appropriate next step?",["Assume the checklist authorizes independent clinical care","Skip the approved checks when performing the skill again","Seek feedback and follow clinical supervision requirements"],2,"A checklist supports learning but does not establish independent clinical competence."],"Rehearse with a partner who can mark the checklist while you explain each step. Review the missed steps together afterward."],
["emergencycall","emergency","Making an emergency call","An emergency call helps the right team find the patient and respond.",["Use the workplace emergency number or system.","Give the location and explain what is happening. In a drill, state the hospital area, ward and room or bed, then give a short description such as “adult collapsed and unresponsive.”","Follow instructions within your training."],"Practice stating the ward and simulated emergency location.","Do not delay activating help to gather nonessential details.","adultBls2025",["You are activating an emergency response. Which information should you give promptly?",["The patient's location and immediate clinical concern","A complete unrelated medical history before giving the location","Only the ward name without explaining what is happening"],0,"Clear location and immediate concern help the responding team reach the patient."],"Practice giving location, type of emergency and a callback route in the order required by your facility."],
["examquestions","shift","Reading nursing exam questions","Reading a nursing exam question carefully helps you understand what it asks.",["Read the entire question. Notice details about timing or a change from baseline. They can affect which answer best fits the question.","Check whether it asks about knowledge, safety or what to do first.","Choose the answer that best addresses the question; review the explanation afterward."],"Notice the words 'first action' in a practice question.","Exam practice does not replace clinical judgment or local protocols.","finalInitialRef7",["When answering a nursing examination question, what should you identify before evaluating the options?",["The longest answer automatically","What the question is asking","The position of the previous answer"],1,"Understanding the task helps you choose a relevant answer."],"Put the question into your own words before comparing the choices. For a “first action” question, look for the immediate concern in the scenario."],
["askhelp","shift","Asking for help as a new nurse","Asking for help is an important part of safe nursing practice.",["Identify a suitably experienced and authorized colleague who can support your work.","Explain exactly what you are unsure about. A specific request helps, such as asking someone to check the equipment setup with you before the patient arrives.","Check that you understand the instructions before proceeding."],"Ask an experienced nurse to supervise an unfamiliar device check.","Do not perform care outside your competence just to appear confident.","nmcCode",["A new nurse is unsure about an unfamiliar procedure. Which response supports safe practice?",["Proceed using a similar procedure from memory","Wait until after completing the procedure to ask for feedback","Explain the uncertainty and seek appropriate guidance before proceeding"],2,"Seeking support protects patients and helps develop competence."],"State the specific decision you need help with, such as whether a device is the one named in the care plan."],
["startshift","shift","Starting your shift","A simple start-of-shift routine helps you understand the care assigned to you.",["Receive the approved handover.","Identify patients needing urgent attention and clarify the timing of outstanding tasks. A short list can help you keep track of which tasks are time-sensitive and which can wait.","Confirm your responsibilities and whom to ask for help."],"Check your assigned observations and relevant precautions.","Urgent patient needs may require immediate action before routine planning.","handoverActions",["After receiving handover, what should a nurse identify before organizing routine work?",["Current concerns, assigned responsibilities and time-sensitive care","Only the routine tasks in the previous shift's notes","Only the order in which patients appear on the ward list"],0,"Start-of-shift planning includes current risks, responsibilities and urgent needs."],"At the start of a shift, identify one patient who needs an early check and one task with a fixed deadline. Confirm both with the assigned nurse."],
["endshift","shift","Ending your shift","A safe end-of-shift routine helps the next nurse continue patient care.",["Complete required nursing records.","Explain unfinished care, pending results, deadlines and who will follow them up. For a pending test, say where the result will appear and who has agreed to follow it up.","Allow the receiving nurse to clarify concerns and confirm responsibility according to workplace rules."],"Inform the receiving nurse about a pending laboratory result.","Do not conceal incomplete care or leave urgent concerns unreported.","handoverActions",["An assigned care task remains incomplete at the end of the shift. What should you do?",["Mark the task complete because the next nurse can review it","Communicate the outstanding care and confirm transfer of responsibility","Leave the task for the next shift without mentioning it"],1,"Safe handover includes unfinished care and unresolved concerns with clear responsibility."],"Before you finish, review your outstanding tasks with the person taking over and check they know where key information is recorded."],
["feedbacknew","shift","Growing through feedback","Regular feedback helps new nurses build safe skills and confidence.",["Ask for specific examples of what went well.","Choose one realistic thing to improve. Pick one action you can practice on your next shift, then ask your mentor how they would recognize improvement.","Ask about available preceptorship or mentoring and agree on learning goals."],"Discuss a difficult but anonymized learning experience with a mentor.","Never include identifiable patient details in personal learning notes.","preceptorshipNhs",["A mentor gives feedback about a nursing skill. What is a useful next step?",["Repeat the skill without considering the feedback","Wait until the next annual review to act","Agree on one realistic improvement goal"],2,"Specific goals help translate feedback into learning."],"Ask for feedback about one observable action, such as whether your report made the urgency and requested response clear."],
["bls-recognition","bls","Recognizing cardiac arrest","BLS means basic life support. Early recognition and CPR help preserve circulation.",["Check scene safety and responsiveness; call for emergency help and arrange an AED.","A trained healthcare provider checks breathing and pulse together for no longer than 10 seconds. Gasping is not normal breathing.","If no definite pulse is felt and breathing is absent or abnormal, start CPR. Lay rescuers do not check for a pulse."],"A collapsed adult is gasping and has no definite pulse. In simulation, practice telling the team that brief, irregular gasps are abnormal breathing.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaBLS2025",["An unresponsive adult is gasping and you cannot confirm a pulse within 10 seconds. What next?",["Start CPR, activate emergency help and arrange an AED","Continue checking for a pulse for another minute","Wait for normal breathing"],0,"Gasping is not normal breathing; uncertain pulse must not delay CPR."],"In a manikin drill, say out loud what you noticed about responsiveness and breathing so the team hears the reason for activating help."],
["bls-adult-cpr","bls","Adult chest compressions","Chest compressions temporarily move blood when the heart cannot pump effectively.",["Position overlapping hands on the lower half of the sternum, on a firm surface when feasible.","For an average adult, compress 100–120 times/minute, at least 5 cm deep while avoiding depths over 6 cm.","Allow full recoil; minimize pauses and change compressors about every two minutes or sooner if fatigued. Full recoil means letting the chest rise back between compressions. That gives the heart time to refill."],"Practice depth, rate and recoil on a manikin with feedback.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaBLS2025",["During adult cardiac arrest, which chest compression technique is recommended?",["60–80/min with shallow depth","100–120/min, about 5–6 cm with full recoil","Lean continuously on the chest between compressions"],1,"Rate, depth and recoil support effective blood flow."],"Ask the instructor to give one piece of feedback on compression quality, then repeat the exercise and compare your performance."],
["bls-breaths","bls","Rescue breaths and CPR cycles","Ventilation supplies oxygen. Trained providers combine breaths with compressions.",["Use 30 compressions and two breaths during adult CPR before advanced airway placement.","Deliver each breath in about one second, enough for visible chest rise; avoid excessive ventilation.","For an adult with a definite pulse but absent normal breathing, trained providers give one breath about every six seconds and reassess the pulse about every two minutes."],"Practice bag-mask ventilation with an instructor. During manikin practice, ask the instructor to give feedback on whether each breath produces visible chest rise.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaBLS2025",["What compression-to-ventilation ratio is used for conventional adult CPR before an advanced airway?",["15:2 for all adults","30:1","30:2"],2,"Conventional adult CPR uses 30 compressions and two breaths."],"Use supervised simulation to connect what you do with the response you see. Ask the instructor to check your airway positioning and chest rise."],
["bls-aed","bls","Using an AED","An automated external defibrillator analyzes the rhythm and advises a shock when appropriate.",["Turn on the AED, expose the chest and apply pads as shown on the device.","Keep people clear during analysis and shock delivery; follow device prompts.","Resume CPR promptly after a shock or no-shock advice unless clear signs of life are present; follow the device and team."],"A colleague brings an AED while compressions continue. In a team practice drill, have the next compressor ready to start as soon as the AED advises resuming CPR.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaBLS2025",["After an AED shock with no signs of life, what should happen?",["Resume CPR promptly","Wait several minutes","Remove the pads"],0,"Prompt CPR limits interruptions in circulation."],"Practice assigning one person to read the AED prompts aloud while the team coordinates the points when everyone needs to be clear."],
["bls-child","bls","Child CPR","The child BLS pathway applies from one year of age until puberty.",["Compress 100–120/minute to about one-third of the chest's front-to-back depth (roughly 5 cm).","Use one or two hands on the lower half of the sternum, allowing full recoil.","Without an advanced airway, use 30:2 for one rescuer and 15:2 for two trained healthcare rescuers."],"Two trained rescuers practice child CPR on a manikin. During a drill, count compressions aloud so the second rescuer knows when breaths are due.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaPBLS2025",["Which ratio applies to two trained healthcare rescuers providing child CPR before an advanced airway?",["30:1","15:2","5:1"],1,"Two-rescuer pediatric CPR uses 15 compressions and two breaths."],"Before a child CPR drill, identify who is doing compressions and who will provide breaths so both know their roles."],
["bls-infant","bls","Infant CPR","Infant BLS covers babies under one year, excluding resuscitation at birth.",["Compress at 100–120/minute to about one-third of the front-to-back chest depth (roughly 4 cm).","Use the heel of one hand or two-thumb encircling hands on the lower half of the sternum; the older two-finger technique is no longer recommended.","Use 30:2 with one rescuer or 15:2 with two trained healthcare rescuers before an advanced airway."],"Practice both recommended techniques on an infant manikin. Ask the instructor to check hand placement and whether the chest returns to its resting position between compressions.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaPBLS2025",["Which chest compression technique is recommended for infant BLS (excluding resuscitation at birth) under the 2025 AHA guidance?",["Two-finger compression as the preferred technique","Pressure over the upper abdomen","Two-thumb encircling hands or heel of one hand"],2,"The updated guidance removes two-finger compressions because of difficulty reaching adequate depth."],"Use the manikin’s feedback to check recoil, depth and rate separately. Improve one part at a time with your instructor."],
["bls-pediatric-breathing","bls","Pediatric breathing support and AEDs","Breathing support is especially important for infants and children.",["For a definite pulse with inadequate breathing, trained providers support ventilation at one breath every 2–3 seconds and reassess.","Start CPR if no definite pulse, or if heart rate remains below 60/min with poor perfusion despite effective oxygenation and ventilation. Activate emergency help.","Use an AED promptly for cardiac arrest. For children younger than eight years, use pediatric attenuation if available; an unattenuated AED may be used if the recommended equipment is unavailable."],"A trained team uses the pediatric pathway with available equipment. In simulation, practice reporting the breathing and pulse findings together so the team can select the appropriate pathway.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaPBLS2025",["After effective oxygenation and ventilation, a trained pediatric team finds a heart rate of 50/min with persistent poor perfusion. What is indicated?",["Start CPR according to the pediatric BLS pathway","Wait until the pulse disappears completely","Use routine observations only"],0,"Severe pediatric bradycardia with poor perfusion despite effective oxygenation and ventilation is an indication for CPR."],"In a supervised simulation, use the child’s age and the team’s assessment to identify which BLS pathway to follow."],
["bls-choking-adult","bls","Choking in adults and children","Severe airway obstruction prevents effective coughing, speaking or breathing.",["Encourage effective coughing and watch for worsening obstruction.","For severe choking in a responsive adult or child aged one year or older, activate help and alternate five back blows with five abdominal thrusts. For adults in late pregnancy or whose abdomen cannot be encircled, substitute chest thrusts.","If unresponsive, begin CPR starting with compressions; when opening the airway, remove only an object you can see. Never sweep blindly."],"Distinguish effective coughing from severe obstruction in simulation. In a drill, compare someone who can still cough forcefully with someone who suddenly cannot speak or cough effectively.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaBLS2025",["Which sequence is recommended for a responsive adult with severe choking in the 2025 update?",["Abdominal thrusts alone as the initial approach","Five back blows followed by five abdominal thrusts where appropriate","Give water to wash the object down"],1,"Repeat the appropriate sequence until relief or unresponsiveness."],"At the start of a drill, have the learner describe whether the person can cough effectively, speak or breathe before choosing the practiced response."],
["bls-choking-infant","bls","Choking in an infant","Infants need a different technique for severe airway obstruction.",["Allow an infant with an effective cough to cough and watch for deterioration.","For severe obstruction while responsive, activate help and alternate five back blows with five chest thrusts using the heel of one hand; never use abdominal thrusts.","If unresponsive, begin CPR with compressions without a pulse check for the choking event; remove only a visible object when opening the airway."],"Practice positioning and thrusts with an instructor. During simulation, practice recognizing when an effective cough becomes weak or absent before rehearsing the trained response.","Educational preparation only. Practice on a manikin with a qualified instructor; follow local emergency procedures and your authorized role.","ahaPBLS2025",["Which action is appropriate in a responsive infant with severe choking?",["Perform abdominal thrusts","Sweep the mouth blindly","Alternate five back blows and five chest thrusts"],2,"Infants require chest rather than abdominal thrusts."],"In simulation, ask your instructor to check how you support the infant’s head and neck while practicing the approved technique."],
["acls-overview","acls","ACLS: how the team responds","Advanced cardiovascular life support builds on BLS with rhythm-guided team treatment.",["Early high-quality CPR and indicated defibrillation remain essential.","The trained team identifies rhythms, provides advanced care and addresses reversible causes.","Support assigned tasks within competence and authorization. For example, a recorder can track event times while other team members provide CPR or prepare equipment."],"A student prepares requested equipment without interrupting CPR.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaALS2025",["What remains essential after the ACLS team arrives?",["High-quality CPR with minimal pauses","Stop CPR until IV equipment is ready","Wait for a full ECG before starting care"],0,"Advanced life support builds on BLS."],"After a drill, match each team member’s assignment to the outcome they reported so you can see how work was shared."],
["acls-shockable","acls","Shockable rhythms: VF and pulseless VT","Ventricular fibrillation (VF) is chaotic ventricular activity. Pulseless ventricular tachycardia (pVT) is a rapid ventricular rhythm without effective circulation.",["VF and pVT are shockable arrest rhythms.","The trained team delivers defibrillation and promptly resumes CPR. In a team practice drill, assign someone to be ready to restart compressions as soon as the shock is delivered.","Assess pulse status and the patient, not the rhythm alone; VT with a pulse uses a different pathway."],"The trained team identifies VF during arrest and prepares a shock.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaALS2025",["Which confirmed cardiac arrest rhythms are shockable?",["Asystole and PEA","VF and pulseless VT","Every rapid rhythm regardless of pulse"],1,"VF and pVT require rhythm-guided defibrillation."],"During a coached rhythm drill, use the words ventricular fibrillation or pulseless ventricular tachycardia and confirm what the team has assessed."],
["acls-nonshockable","acls","Nonshockable rhythms: asystole and PEA","Asystole is absent discernible ventricular electrical activity; pulseless electrical activity (PEA) is organized electrical activity without a pulse.",["Asystole and PEA are not treated with defibrillation.","Continue CPR, support early epinephrine under authorized team direction and consider reversible causes.","The team verifies the rhythm and equipment and reassesses at planned intervals."],"An organized rhythm appears on the monitor but the patient has no pulse. This is why a monitor tracing needs to be interpreted together with the team's assessment of the patient.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaALS2025",["What pathway applies when the team confirms organized electrical activity without a pulse?",["Shockable VF pathway","Routine observations","Nonshockable PEA pathway"],2,"PEA is arrest without effective circulation and is nonshockable."],"Use the scenario card to compare organized electrical activity with the team’s finding that no pulse is present."],
["acls-cycle","acls","Adult cardiac arrest: understanding the cycle","The adult arrest pathway combines CPR, brief reassessment and rhythm-directed actions.",["Begin CPR and attach a monitor or defibrillator promptly.","Shock VF/pVT and immediately restart CPR. For asystole/PEA, continue CPR and support early epinephrine under team direction; do not shock these rhythms.","The trained team reassesses after approximately two-minute CPR cycles, treats reversible causes and moves to post-arrest care when spontaneous circulation returns."],"Follow the current official adult arrest algorithm in simulation. In a team drill, have the recorder announce when the next planned rhythm check is approaching.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaAlgorithms2025",["Why resume compressions immediately after a shock?",["To minimize loss of circulation during pauses","To prevent future rhythm assessment","Because a shock guarantees a pulse"],0,"A shock does not guarantee circulation; minimize interruptions."],"Have a practice recorder track the start of each CPR cycle and note what the leader communicated at each reassessment."],
["acls-medicines","acls","Emergency medicines: recognition only","Recognize common adult arrest medicines without independently choosing or administering them.",["For adult asystole or PEA, the team gives epinephrine as early as feasible; for VF/pVT, initial defibrillation attempts take priority before epinephrine.","Amiodarone or lidocaine may be considered if VF/pVT persists despite shocks.","Verify authorized orders and medication details; report administration times. Calcium, bicarbonate and magnesium are not routine arrest drugs, though specific indications may exist. The recorder can confirm the exact time by repeating it back when the administering team member reports it."],"In simulation, repeat back an authorized medication order.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaALS2025",["Which medicines may be considered by the trained team for VF/pVT persisting after shocks?",["An oral antibiotic","Amiodarone or lidocaine","A routine vitamin"],1,"These antiarrhythmics may be considered for shock-refractory VF/pVT."],"During a simulation, separate the time an order was given from the time the team reports the medicine was administered."],
["acls-causes","acls","Reversible causes of cardiac arrest","The Hs and Ts help trained teams remember potentially reversible arrest causes.",["Hs: low volume, inadequate oxygen, excess acid, low or high potassium and low body temperature.","Ts: tension pneumothorax, cardiac tamponade, toxins, and pulmonary or coronary thrombosis.","Report relevant history and observations; investigation and treatment must not interrupt essential resuscitation. A short history, such as recent major bleeding, can help the team focus its assessment while resuscitation continues."],"Report a history of major fluid loss if asked about potential causes.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaAlgorithms2025",["Which is a potentially reversible arrest cause?",["A previous discharge appointment","A room change","Hypoxia (inadequate oxygen)"],2,"Identifying and treating reversible causes supports resuscitation."],"In a case review, pick one item from the patient’s recent history and explain why the team might consider it while investigating reversible causes."],
["acls-periarrest","acls","Slow and fast rhythms with a pulse","A slow or fast heart rate does not automatically mean cardiac arrest.",["Bradycardia means slow rate; assess symptoms and poor circulation.","Tachycardia means fast rate; low blood pressure, altered alertness or chest discomfort may signal instability. Explain when the symptoms started and what changed as the heart rate changed.","Trained teams may use medication, pacing or synchronized cardioversion as appropriate; pulseless rhythms follow the arrest pathway."],"A patient with a rapid rhythm and pulse becomes faint; seek urgent help.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaALS2025",["A patient has a rapid rhythm with a pulse and develops hypotension and confusion. What should a student do?",["Escalate urgently and support the trained team","Treat every fast rhythm as pulseless VT","Wait for the next routine observation"],0,"Instability with a pulse requires urgent rhythm-specific assessment."],"In a practice report, pair the heart rate and pulse status with what has changed in the patient’s alertness, comfort or circulation."],
["acls-rosc","acls","After circulation returns","ROSC means return of spontaneous circulation; urgent care continues after arrest.",["The team reassesses airway, breathing, circulation and oxygenation.","Monitor blood pressure, oxygenation and neurological condition as assigned; investigate the cause under team direction.","Support safe transfer and handover and report deterioration. In handover, clearly state when circulation returned and how the patient has responded since then."],"After ROSC, prepare monitoring equipment as directed.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaROSC2025",["After return of spontaneous circulation (ROSC) following adult cardiac arrest, what care is needed?",["Stop all monitoring","Post-arrest assessment, monitoring and treatment","Immediate discharge"],1,"Return of circulation is a transition to further care."],"During a handover drill, report the time circulation returned, what monitoring is in place and which concerns still need attention."],
["code-role","codepractice","Your role during a code","Clear roles help resuscitation teams coordinate care.",["Know how to activate help and locate emergency equipment.","Accept an assignment matching competence, such as compressions, equipment support or recording. In a drill, repeat your assignment aloud so the leader knows who is covering it.","Report completion and limitations clearly."],"Confirm your assigned role with the team leader.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaTeam2025",["What if your assigned task is beyond your competence?",["Proceed without communicating","Leave without notifying the team","Explain your limitation and arrange an appropriate role"],2,"Clear responsibilities and competence protect patients."],"Before a drill, agree who you report to and how you will ask for clarification if your assignment is unclear."],
["code-communication","codepractice","Communication during resuscitation","Clear communication helps teams coordinate urgent actions.",["Address instructions to a particular person.","Repeat back important instructions and clarify uncertainty.","Confirm completion and report changes to the leader."],"The recorder confirms a reported intervention time. In a drill, the leader asks a named teammate to bring the arrest trolley. The teammate repeats the request and confirms when it arrives.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaEducation2025",["Which example shows closed-loop communication?",["Repeat the instruction and confirm completion","Assume you heard correctly without responding","Mention uncertainty only after the code"],0,"Confirmation helps prevent misunderstandings."],"Practice saying a teammate’s name, making a request, hearing it repeated and confirming the task when it is done."],
["code-quality","codepractice","Helping maintain CPR quality","Resuscitation teams work to sustain effective CPR.",["Notice fatigue, poor recoil and unnecessary pauses.","Prepare the next trained compressor and coordinate switching with rhythm checks when possible. During practice, agree who will take over compressions and where they will stand before the switch is due.","Track time and give feedback within your assigned role."],"Alert the team to compressor fatigue.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaBLS2025",["What helps when a compressor becomes tired?",["Stop CPR for a prolonged rest","Coordinate a switch with minimal interruption","Wait until the compressor cannot continue"],1,"Prompt switching supports quality."],"After a practice cycle, review where pauses occurred and decide with your instructor which pause the team can shorten next time."],
["code-documentation","codepractice","Code recording and debriefing","Accurate records and supportive reflection improve continuity and team learning.",["Record relevant events and times as assigned.","Communicate the arrest course and remaining concerns during handover.","Participate in a supportive debrief while protecting confidentiality. A brief debrief can name one action that helped and one specific thing to practice before the next drill."],"Review communication and delays after a simulated code.","Supervised educational introduction only. Follow local algorithms and qualified team direction; no independent medication or advanced procedure decisions.","ahaTeam2025",["What is a useful goal of a code debrief?",["Replace the clinical record","Assign blame before examining facts","Identify teamwork and process improvements"],2,"Debriefing supports learning and improvement."],"Write a time-ordered account of a fictional code. Use the sequence to identify one improvement the team can rehearse."]
].map(([id,group,title,intro,points,example,safety,source,question,application])=>({id,group,title,intro,points,example,safety,source,question,application}));
const scenarios=[{"id":"case-breath","title":"A sudden change in breathing","story":"During a routine linen change, an adult patient becomes visibly breathless and has trouble speaking in full sentences.","lesson":"emerghelp","question":["What is the best immediate action within a student's role?",["Finish changing the linen","Call for urgent help and stay with the patient if safe","Wait until the next routine observation"],1,"Significant breathing difficulty takes priority. Activate the local response and follow your supervisor's instructions."]},{"id":"case-med","title":"The medication label differs","story":"During supervised medication preparation, the medicine strength on the package differs from the authorized order.","lesson":"meds","question":["What should you do?",["Stop and clarify the discrepancy","Estimate the intended dose","Give the medicine and mention it later"],0,"A discrepancy must be resolved by an authorized clinician before administration."]},{"id":"case-fall","title":"A patient wants to walk","story":"An older adult asks to walk to the toilet. The care plan states that two staff members must assist with transfers.","lesson":"olderfalls","question":["What is the safest response?",["Let the patient walk alone","Assist alone because the toilet is close","Arrange the required assistance"],2,"Follow the individualized mobility plan and arrange the necessary help."]},{"id":"case-child","title":"A child is unusually sleepy","story":"A caregiver says their child is much sleepier than usual and has been drinking poorly during an illness.","lesson":"childfluid","question":["Which response best addresses the caregiver's concerns?",["Report the change promptly for assessment, and obtain urgent help if the child is difficult to wake or seriously unwell","Assume sleepiness is expected during every illness","Wait for a complete fluid chart before reporting the change"],0,"Poor intake and unusual sleepiness can be concerning. A child who is difficult to wake or seriously unwell needs urgent help."]},{"id":"case-diet","title":"A meal arrives","story":"A meal tray arrives for a patient whose chart specifies a modified food texture for swallowing safety. You are uncertain whether the meal matches the order.","lesson":"swallow","question":["What should happen before feeding?",["Ask the patient to try a bite","Check the order and clarify with the team","Choose any available meal"],1,"Confirm that the food matches the authorized swallowing plan before assisting with intake."]},{"id":"case-confusion","title":"New confusion on the ward","story":"A normally alert older patient becomes confused during the afternoon and cannot follow familiar instructions.","lesson":"confusion","question":["How should you respond?",["Assume normal aging","Leave a note for next week","Report the sudden change promptly"],2,"Acute confusion can reflect illness or other problems and requires timely assessment."]},{"id":"case-id","title":"Two patients share a name","story":"At the bedside you notice that two patients on your ward have the same surname. You need to check the identity of the patient before assigned care.","lesson":"identity","question":["What should you do?",["Use the room number and surname","Use at least two approved patient identifiers and compare them with the record","Ask another student whether the patient looks familiar"],1,"Two approved person-specific identifiers reduce wrong-patient errors."]},{"id":"case-consent","title":"A patient declines personal care","story":"A patient tells you they do not want a bed bath now. The bath is part of the planned routine care.","lesson":"consent","question":["What is your best response?",["Continue because the bath is in the care plan","Record the bath as completed without doing it","Respect their refusal, explore alternatives and inform the assigned nurse"],2,"Explain care, respect refusal and report it appropriately."]},{"id":"case-gloves","title":"Moving from one patient to another","story":"You have finished an assigned task wearing gloves and are about to assist another patient.","lesson":"gloves","question":["What should you do before the next task?",["Remove used gloves, clean your hands and use new gloves if indicated","Keep the same gloves if they appear clean","Change gloves without cleaning your hands"],0,"Gloves do not replace hand hygiene and must be changed as required."]},{"id":"case-output","title":"An unmeasured amount of urine","story":"You are recording intake and output. A urine amount was not measured before it was emptied.","lesson":"fluidchart","question":["How should you record this?",["Enter a typical amount as a measured value","Record the limitation according to policy","Copy the previous output measurement"],1,"Do not report estimates as actual measured values."]},{"id":"case-iv","title":"A painful IV site","story":"During an assigned observation, a patient reports new pain at a peripheral IV site. You also notice swelling.","lesson":"ivintro","question":["What is the appropriate student action?",["Flush the IV independently to test it","Continue using the IV until the end of the shift","Stop use of the affected IV and seek prompt assessment from the supervising nurse"],2,"Stop the infusion and obtain prompt assessment for possible infiltration or extravasation; do not flush the affected IV."]},{"id":"case-lab","title":"A flagged laboratory result","story":"A lab report shows a result flagged outside the reference range. You are unsure what the result means.","lesson":"labflags","question":["What is appropriate within the student's role?",["Verify patient, test and units, then follow the reporting pathway; escalate critical results urgently","Select treatment based solely on the flag","Wait until discharge to report the result"],0,"A reference-range flag does not by itself establish a diagnosis. Critical values require the urgent reporting process."]},{"id":"case-newborn","title":"A newborn is feeding poorly","story":"A parent says their newborn is unusually sleepy and has been feeding poorly.","lesson":"newbornchecks","question":["What should you do?",["Assume poor feeding is expected in every newborn","Report feeding and alertness changes promptly, with emergency help if the baby is difficult to wake or has severe breathing difficulty","Wait for the next scheduled day to report the change"],1,"Poor feeding and unusual sleepiness require timely assessment. Difficulty waking or severe breathing difficulty requires emergency help."]},{"id":"case-postop","title":"A change after surgery","story":"During assigned postoperative observations, a patient who was previously alert is now difficult to wake.","lesson":"postop","question":["What should you do?",["Complete routine documentation before seeking help","Assume it is expected after surgery","Seek urgent help and follow the local escalation procedure"],2,"New difficulty waking a patient after surgery needs urgent assessment."]},{"id":"case-stroke","title":"Sudden speech difficulty","story":"During a routine conversation, a patient suddenly has difficulty speaking clearly.","lesson":"stroke","question":["What is the priority?",["Activate the stroke or emergency pathway promptly and note symptom onset if available without delaying help","Wait until the next observation to see if speech returns","Offer a drink before checking swallowing safety"],0,"Sudden speech difficulty is a possible stroke warning sign. Activate help promptly, even if symptoms improve."]},{"id":"case-careplan","title":"An unclear instruction","story":"A student reads a care plan that contains an instruction they do not understand.","lesson":"clinicalnotes","question":["What should the student do?",["Guess the intended instruction","Ask the supervising nurse to clarify before acting","Follow a previous patient's care plan"],1,"Clarify unfamiliar care instructions rather than guessing."]},{"id":"case-fall-new","title":"A patient is found on the floor","story":"At the start of a shift, a nurse finds a patient on the floor beside the bed. Injury is possible.","lesson":"falls","question":["What is the safest first response?",["Lift the patient back to bed alone","Ask the patient to stand before seeking help","Call for appropriate help and follow the fall-response policy"],2,"Avoid unnecessary movement when injury is possible unless immediate danger requires it."]},{"id":"case-workload","title":"Competing tasks","story":"A newly qualified nurse realizes that several time-sensitive tasks cannot all be completed safely without assistance.","lesson":"workload","question":["What should the nurse do?",["Communicate the unsafe workload, seek support and make delayed care known through the approved process","Silently postpone all time-sensitive tasks","Mark unfinished tasks as completed"],0,"Communicating workload and delayed care helps the team manage safety and allocate appropriate support."]},{"id":"case-bls-collapse","lesson":"bls-recognition","title":"Adult collapse","story":"In simulation, an adult is unresponsive and gasping. The trained student cannot confirm a pulse within ten seconds.","question":["What should happen?",["Wait for normal breathing","Activate help, arrange an AED and start CPR","Repeat a prolonged pulse check"],1,"Do not delay CPR for abnormal breathing and no definite pulse."]},{"id":"case-bls-infant","lesson":"bls-choking-infant","title":"Infant choking","story":"During supervised simulation, a responsive infant has severe airway obstruction.","question":["Which technique is appropriate?",["Back blows alternating with chest thrusts","Abdominal thrusts","Blind finger sweep"],0,"Use the infant choking response and obtain help."]},{"id":"case-acls-vf","lesson":"acls-shockable","title":"Shockable rhythm","story":"The adult resuscitation team confirms VF during cardiac arrest.","question":["What is appropriate for the trained team?",["Wait for routine ECG","Treat VF as asystole","Defibrillate promptly and resume CPR"],2,"VF is shockable; minimize pauses."]},{"id":"case-acls-pea","lesson":"acls-nonshockable","title":"Electrical activity without circulation","story":"The team confirms organized electrical activity but no pulse.","question":["Which pathway applies?",["Nonshockable pathway with CPR and authorized team interventions","Shock every organized rhythm","Stop because electrical activity is present"],0,"PEA is nonshockable and electrical activity alone does not establish circulation."]},{"id":"case-code-role","lesson":"code-role","title":"Joining the code team","story":"A newly qualified nurse is asked to perform an unfamiliar advanced procedure.","question":["What is appropriate?",["Attempt it alone","Communicate the limitation and accept a suitable assignment","Leave without telling the team"],1,"Work within competence and clarify responsibilities."]},{"id":"case-code-quality","lesson":"code-quality","title":"Compressor fatigue","story":"A trained compressor is tiring during a simulated arrest.","question":["How can the team help?",["Stop for a prolonged rest","Continue until the compressor cannot move","Coordinate a switch with minimal interruption"],2,"Prompt switching helps preserve compression quality."]}];
// High-priority quiz review: 2026-12-02. Original wording, source keys and correct-answer indices retained except documented stem clarifications.
const priorityQuestionReview={
 "drugnames": [
  "The generic name identifies the active ingredient; also verify strength, formulation and authorized substitution.",
  "Similar packages can contain different medicines.",
  "Brand names alone cannot establish equivalence."
 ],
 "routes": [
  "The prescribed route determines how medicine enters the body. Confirm the route and formulation before administration.",
  "Application to a surface is topical, not oral.",
  "Delivery into a vein is intravenous, not oral."
 ],
 "allergy": [
  "A patient-reported reaction is relevant even if absent from the chart. Clarify, document and escalate before administering.",
  "A missing allergy entry is not proof of safety.",
  "Students must not dismiss a reaction independently."
 ],
 "labels": [
  "Check expiry, integrity, storage, strength and identity before use; obtain a safe replacement.",
  "A correct active ingredient does not make expired stock acceptable.",
  "Sealed packaging does not extend expiry."
 ],
 "antibiotic": [
  "Antibiotics act on susceptible bacteria, not viruses. Prescribing depends on the infection and patient.",
  "Similar symptoms may have different causes; leftovers may be unsuitable.",
  "Many infections do not benefit from antibiotics."
 ],
 "analgesic": [
  "Reassess pain, function and relevant adverse effects at an appropriate interval for the medicine and route.",
  "Documentation alone cannot establish effectiveness or harm.",
  "The next dose must follow the current assessment and authorized order."
 ],
 "diuretic": [
  "Monitor urine output, fluid balance and, as prescribed, blood pressure, renal function and electrolytes.",
  "Swallowing is not a direct measure of diuretic action.",
  "Temperature alone does not measure fluid loss."
 ],
 "prn": [
  "Verify indication, order, dose, route, interval, previous doses, cumulative limit and relevant contraindications; reassess after administration.",
  "An active order alone does not establish whether another dose is appropriate.",
  "Scheduled medicine timing alone does not establish PRN safety."
 ],
 "insulinbasic": [
  "Blood contamination can occur inside a pen even after changing its needle. Each pen belongs to one patient.",
  "A new needle does not prevent cross-patient contamination.",
  "Matching drug and dose does not remove infection risk."
 ],
 "anticoag": [
  "Unexpected bleeding may be medication-related. Obtain prompt assessment; severe bleeding or instability requires emergency escalation.",
  "Anticoagulants can contribute to bleeding.",
  "Independent medication changes may be harmful; follow authorized emergency instructions."
 ],
 "medrecon": [
  "Reconciliation compares the best available medication history with current orders and resolves discrepancies through the authorized team.",
  "Only authorized prescribers can change orders.",
  "An omission may be intentional or accidental; it needs clarification."
 ],
 "medforms": [
  "Modified-release and other special formulations may be unsuitable for crushing. Ask pharmacy or consult an approved reference for alternatives.",
  "Crushing can change drug release and cause harm.",
  "Opening or dividing a formulation also requires verification."
 ],
 "medunits": [
  "Concentration is mass per unit volume. Use the ordered dose and labeled concentration to calculate volume and verify units.",
  "Milligrams measure mass while millilitres measure volume.",
  "Concentration does not specify dose timing."
 ],
 "emerghelp": [
  "Unresponsiveness with abnormal breathing suggests cardiac arrest; activate help and start CPR/AED response according to training. Healthcare providers check for a definite pulse for no longer than ten seconds.",
  "Gasping is not normal breathing.",
  "Documentation must not delay emergency action."
 ],
 "chestpain": [
  "Chest pressure with sweating or faintness may indicate an acute coronary syndrome or another emergency. Obtain immediate help and monitor within your role.",
  "Waiting can delay urgent treatment.",
  "Indigestion cannot be assumed from these symptoms."
 ],
 "stroke": [
  "Sudden speech changes can represent stroke or transient ischemic attack. Activate urgent assessment and record symptom onset or last known well without delaying care.",
  "Resolution does not exclude a serious event.",
  "Waiting for recurrence loses valuable time."
 ],
 "hypoglycemia": [
  "An impaired patient may aspirate oral glucose. Obtain urgent help, check glucose if safe without delaying care, and follow the protocol for parenteral glucose or glucagon by authorized staff.",
  "A sweet drink is unsafe when swallowing is impaired.",
  "Waiting for recovery delays treatment of possible severe hypoglycemia."
 ],
 "allergicemergency": [
  "Severe airway or breathing symptoms after a medicine can indicate anaphylaxis without skin signs. Activate emergency help; intramuscular epinephrine is first-line under the appropriate protocol.",
  "Anaphylaxis can occur without rash.",
  "Delayed response risks rapid deterioration."
 ],
 "seizure": [
  "A convulsive seizure reaching five minutes is an emergency. Protect from injury, time the seizure, monitor airway and breathing, and follow rescue treatment instructions.",
  "Waiting prolongs the delay to emergency treatment.",
  "Restraint risks injury and does not stop seizure activity."
 ],
 "bleeding": [
  "Severe external bleeding needs immediate hemorrhage control and emergency help. Apply firm direct pressure where appropriate and follow the local major-bleeding response.",
  "Exact measurement is unnecessary before initiating help.",
  "Routine observations must not delay bleeding control."
 ],
 "deterioration": [
  "Escalation uses clinical concern, trends and assessment together. A normal isolated measurement cannot exclude serious deterioration.",
  "Waiting for multiple abnormalities can delay treatment.",
  "A single reassuring value does not establish stability."
 ],
 "escalationpractice": [
  "Use the local urgent response system; communicate patient location, immediate concern, relevant findings and requested help.",
  "A written report must not delay urgent communication.",
  "Another student alone cannot activate all necessary clinical support."
 ],
 "emergencycall": [
  "State the precise location and emergency immediately, followed by relevant patient details and requested support.",
  "An unrelated history delays dispatch.",
  "Ward name alone may not identify the patient or emergency."
 ],
 "bls-recognition": [
  "In trained healthcare-provider BLS, assess breathing and pulse together. If a definite pulse is not felt within ten seconds in an unresponsive, abnormally breathing adult, start CPR and obtain an AED.",
  "A prolonged pulse check delays circulation.",
  "Gasping may occur in cardiac arrest and is not a reason to wait."
 ],
 "bls-adult-cpr": [
  "Adult chest compressions should be 100–120 per minute, at least 5 cm deep while avoiding depths greater than 6 cm, with full recoil and minimal interruptions.",
  "Slow shallow compressions may provide inadequate blood flow.",
  "Leaning prevents full chest recoil."
 ],
 "bls-breaths": [
  "Conventional adult CPR without an advanced airway uses thirty compressions followed by two breaths, each sufficient for visible chest rise.",
  "15:2 is used in particular pediatric two-rescuer situations, not standard adult CPR.",
  "30:1 is not the standard conventional adult ratio."
 ],
 "bls-aed": [
  "After a shock, immediately resume CPR beginning with compressions, following the AED or team rhythm-check prompts unless clear signs of circulation return.",
  "A prolonged pause reduces blood flow.",
  "Pads must remain attached for subsequent rhythm analysis and treatment."
 ],
 "bls-child": [
  "Two trained healthcare rescuers use a 15:2 ratio for children before an advanced airway; a single rescuer generally uses 30:2.",
  "30:1 is not the recommended ratio.",
  "5:1 is not the current recommended ratio."
 ],
 "bls-infant": [
  "For infant BLS (excluding resuscitation at birth), the 2025 AHA guidance recommends one-hand heel or two-thumb encircling chest compressions over the sternum.",
  "The two-finger approach was removed from the recommended techniques because of inadequate depth.",
  "Abdominal pressure is not a chest compression technique."
 ],
 "bls-pediatric-breathing": [
  "Start CPR for pediatric heart rate below 60/min with signs of poor perfusion despite adequate oxygenation and ventilation, using the healthcare-provider pathway.",
  "Waiting for complete pulselessness can delay needed CPR.",
  "Routine monitoring alone is insufficient in this situation."
 ],
 "bls-choking-adult": [
  "For responsive adults with severe airway obstruction, alternate five back blows with five abdominal thrusts; use chest thrusts instead when abdominal thrusts are inappropriate, such as late pregnancy or inability to encircle the abdomen.",
  "Abdominal thrusts alone omit the updated initial back-blow sequence.",
  "Water may worsen aspiration or obstruction."
 ],
 "bls-choking-infant": [
  "For a responsive infant with severe airway obstruction, alternate five back blows and five chest thrusts. If unresponsive, start CPR and remove only visible objects.",
  "Abdominal thrusts can injure infants.",
  "Blind finger sweeps can push the object deeper."
 ],
 "acls-overview": [
  "Advanced interventions supplement rather than replace high-quality compressions, timely defibrillation when indicated and ventilation.",
  "Preparing IV access should not interrupt CPR.",
  "Do not delay CPR for a complete ECG."
 ],
 "acls-shockable": [
  "Ventricular fibrillation and pulseless ventricular tachycardia are shockable arrest rhythms. Deliver defibrillation promptly and resume CPR.",
  "Asystole and PEA are nonshockable arrest rhythms.",
  "A rapid rhythm with a pulse requires a separate rhythm-specific assessment."
 ],
 "acls-nonshockable": [
  "Pulseless electrical activity is electrical activity without effective circulation. Continue CPR, give epinephrine as soon as feasible under the trained team's protocol, and treat reversible causes.",
  "Defibrillation does not treat PEA unless a shockable rhythm develops.",
  "Absence of a pulse is cardiac arrest, not a routine observation finding."
 ],
 "acls-cycle": [
  "Compressions restore some blood flow during arrest. Resume immediately after defibrillation, typically for two minutes before the next scheduled rhythm check.",
  "Rhythm reassessment remains part of the arrest algorithm.",
  "Successful electrical conversion does not guarantee a perfusing rhythm."
 ],
 "acls-medicines": [
  "Amiodarone or lidocaine may be considered for VF or pulseless VT that persists despite defibrillation; neither replaces CPR or shocks.",
  "Antibiotics do not treat shock-refractory ventricular arrhythmia.",
  "A vitamin is not an indicated arrest antiarrhythmic."
 ],
 "acls-causes": [
  "Consider reversible causes during CPR, including hypoxia, hypovolemia, metabolic or electrolyte problems and obstructive or thrombotic causes.",
  "A discharge appointment is not a physiological cause.",
  "A room change is not itself an arrest cause."
 ],
 "acls-periarrest": [
  "Hypotension and altered mental status with tachycardia and a pulse may indicate instability. Obtain urgent expert assessment; synchronized cardioversion may be indicated depending on rhythm and clinical findings.",
  "A patient with a definite pulse does not automatically follow the pulseless VT arrest algorithm.",
  "Routine observation delays urgent management."
 ],
 "acls-rosc": [
  "Return of spontaneous circulation requires ongoing post-arrest assessment, oxygenation and ventilation management, hemodynamic support and investigation of the cause.",
  "Stopping monitoring risks missing re-arrest or deterioration.",
  "ROSC alone does not establish readiness for discharge."
 ],
 "code-role": [
  "Clarify your competence and obtain a safe alternative assignment. The team leader must know who is responsible for each task.",
  "Acting beyond competence risks harm.",
  "Leaving silently creates a gap in team responsibilities."
 ],
 "code-communication": [
  "Closed-loop communication identifies the receiver, repeats the instruction and confirms completion or inability to complete it.",
  "Silence does not verify understanding.",
  "Delayed clarification can result in missed or incorrect interventions."
 ],
 "code-quality": [
  "Plan compressor changes approximately every two minutes or sooner when fatigued, with minimal interruption.",
  "A prolonged pause reduces perfusion.",
  "Waiting for complete fatigue degrades compression quality."
 ],
 "code-documentation": [
  "Debriefing identifies specific improvement opportunities in a supportive, confidential process; it complements clinical documentation.",
  "Debriefing does not replace the patient's clinical record.",
  "Blame without factual review undermines learning."
 ],
 "case-breath": [
  "Significant new dyspnea requires urgent clinical assessment and help; stay with the patient if safe.",
  "Completing linen care delays response.",
  "Waiting for the next observation may allow deterioration."
 ],
 "case-bls-collapse": [
  "Abnormal breathing with no definite pulse within ten seconds in an unresponsive adult requires immediate trained BLS.",
  "Normal breathing may not return without intervention.",
  "A prolonged pulse check delays CPR."
 ],
 "case-bls-infant": [
  "In responsive infant severe choking, alternate five back blows and five chest thrusts.",
  "Abdominal thrusts are not recommended for infants.",
  "Blind sweeps can worsen obstruction."
 ],
 "case-acls-vf": [
  "VF is a shockable arrest rhythm. Deliver the indicated shock and resume compressions promptly.",
  "A routine ECG must not delay defibrillation.",
  "Asystole is nonshockable, unlike VF."
 ],
 "case-acls-pea": [
  "PEA is nonshockable. Continue CPR and address reversible causes and early epinephrine according to the trained team's protocol.",
  "Organized electrical activity alone does not indicate shockability.",
  "Electrical activity without a pulse does not establish circulation."
 ],
 "case-code-role": [
  "Accept assignments within competence; inform the leader immediately when unable to perform a task.",
  "Attempting an unfamiliar advanced procedure alone risks harm.",
  "Leaving without communication leaves the team unaware of the gap."
 ],
 "case-code-quality": [
  "Switch compressors before fatigue seriously compromises quality, minimizing pauses.",
  "Prolonged rest stops compressions.",
  "Waiting until the rescuer cannot move allows quality to deteriorate."
 ]
};
for(const item of [...lessons,...scenarios]){const entry=priorityQuestionReview[item.id];if(!entry)continue;const [idea,...wrong]=entry;const [,options,correct,explanation]=item.question;let index=0;item.keyIdea=idea;item.rationales=options.map((_,i)=>i===correct?explanation:wrong[index++]);}
// Clinical foundations question review: 2026-12-02.
const clinicalFoundationQuestionReview={
 "vitals": [
  "Respiratory rate is the number of breaths per minute; also assess pattern, depth and effort, and document abnormal findings.",
  "Oxygen saturation estimates arterial hemoglobin oxygen saturation, not breath frequency.",
  "Pulse rate counts heartbeats, not breaths."
 ],
 "pain": [
  "Assess onset, location, severity, quality, associated symptoms and functional effect; new severe or concerning pain needs prompt escalation rather than a prolonged routine assessment.",
  "Past response does not explain the new pain.",
  "A score alone omits clinically important characteristics."
 ],
 "mobility": [
  "Check the current assistance level, equipment, restrictions and ability to mobilize safely. Obtain help if the patient's condition has changed.",
  "Previous walking distance may not reflect today's ability.",
  "Home independence does not override current precautions."
 ],
 "meds": [
  "A strength discrepancy may require a verified calculation or a different product; stop and have the authorized clinician confirm the order and preparation before proceeding.",
  "An independent adjustment without verification can cause dosing errors.",
  "A previous dose may differ from today's order."
 ],
 "assessment": [
  "Combine the patient's account, baseline, current objective findings and clinical urgency. Escalate acute deterioration immediately.",
  "A diagnosis alone cannot describe a new symptom.",
  "Historical observations cannot replace present assessment."
 ],
 "oralcare": [
  "Tailor oral care to the patient's participation, aspiration risk, swallowing plan, positioning and prescribed precautions.",
  "Another patient's routine may be unsafe.",
  "Available equipment does not determine individual needs."
 ],
 "pressure": [
  "Prevent pressure injury through individualized repositioning, skin assessment, pressure redistribution and moisture management.",
  "A patient unable to move may not request repositioning in time.",
  "Schedules must match individual risk and tolerance."
 ],
 "fluidchart": [
  "Record actual measured volumes, distinguish unknown from zero and communicate incomplete balance.",
  "Zero falsely indicates no output.",
  "The usual output is not a measurement of this episode."
 ],
 "diabetes": [
  "Type 1 usually involves autoimmune destruction of insulin-producing beta cells and severe insulin deficiency; type 2 involves insulin resistance and progressive or relative insulin deficiency. Either may require insulin.",
  "This reverses the usual mechanisms and incorrectly assumes preserved insulin production in type 1.",
  "The mechanisms are not identical."
 ],
 "hypertension": [
  "Hypertension often has no symptoms. Proper repeated measurements and clinical assessment are needed; markedly elevated readings with acute symptoms warrant urgent assessment.",
  "Headache is not required for hypertension.",
  "Feeling well does not invalidate a correctly measured result."
 ],
 "asthma": [
  "Asthma involves airway inflammation, variable airflow obstruction and bronchial hyperresponsiveness, which can cause wheezing, cough or dyspnea.",
  "Reduced hemoglobin can cause breathlessness but is not asthma's core mechanism.",
  "Gastrointestinal fluid loss is not the mechanism of asthma."
 ],
 "pneumonia": [
  "Pneumonia may impair gas exchange; new severe breathlessness can indicate deterioration and requires urgent assessment and escalation.",
  "Waiting for a temperature check delays assessment of breathing.",
  "Expected disease symptoms do not make new deterioration safe."
 ],
 "uti": [
  "Fever with flank pain may indicate pyelonephritis or systemic infection. Assess promptly; appearance or odor of urine alone cannot diagnose UTI.",
  "Cloudiness may arise from multiple noninfectious causes.",
  "An unchanged urinary pattern is less suggestive of acute infection."
 ],
 "anemia": [
  "Anemia means reduced hemoglobin concentration; oxygen-carrying capacity can fall even with a normal oxygen saturation. Assess the cause rather than assuming iron deficiency.",
  "Platelets mainly support hemostasis.",
  "White cells support immune defense, not most oxygen transport."
 ],
 "dehydration": [
  "Vomiting and poor intake may produce a fluid deficit; assess vital signs, perfusion, intake/output and other symptoms and report deterioration.",
  "Low urine output may reflect reduced perfusion or other problems, not adequate hydration.",
  "Low output alone cannot establish kidney disease."
 ],
 "constipation": [
  "Assess the patient's usual stool pattern, recent change, stool consistency, symptoms, medicines and diet. Severe pain, distension, vomiting or inability to pass gas may require urgent assessment.",
  "Another person's bowel pattern is not an appropriate baseline.",
  "Meal timing alone does not describe bowel function."
 ],
 "temp": [
  "Measurement site and device affect temperature readings. Interpret with the clinical condition and trend; a normal temperature does not exclude serious infection.",
  "Different sites are not directly interchangeable.",
  "A higher reading may reflect a real change or method difference."
 ],
 "pulse": [
  "Assess rate, rhythm and strength; when the pulse is irregular follow the approved method, commonly counting for a full minute, and report new irregularity or symptoms.",
  "A short count may misrepresent an irregular rate and misses rhythm information.",
  "An average rate cannot establish regularity."
 ],
 "rr": [
  "Assess respiratory rate, depth, rhythm, effort and symptoms together. Increased work of breathing can be serious even with an unchanged rate.",
  "An unchanged rate does not rule out distress.",
  "Waiting for the number to change risks delaying help."
 ],
 "bp": [
  "Systolic pressure is the peak arterial pressure during ventricular contraction; diastolic is the lowest arterial pressure between beats.",
  "The definitions are reversed.",
  "Blood pressure measures pressure, not pulse frequency."
 ],
 "spo2": [
  "Pulse oximetry estimates oxygen saturation and has limitations including poor perfusion, motion and skin pigmentation-related measurement bias. Assess the patient, not only the displayed number.",
  "Serious respiratory compromise can exist before saturation falls.",
  "Repeated measurements must not delay urgent help."
 ],
 "glucose": [
  "Use a new single-use auto-disabling fingerstick device for each assisted test; clean and disinfect shared professional meters according to manufacturer instructions.",
  "A changed lancet does not make a shared lancing device safe.",
  "Invisible blood contamination is possible."
 ],
 "edema": [
  "New swelling with chest pain or breathlessness may indicate a serious cardiopulmonary condition or thromboembolism; activate emergency assessment.",
  "Routine skin review is too late for these symptoms.",
  "End-of-shift reporting delays emergency care."
 ],
 "conscious": [
  "Assess responsiveness, breathing and circulation using the local emergency approach; call for help immediately and begin CPR/AED response if indicated.",
  "Chart completion must not delay emergency assessment.",
  "Waiting for the next observation is unsafe."
 ],
 "wound": [
  "New redness, pain and drainage may indicate infection or another complication. Report promptly; assess for systemic deterioration and follow the prescribed dressing plan.",
  "Independent product changes may harm the wound or delay assessment.",
  "Recording unchanged findings is inaccurate and conceals deterioration."
 ],
 "specimen": [
  "Never guess an unidentified specimen's origin. Follow the laboratory discrepancy procedure, which may require recollection; do not relabel independently.",
  "Bed location is not a reliable patient identifier.",
  "The latest order does not establish specimen identity."
 ],
 "cbc": [
  "Platelets adhere and aggregate to form a primary hemostatic plug and support clotting.",
  "Red cells containing hemoglobin carry most oxygen.",
  "White blood cells are the principal immune cells counted on a CBC."
 ],
 "electrolytes": [
  "Potassium is a major intracellular electrolyte essential for membrane potential, muscle contraction and normal cardiac electrical activity.",
  "Hemoglobin is an oxygen-carrying protein, not an electrolyte.",
  "Insulin is a hormone, not an electrolyte."
 ],
 "creatinine": [
  "Creatinine reflects filtration imperfectly and is influenced by muscle mass and other factors. Review trends, eGFR when appropriate and urine findings; eGFR may be unreliable in rapidly changing kidney function.",
  "A normal creatinine does not exclude kidney disease.",
  "Future changes can be significant even from a normal baseline."
 ],
 "labglucose": [
  "Interpret glucose using sample type, time relative to meals, fasting status, illness and medicines. Do not compare results as if their conditions were identical.",
  "Chart entry order does not establish physiological context.",
  "Numbers alone can mislead when collection circumstances differ."
 ],
 "urinalysis": [
  "Dipstick findings need clinical context. Consider symptoms, collection quality and test limitations; asymptomatic bacteriuria does not automatically require treatment.",
  "A dipstick alone does not establish symptomatic UTI.",
  "Different abnormalities can have different causes."
 ],
 "culture": [
  "A culture helps identify organisms and guide therapy. In serious deterioration, escalate and continue time-sensitive care without waiting for results.",
  "Waiting can delay urgent treatment.",
  "Specimen type does not establish the organism."
 ],
 "labflags": [
  "Verify the patient and result and communicate critical findings immediately through the approved pathway, recording notification as required; do not delay escalation for an unrequested repeat.",
  "Waiting for a repeat can delay treatment.",
  "Routine handover is not an appropriate substitute for urgent reporting."
 ],
 "labprep": [
  "Fasting and medicine instructions depend on the test, patient and medicine; confirm the authorized instructions, particularly for glucose-lowering therapy.",
  "Withholding all medicines can cause harm.",
  "Taking every medicine without clarification may conflict with test or safety requirements."
 ],
 "oxygenintro": [
  "Oxygen is titrated to an individualized prescribed saturation target or emergency protocol; document the actual device and setting and assess the response. Do not delay emergency oxygen when indicated by protocol.",
  "One setting cannot meet every patient's needs.",
  "The device alone does not identify the target or oxygen delivery setting."
 ],
 "ivintro": [
  "Pain, swelling and leakage may indicate infiltration or extravasation. Stop use of the affected infusion, obtain prompt authorized assessment and follow the specific local procedure; do not flush or remove the cannula before determining the appropriate management when extravasation is suspected.",
  "Continuing the infusion can worsen tissue injury.",
  "Flushing may force more infusate into tissue."
 ],
 "catheterintro": [
  "Keep the closed system intact, tubing free of kinks and drainage bag below the bladder and off the floor.",
  "Disconnecting breaks the closed system and can introduce contamination.",
  "Leaving the bag high can impede gravity drainage and increase backflow risk."
 ],
 "heartfailure": [
  "Heart failure is a clinical syndrome caused by structural or functional cardiac abnormalities resulting in impaired filling or ejection and/or elevated filling pressures. It can occur with preserved ejection fraction.",
  "Cardiac arrest is cessation of effective circulation, not synonymous with heart failure.",
  "Airway disease is a different mechanism."
 ],
 "copdbasic": [
  "Acute worsening breathlessness in COPD requires assessment for exacerbation or another serious cause. Use the individualized oxygen target and emergency protocol; do not withhold indicated emergency oxygen.",
  "Chronic lung disease does not make new symptoms normal.",
  "Unsupervised changes outside authorized protocols can be unsafe."
 ],
 "vomiting": [
  "Document frequency, approximate volume when measurable, characteristics, intake, urine output and associated symptoms. Blood in vomit, severe pain or signs of shock require urgent escalation.",
  "Meal timing alone misses ongoing fluid losses.",
  "Hydration must be assessed rather than assumed."
 ],
 "sodiumbasic": [
  "Abnormal sodium may reflect altered water or sodium balance and multiple causes. Assess symptoms, trend and clinical context; severe neurological symptoms require emergency assessment.",
  "Extra salt or fluid may worsen the underlying disorder.",
  "A sodium result alone does not identify the mechanism."
 ],
 "potassiumbasic": [
  "Both low and high potassium can disturb cardiac rhythm and muscle function. Report promptly per critical-result policy; severe abnormalities or symptoms require urgent clinical assessment.",
  "Potassium reflects more than intake alone.",
  "Abnormal potassium has many possible causes, including sample hemolysis."
 ],
 "case-med": [
  "Stop before administering when medicine strength or order is discrepant; obtain authorized clarification and verify the preparation.",
  "An estimate can produce a dosing error.",
  "Reporting after administration cannot prevent the error."
 ],
 "case-output": [
  "If a measurement was missed, record it as unavailable and communicate the limitation.",
  "A typical amount is not an actual measurement.",
  "A prior measurement cannot establish the current output."
 ],
 "case-iv": [
  "Stop use of a painful swollen IV and obtain prompt assessment; follow infiltration or extravasation-specific guidance and avoid flushing.",
  "Flushing may worsen tissue exposure.",
  "Continued infusion may worsen tissue injury."
 ],
 "case-lab": [
  "Verify identifiers, units and result while promptly escalating critical values via the local pathway; do not diagnose from a flag alone.",
  "Treatment requires clinical assessment and authorization.",
  "Waiting until discharge may delay urgent care."
 ],
 "case-stroke": [
  "Sudden speech difficulty requires urgent stroke assessment even if it resolves; note onset or last known well and avoid oral intake until swallowing safety is established.",
  "Waiting can delay time-sensitive care.",
  "A drink may cause aspiration if swallowing is impaired."
 ]
};
for(const item of [...lessons,...scenarios]){const entry=clinicalFoundationQuestionReview[item.id];if(!entry)continue;const [idea,...wrong]=entry;const [,options,correct,explanation]=item.question;let index=0;item.keyIdea=idea;item.rationales=options.map((_,i)=>i===correct?explanation:wrong[index++]);}
// Remaining lesson quiz editorial review, 2026-12-02.
const remainingLessonQuestionReview={
 "role": [
  "A task assignment does not confer competence; establish appropriate supervision before beginning.",
  "An online demonstration is not supervised competency assessment.",
  "A colleague's reassurance does not establish authorization."
 ],
 "hand": [
  "Hand hygiene interrupts transmission; use soap and water when visibly soiled and follow organism-specific precautions.",
  "Invisible contamination is possible.",
  "Fresh gloves do not replace hand hygiene."
 ],
 "ppe": [
  "Standard precautions apply to all patients. Select gloves, clothing and face/eye protection according to expected exposure.",
  "Known infection is not required for splash protection.",
  "Protection must match the actual exposure."
 ],
 "identity": [
  "Use at least two approved person-specific identifiers and resolve any mismatch before care.",
  "A matching name alone is insufficient.",
  "Location is not an acceptable patient identifier."
 ],
 "heart": [
  "The right ventricle pumps blood through the pulmonary artery to the lungs for gas exchange.",
  "The left heart supplies systemic tissues.",
  "Blood normally crosses the pulmonary circulation before returning to the left heart."
 ],
 "lungs": [
  "Oxygen diffuses from alveoli into pulmonary capillaries and carbon dioxide diffuses in the opposite direction along partial-pressure gradients.",
  "The gas directions are reversed.",
  "Oxygen enters the blood rather than leaving it under normal conditions."
 ],
 "kidneys": [
  "Urine formed in the kidneys travels via ureters into the bladder and leaves through the urethra.",
  "Urine does not normally flow from bladder to kidneys.",
  "Ureters precede the bladder."
 ],
 "digestion": [
  "Most nutrient absorption occurs across the small intestinal mucosa; the large intestine absorbs remaining water and electrolytes.",
  "The stomach mainly stores and breaks down food.",
  "The large intestine is not the main site of nutrient absorption."
 ],
 "communication": [
  "Teach-back checks the clarity of the clinician's explanation; re-explain misunderstandings without blaming the patient.",
  "Having a leaflet does not demonstrate understanding.",
  "Repeating the same wording without checking cannot reveal misunderstandings."
 ],
 "documentation": [
  "Correct records according to local policy with an auditable correction, date/time and author.",
  "Erasing the original conceals the record history.",
  "Leaving a known error uncorrected risks unsafe care."
 ],
 "priorities": [
  "Potential airway or breathing threats take precedence over routine work; activate the appropriate urgent response.",
  "Finishing rounds delays emergency care.",
  "Routine handover is too late."
 ],
 "placement": [
  "Use deidentified learning reflections and follow placement confidentiality policy; avoid copying clinical records to personal devices.",
  "An identifiable chart photo breaches confidentiality.",
  "Record numbers can identify patients."
 ],
 "consent": [
  "Respect an informed refusal, explore concerns and communicate the refusal; capacity or emergency exceptions require applicable law and policy.",
  "A care plan does not confer consent.",
  "Repeated pressure may undermine voluntary choice."
 ],
 "sharps": [
  "Dispose of used sharps immediately in the approved nearby puncture-resistant container, without routine recapping.",
  "Leaving sharps on a tray risks injury.",
  "Waste bags can be punctured; recapping adds exposure risk."
 ],
 "isolation": [
  "Verify the type of transmission-based precautions and appropriate PPE before entry; respirators require applicable fit testing.",
  "A surgical mask may not provide required respiratory protection.",
  "The patient cannot substitute for the isolation policy."
 ],
 "privacy": [
  "Use fictional or appropriately anonymized information only, following the educational organization's rules.",
  "Covering a name does not remove all identifying details.",
  "A record number is itself an identifier."
 ],
 "cells": [
  "Cells are basic living units; similar or cooperating cells form tissues, and multiple tissues form organs.",
  "Organs consist of tissues rather than forming individual cells.",
  "Organ systems contain organs, not the reverse."
 ],
 "brain": [
  "The spinal cord transmits sensory and motor signals and coordinates some reflexes.",
  "Kidneys filter blood.",
  "The brain has central processing functions not replaced by the cord."
 ],
 "skin": [
  "Skin limits water loss, protects against injury and microbes, and contributes to heat regulation through sweating and blood flow.",
  "Kidneys form urine.",
  "The digestive tract absorbs nutrients."
 ],
 "muscles": [
  "Skeletal muscle contraction creates tension transmitted through tendons to bones, moving joints.",
  "Blood flow is not the mechanism of elbow movement.",
  "Muscles move and stabilize bones rather than replacing their structural support."
 ],
 "handover": [
  "Report relevant changes, assessment, actions, pending tasks and explicit follow-up responsibility.",
  "Diagnosis alone does not communicate new concerns.",
  "Omitting pending care risks missed follow-up."
 ],
 "falls": [
  "Assess for injuries and call for appropriate help before moving a patient unless immediate danger requires movement; follow local post-fall policy.",
  "Normal speech does not exclude injury.",
  "Moving before assessment can worsen injury."
 ],
 "team": [
  "Clarify the scope of delegated work, competence, supervision and responsibility.",
  "Delegation does not create competence.",
  "Clarification after the task cannot prevent harm."
 ],
 "reflection": [
  "Specific measurable goals and feedback support supervised skill development.",
  "Repetition alone may reinforce mistakes.",
  "Unsupervised unfamiliar procedures risk harm."
 ],
 "nutrition": [
  "Verify prescribed texture, liquid consistency, positioning and assistance before feeding when swallowing safety is uncertain.",
  "A trial bite can cause aspiration.",
  "A standard meal may violate swallowing restrictions."
 ],
 "hydration": [
  "Check fluid allowance, oral intake authorization and swallowing precautions before offering fluids.",
  "Another patient's allowance is irrelevant.",
  "Generic hydration advice cannot override individual restrictions."
 ],
 "sleep": [
  "Protect rest by reducing unnecessary interruptions while maintaining authorized safety checks; discuss alternatives with the team.",
  "Students cannot independently cancel required observations.",
  "Combining checks without authorization may miss deterioration."
 ],
 "hygiene": [
  "Enable safe independence and obtain consent for assistance; assess fatigue, falls risk and preferences.",
  "Doing everything unnecessarily reduces participation.",
  "Leaving all care unsupported may be unsafe."
 ],
 "bedspace": [
  "Keep the call bell accessible and follow the individual fall prevention plan, including assessment of bed-rail risks.",
  "An unreachable bell cannot summon help.",
  "Universal bed-rail use can introduce entrapment or injury risk."
 ],
 "anxiety": [
  "Listen, identify specific concerns and explain care; new chest pain or dyspnea still requires appropriate assessment.",
  "A schedule may not address the patient's concern.",
  "Comparing with other patients dismisses their experience."
 ],
 "preop": [
  "Resolve allergy discrepancies with the surgical and anesthesia team before proceeding with elective surgery.",
  "An empty allergy field does not confirm absence of allergy.",
  "Waiting until after surgery misses a preventable safety check."
 ],
 "postop": [
  "New reduced responsiveness after surgery may reflect airway, breathing, circulatory or medication complications; activate urgent assessment.",
  "Waiting may delay life-saving intervention.",
  "Sleep cannot be assumed when responsiveness changes."
 ],
 "dressings": [
  "Increasing bloody drainage may indicate bleeding; assess and escalate promptly, activating emergency help if unstable.",
  "Covering without assessment may hide ongoing bleeding.",
  "Independent removal may disturb the wound or hemostasis."
 ],
 "drains": [
  "Device-specific management depends on drain type and reason for disconnection; obtain help promptly and assess the patient.",
  "Unverified reconnection can contaminate or damage the system.",
  "Clamping or removal may be unsafe and requires authorization."
 ],
 "postmobility": [
  "Confirm current postoperative restrictions, orthostatic symptoms, pain control, equipment and required assistance.",
  "Home walking ability may not reflect postoperative status.",
  "Confidence alone does not establish safe independence."
 ],
 "discharge": [
  "Re-explain in accessible language and repeat teach-back; resolve safety concerns with the discharge team.",
  "Written information alone does not demonstrate comprehension.",
  "Verbatim recall may conceal misunderstanding."
 ],
 "chain": [
  "Shared equipment can transmit organisms; use approved cleaning or disinfection and hand hygiene between patients.",
  "Gloves do not decontaminate equipment.",
  "Visible soil is not the only contamination."
 ],
 "gloves": [
  "Remove contaminated gloves, perform hand hygiene and put on fresh gloves if indicated before the clean task.",
  "The same patient's clean sites can be contaminated by dirty tasks.",
  "Wiping disposable gloves is not a substitute for changing them."
 ],
 "cleanaseptic": [
  "Aseptic key parts and sites must remain protected; replace contaminated equipment before continuing.",
  "Brief contact can transfer organisms.",
  "Microbial contamination may be invisible."
 ],
 "equipment": [
  "Follow product concentration, surface compatibility and required wet contact time.",
  "Drying early may reduce disinfection effectiveness.",
  "An unapproved stronger chemical may damage equipment or harm people."
 ],
 "linen": [
  "Handle soiled linen with minimal agitation, contain it at the point of use and follow local PPE and laundry procedures.",
  "Shaking can disperse contamination.",
  "Used linen must be kept separate from clean supplies."
 ],
 "exposure": [
  "After immediate washing or flushing, urgently report blood/body-fluid exposure and obtain time-sensitive assessment for prophylaxis and follow-up.",
  "Pain is not a criterion for exposure risk.",
  "Waiting for symptoms may miss prophylaxis windows."
 ],
 "bedbath": [
  "Seek consent, cover areas not being washed and support safe participation while assessing skin and comfort.",
  "Speed does not justify removing independence.",
  "Unnecessary exposure undermines dignity."
 ],
 "bowelcare": [
  "Provide safe, private toileting access; assess assistance needs, symptoms and prescribed bowel-care measures.",
  "Independent walking may be unsafe.",
  "Laxatives require authorized assessment and use."
 ],
 "childgrowth": [
  "Loss of previously acquired abilities is a developmental red flag that needs assessment rather than checklist diagnosis.",
  "Regression should not be dismissed as normal variation.",
  "One milestone alone does not establish a diagnosis."
 ],
 "childcommunication": [
  "Use developmentally appropriate honest explanations and discuss comfort measures; invite questions.",
  "Promising no pain can undermine trust.",
  "Withholding preparation can increase distress."
 ],
 "childvitals": [
  "Use validated age-specific ranges and assess trends, behavior and clinical condition together; escalate concerning signs.",
  "Adult ranges can misclassify children.",
  "Age alone does not establish stability."
 ],
 "childpain": [
  "Choose a validated tool matched to developmental and communication ability; prioritize self-report when possible and integrate behavior and caregiver input.",
  "An adult numeric scale may not be understood.",
  "Caregiver observations are valuable but not the sole assessment."
 ],
 "childfluid": [
  "Reduced intake and urine output may indicate dehydration; assess alertness, perfusion and other symptoms, escalating severe signs.",
  "Some fluid intake does not exclude dehydration.",
  "Diaper count alone cannot diagnose kidney disease."
 ],
 "childmed": [
  "Obtain a reliable current weight in kilograms and verify weight-based dosing, maximum dose and required independent checks.",
  "Age-based guesses may lead to large dose errors.",
  "Another child's dose is not patient-specific."
 ],
 "childfamily": [
  "Caregiver observations can identify change from baseline; integrate them with age-appropriate assessment and escalate concerns.",
  "A report alone is not a diagnosis.",
  "Children may be unable to communicate symptoms."
 ],
 "childbreath": [
  "Grunting and chest retractions suggest increased respiratory effort; seek urgent assessment, especially with severe signs.",
  "Young children may not verbalize dyspnea.",
  "Being awake does not exclude respiratory distress."
 ],
 "pregnancy": [
  "The placenta exchanges oxygen, nutrients and waste across maternal and fetal circulations, which normally remain separate.",
  "The cervix is the lower uterine opening.",
  "Uterine muscle supports contractions rather than placental exchange."
 ],
 "antenatal": [
  "Severe headache and visual disturbance in pregnancy may indicate preeclampsia or another serious condition; escalate urgently.",
  "Routine follow-up may delay urgent treatment.",
  "These symptoms should not be dismissed as normal pregnancy."
 ],
 "labor": [
  "The first stage ends at full cervical dilation, the second at birth, and the third at placental delivery.",
  "Cervical dilation normally precedes birth.",
  "Placental delivery follows birth."
 ],
 "postpartum": [
  "Heavy postpartum bleeding with faintness may indicate hemorrhage and shock; activate emergency maternity help immediately.",
  "Scheduled observations cannot substitute for urgent response.",
  "Heavy bleeding with systemic symptoms is not normal recovery."
 ],
 "newbornwarm": [
  "During skin-to-skin care, maintain a visible unobstructed airway, safe positioning, warmth and appropriate supervision.",
  "Covering the face can obstruct breathing.",
  "Unapproved heat sources can cause burns or overheating."
 ],
 "feeding": [
  "Assess feeding effectiveness, hydration and alertness; arrange individualized feeding support and escalate concerning signs.",
  "Independent plan changes can be unsafe.",
  "Feeding plans must reflect individual needs and circumstances."
 ],
 "newbornsafety": [
  "Routine infant sleep is supine on a firm, flat, noninclined sleep surface with no pillows or loose bedding, unless a specific medical exception is directed.",
  "Side sleeping is unstable and pillows create suffocation hazards.",
  "Soft surfaces and loose blankets increase sleep-related risk."
 ],
 "maternalmental": [
  "Persistent postpartum distress deserves assessment; thoughts of harming self or baby, severe confusion or psychotic symptoms require emergency support.",
  "Persistent distress can represent a treatable condition.",
  "Waiting without informing the team delays assessment."
 ],
 "newbornchecks": [
  "Newborn poor feeding or unusual sleepiness may indicate illness; seek immediate help if difficult to wake or showing breathing difficulty.",
  "Waiting a day may delay assessment of serious illness.",
  "Change from baseline matters despite normal variability."
 ],
 "mentalintro": [
  "Use respectful individualized language and describe relevant symptoms, preferences and care needs without stigma.",
  "A diagnosis does not define a person.",
  "Needs cannot be inferred solely from a diagnosis."
 ],
 "therapeutic": [
  "Open-ended questions invite the patient's perspective and support active listening.",
  "A leading question suggests the desired response.",
  "A yes/no question limits exploration."
 ],
 "depression": [
  "Persistent anhedonia or low energy may reflect depression or other illness; support assessment and escalate immediate self-harm concerns.",
  "Symptoms are not evidence of laziness.",
  "A diagnosis requires fuller clinical assessment."
 ],
 "anxietydisorder": [
  "New serious physical symptoms require appropriate assessment even with a known anxiety disorder.",
  "Diagnostic overshadowing can miss serious illness.",
  "Waiting for calm may delay emergency care."
 ],
 "confusion": [
  "Hypoactive delirium can present with new quietness, inattention or reduced alertness; report promptly and investigate acute causes.",
  "Delirium can occur without agitation.",
  "An acute change is not normal aging."
 ],
 "boundaries": [
  "Maintain professional communication channels and seek guidance about boundary concerns under local policy.",
  "Private contact may create conflicts or compromise confidentiality.",
  "Avoiding guidance leaves uncertainty unresolved."
 ],
 "endocrine": [
  "Insulin is a pancreatic hormone that helps regulate glucose uptake and metabolism; hormones signal target tissues.",
  "Platelets participate in hemostasis and do not produce urine.",
  "Gas exchange occurs primarily in the lungs."
 ],
 "immunity": [
  "Intact skin is a first-line physical barrier of innate immunity.",
  "Antibodies are immune proteins, not a physical barrier.",
  "Immune cells are cellular defenses rather than a skin barrier."
 ],
 "liver": [
  "The liver produces bile; bile salts aid fat emulsification and absorption, and the gallbladder stores and concentrates bile.",
  "Salivary glands produce saliva.",
  "Gastric parietal cells secrete hydrochloric acid."
 ],
 "prevention": [
  "Health promotion should use shared goals and address practical social determinants, including affordability and access.",
  "Uniform goals may be unrealistic.",
  "Access barriers do not indicate lack of motivation."
 ],
 "screening": [
  "Screening identifies elevated likelihood of a condition before symptoms or diagnosis; abnormal results may require confirmatory evaluation.",
  "Screening is not automatically diagnostic.",
  "An asymptomatic person may still have a significant abnormality."
 ],
 "vaccines": [
  "Vaccines train adaptive immune defenses against specified pathogens; protection varies and other precautions may still be needed.",
  "Routine vaccines are generally preventive, not treatment for every infection.",
  "Vaccination does not eliminate all transmission risk."
 ],
 "teachback": [
  "Re-explain using simpler words or demonstrations and ask the patient to describe the plan again.",
  "Memorization is not equivalent to understanding.",
  "Written materials alone do not establish comprehension."
 ],
 "homecare": [
  "Collaboratively assess hazards and discuss acceptable modifications with the patient and care team.",
  "Removing possessions without consent disrespects autonomy.",
  "Familiar surroundings can still contain trip hazards."
 ],
 "access": [
  "Explore transport barriers without judgment and identify realistic available support.",
  "Missed visits may reflect barriers rather than motivation.",
  "Promises should not be made before services are confirmed."
 ],
 "aging": [
  "Assess baseline function, current ability, goals and needed support rather than assuming dependence by age.",
  "Older adults vary widely in ability.",
  "Chronological age alone does not determine assistance needs."
 ],
 "dementia": [
  "Use short clear questions, allow response time and support participation and decision-making as appropriate.",
  "Excluding the person undermines autonomy.",
  "Rapid questions may increase confusion."
 ],
 "olderfalls": [
  "Keep prescribed aids available and follow individualized assistance and fall prevention plans while promoting safe movement.",
  "Removing an aid may increase falls risk.",
  "Unsupported activity may exceed the person's safe ability."
 ],
 "polypharmacy": [
  "New dizziness warrants assessment for medication effects, postural changes and other causes; share an accurate medicine list with the authorized clinician.",
  "Abruptly stopping medicines can cause harm.",
  "New dizziness is not an inevitable consequence of aging."
 ],
 "sensory": [
  "Face the person, ensure adequate light, reduce noise and check their preferred hearing support.",
  "Facing away removes visual cues.",
  "Speaking from a corridor reduces audibility and clarity."
 ],
 "independence": [
  "Offer sufficient time and only the assistance needed for safe dressing, respecting preferences.",
  "Doing the whole task unnecessarily reduces participation.",
  "Unsupported care may be unsafe."
 ],
 "nutrients": [
  "Dietary protein is digested to amino acids used for tissue maintenance, enzymes and other proteins.",
  "Carbohydrates mainly supply energy and do not supply amino acids.",
  "Dietary fats provide energy and fatty acids rather than amino acids."
 ],
 "nutritionrisk": [
  "Unintentional weight loss and low intake warrant validated nutrition screening and referral; assess possible swallowing or refeeding risks where relevant.",
  "Appearance alone cannot establish malnutrition.",
  "Malnutrition can occur without visible underweight."
 ],
 "swallow": [
  "Stop oral feeding when swallowing appears unsafe; seek assessment and activate emergency help if severe airway obstruction or respiratory compromise occurs.",
  "Changing texture without assessment may still be unsafe.",
  "Slower feeding does not resolve an unsafe swallow."
 ],
 "dietorders": [
  "Check patient identity and current diet order, allergies, texture and other restrictions before providing the correct meal.",
  "Recognizing food does not establish its safety.",
  "Students cannot independently amend prescribed diets."
 ],
 "weight": [
  "Compare using the same calibrated scale when feasible, similar clothing and timing, and consistent units; interpret trends with clinical context.",
  "Changing scales and conditions can introduce differences.",
  "Unit mismatch may create a false trend."
 ],
 "foodrecord": [
  "Document observed intake accurately, identify unknown intake and clarify if feasible.",
  "Usual intake cannot substitute for observation.",
  "A removed tray does not demonstrate the amount eaten."
 ],
 "studyplan": [
  "Agree on achievable, supervised, relevant learning objectives and revisit progress.",
  "Another placement's goals may not fit current learning needs.",
  "Interest alone does not ensure competence or supervision."
 ],
 "prioritization": [
  "Respond to the urgent clinical change, seek appropriate help and reorganize routine tasks after immediate safety needs are addressed.",
  "Routine work must not delay escalation.",
  "Handover may be too late."
 ],
 "handoverpractice": [
  "Communicate patient identity, relevant background, current status, changes, pending tasks and clear responsibility using the approved structure.",
  "Irrelevant personal details may breach confidentiality or distract.",
  "An unprioritized list obscures urgent actions."
 ],
 "examrevision": [
  "Practice approved procedures with feedback and understand the reasoning behind safety steps.",
  "Skipping checks reinforces unsafe habits.",
  "Memorization alone does not build practical competence."
 ],
 "orientation": [
  "Establish emergency contacts, policies, supervision and responsibilities before undertaking care.",
  "Policies and resources may differ across wards.",
  "A timetable alone does not establish safety procedures."
 ],
 "workload": [
  "Escalate workload and time-sensitive tasks early, agree on priorities and support, and document delays truthfully.",
  "Silent delay prevents workload redistribution.",
  "False completion creates a serious safety risk."
 ],
 "speakingup": [
  "If the concern remains unresolved, use the escalation chain until appropriate review occurs, with emergency action when necessary.",
  "One report may not resolve ongoing danger.",
  "Waiting may prolong unsafe care."
 ],
 "incident": [
  "Protect and assess the patient, obtain immediate help, then record and report facts using the approved incident process.",
  "Paperwork must not delay treatment.",
  "Establishing blame is not the first safety priority."
 ],
 "wellbeing": [
  "Seek support for persistent overwhelm and discuss workload and safe practice with appropriate supervisors or health professionals.",
  "Concealing distress may worsen risks.",
  "Avoiding supervision removes useful support."
 ],
 "blood": [
  "Plasma is the liquid component containing water, proteins, electrolytes and other dissolved substances that carries blood cells.",
  "Platelets are cellular fragments involved in hemostasis.",
  "Red cells are oxygen-carrying cells suspended in plasma."
 ],
 "joints": [
  "A joint is an articulation between skeletal structures; mobility varies with the joint type.",
  "Muscles are contractile tissues rather than articulations.",
  "Digestive organ connections are not the definition of a skeletal joint."
 ],
 "homeostasis": [
  "Sweating assists temperature regulation through evaporation; skin blood flow also helps regulate heat loss.",
  "A meal-related glucose rise is not itself a temperature regulation response.",
  "Muscle contraction during lifting is not the specific cooling response asked for."
 ],
 "microbes": [
  "Many bacteria coexist harmlessly or beneficially with humans; disease and antibiotic indications depend on organism, site and context.",
  "Not every bacterium causes disease.",
  "Colonization does not automatically require antibiotics."
 ],
 "bedmaking": [
  "After changing linen, assess safe positioning, comfort, call bell access and equipment according to the patient's care plan.",
  "An inaccessible call bell prevents help-seeking.",
  "Repositioning needs an individualized assistance assessment."
 ],
 "respect": [
  "Ask about preferences without assumptions, protect privacy and accommodate choices when compatible with safe care.",
  "Ward routines may not fit every person.",
  "Patients need not disclose all beliefs to receive respectful care."
 ],
 "surgerycomfort": [
  "Reassess pain, functional comfort and relevant adverse effects, including sedation or breathing when indicated, after analgesia.",
  "Recording administration does not measure response.",
  "The original score cannot show whether treatment worked."
 ],
 "play": [
  "Developmentally appropriate play supports comfort and engagement; assess preferences, infection control and choking or other hazards.",
  "Activities must suit different ages and abilities.",
  "Convenience does not establish safety."
 ],
 "stress": [
  "Persistent distress affecting sleep or daily function warrants supportive listening and access to assessment; urgent safety concerns need immediate help.",
  "Common distress can still require treatment.",
  "Concealment may delay appropriate support."
 ],
 "familyeducation": [
  "Verify the patient's permission or applicable legal authority before sharing private information; share only what is appropriate.",
  "A shared surname does not confer access.",
  "Convenience does not establish lawful permission."
 ],
 "olderhydration": [
  "Offer allowed fluids and prescribed consistency with safe positioning and assistance; monitor hydration and report concerns.",
  "Unrestricted fluid may conflict with a prescribed restriction.",
  "Changing consistency independently can increase aspiration risk."
 ],
 "clinicalnotes": [
  "Verify the current patient's unclear plan with an authorized supervisor before care; document any clarification as required.",
  "A different patient's plan is not transferable.",
  "Independent changes may exceed authorization."
 ],
 "skillcheck": [
  "Simulation supports learning but clinical practice requires authorized competency assessment and supervision.",
  "A completed checklist alone does not authorize independent care.",
  "Safety checks remain necessary during subsequent procedures."
 ],
 "examquestions": [
  "Identify the clinical situation and what is being asked before evaluating each option based on evidence.",
  "Length is not evidence of correctness.",
  "Previous answer position has no bearing on clinical accuracy."
 ],
 "askhelp": [
  "Recognize uncertainty and obtain appropriate guidance before an unfamiliar procedure; work within scope.",
  "A similar remembered procedure may not apply.",
  "Feedback afterward cannot prevent an unsafe action."
 ],
 "startshift": [
  "Review current acuity, urgent risks, time-critical treatment, assignments and pending care before routine organization.",
  "Previous routine tasks may omit new risks.",
  "Ward-list order is not a clinical prioritization method."
 ],
 "endshift": [
  "Communicate unfinished care, urgency and explicit transfer of responsibility, documenting accurately.",
  "False completion can cause missed care.",
  "Uncommunicated tasks may be overlooked."
 ],
 "feedbacknew": [
  "Translate feedback into a specific achievable practice goal and seek follow-up feedback.",
  "Repeating without reflection may perpetuate errors.",
  "Delayed review loses an opportunity for timely learning."
 ]
};
for(const item of lessons){const entry=remainingLessonQuestionReview[item.id];if(!entry)continue;const [idea,...wrong]=entry;const [,options,correct,explanation]=item.question;let index=0;item.keyIdea=idea;item.rationales=options.map((_,i)=>i===correct?explanation:wrong[index++]);}
Object.assign(sources, {
  "adpie": "https://openstax.org/books/clinical-nursing-skills/pages/1-3-nursing-process",
  "nursing-diagnosis": "https://www.ncbi.nlm.nih.gov/sites/books/NBK610818/",
  "care-planning": "https://openstax.org/books/fundamentals-nursing/pages/13-4-focus-of-the-planning-phase",
  "health-history": "https://openstax.org/books/fundamentals-nursing/pages/12-3-collection-of-assessment-data"
});
lessons.push(...[
  {
    "id": "adpie",
    "group": "basics",
    "title": "The nursing process (ADPIE)",
    "intro": "ADPIE organizes nursing care from assessment through evaluation. It helps explain why an intervention is chosen and how its effect will be checked.",
    "points": [
      "Assessment gathers reported and observed data.",
      "Nursing diagnosis identifies a patient response supported by the assessment.",
      "Planning sets an outcome, implementation delivers the agreed care, and evaluation compares the response with the outcome."
    ],
    "example": "A mobility plan is revised after the patient develops dizziness.",
    "safety": "During acute deterioration, summon help and address immediate threats according to your training.",
    "application": "Name the steps used when you notice, address and reassess a patient’s problem.",
    "source": "adpie",
    "question": [
      "After assisting a patient to a chair, which action is evaluation?",
      [
        "Compare the patient’s tolerance with the planned outcome",
        "Write down the planned transfer before attempting it",
        "Ask for the baseline mobility history before planning"
      ],
      0,
      "Evaluation compares the observed response with the expected outcome."
    ],
    "keyIdea": "Evaluation compares actual response with the planned outcome and guides revision.",
    "rationales": [
      "Evaluation compares the observed response with the expected outcome.",
      "Writing the plan belongs to planning.",
      "Gathering the mobility history belongs to assessment."
    ]
  },
  {
    "id": "nursing-diagnosis",
    "group": "basics",
    "title": "Nursing diagnoses and clinical cues",
    "intro": "Nursing diagnosis connects assessment cues to a patient response that nursing care can address.",
    "points": [
      "Group symptoms and observations that may share a cause.",
      "A current problem is supported by signs or symptoms.",
      "A risk diagnosis identifies vulnerability supported by risk factors."
    ],
    "example": "Weakness, an unsteady gait and a recent fall support concern about further falls.",
    "safety": "Escalate new symptoms that could indicate acute illness before completing routine documentation.",
    "application": "Explain why a medical diagnosis alone cannot establish the patient’s nursing priorities.",
    "source": "nursing-diagnosis",
    "question": [
      "Which finding supports a risk of falling without claiming a fall has already occurred?",
      [
        "The patient was found on the floor and may be injured",
        "The patient becomes unsteady when turning",
        "The patient is already being treated for a fracture from a fall"
      ],
      1,
      "Unsteadiness is a risk factor and does not establish that a fall has occurred."
    ],
    "keyIdea": "A risk diagnosis describes vulnerability supported by risk factors.",
    "rationales": [
      "Finding the patient on the floor requires evaluation of a possible existing injury.",
      "Unsteadiness is a risk factor and does not establish that a fall has occurred.",
      "A fracture already sustained in a fall is an existing injury."
    ]
  },
  {
    "id": "care-planning",
    "group": "basics",
    "title": "Writing and evaluating a nursing care plan",
    "intro": "A nursing care plan connects each priority problem with an outcome, interventions and a way to assess progress.",
    "points": [
      "Write an outcome that describes what the patient will achieve.",
      "Choose interventions suited to the patient and the care setting.",
      "Reassess using the same measure agreed during planning."
    ],
    "example": "A patient and nurse agree to practise a safe bed-to-chair transfer this shift.",
    "safety": "Update the plan when new observations make the original intervention unsafe.",
    "application": "Choose one goal the next nurse can evaluate without guessing what it means.",
    "source": "care-planning",
    "question": [
      "Which entry is a measurable patient outcome?",
      [
        "Help the patient transfer whenever possible",
        "Assess the patient for signs of dizziness",
        "By the end of the shift the patient will transfer to the chair with one-person assistance and no dizziness"
      ],
      2,
      "The outcome specifies the activity, assistance, timeframe and a symptom to check."
    ],
    "keyIdea": "A measurable outcome describes a patient result a clinician can observe within a defined timeframe.",
    "rationales": [
      "Helping the patient transfer is an intervention and has no clear target in this wording.",
      "Checking for dizziness is an assessment that can help measure the outcome.",
      "The outcome specifies the activity, assistance, timeframe and a symptom to check."
    ]
  },
  {
    "id": "health-history",
    "group": "basics",
    "title": "Taking a focused health history",
    "intro": "A focused history explores the patient’s concern and gathers the information needed for the next clinical decision.",
    "points": [
      "Ask the patient to describe their main concern in their own words.",
      "Clarify onset, associated symptoms and what changes the problem.",
      "Record the source and verify discrepancies where possible."
    ],
    "example": "For new dizziness, ask when it began and what the patient was doing.",
    "safety": "Urgent symptoms take priority over completing the interview.",
    "application": "Compare the reported symptoms with observations and identify what still needs checking.",
    "source": "health-history",
    "question": [
      "Which note clearly distinguishes a reported symptom from an observation?",
      [
        "Patient reports dizziness on standing and grips the bed rail during the transfer",
        "Patient is dizzy because of dehydration",
        "Patient has poor effort and is probably anxious"
      ],
      0,
      "The note identifies the patient’s report and separately describes an observed action."
    ],
    "keyIdea": "Document what the patient says and what you observe as separate pieces of evidence.",
    "rationales": [
      "The note identifies the patient’s report and separately describes an observed action.",
      "The cause is assumed without supporting assessment.",
      "The note uses judgment and speculation instead of observable details."
    ]
  }
]);
const stages=[{"id":"y1","name":"Year 1","title":"Foundations","desc":"Understand the body, basic care and infection prevention.","subjects":[["body","Anatomy and physiology"],["basics","Nursing fundamentals"],["infection","Infection prevention"],["comfort","Daily care"],["skills","Basic skills"]]},{"id":"y2","name":"Year 2","title":"Clinical foundations","desc":"Understand observations, common diseases, medicines and tests.","subjects":[["assessment2","Patient observations"],["conditions","Common conditions"],["medication","Medication basics"],["labs","Laboratory tests"],["skills","Clinical skills"],["nutrition2","Nutrition"],["bls","Basic life support (BLS)"]]},{"id":"y3","name":"Year 3","title":"Clinical nursing","desc":"Explore the main areas of nursing practice.","subjects":[["surgical","Medical-surgical nursing"],["pediatric","Children's nursing"],["maternity","Maternity and newborn care"],["mental","Mental health"],["community","Community nursing"],["older","Older adult care"]]},{"id":"y4","name":"Year 4","title":"Preparing for practice","desc":"Recognize emergencies and prepare for placements and exams.","subjects":[["emergency","Recognizing emergencies"],["shift","Preparing for practice"],["acls","ACLS introduction"]]},{"id":"grad","name":"New nurse","title":"Your first year","desc":"Build safe working habits and confidence on the ward.","subjects":[["shift","Your first shifts"],["medication","Medication reconciliation"],["codepractice","Resuscitation team practice"]]}];
const groupStages={"body":"y1","basics":"y1","infection":"y1","comfort":"y1","skills":"y2","assessment2":"y2","conditions":"y2","medication":"y2","labs":"y2","nutrition2":"y2","surgical":"y3","pediatric":"y3","maternity":"y3","mental":"y3","community":"y3","older":"y3","emergency":"y4","shift":"grad","bls":"y2","acls":"y4","codepractice":"grad"};
const stageOverrides={"vitals":"y1","pain":"y1","mobility":"y1","oralcare":"y1","pressure":"y1","communication":"y4","placement":"y4","priorities":"y4","reflection":"y4","studyplan":"y4","prioritization":"y4","handoverpractice":"y4","examrevision":"y4","medrecon":"grad","clinicalnotes":"y4","skillcheck":"y4","examquestions":"y4"};
function stageFor(lesson){return stageOverrides[lesson.id]||groupStages[lesson.group];}
function lessonsForStage(id){return lessons.filter(l=>stageFor(l)===id);}
const anatomyOrder=["cells","skin","blood","heart","lungs","kidneys","digestion","liver","brain","muscles","joints","endocrine","immunity","homeostasis"];
function orderedSubjectLessons(id,group){const ls=lessonsForStage(id).filter(l=>l.group===group);if(id==='y1'&&group==='body')return anatomyOrder.map(key=>ls.find(l=>l.id===key)).filter(Boolean);return ls;}
function subjectsForStage(id){return (stages.find(s=>s.id===id)?.subjects||[]).map(([group,name])=>({id:group,name,lessons:orderedSubjectLessons(id,group)})).filter(s=>s.lessons.length);}
function scenariosForStage(id){return scenarios.filter(s=>lessonsForStage(id).some(l=>l.id===s.lesson));}
const anatomyReview=[{"id":"rev-cells","lesson":"cells","title":"Anatomy review","question":["Which structure contains different tissues working together?",["An organ","A single cell","A single molecule"],0,"Organs contain tissues that work together."]},{"id":"rev-skin","lesson":"skin","title":"Anatomy review","question":["Besides protecting underlying tissues, what does skin help regulate?",["Urine storage","Body temperature","Blood glucose through insulin release"],1,"Skin provides a protective barrier and helps regulate body temperature."]},{"id":"rev-blood","lesson":"blood","title":"Anatomy review","question":["Which blood cells help fight infection?",["Red blood cells","Platelets","White blood cells"],2,"White blood cells are part of the immune system."]},{"id":"rev-heart","lesson":"heart","title":"Anatomy review","question":["Where does the left side of the heart send blood?",["Around the body","Only to the lungs","Into the stomach"],0,"The left side pumps blood into the body's circulation."]},{"id":"rev-lungs","lesson":"lungs","title":"Anatomy review","question":["Where does carbon dioxide move during gas exchange?",["From the air sacs into blood as the main process","From blood into the air sacs","From kidneys into urine only"],1,"Carbon dioxide moves into the air sacs to be breathed out."]},{"id":"rev-kidneys","lesson":"kidneys","title":"Anatomy review","question":["What stores urine before it leaves the body?",["Kidneys","Lungs","Bladder"],2,"The bladder stores urine made by the kidneys."]},{"id":"rev-digestion","lesson":"digestion","title":"Anatomy review","question":["What is a main function of the large intestine?",["Absorbing water and helping form stool","Absorbing most nutrients from food","Pumping blood toward the digestive organs"],0,"The large intestine absorbs water and helps form stool; most nutrient absorption occurs in the small intestine."]},{"id":"rev-liver","lesson":"liver","title":"Anatomy review","question":["Apart from producing bile, which function does the liver perform?",["Storing urine before it is passed","Helping process nutrients and many medicines","Exchanging gases between air and blood"],1,"The liver performs several functions, including processing nutrients and many medicines."]},{"id":"rev-brain","lesson":"brain","title":"Anatomy review","question":["Which structure processes information as part of the nervous system?",["Spinal cord as the only processing organ","Peripheral nerves as the only processing structures","Brain"],2,"The brain processes information, while the spinal cord and nerves carry signals between different parts of the nervous system."]},{"id":"rev-muscles","lesson":"muscles","title":"Anatomy review","question":["Which function of bones complements the work of skeletal muscles?",["Supporting the body and protecting organs","Contracting to pump blood","Exchanging oxygen and carbon dioxide"],0,"Bones provide support and protection; skeletal muscles pull on bones to produce movement."]},{"id":"rev-joints","lesson":"joints","title":"Anatomy review","question":["What is the role of cartilage in many joints?",["It contracts to move the joint like a muscle","It helps cushion the surfaces where bones meet","It carries oxygen to the joint like red blood cells"],1,"Cartilage is firm, smooth tissue that helps cushion many joints."]},{"id":"rev-endocrine","lesson":"endocrine","title":"Anatomy review","question":["Which hormones help control how the body uses energy?",["Bile acids","Hemoglobin","Thyroid hormones"],2,"Thyroid hormones help regulate how the body uses energy."]},{"id":"rev-immunity","lesson":"immunity","title":"Anatomy review","question":["What helps train immune defenses against specific infections?",["Vaccines","Urine output","Joint movement"],0,"Vaccines help the immune system prepare for specific infections."]},{"id":"rev-homeostasis","lesson":"homeostasis","title":"Anatomy review","question":["Which example shows the body maintaining internal balance?",["Learning a new movement skill","Adjusting water and salt balance","Increasing body size during growth"],1,"Homeostasis includes regulation of water, salts and temperature."]}];
const clinicalReview=[{"id":"rev2-diabetes","lesson":"diabetes","title":"Year 2 review","question":["Why is glucose monitoring useful in diabetes care?",["It identifies the exact diabetes type by itself","It helps assess glucose control alongside prescribed treatment","It replaces all prescribed treatment"],1,"Glucose monitoring supports diabetes management but does not independently establish the type or replace treatment."]},{"id":"rev2-hypertension","lesson":"hypertension","title":"Year 2 review","question":["A single non-emergency routine blood pressure reading is higher than expected. What is an appropriate interpretation?",["Diagnose long-term hypertension from that reading alone","Dismiss the reading if the patient feels well","Use correct measurement and further assessment; one routine reading does not establish hypertension"],2,"Hypertension can be symptomless and describes persistently raised blood pressure; appropriate assessment matters."]},{"id":"rev2-asthma","lesson":"asthma","title":"Year 2 review","question":["Which symptoms can occur when asthma affects the airways?",["Wheezing and cough","Painful urination and frequent urination","New swelling limited to a surgical wound"],0,"Wheezing and cough may occur with airway narrowing in asthma. Significant breathing difficulty needs prompt help."]},{"id":"rev2-anemia","lesson":"anemia","title":"Year 2 review","question":["A patient has low hemoglobin. Which statement is correct?",["Every case is caused by iron deficiency","Anemia has multiple possible causes","The result identifies the exact cause without assessment"],1,"Low hemoglobin can indicate anemia, but its cause must be assessed rather than assumed."]},{"id":"rev2-heartfailure","lesson":"heartfailure","title":"Year 2 review","question":["Which pair of symptoms can occur in heart failure?",["Painful urination and urinary frequency","Itchy eyes and nasal irritation","Breathlessness and swelling"],2,"Breathlessness and swelling can occur when the heart has difficulty filling or pumping. New or worsening breathlessness needs prompt attention."]},{"id":"rev2-routes","lesson":"routes","title":"Year 2 review","question":["A medicine is prescribed for topical use. What does this mean?",["Apply it to the specified body surface as directed","Take it by mouth instead","Inject it into a vein"],0,"Topical medicines are applied to a body surface as directed; do not independently change the prescribed route."]},{"id":"rev2-labels","lesson":"labels","title":"Year 2 review","question":["The medicine name matches the order, but the strength is unreadable. What should you do?",["Assume the strength matches the previous package","Do not use it; clarify and obtain an approved replacement","Use it if the manufacturer is familiar"],1,"An unreadable label prevents reliable medication verification."]},{"id":"rev2-allergy","lesson":"allergy","title":"Year 2 review","question":["New swelling and breathing difficulty occur after a medicine. What should you do?",["Wait for routine rounds","Offer another dose","Activate emergency help immediately"],2,"Breathing difficulty with swelling after medicine exposure may indicate anaphylaxis; activate emergency help immediately."]},{"id":"rev2-antibiotic","lesson":"antibiotic","title":"Year 2 review","question":["What should guide the choice and use of an antibiotic?",["Clinical assessment and the authorized prescription","A previous prescription for a similar symptom","Whether the patient has leftover tablets"],0,"Antibiotics treat susceptible bacteria; the care team selects the treatment based on assessment."]},{"id":"rev2-diuretic","lesson":"diuretic","title":"Year 2 review","question":["What do diuretics usually help remove in urine?",["Hemoglobin","Salt and water","Platelets"],1,"Diuretics generally increase salt and water excretion."]},{"id":"rev2-prn","lesson":"prn","title":"Year 2 review","question":["The reason for a prescribed as-needed medicine applies now. What else must be checked?",["Only the patient's current request","Only whether the medicine is available on the ward","The previous dose, permitted interval and maximum amount"],2,"A PRN medicine must be given within the written timing and dose limits."]},{"id":"rev2-anticoag","lesson":"anticoag","title":"Year 2 review","question":["Which statement describes an anticoagulant's action?",["It reduces clot formation rather than directly dissolving existing clots","It directly dissolves every existing clot","It increases the blood's tendency to clot"],0,"Anticoagulants reduce clot formation and may increase bleeding risk."]},{"id":"rev2-medunits","lesson":"medunits","title":"Year 2 review","question":["Which unit measures volume?",["Milligrams","Millilitres","Micrograms"],1,"Millilitres measure volume; the others measure mass."]},{"id":"rev2-cbc","lesson":"cbc","title":"Year 2 review","question":["Which CBC component provides information about immune cells?",["Platelet count","Hemoglobin concentration","White blood cell count"],2,"White blood cell measurements help assess immune cells."]},{"id":"rev2-creatinine","lesson":"creatinine","title":"Year 2 review","question":["Why might two people with similar kidney function have different creatinine results?",["Factors such as muscle mass can influence creatinine","Creatinine is determined only by kidney function","Creatinine is a direct measurement of urine volume"],0,"Creatinine is influenced by muscle mass and other factors; interpret results in clinical context."]},{"id":"rev2-labglucose","lesson":"labglucose","title":"Year 2 review","question":["A bedside glucose reading and laboratory glucose result differ. What is appropriate?",["Assume the bedside value is always correct","Consider the test method, timing and clinical context and follow the reporting plan","Assume any difference establishes a new diagnosis"],1,"The lesson notes that laboratory and bedside results may differ. Follow authorized assessment and escalation."]},{"id":"rev2-culture","lesson":"culture","title":"Year 2 review","question":["Why is correct specimen collection important for a culture?",["It guarantees that no microorganisms will grow","It replaces the need to interpret the result","It helps reduce unwanted contamination of the sample"],2,"Correct collection helps avoid introducing unwanted germs; culture results still require interpretation."]},{"id":"rev2-labflags","lesson":"labflags","title":"Year 2 review","question":["A patient has symptoms even though a laboratory result is within its reference interval. Which statement is appropriate?",["A normal result does not exclude all illness","A normal result confirms there is no illness","Symptoms can be ignored when any result is normal"],0,"Interpret laboratory results alongside the patient's condition and other findings."]},{"id":"rev2-sodiumbasic","lesson":"sodiumbasic","title":"Year 2 review","question":["Which normal body function is sodium particularly important for?",["Oxygen transport by hemoglobin","Water balance and nerve function","Clot formation by platelets"],1,"Sodium is an electrolyte involved in fluid balance and nerve function."]},{"id":"rev2-potassiumbasic","lesson":"potassiumbasic","title":"Year 2 review","question":["Which organ's normal function depends on potassium as well as other muscles?",["Bladder as the only organ affected","Skin as the only organ affected","Heart"],2,"Potassium supports muscle and nerve function, including normal heart function."]}];
const specialtyReview=[{"id":"rev3-preop","lesson":"preop","title":"Year 3 review","question":["A planned surgery and the recorded surgical site do not match. What should a student do?",["Choose the site that appears more likely","Mark the checklist complete because the patient is prepared","Report the discrepancy and seek clarification before proceeding"],2,"Preoperative checks include the intended operation and site; discrepancies must reach the responsible team."]},{"id":"rev3-postop","lesson":"postop","title":"Year 3 review","question":["A postoperative patient develops unexpected bleeding. What is appropriate?",["Assess and escalate promptly, activating emergency help if severe or unstable","Wait for the next routine round","Ignore it if the dressing is clean"],0,"Unexpected bleeding needs prompt escalation."]},{"id":"rev3-drains","lesson":"drains","title":"Year 3 review","question":["Which observation is useful during assigned surgical drain care?",["Only whether the dressing has a familiar color","The amount and appearance of drainage","Only the time the drain was originally inserted"],1,"Drain care includes observing drainage and reporting unexpected changes according to the device's care plan."]},{"id":"rev3-childgrowth","lesson":"childgrowth","title":"Year 3 review","question":["Which example represents development rather than growth in body size?",["Increasing body weight","Increasing height","Learning a new communication skill"],2,"Development includes emerging communication, movement, thinking and social skills."]},{"id":"rev3-childvitals","lesson":"childvitals","title":"Year 3 review","question":["A child is upset during an observation. What should you consider when interpreting the result?",["Age-specific ranges, distress, trends and overall condition","The adult reference range alone","The child's age without considering their current condition"],0,"Pediatric observations depend on age and clinical circumstances."]},{"id":"rev3-childfluid","lesson":"childfluid","title":"Year 3 review","question":["Which information helps monitor hydration in an ill child?",["Height alone","Changes in drinking, urine output and alertness","The previous day's temperature alone"],1,"Fluid intake, urine output and changes in alertness are useful observations during illness."]},{"id":"rev3-childbreath","lesson":"childbreath","title":"Year 3 review","question":["A child is working very hard to breathe. What is your priority?",["Finish a routine task first","Wait for the next shift","Seek urgent help"],2,"Significant breathing difficulty requires urgent help."]},{"id":"rev3-pregnancy","lesson":"pregnancy","title":"Year 3 review","question":["Why are pregnancy checkups important?",["They help monitor the health of the pregnant person and growing baby","They replace urgent assessment of concerning symptoms","They establish that every symptom is a normal pregnancy change"],0,"Pregnancy checkups support monitoring; concerning symptoms still need assessment."]},{"id":"rev3-antenatal","lesson":"antenatal","title":"Year 3 review","question":["Which symptom during pregnancy needs urgent maternity assessment?",["A routine question about the next appointment","New severe headache with vision changes","A request for more information about the care plan"],1,"Severe headache and visual disturbance are warning signs requiring urgent assessment."]},{"id":"rev3-newbornsafety","lesson":"newbornsafety","title":"Year 3 review","question":["What should you support when lifting a newborn?",["Only the feet","Only one arm","Head and neck"],2,"Newborns need appropriate head and neck support."]},{"id":"rev3-postpartum","lesson":"postpartum","title":"Year 3 review","question":["A patient develops new chest pain after birth. What is appropriate?",["Activate immediate emergency clinical assessment","Wait until the next planned postpartum check","Assume chest pain is part of routine recovery"],0,"New chest pain after birth may represent a life-threatening complication and requires immediate assessment."]},{"id":"rev3-therapeutic","lesson":"therapeutic","title":"Year 3 review","question":["Which question invites a patient to explain their feelings?",["You are fine, right?","How have you been feeling?","You are not worried, are you?"],1,"Open questions encourage the patient to describe their experience."]},{"id":"rev3-confusion","lesson":"confusion","title":"Year 3 review","question":["What should you do about sudden new confusion?",["Assume it is normal aging","Ignore it if the patient is older","Report it promptly"],2,"Sudden confusion needs assessment and may be delirium."]},{"id":"rev3-depression","lesson":"depression","title":"Year 3 review","question":["Which statement about the experience of depression is correct?",["Symptoms may differ between people and affect daily activities","Everyone has exactly the same symptoms","A person can overcome every episode simply by trying harder"],0,"Depression can affect mood, interest, sleep, energy and daily activities in different ways."]},{"id":"rev3-screening","lesson":"screening","title":"Year 3 review","question":["A symptomatic patient had a negative screening result previously. What is appropriate?",["Reassure them solely because screening was negative","Support assessment of the current symptoms","Delay assessment until the next scheduled screen"],1,"Screening can miss disease and does not replace assessment of symptoms."]},{"id":"rev3-teachback","lesson":"teachback","title":"Year 3 review","question":["Which request is an example of teach-back after explaining care?",["Did you receive the information leaflet?","Do you agree that my explanation was clear?","Please tell me how you will follow the instructions at home."],2,"Teach-back asks the person to describe what they will do in their own words."]},{"id":"rev3-dementia","lesson":"dementia","title":"Year 3 review","question":["Which care approach can support a person living with dementia?",["Maintain helpful familiar routines and support safe independence","Complete every activity for them without assessing ability","Change routines frequently without considering preferences"],0,"Person-centered dementia care supports meaningful routines and independence where safe."]},{"id":"rev3-olderfalls","lesson":"olderfalls","title":"Year 3 review","question":["An older person reports dizziness while mobilizing. What is an appropriate nursing response?",["Remove all mobility aids to prevent activity","Report the change and follow the individualized mobility plan","Encourage unsupported walking to build confidence"],1,"Dizziness can contribute to falls; individual assessment and safe mobility support matter."]},{"id":"rev3-polypharmacy","lesson":"polypharmacy","title":"Year 3 review","question":["Which medicines should be included when preparing an accurate list for review?",["Only medicines taken in the hospital","Only the medicine most recently prescribed","Prescribed and relevant nonprescribed medicines"],2,"A complete medicine list helps the team identify interactions and unwanted effects."]},{"id":"rev3-olderhydration","lesson":"olderhydration","title":"Year 3 review","question":["An older adult cannot reach their permitted drinks without assistance. Which action is helpful?",["Offer permitted fluids regularly with appropriate assistance","Leave drinks out of reach and rely on the patient to ask","Offer any drink consistency without checking the plan"],0,"Support access to permitted fluids while following restrictions and swallowing instructions."]}];
const readinessReview=[{"id":"rev-y4-communication","lesson":"communication","title":"Year 4 review","question":["A patient has difficulty understanding your language during a care explanation. What is appropriate?",["Use approved interpreter or communication support","Continue using unfamiliar words more loudly","Proceed without checking whether the patient understands"],0,"Communication must support understanding; use approved interpreter services when needed."]},{"id":"rev-y4-priorities","lesson":"priorities","title":"Year 4 review","question":["A patient suddenly struggles to breathe during routine care. What should you do first?",["Finish the routine care first","Call for urgent help","Wait for the next shift"],1,"Sudden breathing difficulty is an urgent concern."]},{"id":"rev-y4-placement","lesson":"placement","title":"Year 4 review","question":["What is appropriate in personal placement notes?",["Patient names and record numbers","Photos of patient charts","Anonymized learning points"],2,"Keep personal learning notes free of identifiable patient information."]},{"id":"rev-y4-reflection","lesson":"reflection","title":"Year 4 review","question":["After receiving feedback on a supervised skill, how can you use reflection effectively?",["Identify a specific improvement and discuss how to practice it safely","Repeat the skill without reviewing feedback","Record patient identifiers to remember the encounter"],0,"Reflection helps identify achievable improvements without including identifiable patient details."]},{"id":"rev-y4-stroke","lesson":"stroke","title":"Year 4 review","question":["After activating help for possible stroke, which time information is useful if available?",["When the patient last ate their usual meal, instead of symptom onset","When the symptoms began or the patient was last known to be well","The time of the next routine observation"],1,"Note onset or last known well without delaying activation of the stroke pathway."]},{"id":"rev-y4-hypoglycemia","lesson":"hypoglycemia","title":"Year 4 review","question":["Which symptoms may prompt assessment for possible hypoglycemia?",["A stable old scar without new symptoms","An unchanged usual level of alertness","New sweating, shakiness or confusion"],2,"Sweating, shaking and confusion can accompany low glucose; follow the approved glucose-check and response procedure."]},{"id":"rev-y4-allergicemergency","lesson":"allergicemergency","title":"Year 4 review","question":["Which medicine is identified in the lesson as first-line treatment for anaphylaxis under an authorized emergency protocol?",["Intramuscular adrenaline (epinephrine)","A routine oral antibiotic","A routine oral pain medicine"],0,"Adrenaline is first-line for anaphylaxis; activate emergency help and support authorized administration."]},{"id":"rev-y4-seizure","lesson":"seizure","title":"Year 4 review","question":["What should you avoid during a seizure?",["Calling for help","Putting objects in the mouth","Protecting the person from nearby hazards"],1,"Never put objects in the person's mouth."]},{"id":"rev-y4-deterioration","lesson":"deterioration","title":"Year 4 review","question":["A family member reports a major change from the patient's usual condition. What should you do?",["Ignore it if the last recorded observation was normal","Wait until a scheduled review regardless of the concern","Take the concern seriously and escalate concerning changes"],2,"Concerns from patients and families can help identify deterioration."]},{"id":"rev-y4-studyplan","lesson":"studyplan","title":"Year 4 review","question":["How should a student choose placement goals?",["Agree on realistic goals with the supervisor","Choose unfamiliar tasks to do alone","Avoid setting goals"],0,"Supervised goals help guide safe learning."]},{"id":"rev-y4-escalationpractice","lesson":"escalationpractice","title":"Year 4 review","question":["When raising an urgent concern, what matters most?",["Wait to prepare a perfect report","Clearly explain the concern and get help","Keep the concern to yourself"],1,"Do not delay urgent help while preparing a report."]},{"id":"rev-y4-skillcheck","lesson":"skillcheck","title":"Year 4 review","question":["Which checks should be included when practicing a bedside skill safely?",["Only the technical steps of the procedure","Only completion of the checklist without supervision","Patient identity, permission and infection prevention"],2,"Skill practice includes safety and communication checks as well as technical steps."]},{"id":"rev-y4-emergencycall","lesson":"emergencycall","title":"Year 4 review","question":["A patient has collapsed and you need emergency help. What should not delay the call?",["Gathering nonessential details before giving the location and concern","Communicating where the patient is","Explaining the immediate problem"],0,"Give the essential location and concern promptly; do not delay emergency activation for nonessential details."]},{"id":"rev-y4-examquestions","lesson":"examquestions","title":"Year 4 review","question":["What should you do before choosing an exam answer?",["Choose the longest answer automatically","Read the whole question and identify what it asks","Skip the question stem"],1,"The question stem identifies the task."]},{"id":"rev-y4-clinicalnotes","lesson":"clinicalnotes","title":"Year 4 review","question":["Before starting assigned care, what does the current care plan help establish?",["Permission to change the treatment independently","The care routine for every patient on the ward","The patient's agreed care needs, goals and tasks due"],2,"A care plan guides individualized assigned care; clarify unclear instructions with the supervisor."]}];
const newNurseReview=[{"id":"rev-grad-documentation","lesson":"documentation","title":"New nurse review","question":["Which entry best documents what was actually observed or reported?",["Patient reported pain of 6/10","Patient probably has little pain","Patient appears to be exaggerating"],0,"Document the patient's actual report and relevant observations rather than personal judgments."]},{"id":"rev-grad-handover","lesson":"handover","title":"New nurse review","question":["A time-sensitive task remains unfinished during handover. What should the outgoing nurse establish?",["Only that the previous shift was busy","The task, its urgency and who will take responsibility","That the task is complete because the next nurse is present"],1,"Handover must communicate pending care and clear responsibility."]},{"id":"rev-grad-falls","lesson":"falls","title":"New nurse review","question":["A patient is found on the floor after a fall and says they feel fine. What is appropriate?",["Lift the patient immediately because they report no pain","Wait until the patient requests help again","Obtain help and follow the fall-response procedure rather than assume there is no injury"],2,"A fall requires prompt attention even if the patient appears well; avoid unnecessary movement when injury is possible."]},{"id":"rev-grad-team","lesson":"team","title":"New nurse review","question":["What should you do if a delegated task is beyond your training?",["Ask the appropriate team member for help","Do it alone regardless","Pretend it was completed"],0,"Delegation does not extend competence or authorization."]},{"id":"rev-grad-medrecon","lesson":"medrecon","title":"New nurse review","question":["Which step follows identifying a difference between home medicines and new orders?",["Independently restart every home medicine","Bring the discrepancy to an authorized clinician for clarification","Remove all discrepant medicines without review"],1,"Medication reconciliation identifies discrepancies for authorized resolution and documentation."]},{"id":"rev-grad-orientation","lesson":"orientation","title":"New nurse review","question":["What should a new nurse clarify about an unfamiliar ward's emergency response?",["Whether the previous ward's emergency procedure must be identical","Only the names of staff who worked yesterday","How to call for help and locate emergency equipment"],2,"Orientation includes local emergency contacts and equipment."]},{"id":"rev-grad-workload","lesson":"workload","title":"New nurse review","question":["What should you do if your workload becomes unsafe?",["Tell the team and seek support","Hide missed care","Continue silently"],0,"Communication helps the team manage safety concerns."]},{"id":"rev-grad-speakingup","lesson":"speakingup","title":"New nurse review","question":["What should you do if an important safety concern remains unresolved?",["Ignore it because a senior person disagrees","Seek further help through the approved pathway","Discuss it only outside work"],1,"Unresolved safety concerns need appropriate escalation."]},{"id":"rev-grad-incident","lesson":"incident","title":"New nurse review","question":["After immediate patient safety has been addressed, how should an incident be documented?",["Delete earlier records that may be relevant","Record only who is believed to be at fault","Record relevant clinical facts and use the approved incident-reporting process"],2,"Accurate clinical documentation and the approved incident-reporting process support learning and patient safety."]},{"id":"rev-grad-startshift","lesson":"startshift","title":"New nurse review","question":["A patient has urgent new symptoms while you are organizing the start of your shift. What is appropriate?",["Address and escalate the urgent concern before routine planning","Finish the entire routine task list first","Wait until all handover paperwork is complete"],0,"Urgent patient needs take priority over routine start-of-shift planning."]},{"id":"rev-grad-endshift","lesson":"endshift","title":"New nurse review","question":["What must you communicate at the end of your shift?",["Only tasks already completed","Unfinished care and unresolved concerns","Nothing if you are tired"],1,"The next nurse needs information to continue care safely."]},{"id":"rev-grad-feedbacknew","lesson":"feedbacknew","title":"New nurse review","question":["How can feedback support your growth?",["Avoid further supervision","Ignore specific advice","Choose one realistic improvement goal"],2,"Specific goals make feedback useful."]}];
// Adapted activities use only the publisher's CC BY 4.0 chapter text.
// Separately licensed interactive assignments and images are excluded.
const openRNActivities={
 scope:'1-9-learning-activities',
 process:'4-10-learning-activities',
 mobility:'13-5-learning-activities',
 nutrition:'14-5-learning-activities',
};
// 2026-12-02 editorial audit: concept teaching and individual distractor rationales.
const bankReview={
 "privacy": [
  "Confidentiality applies in staff-only spaces too. Report concerns privately through the authorized route.",
  "The chart is for care information, not a transcript of a privacy incident.",
  "A breach can occur without a visitor hearing it."
 ],
 "role": [
  "Work within competence, authorization and supervision; arrange authorized help.",
  "A second student cannot confer authorization.",
  "A verbal instruction does not override practice restrictions."
 ],
 "hand": [
  "Prevent transfer of organisms from surfaces to food; use soap and water when hands are visibly soiled.",
  "Gloves do not replace hand hygiene.",
  "Hands may carry microorganisms even when visibly clean."
 ],
 "pain": [
  "Assess pain and its effect on function; assess and escalate concerning breathing difficulty.",
  "A lower score alone misses persistent functional limitation.",
  "The remaining limitation does not invalidate the pain score."
 ],
 "mobility": [
  "Check the updated individualized transfer plan and current ability.",
  "Locating the walker does not establish required assistance.",
  "An old transfer record cannot replace the updated plan."
 ],
 "dietorders": [
  "Verify the authorized oral intake plan, including swallowing or texture restrictions where relevant.",
  "Thirst does not establish safe oral intake.",
  "IV fluid status does not determine authorization to drink."
 ],
 "nutritionrisk": [
  "Discharge nutrition depends on access to food, preparation and practical support; stroke may also affect swallowing.",
  "Meal preferences do not establish access.",
  "Weighing time does not address preparation difficulties."
 ],
 "fluidchart": [
  "If intake cannot be established, document it as unknown and communicate the incomplete balance.",
  "Zero falsely implies measured absence of intake.",
  "Breakfast intake does not establish lunch intake."
 ],
 "oxygenintro": [
  "Interpret SpO2 with the prescribed target, actual oxygen device and flow or setting, symptoms and trend; escalate concerning findings.",
  "Packaging time does not describe delivered oxygen.",
  "Tubing position does not establish the oxygen dose."
 ],
 "catheterintro": [
  "Keep gravity drainage unobstructed and the closed system intact; avoid kinks.",
  "Floor contact risks contamination.",
  "Bladder-level placement can impair gravity drainage."
 ],
 "postmobility": [
  "Explore pain, function and postoperative weight-bearing instructions; coordinate safe assistance.",
  "Meal selections do not explain mobility barriers.",
  "Admission duration does not establish readiness to walk."
 ],
 "surgerycomfort": [
  "Agree a realistic goal with the patient, using appropriate equipment and assistance.",
  "Independent walking may be unsafe and is unsupported by the stated plan.",
  "Goals can be adapted rather than abandoned."
 ],
 "discharge": [
  "Plan food access, prescribed diet or swallowing support, and follow-up before discharge.",
  "Paperwork alone does not address nutrition.",
  "The previous routine may not provide enough support."
 ],
 "confusion": [
  "New inattention or withdrawal may indicate delirium or acute illness. Report promptly for assessment.",
  "Visitor details do not describe the clinical change.",
  "Usual bedtime alone misses onset and change from baseline."
 ],
 "teachback": [
  "Teach-back checks the clarity of teaching; re-explain gaps and ask again without blame.",
  "A yes/no response can conceal misunderstanding.",
  "A leaflet alone does not demonstrate understanding."
 ],
 "communication": [
  "Explore concerns with open questions. Assess and escalate new or worsening abdominal pain rather than assuming anxiety.",
  "An unverified promise may mislead.",
  "A sheet alone may not address fear or language needs."
 ],
 "clinicalnotes": [
  "Separate the patient's report, observed facts and actions in a timed entry.",
  "Anxiety is an inference not established by dry mouth.",
  "Uncooperative is a judgment rather than a specific observation."
 ],
 "deterioration": [
  "New or increasing work of breathing needs immediate assessment and escalation; obtain help and stay with the patient if safe.",
  "Waiting can delay assessment.",
  "An old observation must not be presented as current."
 ],
 "escalationpractice": [
  "Communicate identity, location, urgency, relevant findings and a clear request; confirm understanding.",
  "Inviting chart review fails to convey urgency.",
  "A vague task list omits the urgent concern."
 ],
 "prioritization": [
  "Possible airway or breathing threats take priority over routine work; activate appropriate help.",
  "Restocking is not the priority.",
  "Routine handover is too late for an urgent change."
 ],
 "documentation": [
  "Record time, reported symptoms, observed findings, actions and response when available.",
  "Impression alone obscures facts.",
  "The test plan does not capture new symptoms."
 ],
 "handover": [
  "Name the pending test, follow-up timing, responsible clinician and expected action where known.",
  "Mentioning tests without specifics leaves follow-up unclear.",
  "Optional review leaves responsibility uncertain."
 ],
 "falls": [
  "Obtain help and check for injury under the post-fall protocol before moving the patient, unless immediate danger requires it. Document facts and reports separately.",
  "The unwitnessed cause cannot be stated as fact.",
  "Medication use alone does not establish dizziness or cause."
 ],
 "speakingup": [
  "Pause, verify the correct equipment and escalate unresolved discrepancies before proceeding.",
  "Proceeding may cause harm.",
  "Changing documentation conceals the mismatch."
 ],
 "team": [
  "Identify one responsible person, timing and reporting route; confirm agreement and escalate if the task cannot be completed.",
  "Assuming delegation risks omission.",
  "Documenting assignment without resolving ownership is inadequate."
 ]
};
const bankClinicalReferences={
 "catheterintro": "https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html",
 "confusion": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations",
 "falls": "https://www.nice.org.uk/guidance/qs86/chapter/Quality-statement-4-Checks-for-injury-after-an-inpatient-fall"
};
const questionBank=[
 // Year 1
 ['privacy','scope','During placement, a colleague discusses identifiable patient details in a shared break area. What is the best next step?', ['Document the exact conversation in the patient chart','Raise the concern discreetly and follow the placement reporting process','Wait to act unless a visitor was present'],1,'Unnecessary disclosure can occur even in a staff area. Raise the concern through the approved route.'],
 ['role','scope','A student observing critical care is asked to change a continuous IV medicine while the nurse steps away. The task is outside the student’s authorization. How should the student respond?', ['Ask another student to witness the change','Make the change if the instruction was given verbally','Explain the limitation and arrange for an authorized clinician to manage it'],2,'The student should clarify their role and obtain authorized help for care beyond their competence or supervision.'],
 ['hand',null,'You reposition a bedside table, then prepare to help the patient with lunch. What should you do before touching the clean meal items?', ['Clean your hands','Put on gloves without cleaning your hands','Clean your hands only if they look soiled'],0,'The patient surroundings can contaminate hands. Perform hand hygiene before moving on to the clean task.'],
 ['pain',null,'After care, a patient’s pain score is lower at rest, but they still cannot take a deep breath comfortably. What belongs in the reassessment?', ['Only the lower score because it was measured again','Both the new score and the remaining difficulty with deep breathing','Only the difficulty because the score has improved'],1,'A pain score and the effect on activity describe different parts of the patient’s response.'],
 ['mobility',null,'A patient who usually uses a walker asks you to move them to a chair. Their transfer plan was updated this morning. What should you check first?', ['The location of the walker','Whether the last transfer was documented','The current assistance and equipment requirements'],2,'The current plan tells you the required level of assistance and equipment. Clarify any uncertainty before proceeding.'],

 // Year 2
 ['dietorders','nutrition','A patient recovering from bowel surgery is still documented as fasting and asks for a drink. What should you confirm before offering one?', ['Whether the care team has changed the current diet order','Whether the patient feels hungry or thirsty','Whether the IV fluids have been stopped'],0,'Follow the active order. Time since surgery, thirst and IV status are insufficient to determine whether oral intake has been authorized.'],
 ['nutritionrisk','nutrition','An older adult recovering from a stroke has been eating well in rehabilitation but worries about having meals after returning home. Which question best explores their concern?', ['Which meals did you enjoy here?','Who will help you shop or prepare food at home?','Would you rather be weighed in the morning or evening?'],1,'Ability to shop, cook and obtain regular meals matters when planning safe nutrition support after discharge.'],
 ['fluidchart',null,'At the end of a shift, the lunch fluid entry is blank. You did not observe the meal. What should you do before totaling the chart?', ['Record zero because no intake was entered','Estimate the intake from the breakfast entry','Clarify what was taken and distinguish missing information from zero'],2,'A blank entry is unknown, not zero. If the volume cannot be confirmed, document it as unknown and communicate the incomplete balance.'],
 ['oxygenintro',null,'You are reporting a pulse oximeter reading while a patient uses a nasal cannula. What additional detail helps the next nurse interpret it?', ['The delivery device and oxygen flow shown at the time','The time the cannula box was opened','The side of the bed where the tubing runs'],0,'Report measured saturation with the actual oxygen delivery device and flow or setting; compare with the prescribed target.'],
 ['catheterintro',null,'A patient is moved from the bed to a chair. Where should the urinary drainage bag sit during the transfer and afterward?', ['On the floor below the chair','Below bladder level and off the floor','At bladder level on the bed while seated'],1,'Keeping the bag below bladder level and off the floor supports drainage and helps reduce contamination.'],

 // Year 3
 ['postmobility','mobility','A patient recovering from knee replacement agrees to sit out of bed but has declined walking because of pain. Which information best helps plan the next session?', ['Whether the patient has filled in their meal choices','How long the patient has been on the ward','How pain limits movement and what assistance the plan requires'],2,'Assess the pain and its effect on function, then confirm mobility instructions with the team and plan with the patient.'],
 ['surgerycomfort','mobility','During recovery from knee replacement, a patient declines walking but wants to try sitting in a chair. Which goal best involves the patient?', ['Agree on an assisted chair transfer today if the current mobility plan allows it','Use an independent walk as today’s goal because walking was previously discussed','Leave mobility goals blank until the patient can walk without pain'],0,'Specific, achievable goals are agreed with the patient and fit the current mobility plan.'],
 ['discharge','nutrition','An older adult recovering from a stroke says they will miss the regular meals available in rehabilitation. What belongs in discharge planning?', ['A reminder to collect the discharge letter only','A plan for meal access and who will follow up if intake remains poor','An instruction to return to their previous routine without discussing support'],1,'Confirm access to food and a follow-up plan for nutrition concerns as part of coordinated discharge planning.'],
 ['confusion',null,'A family member says a patient who normally follows conversation has been unusually quiet and inattentive since this morning. What information should you promptly report to the supervising nurse?', ['The visitor’s name and how long they stayed','The patient’s usual bedtime without today’s observations','The usual level of attention, when the change began and what you saw today'],2,'Promptly report the change, baseline and onset for assessment of possible delirium or other acute illness.'],
 ['teachback',null,'After teaching a caregiver how to follow a home-care plan, which question checks understanding most directly?', ['How will you follow the plan when you get home?','Are the instructions clear?','Would you prefer another copy of this leaflet?'],0,'Teach-back asks the person to explain the plan in their own words, which makes gaps easier to identify and correct.'],

 // Year 4
 ['communication','process','A patient with abdominal pain repeatedly asks how long tomorrow’s investigations will take. They look tense. Which reply best starts the conversation?', ['The tests should be finished quickly','What are you most worried will happen during the tests?','Everything you need to know is on the appointment sheet'],1,'An open question helps identify the patient’s concern before you provide information or arrange support.'],
 ['clinicalnotes','process','A patient awaiting tests reports a dry mouth, and you observe restless pacing. Which note separates reported symptoms from observations?', ['Patient is anxious because their mouth is dry','Patient is uncooperative and keeps pacing','Patient reports a dry mouth. Observed pacing beside the bed'],2,'Record what the patient reports and what you observe as distinct facts.'],
 ['deterioration',null,'During a shift, a patient looks increasingly breathless and their breathing effort is greater than on your last check. What is the most appropriate response?', ['Escalate the change using the local response process and report the trend','Wait for the routine check before mentioning the change','Report the earlier normal observation as the current one'],0,'New or increasing work of breathing warrants immediate assessment and escalation according to local emergency procedures, even if earlier observations were normal.'],
 ['escalationpractice',null,'In a simulated urgent call, which request most clearly tells the receiver what to do?', ['A patient’s observations are on the chart if you want to look','Breathing has become more difficult over ten minutes. Please assess the patient at the bedside now','This patient has several things to review before the end of the shift'],1,'An actionable escalation describes the current concern, how it changed and the response needed.'],
 ['prioritization',null,'You are restocking supplies when a patient’s call for help is followed by a new concern about their breathing. What should take priority?', ['Finish restocking so the area is safe','Write down the concern for routine handover','Respond to the breathing concern and obtain help through the local process'],2,'A change that may threaten breathing takes priority over routine ward tasks.'],

 // New nurse
 ['documentation','process','Before scheduled tests, a patient says they expect trouble sleeping and you observe repeated pacing. Which documentation is most useful?', ['A timed entry with the patient’s report, the pacing you observed and any action taken','An entry giving your impression only','An entry recording the planned tests without the new observations'],0,'A timed record of the report, observed behavior and response supports continuity of care.'],
 ['handover',null,'An ordered result is still pending when your shift ends. Which handover makes follow-up clearest?', ['Mention that tests were sent during your shift','Name the pending test and confirm who will check it and when','Ask the next nurse to look at the chart if there is time'],1,'Naming the result, follow-up time and responsible person makes it easier for the next team to act.'],
 ['falls',null,'You find a patient on the floor. After obtaining help and completing immediate post-fall safety assessment under local policy, which account is clearest?', ['The patient fell while trying to stand, although you did not see it','The patient was probably dizzy because they take several medicines','The fall was unwitnessed. Record where and when you found the patient and what they reported'],2,'Separate witnessed facts from reported details and assumptions so the team can assess the event accurately.'],
 ['speakingup',null,'The expected equipment and the equipment brought to the bedside differ. A colleague says to go ahead. What should you do?', ['State the mismatch clearly, pause the task and use the escalation route if unresolved','Proceed and mention the mismatch at the end of the shift','Change the documented equipment to match what arrived'],0,'Speaking up early allows verification before a mismatch becomes a safety incident.'],
 ['team',null,'Two staff members think the other person has agreed to repeat a patient observation. What is the best way to resolve the uncertainty?', ['Both assume the task was delegated to someone else','Name the person doing the check, when it is due and who should receive the result','Ask both staff members to document the check as assigned'],1,'A clear assignment and a check-back establish ownership and prevent missed or duplicated work.'],
].map(([lesson,activity,prompt,options,correct,explanation])=>{
 const original=lessons.find(l=>l.id===lesson);
 const reference=activity?'https://wtcs.pressbooks.pub/nursingfundamentals/chapter/'+openRNActivities[activity]+'/':sources[original.source];
 const [keyIdea,...wrongReasons]=bankReview[lesson];
 let wrongIndex=0;
 const rationales=options.map((_,index)=>index===correct?explanation:wrongReasons[wrongIndex++]);
 return {id:'bank-'+lesson,lesson,title:original.title,reference:bankClinicalReferences[lesson]||reference,adapted:activity!==null,question:[prompt,options,correct,explanation],keyIdea,rationales};
});
// Final website review: revision questions and remaining scenarios, 2026-12-02.
const revisionAndCaseReview={
 "case-fall": [
  "Check the current mobility plan and obtain the prescribed assistance; toileting urgency does not remove the need for safety.",
  "Independent walking may exceed the patient's ability.",
  "A short distance does not eliminate the required assistance."
 ],
 "case-child": [
  "Poor intake and unusual sleepiness may signal dehydration or other illness; seek urgent help for altered responsiveness or severe illness.",
  "New sleepiness is not necessarily normal.",
  "An incomplete chart must not delay assessment."
 ],
 "case-diet": [
  "Verify the prescribed diet texture and swallowing plan before any oral intake.",
  "A trial bite may cause aspiration.",
  "Available meals may not meet the prescribed restrictions."
 ],
 "case-confusion": [
  "Sudden change from usual cognition suggests possible delirium or acute illness and needs prompt assessment.",
  "Acute confusion is not normal aging.",
  "Delayed reporting may miss a treatable acute cause."
 ],
 "case-id": [
  "Confirm at least two approved person-specific identifiers and resolve discrepancies before care.",
  "Room number is a location rather than a patient identifier.",
  "Familiarity is not reliable identification."
 ],
 "case-consent": [
  "Respect refusal, explore the reason and alternatives, and inform the assigned nurse; document care accurately.",
  "A planned bath does not confer consent.",
  "False documentation conceals missed care."
 ],
 "case-gloves": [
  "Change gloves between contaminated and clean tasks and perform hand hygiene; wear new gloves when indicated.",
  "Visible cleanliness does not exclude contamination.",
  "Glove changes do not replace hand hygiene."
 ],
 "case-newborn": [
  "Poor feeding and unusual sleepiness are neonatal warning signs; urgent help is needed for difficulty waking or severe breathing difficulty.",
  "Feeding changes should not be assumed normal.",
  "Waiting until another day can delay assessment."
 ],
 "case-postop": [
  "New difficulty waking after surgery may reflect airway compromise, medication effects or other deterioration; call for immediate assessment.",
  "Routine paperwork must not delay help.",
  "A change in responsiveness cannot be presumed normal."
 ],
 "case-careplan": [
  "Clarify ambiguous instructions with an authorized supervisor before beginning care.",
  "Guessing can cause errors.",
  "Another patient's plan does not apply."
 ],
 "case-fall-new": [
  "Activate the post-fall response and assess for injuries before movement unless immediate danger requires otherwise.",
  "Lifting alone may injure the patient or nurse.",
  "Standing can worsen an unrecognized injury."
 ],
 "case-workload": [
  "Communicate unsafe workload early, agree on priorities and allocate support; document actual care and delays.",
  "Silent postponement prevents effective prioritization.",
  "Recording unperformed care is unsafe and inaccurate."
 ],
 "rev-cells": [
  "Organs contain multiple tissues cooperating to perform specific functions.",
  "A single cell is a basic living unit, not an organ.",
  "A molecule is a chemical structure, not a collection of tissues."
 ],
 "rev-skin": [
  "Skin helps regulate temperature through sweating and changes in cutaneous blood flow.",
  "The bladder stores urine.",
  "Pancreatic beta cells release insulin."
 ],
 "rev-blood": [
  "White blood cells include immune cells that recognize and respond to infection.",
  "Red blood cells primarily carry oxygen.",
  "Platelets primarily contribute to hemostasis."
 ],
 "rev-heart": [
  "The left ventricle pumps oxygenated blood into the aorta and systemic circulation.",
  "The right ventricle supplies the lungs.",
  "The stomach receives blood through systemic arteries, not directly from a heart chamber."
 ],
 "rev-lungs": [
  "Carbon dioxide normally diffuses from pulmonary capillary blood into alveolar air and is exhaled.",
  "This reverses normal pulmonary carbon dioxide exchange.",
  "Kidneys regulate acid-base balance but do not replace pulmonary gas exchange."
 ],
 "rev-kidneys": [
  "Urine formed in the kidneys travels through ureters to the bladder, which stores it until voiding.",
  "The kidneys produce urine rather than serving as its primary storage reservoir.",
  "Lungs exchange respiratory gases."
 ],
 "rev-digestion": [
  "The colon absorbs remaining water and electrolytes and helps form feces.",
  "Most nutrient absorption occurs in the small intestine.",
  "The heart pumps blood; the intestine receives its arterial supply."
 ],
 "rev-liver": [
  "The liver processes absorbed nutrients, synthesizes many proteins and metabolizes many medications.",
  "The bladder stores urine.",
  "Pulmonary alveoli perform respiratory gas exchange."
 ],
 "rev-brain": [
  "The brain integrates sensory information, cognition and many motor and autonomic functions; other neural structures also process signals.",
  "The spinal cord processes reflexes but is not the only processing organ.",
  "Peripheral nerves transmit signals but are not the only processing structures."
 ],
 "rev-muscles": [
  "Bones support the body, protect organs and provide attachment points for muscles that move joints.",
  "Cardiac muscle pumps blood; bones do not contract.",
  "Respiratory gas exchange occurs mainly in the lungs."
 ],
 "rev-joints": [
  "Articular cartilage reduces friction and distributes loads across many joint surfaces.",
  "Cartilage does not actively contract to move joints.",
  "Red blood cells transport oxygen; cartilage has a structural function."
 ],
 "rev-endocrine": [
  "Thyroid hormones influence metabolic rate and energy use across many tissues.",
  "Bile acids assist fat digestion and absorption.",
  "Hemoglobin is an oxygen-carrying protein, not a thyroid hormone."
 ],
 "rev-immunity": [
  "Vaccination stimulates specific adaptive immune responses and immune memory.",
  "Urine output reflects renal and fluid status, not vaccine-like immune training.",
  "Joint movement is a musculoskeletal function."
 ],
 "rev-homeostasis": [
  "Homeostasis uses regulated physiological processes to maintain internal conditions within appropriate ranges, including fluid and electrolyte balance.",
  "Learning a movement is motor learning, not the example of physiological regulation asked for.",
  "Increasing body size represents growth rather than maintaining a regulated internal variable."
 ],
 "rev2-diabetes": [
  "Glucose monitoring provides information about glycemic patterns, treatment response and risks of low or high glucose.",
  "Glucose readings alone do not classify diabetes type.",
  "Monitoring informs management but does not replace treatment."
 ],
 "rev2-hypertension": [
  "Use correct technique and appropriate repeat or out-of-office assessment for diagnosis; severely elevated readings with concerning symptoms may require urgent evaluation.",
  "One routine reading alone generally does not establish chronic hypertension.",
  "Hypertension may be asymptomatic."
 ],
 "rev2-asthma": [
  "Variable airway obstruction can produce wheeze, cough, chest tightness and breathlessness.",
  "Urinary symptoms suggest a different system.",
  "Localized wound swelling is not a typical manifestation of asthma."
 ],
 "rev2-anemia": [
  "Low hemoglobin has multiple causes, including blood loss, impaired production and increased destruction; the cause requires evaluation.",
  "Iron deficiency is only one possible cause.",
  "A hemoglobin value alone cannot establish etiology."
 ],
 "rev2-heartfailure": [
  "Heart failure may cause dyspnea and edema through congestion and impaired cardiac function; findings vary with the individual.",
  "Urinary symptoms are not the characteristic pair requested.",
  "Itchy eyes and nasal irritation suggest other conditions."
 ],
 "rev2-routes": [
  "Topical administration applies a medicine to a specified body surface according to its directions.",
  "Oral administration is a different route.",
  "Intravenous injection is a different route."
 ],
 "rev2-labels": [
  "An unreadable strength prevents verification of the medication; obtain a correctly labeled product and authorized clarification.",
  "Previous packaging cannot verify this product's strength.",
  "Manufacturer familiarity does not verify dose or concentration."
 ],
 "rev2-allergy": [
  "Acute swelling with breathing difficulty after medicine exposure can indicate anaphylaxis; activate emergency help immediately and follow the epinephrine protocol.",
  "Routine rounds delay emergency treatment.",
  "Another dose may worsen the reaction."
 ],
 "rev2-antibiotic": [
  "Use antibiotics only for an appropriate clinical indication according to the current authorized prescription.",
  "Similar symptoms may have a different cause or susceptibility.",
  "Leftovers are not evidence of an appropriate treatment."
 ],
 "rev2-diuretic": [
  "Most commonly used diuretics increase renal excretion of sodium and water; monitoring depends on the specific agent.",
  "Hemoglobin is not the intended substance removed by diuretics.",
  "Platelets are not the target of diuretic action."
 ],
 "rev2-prn": [
  "Check indication, dose, route, timing of previous doses, interval, cumulative limit, contraindications and the current order.",
  "A request alone does not establish safe dosing.",
  "Stock availability does not establish whether a dose is due."
 ],
 "rev2-anticoag": [
  "Anticoagulants inhibit clot formation or extension; they do not directly lyse existing thrombi as thrombolytics do.",
  "Direct clot dissolution is not the usual mechanism of anticoagulants.",
  "Anticoagulants reduce rather than increase clotting tendency."
 ],
 "rev2-medunits": [
  "Millilitres measure volume; dose mass and liquid concentration determine the required volume.",
  "Milligrams measure mass.",
  "Micrograms measure mass."
 ],
 "rev2-cbc": [
  "The white cell count and differential provide information about leukocytes, interpreted in clinical context.",
  "Platelets are mainly involved in hemostasis.",
  "Hemoglobin primarily reflects oxygen-carrying capacity."
 ],
 "rev2-creatinine": [
  "Creatinine concentration depends on production, including muscle mass, and renal clearance; interpret alongside trends and other findings.",
  "Production varies even at similar renal filtration.",
  "Creatinine concentration is not urine volume."
 ],
 "rev2-labglucose": [
  "Point-of-care and laboratory measurements can differ because of timing, sample type, perfusion and method; follow the confirmation and escalation protocol.",
  "Point-of-care meters have limitations.",
  "A difference by itself does not establish a diagnosis."
 ],
 "rev2-culture": [
  "Appropriate collection, labeling and transport reduce contamination and support interpretation of potential pathogens.",
  "Proper collection does not prevent genuine pathogens from growing.",
  "The culture still needs interpretation in clinical context."
 ],
 "rev2-labflags": [
  "Reference intervals are statistical ranges, not guarantees of health; investigate symptoms and relevant trends.",
  "A single normal result cannot exclude all disease.",
  "Symptoms may indicate illness despite normal results."
 ],
 "rev2-sodiumbasic": [
  "Sodium is a major extracellular ion involved in osmotic fluid balance and electrical signaling.",
  "Hemoglobin carries oxygen.",
  "Platelets are central to primary hemostasis."
 ],
 "rev2-potassiumbasic": [
  "Potassium supports cardiac electrical conduction and skeletal and smooth muscle function; abnormalities can cause arrhythmias.",
  "Effects are not limited to the bladder.",
  "Effects are not limited to skin."
 ],
 "rev3-preop": [
  "Resolve any discrepancy in planned operation or site through the surgical safety process before proceeding.",
  "Guessing may lead to wrong-site surgery.",
  "Preparation does not establish that the recorded site is correct."
 ],
 "rev3-postop": [
  "Unexpected postoperative bleeding requires prompt assessment; heavy bleeding or hemodynamic instability requires emergency escalation.",
  "Waiting may allow ongoing blood loss.",
  "A clean dressing does not exclude internal or other bleeding."
 ],
 "rev3-drains": [
  "Track drain volume, character, patency and changes according to the prescribed device-specific plan; report concerning findings.",
  "Dressing color alone does not quantify drainage.",
  "Insertion time alone does not indicate current drain function."
 ],
 "rev3-childgrowth": [
  "Development refers to acquisition of functional skills; growth describes changes in physical size.",
  "Weight gain measures physical growth.",
  "Height increase measures physical growth."
 ],
 "rev3-childvitals": [
  "Interpret pediatric observations using age-specific thresholds, distress, baseline and trends; do not dismiss concerning signs as distress alone.",
  "Adult ranges may misclassify pediatric values.",
  "Clinical context remains essential even with age-specific thresholds."
 ],
 "rev3-childfluid": [
  "Assess fluid intake, urine output, alertness and perfusion; seek urgent help for severe signs.",
  "Height alone does not measure current hydration.",
  "A previous temperature cannot establish current hydration."
 ],
 "rev3-childbreath": [
  "Severe work of breathing requires urgent assessment and help; monitor the child and follow the emergency protocol.",
  "Routine tasks must not delay respiratory assessment.",
  "Waiting until the next shift is unsafe."
 ],
 "rev3-pregnancy": [
  "Antenatal care monitors maternal and fetal wellbeing, screens for problems and supports individualized advice; urgent symptoms need separate assessment.",
  "Scheduled visits do not replace urgent evaluation.",
  "Pregnancy can involve serious complications."
 ],
 "rev3-antenatal": [
  "Severe headache with visual symptoms may signal preeclampsia or another serious condition and requires urgent maternity assessment.",
  "An appointment question alone is not an emergency symptom.",
  "Requesting information alone is not a maternal warning sign."
 ],
 "rev3-newbornsafety": [
  "Support the newborn's head and neck while lifting and carrying, because independent head control is limited.",
  "Foot support alone leaves the head unsupported.",
  "Supporting one arm alone does not safely support the infant."
 ],
 "rev3-postpartum": [
  "New chest pain after childbirth may indicate serious cardiopulmonary complications, including pulmonary embolism; seek immediate emergency assessment.",
  "Waiting for a routine check may delay urgent treatment.",
  "Chest pain should not be assumed to be normal recovery."
 ],
 "rev3-therapeutic": [
  "Open questions allow the patient to describe feelings in their own words.",
  "A leading question implies an expected answer.",
  "This negatively framed question discourages disclosure."
 ],
 "rev3-confusion": [
  "Acute new confusion may indicate delirium or other illness and requires prompt assessment.",
  "Acute confusion is not normal aging.",
  "Age does not justify ignoring a change from baseline."
 ],
 "rev3-depression": [
  "Depression presentations vary and can impair sleep, energy, concentration and daily function; assessment and support are appropriate.",
  "Symptoms are not identical in everyone.",
  "Depression is not simply a failure of effort."
 ],
 "rev3-screening": [
  "Negative screening does not exclude all disease; investigate new symptoms through the appropriate clinical pathway.",
  "Past screening cannot establish the cause of new symptoms.",
  "Waiting for routine screening may delay diagnosis."
 ],
 "rev3-teachback": [
  "Ask the person to describe how they will perform the care; use the response to improve teaching and recheck understanding.",
  "Receiving written information does not demonstrate comprehension.",
  "Agreement that an explanation was clear may conceal gaps."
 ],
 "rev3-dementia": [
  "Individualized familiar routines and supported independence can reduce distress and maintain participation.",
  "Doing everything without assessing ability may remove independence.",
  "Frequent unplanned changes may increase confusion."
 ],
 "rev3-olderfalls": [
  "Stop unsafe mobilization, assist the person into a safe position, report new dizziness and follow the current mobility plan.",
  "Removing all aids may increase risk and unnecessarily restrict activity.",
  "Unsupported walking during dizziness can cause a fall."
 ],
 "rev3-polypharmacy": [
  "Reconcile all prescribed, nonprescribed, herbal and supplement products where relevant to interactions and adverse effects.",
  "Hospital medicines alone omit home exposures.",
  "The most recent prescription is only part of the medication history."
 ],
 "rev3-olderhydration": [
  "Assist with regular access to permitted fluids, observing fluid restrictions, prescribed consistency and swallowing precautions.",
  "Inaccessible drinks may lead to inadequate intake.",
  "Unverified consistency may increase aspiration risk."
 ],
 "rev-y4-communication": [
  "Use qualified or approved interpreter support and accessible communication; verify understanding before consent or care explanations.",
  "Speaking louder does not overcome a language barrier.",
  "Proceeding without understanding compromises informed participation."
 ],
 "rev-y4-priorities": [
  "Recognize acute breathing difficulty as potentially life-threatening and activate urgent help while assessing within competence.",
  "Routine tasks must not delay emergency response.",
  "Waiting until another shift risks deterioration."
 ],
 "rev-y4-placement": [
  "Keep personal educational notes anonymized and avoid identifiable clinical records or images.",
  "Names and record numbers identify patients.",
  "Chart photographs may reveal sensitive information."
 ],
 "rev-y4-reflection": [
  "Use feedback to identify a specific improvement, plan supervised practice and request further feedback.",
  "Repeating without reviewing feedback may reinforce mistakes.",
  "Patient identifiers are unnecessary and compromise privacy."
 ],
 "rev-y4-stroke": [
  "Symptom onset or last known well helps the stroke team assess time-sensitive treatment options; obtain it without delaying help.",
  "Meal time is not a substitute for symptom onset.",
  "Routine observation timing does not establish the onset."
 ],
 "rev-y4-hypoglycemia": [
  "Sweating, tremor and confusion can reflect hypoglycemia; check glucose and follow the appropriate urgency and swallowing-safety protocol.",
  "A stable scar does not suggest acute low glucose.",
  "An unchanged alertness level is not the new warning sign requested."
 ],
 "rev-y4-allergicemergency": [
  "Intramuscular epinephrine is first-line treatment for anaphylaxis under an appropriate authorized emergency protocol.",
  "An oral antibiotic does not reverse anaphylaxis.",
  "Routine pain medicine does not treat airway or circulatory compromise."
 ],
 "rev-y4-seizure": [
  "Protect the person from injury, time the seizure, monitor breathing and obtain help when indicated; never put objects into the mouth.",
  "Calling for help may be necessary, especially for prolonged or first seizures.",
  "Moving nearby hazards helps prevent injury."
 ],
 "rev-y4-deterioration": [
  "Family observations may reveal deterioration before abnormal measurements; assess the current condition and escalate concerns.",
  "A previous normal observation cannot rule out new deterioration.",
  "Scheduled review may be too late for a significant change."
 ],
 "rev-y4-studyplan": [
  "Agree on realistic goals that match competence, learning needs and available supervision.",
  "Unfamiliar tasks should not be attempted alone.",
  "Goals guide and evaluate learning."
 ],
 "rev-y4-escalationpractice": [
  "Provide clear location, urgent concern, findings and requested response through the escalation pathway.",
  "A perfect report is not required before seeking urgent help.",
  "Keeping concerns private prevents the team from responding."
 ],
 "rev-y4-skillcheck": [
  "Safe skill practice integrates identification, consent, infection prevention, competence and the relevant procedure checks.",
  "Technical steps alone do not address patient safety.",
  "Checklist completion does not replace required supervision."
 ],
 "rev-y4-emergencycall": [
  "Give the exact location and immediate concern first; additional details follow without delaying the emergency response.",
  "Location helps responders reach the patient and should be communicated promptly.",
  "The immediate problem guides the response and is essential."
 ],
 "rev-y4-examquestions": [
  "Read the full stem and identify the specific task before comparing options against clinical evidence.",
  "Answer length does not establish accuracy.",
  "Skipping the stem loses necessary context."
 ],
 "rev-y4-clinicalnotes": [
  "The individualized current care plan specifies needs, goals, interventions and tasks; clarify ambiguity before acting.",
  "The plan does not authorize independent treatment changes.",
  "Care plans differ between patients."
 ],
 "rev-grad-documentation": [
  "Document the patient's own report with time and relevant observations, assessment and actions; distinguish facts from interpretations.",
  "A subjective estimate does not accurately represent the patient's report.",
  "An accusation is judgmental and unsupported."
 ],
 "rev-grad-handover": [
  "Identify the pending task, urgency, required action and named receiving clinician; confirm ownership.",
  "A statement about workload does not transfer responsibility.",
  "A task is not complete simply because the next nurse arrives."
 ],
 "rev-grad-falls": [
  "Obtain help and assess for injury under the post-fall protocol before unnecessary movement unless immediate danger requires it.",
  "Absence of reported pain does not exclude injury.",
  "Waiting without assessment can miss harm."
 ],
 "rev-grad-team": [
  "Seek authorized support or reassignment before working beyond competence.",
  "Attempting the task alone risks harm.",
  "Pretending completion creates missed care and false documentation."
 ],
 "rev-grad-medrecon": [
  "Discrepancies require authorized review to determine whether a medication change was intentional and safe.",
  "Restarting everything may duplicate treatment or cause adverse effects.",
  "Removing all discrepancies may interrupt essential medicines."
 ],
 "rev-grad-orientation": [
  "Locate emergency equipment and establish how to summon help, use local procedures and obtain support.",
  "Emergency arrangements can differ between wards.",
  "Previous staff names do not identify current response procedures."
 ],
 "rev-grad-workload": [
  "Escalate unsafe workload, agree priorities and obtain assistance; document actual care and delays.",
  "Hiding missed care prevents corrective action.",
  "Silence allows safety risks to continue."
 ],
 "rev-grad-speakingup": [
  "Continue escalation through authorized channels when a significant risk remains; use urgent help when immediate danger exists.",
  "Seniority does not remove the need to address unresolved safety risks.",
  "Outside discussion does not activate the clinical safety process."
 ],
 "rev-grad-incident": [
  "After ensuring immediate safety, document clinical facts and follow the incident reporting policy; preserve relevant records.",
  "Deleting records compromises integrity and investigation.",
  "Blame is not a substitute for factual reporting."
 ],
 "rev-grad-startshift": [
  "Address urgent symptoms using the appropriate assessment and escalation process before nonurgent organization.",
  "Completing routine tasks may delay treatment.",
  "Paperwork must not delay emergency assessment."
 ],
 "rev-grad-endshift": [
  "Transfer unfinished care, unresolved concerns and time-sensitive actions explicitly to the receiving team.",
  "Completed tasks alone omit outstanding risks.",
  "Fatigue does not remove the duty to hand over care safely."
 ],
 "rev-grad-feedbacknew": [
  "Choose a specific achievable improvement, practice safely and seek follow-up feedback.",
  "Supervision supports competence development.",
  "Ignoring specific feedback misses an opportunity to improve."
 ]
};
for(const item of [...scenarios,...anatomyReview,...clinicalReview,...specialtyReview,...readinessReview,...newNurseReview]){const entry=revisionAndCaseReview[item.id];if(!entry)continue;const [idea,...wrong]=entry;const [,options,correct,explanation]=item.question;let index=0;item.keyIdea=idea;item.rationales=options.map((_,i)=>i===correct?explanation:wrong[index++]);}
function questionBankForStage(id){return questionBank.filter(q=>lessonsForStage(id).some(l=>l.id===q.lesson));}
if(typeof module!=='undefined') module.exports={sources,groups,lessons,scenarios,stages,stageFor,lessonsForStage,subjectsForStage,scenariosForStage,anatomyReview,clinicalReview,specialtyReview,readinessReview,newNurseReview,questionBank,questionBankForStage};
