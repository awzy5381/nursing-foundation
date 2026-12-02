'use strict';

// Each translation contains structure, mechanism, clinical application and exam review.
const curriculum = {
  heart: {
    references: [["OpenStax · Cardiac cycle", "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle"]],
    en: [
      'Trace a drop of blood from the body through the venae cavae, right atrium, tricuspid valve, right ventricle and pulmonary valve to the lungs. It returns through the pulmonary veins to the left atrium, crosses the mitral valve and leaves the left ventricle through the aortic valve. The thicker left ventricular wall generates the pressure needed to supply the systemic circulation.',
      'Valves open and close as pressure changes across them. During ventricular filling, the atrioventricular valves open. As the ventricles contract, these valves close, and the pulmonary and aortic valves open once ventricular pressure exceeds pressure in the respective arteries. Cardiac output equals heart rate multiplied by stroke volume, the amount ejected per beat.',
      'During a supervised assessment, compare pulse rate and rhythm with blood pressure, alertness, skin temperature and recent trends. Following surgery, a patient with a rising pulse, cool skin and new dizziness needs prompt review even if their last blood pressure was within their usual range. Report the sequence of changes and the associated symptoms.',
      'Arteries carry blood away from the heart and veins return it. Pulmonary arteries carry relatively deoxygenated blood. Pulmonary veins carry oxygenated blood. A rapid pulse alone does not establish that cardiac output has increased, because stroke volume can fall.'
    ],
    ar: [
      'تتبّع قطرة دم من الجسم عبر الوريدين الأجوفين إلى الأذين الأيمن، ثم عبر الصمام ثلاثي الشرفات والبطين الأيمن والصمام الرئوي إلى الرئتين. تعود عبر الأوردة الرئوية إلى الأذين الأيسر، وتعبر الصمام التاجي وتغادر البطين الأيسر عبر الصمام الأبهري. يولّد جدار البطين الأيسر الأكثر سماكة الضغط اللازم لتروية الدورة الدموية الجهازية.',
      'تفتح الصمامات وتغلق تبعًا لاختلاف الضغط على جانبيها. تفتح الصمامات الأذينية البطينية أثناء امتلاء البطينين وتغلق عند بدء انقباضهما. يفتح الصمامان الرئوي والأبهري عندما يتجاوز ضغط كل بطين ضغط الشريان المقابل. يساوي النتاج القلبي معدل ضربات القلب مضروبًا في حجم الضربة، أي كمية الدم المقذوفة في كل ضربة.',
      'أثناء التقييم تحت الإشراف، قارن معدل النبض وانتظامه بضغط الدم واليقظة وحرارة الجلد واتجاه القياسات الأخيرة. بعد الجراحة، يحتاج المريض الذي يتسارع نبضه ويبرد جلده ويشكو من دوار جديد إلى تقييم سريع حتى لو كان آخر قياس للضغط ضمن نطاقه المعتاد. أبلغ عن ترتيب التغيرات والأعراض المصاحبة.',
      'تنقل الشرايين الدم بعيدًا عن القلب وتعيده الأوردة إليه. تحمل الشرايين الرئوية دمًا أقل أكسجة، وتحمل الأوردة الرئوية دمًا مؤكسجًا. لا تكفي سرعة النبض وحدها لإثبات ارتفاع النتاج القلبي، إذ قد ينخفض حجم الضربة.'
    ]
  },
  lungs: {
    references: [["OpenStax · Mechanics of breathing", "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing"]],
    en: [
      'Air passes through the upper airway, trachea, bronchi and bronchioles before reaching the alveoli. During quiet inspiration the diaphragm contracts and moves down, increasing chest volume so air flows in. Quiet expiration usually occurs as the diaphragm relaxes and the lungs recoil. Surfactant reduces surface tension and helps keep alveoli open.',
      'Ventilation moves air to and from alveoli. Perfusion brings blood through nearby capillaries. Oxygen and carbon dioxide diffuse across the alveolar-capillary barrier down their partial-pressure gradients. Fluid in alveoli can impair oxygen uptake. If blood flow to a ventilated region decreases, the air reaching that region cannot exchange gas efficiently.',
      'Observe respiratory rate, depth, effort, ability to speak and alertness. Report new drowsiness or visibly increased effort promptly. Pulse oximetry estimates hemoglobin oxygen saturation. It provides no direct measurement of carbon dioxide, so a reassuring reading cannot rule out hypoventilation, especially when supplemental oxygen is being given.',
      'Ventilation, perfusion and diffusion are separate processes. A patient can have impaired ventilation despite an acceptable oxygen saturation. Interpret the reading alongside symptoms, recent changes and the oxygen delivery device.'
    ],
    ar: [
      'يمر الهواء عبر الطرق الهوائية العلوية والرغامى والشعب والقصيبات حتى يصل إلى الحويصلات الهوائية. أثناء الشهيق الهادئ ينقبض الحجاب الحاجز ويهبط، فيزداد حجم الصدر ويدخل الهواء. يحدث الزفير الهادئ عادةً مع ارتخاء الحجاب الحاجز وارتداد الرئتين المرن. تقلل المادة الخافضة للتوتر السطحي من التوتر السطحي وتساعد على إبقاء الحويصلات مفتوحة.',
      'تنقل التهوية الهواء إلى الحويصلات ومنها. وتوصل التروية الدم إلى الشعيرات المجاورة. ينتشر الأكسجين وثاني أكسيد الكربون عبر الحاجز السنخي الشعيري تبعًا لفروق الضغط الجزئي. وقد يعيق السائل داخل الحويصلات انتقال الأكسجين. وإذا قل تدفق الدم إلى منطقة جيدة التهوية، تقل كفاءة تبادل الغازات فيها.',
      'راقب معدل التنفس وعمقه والجهد التنفسي والقدرة على الكلام واليقظة. أبلغ سريعًا عن نعاس جديد أو زيادة واضحة في جهد التنفس. يقدّر مقياس التأكسج النبضي تشبع الهيموغلوبين بالأكسجين ولا يقيس ثاني أكسيد الكربون مباشرةً. لذلك لا تستبعد القراءة المطمئنة نقص التهوية، خصوصًا عند إعطاء أكسجين إضافي.',
      'التهوية والتروية والانتشار عمليات مختلفة. قد تضعف تهوية المريض رغم تشبع أكسجين مقبول. فسّر القراءة إلى جانب الأعراض والتغيرات الأخيرة وجهاز توصيل الأكسجين.'
    ]
  },
  kidneys: {
    en: [
      'Each nephron includes a glomerulus that filters water and small solutes from blood and a tubule that modifies the filtrate. The glomerular barrier generally retains blood cells and most large proteins. Tubules return useful solutes and water to circulation by reabsorption and move selected substances into the filtrate by secretion.',
      'The loop of Henle helps create the concentration gradient needed to conserve water. Antidiuretic hormone increases water reabsorption in the collecting ducts when the body needs to retain water. Kidneys also help control acid–base balance, release renin and erythropoietin, and activate vitamin D. Urine leaves each kidney by a ureter and is stored in the bladder.',
      'During a supervised fluid balance review, reconcile measured intake and output and compare urine volume with previous readings. New low urine output can accompany reduced blood flow to the kidneys, urinary obstruction or kidney injury. If a catheter is present, check for obvious external tubing kinks as permitted and report the trend. Fluid treatment requires assessment and the appropriate order.',
      'Filtration moves material out of blood into the nephron. Reabsorption returns material to blood. Secretion moves material into the tubule. A patient can develop kidney injury while still producing urine.'
    ],
    ar: [
      'تضم كل وحدة كلوية (Nephron) كبيبة ترشح الماء والمواد الذائبة الصغيرة من الدم ونبيبًا يعدّل الرشاحة. يحتجز حاجز الترشيح عادة خلايا الدم ومعظم البروتينات الكبيرة. تعيد النبيبات الماء والمواد المفيدة إلى الدورة الدموية بعملية إعادة الامتصاص، وتنقل مواد معينة إلى الرشاحة بالإفراز النبيبي.',
      'تسهم عروة هنلي في تكوين تدرج التركيز اللازم للمحافظة على الماء. يزيد الهرمون المضاد لإدرار البول إعادة امتصاص الماء في القنوات الجامعة عندما يحتاج الجسم إلى الاحتفاظ به. وتساعد الكليتان على ضبط التوازن الحمضي القاعدي وتفرزان الرينين والإريثروبويتين وتنشطان فيتامين د. يغادر البول كل كلية عبر الحالب ويُخزّن في المثانة.',
      'عند مراجعة توازن السوائل تحت الإشراف، طابق المدخول والمطروح المقاسين وقارن كمية البول بالقياسات السابقة. قد يرافق الانخفاض الجديد في كمية البول نقص تروية الكلية أو انسداد المسالك أو إصابة الكلى. إذا وُجدت قسطرة، فتحقق من الانثناء الظاهر في الأنبوب الخارجي ضمن صلاحياتك وأبلغ عن اتجاه التغير. يتطلب العلاج بالسوائل تقييمًا وأمرًا علاجيًا مناسبًا.',
      'ينقل الترشيح المواد من الدم إلى الوحدة الكلوية. تعيد إعادة الامتصاص المواد إلى الدم. وينقل الإفراز النبيبي المواد إلى النبيب. قد تحدث إصابة كلوية مع استمرار إنتاج البول.'
    ]
  },
  digestion: {
    references: [["NICE · Swallowing after stroke", "https://www.nice.org.uk/guidance/ng128/chapter/recommendations#assessment-of-swallowing"]],
    en: [
      'The mouth breaks food into smaller pieces and saliva starts starch digestion. Swallowing moves the bolus into the esophagus, where coordinated muscle contractions called peristalsis propel it to the stomach. Stomach acid helps activate pepsin, which begins protein digestion. The stomach mixes food into chyme and releases it gradually into the duodenum.',
      'In the duodenum, bicarbonate from the pancreas helps neutralize acidic chyme. Pancreatic enzymes digest carbohydrates, fats and proteins. Bile disperses fat into small droplets and supports absorption. Villi increase the intestinal surface area. Most water-soluble nutrients enter blood capillaries, while most absorbed long-chain fats enter lymphatic vessels first. The colon absorbs remaining water and electrolytes and compacts stool.',
      'A patient coughs and develops a wet voice when drinking after a stroke. Stop the oral intake in progress, alert the supervising nurse promptly and follow the local swallowing assessment pathway before further oral intake. Document the observed signs and what was being taken at the time.',
      'Peristalsis moves contents. Enzymes split nutrients into smaller molecules. Most nutrient absorption occurs in the small intestine. Bile aids fat digestion by dispersing fat droplets.'
    ],
    ar: [
      'يفتت الفم الطعام إلى قطع أصغر ويبدأ اللعاب هضم النشا. ينقل البلع اللقمة إلى المريء، حيث تدفعها تقلصات عضلية منسقة تُسمى الحركة الدودية نحو المعدة. يساعد حمض المعدة على تنشيط البيبسين الذي يبدأ هضم البروتين. تخلط المعدة الطعام لتكوين الكيموس وتطلقه تدريجيًا إلى الاثني عشر.',
      'في الاثني عشر تساعد بيكربونات البنكرياس على معادلة حموضة الكيموس. تهضم إنزيمات البنكرياس الكربوهيدرات والدهون والبروتينات. توزّع الصفراء الدهون إلى قطرات صغيرة وتسهّل امتصاصها. تزيد الزغابات مساحة سطح الأمعاء. تمر معظم المغذيات القابلة للذوبان في الماء إلى الشعيرات الدموية، بينما تمر معظم الدهون طويلة السلسلة الممتصة إلى الأوعية اللمفية أولًا. يمتص القولون ما تبقى من الماء والشوارد ويسهم في تكوين البراز.',
      'يسعل مريض بعد السكتة الدماغية ويصبح صوته رطبًا عند شرب السوائل. أوقف التناول الفموي الجاري وأبلغ الممرض المشرف بسرعة واتبع مسار تقييم البلع في المنشأة قبل استئناف التناول الفموي. وثّق العلامات التي لاحظتها وما كان المريض يتناوله وقت ظهورها.',
      'تحرّك الحركة الدودية المحتويات. وتفكك الإنزيمات المغذيات إلى جزيئات أصغر. يحدث معظم امتصاص المغذيات في الأمعاء الدقيقة. تسهّل الصفراء هضم الدهون بتوزيعها إلى قطرات.'
    ]
  },
  blood: {
    references: [["OpenStax · Hemostasis", "https://openstax.org/books/anatomy-and-physiology-2e/pages/18-5-hemostasis"]],
    en: [
      'Blood contains plasma and formed elements. Plasma is the liquid that carries dissolved proteins, nutrients, electrolytes and wastes. Red cells carry oxygen mainly through hemoglobin. White cells support immune defense, with different roles for neutrophils, lymphocytes and other cell types. Platelets are cell fragments that help stop bleeding after vessel injury.',
      'In hemostasis, a damaged vessel constricts, platelets adhere and aggregate, and clotting reactions generate fibrin that stabilizes the plug. Plasma contains circulating clotting proteins. A complete blood count separately reports hemoglobin, white cell counts and platelets, so each finding answers a different question.',
      'When reviewing a CBC, compare the values with prior results and patient symptoms. A low platelet count with new mucosal bleeding warrants prompt reporting. Pallor and exertional dyspnea in a patient with falling hemoglobin also matter. Describe the findings and timing to the supervising nurse. A CBC can suggest a problem and further assessment establishes the cause.',
      'Hemoglobin concentration helps assess oxygen-carrying capacity. A patient with anemia can have a normal oxygen saturation because the percentage of available hemoglobin carrying oxygen can remain normal despite the lower total hemoglobin.'
    ],
    ar: [
      'يتألف الدم من البلازما والعناصر المُشكَّلة. البلازما هي السائل الذي ينقل البروتينات والمغذيات والشوارد والفضلات الذائبة. تنقل الكريات الحمراء الأكسجين أساسًا بواسطة الهيموغلوبين. تدعم الكريات البيضاء الدفاع المناعي، ولكل من العدلات والخلايا اللمفاوية والأنواع الأخرى أدوار مختلفة. الصفائح أجزاء خلوية تساعد على إيقاف النزف بعد أذية الأوعية.',
      'عند الإرقاء يتضيّق الوعاء المصاب، وتلتصق الصفائح وتتجمع، وتنتج تفاعلات التخثر الفيبرين الذي يثبّت السدادة. تحتوي البلازما على بروتينات التخثر. يبلغ تعداد الدم الكامل (CBC) عن تركيز الهيموغلوبين وتعداد الكريات البيضاء والصفائح كلًّا على حدة، ولكل نتيجة دلالة مختلفة.',
      'عند مراجعة تعداد الدم، قارن القيم بالنتائج السابقة وبأعراض المريض. أبلغ سريعًا إذا ترافق انخفاض الصفائح مع نزف مخاطي جديد. كما أن الشحوب وضيق النفس مع الجهد مهمان لدى مريض يتناقص لديه الهيموغلوبين. صف للممرض المشرف العلامات وتوقيتها. قد يشير تعداد الدم إلى مشكلة، ويتطلّب تحديد السبب تقييمًا إضافيًا.',
      'يساعد تركيز الهيموغلوبين على تقدير قدرة الدم على حمل الأكسجين. قد يكون تشبع الأكسجين طبيعيًا في فقر الدم لأن نسبة الهيموغلوبين المتاح المرتبط بالأكسجين قد تبقى طبيعية رغم انخفاض كميته الكلية.'
    ]
  },
  homeostasis: {
    en: [
      'Homeostasis is the regulation of internal conditions within ranges that support normal cell function. A receptor senses a change, an integrating center coordinates the response, and an effector acts. In temperature regulation, the hypothalamus integrates signals from temperature sensors. When the body is too warm, sweating and increased blood flow to the skin help release heat.',
      'Negative feedback opposes the original change and is a common form of regulation. In positive feedback, the response amplifies the stimulus until an end event occurs. During labor, cervical stretching promotes oxytocin release, increasing contractions and further stretching until delivery ends the cycle. Compensation can temporarily preserve an observed measurement while the underlying problem persists.',
      'After repeated vomiting, a patient has a rising pulse and dizziness on standing. Compare the trend with recorded intake, losses, urine output and alertness. Support safe positioning and report changes to the supervising nurse. Several observations together are more informative than a single reading.',
      'Identify the stimulus, sensor, integrating center, effector and result. In negative feedback the response reduces the original disturbance. Interpret trends because compensatory mechanisms have limits.'
    ],
    ar: [
      'الاستتباب (Homeostasis) هو تنظيم الظروف الداخلية ضمن نطاقات تدعم وظيفة الخلايا الطبيعية. يستشعر المستقبل التغير، وينسّق مركز التكامل الاستجابة، وينفّذ العضو المستجيب الإجراء. في تنظيم الحرارة، يدمج الوطاء الإشارات الواردة من مستقبلات الحرارة. وعند ارتفاع حرارة الجسم يساعد التعرق وزيادة تدفق الدم إلى الجلد على التخلص من الحرارة.',
      'تعاكس التغذية الراجعة السلبية التغير الأصلي وهي نمط شائع من التنظيم. في التغذية الراجعة الإيجابية، تزيد الاستجابة من شدة المنبّه حتى يقع حدث ينهي الدورة. أثناء المخاض يحفّز تمدد عنق الرحم إفراز الأوكسيتوسين، فتزداد التقلصات والتمدد حتى تنتهي الدورة بالولادة. قد يحافظ التعويض على قياس معين مؤقتًا مع استمرار المشكلة الأساسية.',
      'بعد القيء المتكرر، يتسارع نبض المريض ويشعر بالدوار عند الوقوف. قارن اتجاه التغير بمدخول السوائل وفقدانها وكمية البول ودرجة اليقظة. ساعد المريض على اتخاذ وضع آمن وأبلغ الممرض المشرف بالتغيرات. تقدم الملاحظات مجتمعة معلومات أكثر من قراءة منفردة.',
      'حدّد المنبّه والمستقبل ومركز التكامل والعضو المستجيب والنتيجة. تقلل الاستجابة في التغذية الراجعة السلبية من الاضطراب الأصلي. فسّر اتجاه القياسات لأن لآليات التعويض حدودًا.'
    ]
  },
  skin: {
    en: [
      'The epidermis contains layers of keratinocytes that form a physical barrier and limit water loss. The dermis contains connective tissue, vessels, nerves, hair follicles and glands. Subcutaneous tissue helps insulate the body and cushions underlying structures. Sweat evaporation and changes in skin blood flow help regulate temperature.',
      'Sustained pressure can compress tissue and impair blood flow, especially over bony prominences. Shear deforms tissues when skin and underlying structures move in different directions. Prolonged moisture weakens the outer barrier. Sensory loss or reduced mobility may prevent a patient from noticing discomfort and shifting position.',
      'During supervised skin assessment, compare skin color with the surrounding area and the patient’s usual appearance. Also assess warmth, firmness and discomfort. In darkly pigmented skin, pressure-related changes may be difficult to see. Report persistent discoloration or other changes over a pressure area and relieve pressure according to the care plan.',
      'The epidermis is the main surface barrier. The dermis supports sensation and temperature regulation. Assess temperature, texture and pain as well as color when looking for pressure-related damage.'
    ],
    ar: [
      'تضم البشرة طبقات من الخلايا الكيراتينية التي تشكل حاجزًا ماديًا وتحدّ من فقد الماء. وتحتوي الأدمة على نسيج ضام وأوعية وأعصاب وجريبات الشعر والغدد. يعزل النسيج تحت الجلد الجسم حراريًا ويخفف الضغط عن البنى العميقة. يساعد تبخر العرق وتغيّر تدفق الدم في الجلد على تنظيم الحرارة.',
      'قد يضغط الضغط المستمر الأنسجة ويضعف تدفق الدم، خصوصًا فوق البروزات العظمية. تشوّه قوى القص الأنسجة عندما يتحرك الجلد والبنى تحته في اتجاهات مختلفة. وتضعف الرطوبة المطوّلة الحاجز الخارجي. قد يمنع فقد الإحساس أو قلة الحركة المريض من ملاحظة الانزعاج وتغيير وضعيته.',
      'أثناء فحص الجلد تحت الإشراف، قارن لون المنطقة بالمناطق المجاورة وبالمظهر المعتاد لجلد المريض. قيّم أيضًا الحرارة والقساوة والانزعاج. قد يصعب ملاحظة التغيرات الناتجة عن الضغط في الجلد الداكن. أبلغ عن تغير اللون المستمر أو أي تغير آخر فوق منطقة ضغط وخفّف الضغط وفق خطة الرعاية.',
      'البشرة هي الحاجز السطحي الأساسي. تسهم الأدمة في الإحساس وتنظيم الحرارة. قيّم الحرارة والملمس والألم إلى جانب اللون عند البحث عن أذية مرتبطة بالضغط.'
    ]
  },
  cells: {
    references: [["OpenStax · The cell membrane", "https://openstax.org/books/anatomy-and-physiology-2e/pages/3-1-the-cell-membrane"]],
    en: [
      'Cells use a selectively permeable membrane to maintain their internal environment. The nucleus stores most of the cell’s genetic information. Ribosomes assemble proteins and mitochondria generate much of the ATP used to power cellular functions. Specialized cells have shapes and structures suited to their jobs. For example, elongated muscle cells contain proteins that slide past each other during contraction.',
      'Small molecules can move down concentration gradients by diffusion. Osmosis describes the movement of water across a selectively permeable membrane. Active transport uses energy directly or indirectly to move substances against their gradients. The sodium–potassium pump uses ATP to help maintain higher potassium inside cells and higher sodium outside.',
      'Tissues combine specialized cells and supporting material. Four basic classes are epithelial, connective, muscle and nervous tissue. In a skin wound, epithelial continuity is disrupted and underlying connective tissue can be exposed. Describe the wound location and observable findings to the supervising nurse and follow the wound assessment plan.',
      'In order of increasing complexity, cells form tissues, tissues form organs and organs work in systems. Diffusion follows a gradient. Active transport can move a solute against its gradient.'
    ],
    ar: [
      'تحافظ الخلية على بيئتها الداخلية بواسطة غشاء انتقائي النفاذية. تخزن النواة معظم المعلومات الوراثية. وتصنع الريبوسومات البروتينات، فيما تنتج الميتوكوندريا كثيرًا من جزيئات ATP اللازمة لوظائف الخلية. تلائم أشكال الخلايا المتخصصة وبناها وظائفها. فمثلًا تحتوي الخلايا العضلية الطويلة على بروتينات تنزلق بعضها بمحاذاة بعض أثناء الانقباض.',
      'تنتقل جزيئات صغيرة بالانتشار مع تدرج التركيز. ويصف التناضح حركة الماء عبر غشاء انتقائي النفاذية. يستخدم النقل النشط الطاقة مباشرة أو غير مباشرة لنقل المواد عكس تدرجها. وتستخدم مضخة الصوديوم والبوتاسيوم ATP للمحافظة على تركيز بوتاسيوم أعلى داخل الخلية وصوديوم أعلى خارجها.',
      'تجمع الأنسجة خلايا متخصصة ومواد داعمة. وتشمل أنواعها الأساسية النسيج الظهاري والضام والعضلي والعصبي. يختل اتصال الظهارة عند حدوث جرح جلدي وقد ينكشف النسيج الضام تحتها. صف موضع الجرح والنتائج الملحوظة للممرض المشرف واتبع خطة تقييم الجرح.',
      'ترتيب البنى من الأبسط إلى الأعقد هو الخلايا ثم الأنسجة ثم الأعضاء ثم الأجهزة. يسير الانتشار مع التدرج. ويمكن للنقل النشط نقل مادة مذابة عكس تدرجها.'
    ]
  },
  brain: {
    references: [["NICE · Stroke recognition and initial management", "https://www.nice.org.uk/guidance/ng128/chapter/recommendations"]],
    en: [
      'The brain and spinal cord form the central nervous system. The cerebral hemispheres support conscious movement, sensation, language and cognition. The cerebellum coordinates movements and balance. The brainstem contributes to arousal and vital functions including breathing. The spinal cord carries information between the brain and body and participates in reflexes.',
      'Sensory neurons carry information toward the central nervous system. Motor neurons carry signals that can activate muscles. In most synapses, an electrical signal triggers chemical transmitter release and the transmitter acts on the receiving cell. The autonomic nervous system regulates functions such as heart rate and digestion.',
      'During supervised neurological observations, compare alertness, speech and movement on both sides with the recorded baseline. New facial weakness, arm weakness or speech difficulty warrants immediate escalation through the local stroke or emergency pathway. Record when the symptoms were noticed and the last time the patient was known to be at baseline, if available.',
      'The cerebellum coordinates movement. The brainstem supports arousal and breathing. Identify whether a signal is traveling toward or away from the central nervous system before calling it sensory or motor.'
    ],
    ar: [
      'يتألف الجهاز العصبي المركزي من الدماغ والحبل الشوكي. يدعم نصفا الكرة المخية الحركة الإرادية والإحساس واللغة والإدراك. وينسق المخيخ الحركات والتوازن. يسهم جذع الدماغ في اليقظة والوظائف الحيوية ومنها التنفس. ينقل الحبل الشوكي المعلومات بين الدماغ والجسم ويشارك في المنعكسات.',
      'تنقل العصبونات الحسية المعلومات نحو الجهاز العصبي المركزي. وتنقل العصبونات الحركية إشارات يمكن أن تنشّط العضلات. في معظم المشابك، تحفّز الإشارة الكهربائية إفراز ناقل كيميائي يؤثر في الخلية المستقبلة. وينظّم الجهاز العصبي الذاتي وظائف مثل معدل القلب والهضم.',
      'أثناء التقييم العصبي تحت الإشراف، قارن اليقظة والكلام والحركة على الجانبين بالحالة الأساسية الموثقة. يستدعي الضعف الجديد في الوجه أو الذراع أو صعوبة الكلام تصعيدًا فوريًا عبر مسار السكتة الدماغية أو الطوارئ في المنشأة. سجّل وقت ملاحظة الأعراض وآخر وقت عُرف فيه أن المريض كان في حالته المعتادة إذا توفرت المعلومة.',
      'ينسق المخيخ الحركة. ويدعم جذع الدماغ اليقظة والتنفس. حدّد ما إذا كانت الإشارة تتحرك نحو الجهاز العصبي المركزي أو بعيدًا عنه قبل تصنيفها حسية أو حركية.'
    ]
  },
  muscles: {
    en: [
      'Bones support the body, protect organs and store minerals. The marrow in certain bones produces blood cells. Dense cortical bone provides rigidity and trabecular bone distributes load through an internal network. Bone is continually remodeled as osteoclasts remove bone and osteoblasts form it.',
      'Skeletal muscles attach to bones through tendons. When a motor neuron activates a muscle fiber, calcium allows actin and myosin to interact. ATP supports repeated cycles that generate tension. Because muscles pull, opposing groups commonly produce opposite actions. At the elbow, the biceps contributes to flexion while the triceps extends the joint.',
      'Before assisting a patient to stand, check their planned level of assistance, prescribed weight-bearing status, pain and ability to follow instructions. After a limb injury, new numbness, increasing pain or declining movement requires prompt reporting. Record changes relative to the earlier assessment and follow the local escalation pathway.',
      'Tendons connect muscle to bone. Ligaments connect bones to one another. Bone remodeling involves both breakdown and formation. A muscle can generate tension during an isometric contraction without producing visible joint movement.'
    ],
    ar: [
      'تدعم العظام الجسم وتحمي الأعضاء وتخزن المعادن. وينتج نخاع بعض العظام خلايا الدم. يعطي العظم القشري الكثيف الصلابة، فيما يوزّع العظم التربيقي الحمل عبر شبكة داخلية. ويعاد تشكيل العظم باستمرار إذ تزيل ناقضات العظم أجزاء منه وتبني بانيات العظم نسيجًا جديدًا.',
      'تتصل العضلات الهيكلية بالعظام عبر الأوتار. عندما ينشّط عصبون حركي ليفة عضلية، يسمح الكالسيوم بتفاعل الأكتين والميوسين. ويدعم ATP دورات متكررة تولّد التوتر العضلي. تسحب العضلات العظم، لذلك تُحدث المجموعات المتقابلة عادةً حركات متعاكسة. عند المرفق، تسهم العضلة ذات الرأسين في الثني بينما تبسطه العضلة ثلاثية الرؤوس.',
      'قبل مساعدة المريض على الوقوف، راجع مستوى المساعدة المحدد وتعليمات تحميل الوزن والألم وقدرته على اتباع التعليمات. بعد إصابة أحد الأطراف، أبلغ بسرعة عن خدر جديد أو ألم متزايد أو تراجع القدرة على الحركة. وثّق التغير مقارنة بالتقييم السابق واتبع مسار التصعيد المحلي.',
      'تربط الأوتار العضلات بالعظام. وتربط الأربطة العظام ببعضها. تتضمن إعادة تشكيل العظم تفكيك النسيج وتكوينه. وقد تولّد العضلة توترًا أثناء انقباض ثابت الطول دون حركة مفصلية ظاهرة.'
    ]
  },
  joints: {
    en: [
      'Joints are places where bones meet. Fibrous joints generally permit little movement, cartilaginous joints may allow limited movement, and synovial joints allow a broad range depending on their shape. The knee moves mainly like a hinge, while the hip has a ball-and-socket structure that permits movement in several planes.',
      'In a synovial joint, articular cartilage covers the opposing bone surfaces and lowers friction. A capsule encloses the joint, and its synovial lining produces lubricating fluid. Ligaments limit excessive motion. Muscles crossing the joint move and stabilize it. When a joint is inflamed or swollen, pain and restricted motion can make daily activities difficult.',
      'During supervised mobility assessment, observe active movement within the patient’s limits and compare sides when appropriate. Ask how the symptoms affect activities such as dressing or walking. Avoid forcing movement through pain. A newly hot, swollen joint with fever or systemic illness requires prompt clinical assessment.',
      'Active range of motion is movement produced by the patient. Passive range is movement produced by an external force. Cartilage reduces friction, and ligaments support alignment and help limit excessive movement.'
    ],
    ar: [
      'المفاصل مواضع التقاء العظام. تسمح المفاصل الليفية عادةً بحركة قليلة، وقد تسمح المفاصل الغضروفية بحركة محدودة، وتختلف حركة المفاصل الزليلية وفق شكلها. تتحرك الركبة أساسًا كمفصل رَزّي، بينما يسمح شكل مفصل الورك الكروي الحُقّي بالحركة في عدة مستويات.',
      'يغطي الغضروف المفصلي الأسطح العظمية المتقابلة في المفصل الزليلي ويقلل الاحتكاك. تحيط محفظة بالمفصل وتُنتج بطانتها الزليلية سائلًا مزلّقًا. تحدّ الأربطة من الحركة الزائدة. وتحرك العضلات العابرة للمفصل أجزاءه وتثبّتها. عند التهاب المفصل أو تورمه، قد يصعّب الألم وتقيّد الحركة أداء أنشطة الحياة اليومية.',
      'أثناء تقييم الحركة تحت الإشراف، راقب الحركة النشطة ضمن قدرة المريض وقارن الجانبين عند الاقتضاء. اسأل عن أثر الأعراض في ارتداء الملابس أو المشي. تجنب إجبار المريض على الاستمرار في الحركة المؤلمة. يحتاج المفصل الذي أصبح ساخنًا ومتورمًا حديثًا مع حمى أو اعتلال عام إلى تقييم سريع.',
      'مدى الحركة النشط هو الحركة التي يُحدثها المريض. أما الحركة السلبية فتنتج عن قوة خارجية. يقلل الغضروف الاحتكاك، وتحافظ الأربطة على محاذاة المفصل وتحدّ من الحركة الزائدة.'
    ]
  },
  liver: {
    en: [
      'The liver receives blood from the hepatic artery and the portal vein. The portal vein delivers blood from the intestines so the liver can process absorbed nutrients. Hepatocytes store glucose as glycogen, make albumin and many clotting proteins, and chemically modify many medicines and other substances.',
      'Bilirubin forms during breakdown of heme. The liver processes it and excretes it into bile. Bile is produced in the liver, can be stored in the gallbladder and enters the intestine to support fat absorption. When bile flow is impaired, bilirubin can accumulate and stool may become pale. Several different processes can cause jaundice.',
      'A patient reports new dark urine and pale stools and has yellowing of the whites of the eyes. Ask when the changes began and report them to the supervising nurse. Add relevant observations such as new abdominal pain, fever or altered alertness, which can increase urgency. Review medication exposure with the team.',
      'The liver makes bile and the gallbladder stores it. The portal vein brings blood from digestive organs. Bilirubin handling, protein synthesis and drug metabolism represent different liver functions.'
    ],
    ar: [
      'يستقبل الكبد الدم من الشريان الكبدي والوريد البابي. ينقل الوريد البابي الدم من الأمعاء ليعالج الكبد المغذيات الممتصة. تخزن الخلايا الكبدية الغلوكوز على هيئة غليكوجين، وتصنع الألبومين وكثيرًا من بروتينات التخثر، وتعدّل كيميائيًا كثيرًا من الأدوية والمواد الأخرى.',
      'يتشكل البيليروبين خلال تفكك الهيم. يعالجه الكبد ويطرحه في الصفراء. تُنتج الصفراء في الكبد ويمكن تخزينها في المرارة، ثم تصل إلى الأمعاء لتساعد على امتصاص الدهون. وعند تعطل تدفق الصفراء قد يتراكم البيليروبين ويصبح البراز فاتحًا. لليرقان أسباب متعددة.',
      'يذكر المريض تغير لون البول إلى الداكن وظهور براز فاتح، ويبدو بياض عينيه مصفرًا. اسأل عن بداية التغيرات وأبلغ الممرض المشرف. أضف الملاحظات المرتبطة مثل ألم البطن الجديد أو الحمى أو تغير اليقظة، فقد تزيد من درجة الاستعجال. راجع التعرض للأدوية مع الفريق.',
      'يصنع الكبد الصفراء وتخزّنها المرارة. ينقل الوريد البابي الدم من أعضاء الهضم. وتعد معالجة البيليروبين وتصنيع البروتين واستقلاب الأدوية وظائف كبدية متمايزة.'
    ]
  },
  endocrine: {
    en: [
      'Endocrine glands release hormones into blood. A hormone acts on cells with receptors that recognize it. Thyroid hormones influence energy use. The adrenal cortex produces cortisol and aldosterone. Pancreatic islet cells release insulin and glucagon, which help maintain blood glucose within a working range.',
      'After a meal, insulin promotes glucose uptake into muscle and fat and supports storage of glucose as glycogen. Between meals, glucagon supports glucose release from the liver. In another feedback loop, the pituitary releases thyroid-stimulating hormone. Thyroid hormones feed back to the hypothalamus and pituitary to adjust the signal.',
      'If a patient receiving glucose-lowering medication develops sweating, shakiness or confusion, tell the supervising nurse promptly. Check bedside glucose when authorized and follow the local hypoglycemia pathway. Note recent meals and the timing of medications because these details help the team interpret the episode.',
      'Feedback links glands and target organs. Insulin helps lower blood glucose, while glucagon helps raise it. Distinguish a hormone made by the pituitary from the hormone produced by the gland that receives its signal.'
    ],
    ar: [
      'تطلق الغدد الصماء الهرمونات في الدم. ويؤثر الهرمون في الخلايا التي تحمل مستقبلات تتعرف عليه. تؤثر هرمونات الدرق في استخدام الطاقة. وتنتج قشرة الكظر الكورتيزول والألدوستيرون. وتفرز خلايا جزر البنكرياس الإنسولين والغلوكاغون اللذين يسهمان في الحفاظ على غلوكوز الدم ضمن نطاق ملائم.',
      'بعد الوجبة، يعزّز الإنسولين دخول الغلوكوز إلى العضلات والنسيج الدهني وتخزينه على هيئة غليكوجين. وبين الوجبات يعزّز الغلوكاغون إطلاق الغلوكوز من الكبد. وفي حلقة تنظيم أخرى تفرز النخامى الهرمون المنبه للدرقية. وتؤثر هرمونات الدرق بدورها في الوطاء والنخامى لتعديل الإشارة.',
      'إذا ظهر تعرّق أو رجفة أو ارتباك لدى مريض يتلقى أدوية خافضة للغلوكوز، فأبلغ الممرض المشرف سريعًا. قِس الغلوكوز بجانب السرير عندما تكون مخولًا، واتبع مسار نقص سكر الدم في المنشأة. دوّن الوجبات الأخيرة وتوقيت الأدوية لأنهما يساعدان الفريق في تفسير النوبة.',
      'تربط التغذية الراجعة الغدد بالأعضاء المستهدفة. يساعد الإنسولين على خفض غلوكوز الدم ويساعد الغلوكاغون على رفعه. ميّز الهرمون الذي تفرزه النخامى عن الهرمون الذي تنتجه الغدة المستقبلة لإشارتها.'
    ]
  },
  immunity: {
    references: [["OpenStax · Adaptive immunity", "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-chapter-review"]],
    en: [
      'The skin and mucous membranes provide an initial barrier. The innate immune response acts rapidly and includes inflammatory signals, phagocytic cells and complement. Local inflammation can produce warmth, redness, swelling and pain. These signs can occur after infection or tissue injury.',
      'Adaptive immunity targets specific antigens. B cells can develop into antibody-producing plasma cells. T cells help direct immune responses or destroy certain infected cells. Some B and T cells persist as memory cells. Vaccination prepares immune memory and can improve the response to future exposure.',
      'During wound assessment, note changes relative to the patient’s baseline. An expanding area of warmth and swelling, worsening pain or new systemic symptoms deserves prompt reporting. Record what you observed and when. Follow standard precautions during care even when the patient has no known infection.',
      'Innate defenses respond quickly. Adaptive responses target specific antigens and can generate memory. Inflammation is a response to a stimulus and the clinical context helps determine its cause.'
    ],
    ar: [
      'يشكل الجلد والأغشية المخاطية حاجزًا أوليًا. تعمل المناعة الفطرية بسرعة وتشمل الإشارات الالتهابية والخلايا البلعمية والمتممة. وقد يظهر الالتهاب الموضعي على هيئة سخونة واحمرار وتورم وألم. يمكن أن تظهر هذه العلامات بعد العدوى أو أذية الأنسجة.',
      'تستهدف المناعة التكيفية مستضدات محددة. يمكن أن تتحول الخلايا البائية إلى خلايا بلازمية تنتج الأجسام المضادة. تساعد الخلايا التائية على توجيه الاستجابة المناعية أو القضاء على بعض الخلايا المصابة. ويستمر بعض الخلايا البائية والتائية على هيئة خلايا ذاكرة. يهيّئ التطعيم الذاكرة المناعية وقد يحسّن الاستجابة عند التعرض لاحقًا.',
      'أثناء تقييم الجرح، لاحظ التغيرات مقارنة بالحالة الأساسية. أبلغ سريعًا عن اتساع منطقة السخونة والتورم أو تزايد الألم أو ظهور أعراض عامة جديدة. وثّق ما لاحظته ووقت ظهوره. اتبع الاحتياطات القياسية أثناء الرعاية حتى مع عدم وجود عدوى معروفة.',
      'تستجيب الدفاعات الفطرية بسرعة. وتستهدف المناعة التكيفية مستضدات محددة وقد تكوّن ذاكرة. الالتهاب استجابة لمنبّه ويساعد السياق السريري على تحديد سببه.'
    ]
  },
  hand: {
    en: [
      "Hand hygiene is required before touching a patient, before an aseptic task, after contact with blood or body fluids, after touching the patient and after touching the immediate patient environment. Clean your hands when moving from a contaminated body site to a clean site on the same patient and after removing gloves. Plan where each moment occurs before starting a procedure.",
      "Alcohol-based hand rub is preferred in most clinical situations when hands are visibly clean. Apply the product to dry hands and rub every surface, including thumbs, fingertips and between fingers, until dry. Use soap and water for visibly dirty hands, after using the restroom and when required by facility or outbreak policy. Wet the hands, apply soap, scrub all surfaces, rinse and dry.",
      "You remove a used dressing and are about to open a fresh dressing pack. Discard the used gloves, clean your hands and prepare the clean field before putting on the gloves required for the next step. Replacing the gloves alone leaves contamination on the hands and risks carrying it to the clean supply area.",
      "OSCE check: identify the hand hygiene moment, select the correct method, cover all hand surfaces, allow hands to dry and re-clean them if you touch a contaminated surface before the procedure."
    ],
    ar: [
      "تجب نظافة اليدين قبل لمس المريض، وقبل إجراء يتطلب منع التلوث، وبعد التعرض للدم أو سوائل الجسم، وبعد لمس المريض وبعد لمس محيطه المباشر. نظّف يديك عند الانتقال من موضع ملوّث إلى موضع نظيف لدى المريض نفسه وبعد خلع القفازات. حدّد متى ستحتاج إلى تنظيف يديك قبل بدء الإجراء.",
      "يُفضّل المطهّر الكحولي لليدين في معظم الحالات السريرية عندما لا يظهر اتّساخ على اليدين. ضعه على يدين جافتين وافرك جميع الأسطح، بما فيها الإبهامان وأطراف الأصابع وما بينها، حتى تجف اليدان. استخدم الماء والصابون عند وجود اتّساخ ظاهر وبعد استعمال دورة المياه وعندما تقتضي سياسة المنشأة أو إجراءات التفشي ذلك. بلّل يديك وضع الصابون وافرك جميع الأسطح ثم اشطفهما وجففهما.",
      "أزلت ضمادًا مستخدمًا وتستعد لفتح عبوة ضماد جديد. تخلّص من القفازات المستخدمة، ونظّف يديك، وجهّز الحقل النظيف قبل ارتداء القفازات المطلوبة للخطوة التالية. قد ينتقل التلوث من اليدين إلى المستلزمات النظيفة إذا اقتصر الإجراء على تبديل القفازات.",
      "في محطة الاختبار السريري العملي (OSCE)، حدّد لحظة تنظيف اليدين واختر الطريقة المناسبة وغطِّ جميع أسطح اليدين واتركهما تجفان وأعد تنظيفهما إذا لمست سطحًا ملوّثًا قبل الإجراء."
    ]
  },
  ppe: {
    en: [
      "Standard precautions apply to all patients. Before care, assess whether the task could expose hands, clothing, eyes, nose or mouth to blood, body fluids, mucous membranes or non-intact skin. Choose gloves, gown and face or eye protection to match the anticipated exposure and your facility’s procedure. The same assessment applies when infection is unsuspected.",
      "Standard precautions also include hand hygiene, respiratory hygiene, safe injection and sharps handling, appropriate cleaning or reprocessing of reusable equipment and handling used linen carefully. Transmission-based precautions may add specific measures for known or suspected infections. An isolation sign changes what equipment and room procedures are needed.",
      "A patient needs wound irrigation and splashing is possible. Plan eye and face protection and cover clothing and hands as required. Arrange supplies first, perform hand hygiene, put on protection and remove it using the facility’s sequence and designated area. Report a splash exposure promptly and follow the exposure pathway.",
      "Practical check: explain the anticipated exposure, select protection for the exposed body sites, identify where to remove it safely and perform hand hygiene after removal."
    ],
    ar: [
      "تُطبّق الاحتياطات القياسية على جميع المرضى. قبل الرعاية، قيّم احتمال تعرّض اليدين أو الملابس أو العينين أو الأنف أو الفم للدم أو سوائل الجسم أو الأغشية المخاطية أو الجلد المتضرر. اختر القفازات والرداء وواقي الوجه أو العينين بحسب التعرض المتوقع وإجراءات المنشأة. يُجرى هذا التقييم حتى عند غياب الاشتباه بالعدوى.",
      "تشمل الاحتياطات القياسية أيضًا نظافة اليدين وآداب التنفس والحقن الآمن والتعامل الآمن مع الأدوات الحادة وتنظيف المعدات القابلة لإعادة الاستخدام أو إعادة معالجتها والتعامل بحذر مع البياضات المستخدمة. وقد تُضاف احتياطات بحسب طريقة الانتقال عند ثبوت عدوى معينة أو الاشتباه بها. تحدد لافتة العزل المعدات والإجراءات المطلوبة للغرفة.",
      "يحتاج مريض إلى غسل جرح وقد يحدث تناثر. جهّز وسائل حماية العينين والوجه وغطِّ الملابس واليدين حسب المطلوب. رتّب المستلزمات أولًا ونظّف يديك وارتدِ الوقاية، ثم انزعها بالترتيب وفي المكان المحددين بالمنشأة. أبلغ فورًا عن التعرض للرذاذ واتبع مسار التعامل مع التعرض.",
      "في التقييم العملي، اشرح التعرض المتوقع واختر الوقاية للمناطق المعرضة وحدد مكان خلعها بأمان ونظّف يديك بعد الخلع."
    ]
  },
  identity: {
    en: [
      "Confirm identity at the point of care using two approved identifiers, such as full name and date of birth or medical record number. Ask a patient who can respond to state the identifiers and compare them with the wristband and the active order or specimen documentation. Room numbers and bed labels change and cannot establish identity.",
      "If the patient cannot respond, use the identity verification method specified by the institution and involve the supervising nurse. Procedures for newborns, unidentified patients and similar names may require extra safeguards. Confirm identity before medicines, specimens, treatments and procedures according to policy. Label a specimen in the patient’s presence as required.",
      "Two patients on the same ward have similar names. The label shows the expected name but a different date of birth. Stop the task, keep the patient and specimen or medicine separate, and reconcile the discrepancy with the supervising nurse. Resume only after completing verification.",
      "OSCE check: ask for both identifiers without prompting the answer, compare them to the relevant records, state what you would do if either differs and follow the local exception procedure if a wristband is missing."
    ],
    ar: [
      "تحقّق من هوية المريض في مكان تقديم الرعاية باستخدام معرّفين معتمدين، مثل الاسم الكامل مع تاريخ الميلاد أو رقم السجل الطبي. اطلب من المريض القادر على الإجابة ذكر المعرّفين وقارنهما بسوار المعصم والأمر العلاجي الساري أو وثائق العينة. يتغير رقم الغرفة والسرير ولا يثبت هوية المريض.",
      "إذا تعذرت إجابة المريض، فاستخدم طريقة التحقق المحددة في المنشأة وأشرك الممرض المشرف. قد تتطلب إجراءات حديثي الولادة ومجهولي الهوية وتشابه الأسماء ضمانات إضافية. تحقّق من الهوية قبل إعطاء الدواء أو أخذ العينة أو إجراء العلاج وفق السياسة. ألصق بطاقة العينة بحضور المريض حسب المتطلبات.",
      "لمريضين في القسم اسمان متشابهان. تُظهر البطاقة الاسم المتوقع لكن تاريخ الميلاد مختلف. أوقف المهمة وأبقِ العينة أو الدواء منفصلًا عن المريض حتى تسوّي التعارض مع الممرض المشرف. لا تستأنف العمل حتى يكتمل التحقق.",
      "في محطة الاختبار العملي، اطلب ذكر المعرّفين دون تلقين الإجابة وقارنهما بالسجلات المعنية واذكر ما ستفعله عند اختلاف أي منهما واتبع الإجراء المحلي عند غياب السوار."
    ]
  },
  vitals: {
    en: [
      "Vital signs describe a patient at a particular time and under particular conditions. Explain the assessment, allow a stable patient to rest for routine blood pressure measurement when appropriate, position the arm supported at heart level and choose a cuff that fits. Select the temperature method and device according to patient factors and local policy. Record the method when it affects interpretation.",
      "Measure pulse rate and rhythm and observe breathing rate, depth and effort. With pulse oximetry, note oxygen delivery, probe placement and signal quality. Movement and poor perfusion can interfere with readings. Check trends against baseline, consider recent exertion or treatment and repeat an unexpected value when safe while assessing the patient. Active distress warrants immediate escalation.",
      "A patient is newly drowsy and breathing with visible effort. Call for help according to the escalation pathway. Relay symptom onset, respiratory effort, oxygen device and measured trends. A single acceptable oxygen saturation cannot rule out impaired ventilation and should never delay escalation.",
      "OSCE check: explain consent, use the correct equipment and technique, document values with relevant context and indicate how you would communicate and escalate an abnormal trend."
    ],
    ar: [
      "تصف العلامات الحيوية حالة المريض في وقت وظروف محددة. اشرح التقييم وأتح للمريض المستقر الراحة قبل قياس الضغط الروتيني عند الاقتضاء. ادعم ذراعه عند مستوى القلب واختر كُمًّا بالحجم الملائم. اختر طريقة قياس الحرارة والجهاز بحسب حالة المريض وسياسة المنشأة. وثّق الطريقة عندما تؤثر في تفسير النتيجة.",
      "قِس معدل النبض وانتظامه وراقب معدل التنفس وعمقه وجهده. عند استخدام مقياس التأكسج، دوّن طريقة إعطاء الأكسجين وموضع المجس وجودة الإشارة. قد تؤثر الحركة وضعف التروية في القراءة. قارن الاتجاهات بالحالة المعتادة وضع في الحسبان الجهد أو العلاج الأخير وأعد القياس غير المتوقع إذا كان ذلك آمنًا أثناء تقييم المريض. تستلزم علامات الضائقة تصعيدًا فوريًا.",
      "ظهر على مريض نعاس حديث مع زيادة واضحة في جهد التنفس. اطلب المساعدة وفق مسار التصعيد. أبلغ عن وقت بدء الأعراض وجهد التنفس وجهاز الأكسجين واتجاه القياسات. لا تستبعد قراءة تشبع مقبولة ضعف التهوية ولا ينبغي أن تؤخر التصعيد.",
      "في محطة الاختبار العملي، اشرح كيفية الحصول على الموافقة واستخدم المعدات والطريقة المناسبتين ووثّق القياسات وسياقها وبيّن كيف ستبلغ عن اتجاه غير طبيعي وتصعّده."
    ]
  },
  pain: {
    en: [
      "Begin with the patient’s description. Ask when the pain started, what provokes or relieves it, how it feels, where it is and whether it moves, its intensity, and whether it is constant or intermittent. A consistent scale can help track intensity while questions about sleep, breathing, walking or eating show its functional impact.",
      "Use a scale suitable for the patient’s language, age, communication and cognition. For someone unable to self-report, use the approved behavioral tool and seek information about baseline behavior. Consider guarding, facial expression and activity changes. Assess associated symptoms and avoid using a score alone to determine urgency.",
      "A patient reports incisional pain that prevents deep breathing after surgery. Assess its onset and severity, examine for associated signs within your role and notify the supervising nurse. After the authorized intervention, reassess pain and the ability to breathe deeply at the appropriate interval. If an opioid was used, check sedation and respiration according to policy.",
      "Record the pain location, context, scale and functional effect. New chest pain, pain with breathing difficulty, or severe unexpected pain with deterioration requires urgent escalation."
    ],
    ar: [
      "ابدأ بوصف المريض للألم. اسأل عن وقت بدايته وما يثيره أو يخففه وطبيعته وموضعه وانتشاره وشدته وهل هو مستمر أم متقطع. يساعد استخدام مقياس ثابت على تتبع الشدة، وتوضح الأسئلة عن النوم والتنفس والمشي والأكل أثر الألم الوظيفي.",
      "استخدم مقياسًا ملائمًا للغة المريض وعمره وقدرته على التواصل والإدراك. إذا عجز عن وصف ألمه، فاستخدم أداة سلوكية معتمدة واستفسر عن سلوكه المعتاد. انتبه إلى حماية المنطقة المؤلمة وتعبيرات الوجه وتغيّر النشاط. قيّم الأعراض المصاحبة ولا تعتمد على الدرجة وحدها لتحديد الاستعجال.",
      "يمنع ألم الشق الجراحي مريضًا من التنفس بعمق بعد العملية. قيّم بدايته وشدته وتحرَّ العلامات المصاحبة ضمن دورك وأبلغ الممرض المشرف. بعد التدخل المصرح به، أعد تقييم الألم والقدرة على التنفس العميق في الوقت المناسب. وإذا استُخدم دواء أفيوني، فراقب التهدئة والتنفس حسب السياسة.",
      "وثّق موضع الألم وسياقه والمقياس وأثره الوظيفي. يستلزم ألم الصدر الجديد أو الألم المصحوب بصعوبة التنفس أو الألم الشديد غير المتوقع مع تدهور الحالة تصعيدًا عاجلًا."
    ]
  },
  mobility: {
    en: [
      "Before a transfer, check the care plan for authorized weight bearing, required assistance and devices. Explain the move and ask for consent. Assess alertness, strength, sitting balance, pain and dizziness as appropriate. Check that the route is clear, footwear is suitable, brakes are engaged when indicated and lines or drains can move safely.",
      "Choose a transfer method and equipment with the supervising nurse. A patient who cannot safely bear weight or follow instructions may need a lift and trained staff. With an approved assisted transfer, give short cues and allow time between posture changes. Avoid pulling on arms, tubing or under the armpits. Stop if the plan no longer matches the patient’s ability.",
      "A normally mobile patient becomes pale and dizzy when sitting at the bed edge. Pause, prevent a fall, call for help and assist them into a safe position with supervision. Report the timing, symptoms and relevant observations. Reassess before attempting another transfer and document the actual assistance needed.",
      "OSCE check: verify the mobility plan, obtain consent, prepare equipment and staff, manage lines, reassess tolerance and leave the call bell accessible at the destination."
    ],
    ar: [
      "قبل نقل المريض، راجع خطة الرعاية لمعرفة تعليمات تحميل الوزن والمساعدة والأجهزة المطلوبة. اشرح طريقة النقل واطلب الموافقة. قيّم اليقظة والقوة والتوازن أثناء الجلوس والألم والدوار عند الاقتضاء. تأكد من خلو المسار وملاءمة الحذاء وتثبيت المكابح عند الحاجة وإمكانية تحريك الأنابيب والمصارف بأمان.",
      "اختر طريقة النقل ومعداته مع الممرض المشرف. قد يحتاج المريض الذي لا يستطيع تحمل وزنه أو اتباع التعليمات بأمان إلى رافعة وطاقم مدرّب. أثناء النقل بالمساعدة المعتمدة، أعطِ توجيهات قصيرة وأتح وقتًا بين تغييرات الوضعية. تجنّب الشد من الذراعين أو الأنابيب أو تحت الإبطين. توقّف إذا لم تعد الطريقة ملائمة لقدرة المريض.",
      "أصبح مريض يتحرك عادةً شاحبًا وشعر بالدوار عند الجلوس على حافة السرير. أوقف النقل وامنع السقوط واطلب المساعدة وساعده على اتخاذ وضع آمن تحت الإشراف. أبلغ عن توقيت الأعراض والملاحظات المرتبطة. أعد التقييم قبل محاولة النقل مرة أخرى ووثّق مقدار المساعدة الفعلية.",
      "في محطة الاختبار العملي، تحقّق من خطة الحركة واطلب الموافقة وجهّز المعدات والطاقم وأمّن الأنابيب وأعد تقييم تحمّل المريض وضع زر النداء في متناول يده بعد النقل."
    ]
  },
  consent: {
    en: [
      "Consent is an informed and voluntary decision about a specific activity. Explain what you are proposing in plain language, why it is needed, what the patient can expect and how they can ask questions or stop. Ask permission before touching or exposing the patient. Use an approved interpreter when needed and check understanding without pressuring the patient.",
      "The process depends on the procedure, the patient’s ability to decide, and applicable requirements. Confirm concerns about capacity with the supervising nurse and follow institutional and local rules about decision-makers and urgent care. Student participation is another choice the patient can make. Protect dignity by minimizing exposure and giving the patient control over ordinary preferences.",
      "A patient who agreed to student-assisted bathing now asks you to stop. Pause, cover the patient, ask what support they prefer and inform your supervisor so that care can be planned. Document clinically relevant facts and how the decision was handled.",
      "In an OSCE, introduce yourself as a student, state the purpose, ask permission, confirm the patient can stop, and respond appropriately to hesitation or refusal."
    ],
    ar: [
      "الموافقة قرار طوعي ومستنير يتعلق بإجراء محدد. اشرح بلغة واضحة ما تقترحه ولماذا يلزم وما يمكن أن يتوقعه المريض وكيف يسأل أو يطلب التوقف. اطلب الإذن قبل اللمس أو كشف الجسم. استعِن بمترجم معتمد عند الحاجة وتحقّق من الفهم دون ضغط.",
      "يعتمد الإجراء على نوع الرعاية وقدرة المريض على اتخاذ القرار والمتطلبات السارية. ناقش الشكوك حول القدرة على اتخاذ القرار مع الممرض المشرف واتبع قواعد المنشأة والقواعد المحلية بشأن المخوّلين باتخاذ القرار والرعاية العاجلة. مشاركة الطالب خيار آخر يحق للمريض قبوله أو رفضه. صُن كرامته بتقليل كشف جسمه وتمكينه من اختيار ما يفضله في الرعاية المعتادة.",
      "وافق مريض على المساعدة في الاستحمام بواسطة طالب ثم طلب منك التوقف. توقّف وغطِّ المريض واسأله عن الدعم الذي يفضّله وأبلغ المشرف لتخطيط الرعاية. وثّق الوقائع ذات الصلة سريريًا وكيف تعاملت مع القرار.",
      "في الاختبار العملي، عرّف بنفسك بصفتك طالبًا ووضّح الهدف واطلب الإذن وأكّد حق المريض في إيقاف الإجراء واستجب للتردد أو الرفض."
    ]
  },
  sharps: {
    en: [
      "Plan disposal before handling a sharp. Verify that an approved puncture-resistant sharps container is close enough to use immediately and is below the marked fill line. Use the safety feature of the device as trained. Dispose of the used sharp promptly at the point of use, keeping hands away from the tip. Replace or report a full container through the designated process.",
      "Avoid routine recapping, bending, breaking or removing used needles. Sharps can cause injury during transfer as well as during the procedure, so keep control of the work area and warn colleagues who may reach into it. Handle an unexpected discarded sharp using the approved process and ask for assistance rather than reaching into bedding or waste by hand.",
      "A used needle is still on a tray after the procedure. Prevent others from reaching into the area and alert the supervising nurse. Follow the safe disposal procedure. If someone is injured, begin immediate first aid and report the exposure without delay for urgent assessment.",
      "OSCE check: locate the container before beginning, show where hands should be positioned, activate the safety mechanism as trained and dispose of the device without recapping."
    ],
    ar: [
      "خطّط للتخلّص من الأداة الحادة قبل التعامل معها. تأكد من وجود حاوية معتمدة مقاومة للثقب على مقربة تكفي لاستخدامها فورًا وأن التعبئة دون الحد المحدد. استخدم آلية الأمان وفق تدريبك. تخلّص من الأداة فورًا في موضع الاستخدام وأبعد اليدين عن الطرف الحاد. استبدل الحاوية الممتلئة أو أبلغ عنها حسب الإجراء المعتمد.",
      "تجنّب إعادة تغطية الإبر أو ثنيها أو كسرها أو نزعها ضمن الممارسة المعتادة. قد تنتج الإصابة أثناء نقل الأداة كما قد تنتج أثناء الإجراء، لذا حافظ على ضبط منطقة العمل ونبّه من قد يمد يده إليها. اتبع طريقة المنشأة عند العثور على أداة حادة مهملة واطلب المساعدة وتجنّب تحسّس الفراش أو النفايات بيدك.",
      "بقيت إبرة مستخدمة على الصينية بعد الإجراء. امنع الآخرين من مد أيديهم إلى المنطقة وأبلغ الممرض المشرف. اتبع طريقة التخلّص الآمن. إذا أُصيب أحد، فابدأ الإسعاف الأولي فورًا وأبلغ عن التعرض دون تأخير للتقييم العاجل.",
      "في محطة الاختبار العملي، حدّد موضع الحاوية مسبقًا وأظهر وضعية اليدين الآمنة وفعّل آلية الأمان حسب التدريب وتخلّص من الأداة دون إعادة تغطية الإبرة."
    ]
  },
  isolation: {
    en: [
      "Transmission-based precautions supplement standard precautions. Contact precautions address spread by direct touch or contaminated surroundings. Droplet precautions address close-range exposure to respiratory droplets. Airborne precautions require measures to control inhalation exposure, including the designated room and respiratory protection appropriate to the infection and facility policy.",
      "Read the complete sign and check the current order before entering. Ask which equipment must stay in the room and where to put on and remove protection. Never substitute a surgical mask when the policy requires a fit-tested respirator. Limit transport to necessary care and coordinate it in advance with the receiving team.",
      "A patient on airborne precautions needs imaging. Tell your supervising nurse and confirm the receiving department is prepared. Follow the facility’s instructions on patient source control, route and transport staff protection. Explain these steps to the patient and preserve normal communication and access to needed care.",
      "Practical check: state the precaution category, identify required equipment and room controls, clarify removal and hand hygiene steps, and describe how to organize necessary transport."
    ],
    ar: [
      "تُضاف احتياطات طريقة الانتقال إلى الاحتياطات القياسية. تستهدف احتياطات التلامس الانتقال باللمس المباشر أو بالأسطح الملوثة. وتستهدف احتياطات الرذاذ التعرض القريب للقطيرات التنفسية. تتطلب احتياطات الانتقال عبر الهواء إجراءات تحد من التعرض بالاستنشاق، ومنها الغرفة المخصصة وحماية الجهاز التنفسي التي تلائم العدوى وسياسة المنشأة.",
      "اقرأ اللافتة كاملة وتحقق من الأمر الحالي قبل الدخول. اسأل عن المعدات التي ينبغي إبقاؤها في الغرفة وعن موضع ارتداء الوقاية وخلعها. لا تستخدم الكمامة الجراحية بدلًا من القناع التنفسي الواقي عندما يشترط الإجراء قناعًا خضع لاختبار الملاءمة. احصر النقل بما تتطلبه الرعاية ونسّقه مسبقًا مع القسم المستقبِل.",
      "يحتاج مريض يخضع لاحتياطات الانتقال عبر الهواء إلى تصوير. أبلغ الممرض المشرف وتأكد من استعداد قسم التصوير. اتبع تعليمات المنشأة بشأن الحد من انتشار العدوى من المريض ومسار النقل ووقاية فريقه. اشرح الخطوات للمريض وحافظ على التواصل المعتاد وإتاحة الرعاية اللازمة.",
      "في التقييم العملي، اذكر فئة الاحتياطات وحدد المعدات المطلوبة وضوابط الغرفة ووضّح خطوات خلع الوقاية ونظافة اليدين وكيفية تنظيم النقل الضروري."
    ]
  },
  privacy: {
    en: [
      "Collect and access patient information only for assigned duties. Verify the recipient before sharing clinical information and use approved documentation and communication systems. Discuss care in settings where conversations are protected. Lock the screen or sign out when leaving a workstation and keep printed material in the designated secure location.",
      "A name is only one identifier. A photo, voice recording, unusual diagnosis or combination of details can reveal identity even without the name. Use training cases supplied through approved channels for assignments. Handling consent and disclosure depends on local law and institutional policy, so bring uncertainty to your supervising nurse or privacy team.",
      "Someone identifying themselves as a relative asks for results in a hallway. Protect the conversation, check the approved process for identity and authority, and refer the request to the appropriate team member. If information is sent to the wrong person, report it promptly through the privacy incident pathway.",
      "An exam may ask whether a convenient method is appropriate. Evaluate authorization, minimum necessary information, setting, identity verification and security of the communication channel."
    ],
    ar: [
      "اجمع معلومات المريض واطّلع عليها في حدود مهامك. تحقّق من هوية المستلِم قبل مشاركة المعلومات السريرية واستخدم أنظمة التوثيق والتواصل المعتمدة. ناقش الرعاية في أماكن تصون خصوصية الحديث. اقفل الشاشة أو سجّل الخروج عند مغادرة محطة العمل واحفظ الأوراق في المكان الآمن المخصص.",
      "الاسم أحد المعرّفات فقط. فقد تكشف صورة أو تسجيل صوتي أو تشخيص غير معتاد أو مجموعة تفاصيل عن الهوية حتى دون الاسم. استخدم في الواجبات حالات تدريبية متاحة عبر القنوات المعتمدة. تتوقف الموافقة والإفصاح على النظام المحلي وسياسة المنشأة. ناقش أي شك مع الممرض المشرف أو فريق الخصوصية.",
      "طلب شخص يعرّف نفسه بأنه قريب للمريض نتائج الفحوص في الممر. احمِ خصوصية الحديث وتحقّق من إجراءات إثبات الهوية والصلاحية وأحل الطلب للعضو المختص. إذا أُرسلت معلومات إلى شخص غير مقصود، فأبلغ فورًا عبر مسار حوادث الخصوصية.",
      "قد يسأل الاختبار عن ملاءمة وسيلة سهلة للاستخدام. قيّم الصلاحية والحد الأدنى اللازم من المعلومات ومكان الحديث والتحقق من الهوية وأمان قناة التواصل."
    ]
  },
  exposure: {
    en: [
      "A needlestick, a cut with a contaminated sharp, or a splash to the eye, mouth or broken skin can require urgent assessment. Stop the task safely. Wash cuts and exposed skin with soap and water. Flush the nose, mouth or skin splash with water as appropriate, and irrigate eyes with clean water, saline or sterile eyewash.",
      "Notify the supervisor and occupational health or the emergency service specified in the exposure policy immediately. Report the type and time of exposure, site of injury, device and available source information through the authorized process. Assessment may cover hepatitis B vaccination and immunity, baseline tests and whether time-sensitive prevention is indicated. The treating service arranges follow-up.",
      "During placement a patient’s blood splashes into your eye. Begin irrigation promptly, alert the supervising nurse and go to the designated service. Do not wait for the patient’s results or the shift to end before seeking evaluation. Complete required reporting without storing identifiable information on a personal device.",
      "Remember first aid, immediate reporting, urgent risk assessment and follow-up. The exposure service makes testing and treatment decisions under local policy."
    ],
    ar: [
      "قد يتطلب الوخز بإبرة أو الجرح بأداة حادة ملوثة أو تناثر سائل في العين أو الفم أو على جلد متضرر تقييمًا عاجلًا. أوقف المهمة بأمان. اغسل الجروح والجلد المتعرض بالماء والصابون. اشطف الأنف أو الفم أو موضع الرذاذ الجلدي بالماء حسب الحالة واغسل العين بماء نظيف أو محلول ملحي أو مستحضر معقم لغسل العين.",
      "أبلغ المشرف والصحة المهنية أو خدمة الطوارئ المحددة في سياسة التعرض فورًا. أبلغ عن نوع التعرض ووقته وموضع الإصابة والأداة والمعلومات المتاحة عن المصدر عبر الإجراء المصرح به. قد يشمل التقييم لقاح التهاب الكبد ب والمناعة والفحوص الأساسية والحاجة إلى وقاية مرتبطة بالوقت. تنسّق الجهة المعالجة المتابعة.",
      "تناثر دم المريض في عينك أثناء التدريب. ابدأ غسل العين بسرعة وأبلغ الممرض المشرف وتوجّه إلى الجهة المحددة. لا تنتظر نتائج المريض أو انتهاء المناوبة قبل طلب التقييم. أكمل البلاغ المطلوب دون حفظ بيانات تكشف الهوية على جهاز شخصي.",
      "تذكّر الإسعاف الأولي والإبلاغ الفوري وتقييم الخطر العاجل والمتابعة. تتولى جهة التعامل مع التعرض قرارات الفحص والعلاج وفق السياسة المحلية."
    ]
  },
  pressure: {
    en: [
      "Pressure injury risk increases when a patient cannot reposition, has reduced sensation or poor perfusion, or is exposed to moisture and shear. Medical devices can create pressure even away from bony prominences. Review risk on admission and when mobility or condition changes. Use the facility’s approved risk tool with clinical judgment and skin assessment.",
      "Check at-risk skin for persistent discoloration, unusual warmth or coolness, firmness, swelling and pain. Color changes may be harder to see on darkly pigmented skin. Follow the individualized turning and offloading plan, minimize dragging during movement, manage moisture and check beneath devices when safe. A support surface complements repositioning. Avoid massaging vulnerable pressure areas.",
      "A bedbound patient has new heel pain and a persistently discolored patch. Relieve pressure as directed, report the findings promptly and check the plan for heel offloading and reassessment. Document location, skin appearance, symptoms, actions and the patient’s response.",
      "Practical check: assess risk and skin, explain the repositioning plan, use equipment to reduce shear and document findings and follow-up."
    ],
    ar: [
      "يزداد خطر إصابة الضغط عندما لا يستطيع المريض تغيير وضعيته أو يقل إحساسه أو ترويته أو يتعرض للرطوبة وقوى القص. قد تسبب الأجهزة الطبية ضغطًا حتى بعيدًا عن البروزات العظمية. راجع الخطر عند الدخول وعند تغيّر الحركة أو الحالة. استخدم أداة المنشأة المعتمدة إلى جانب الحكم السريري وفحص الجلد.",
      "افحص الجلد المعرض للخطر بحثًا عن تغير لون مستمر أو سخونة أو برودة غير معتادة أو قساوة أو تورم أو ألم. قد تصعب رؤية التغيرات اللونية في الجلد الداكن. اتبع خطة تغيير الوضعية وتخفيف الضغط المخصصة للمريض وقلّل سحبه أثناء التحريك واضبط الرطوبة وافحص الجلد تحت الأجهزة عندما يكون ذلك آمنًا. يكمل السطح الداعم تغيير الوضعية. تجنب تدليك المواضع المعرضة للضغط.",
      "ظهر ألم جديد في كعب مريض ملازم للسرير مع بقعة تغيّر لونها باستمرار. خفف الضغط حسب التوجيهات وأبلغ سريعًا وراجع خطة رفع الضغط عن الكعب وإعادة التقييم. وثّق موضع الإصابة ومظهر الجلد والأعراض والإجراءات واستجابة المريض.",
      "في التقييم العملي، قيّم الخطر والجلد واشرح خطة تغيير الوضعية واستخدم معدات تخفف قوى القص ووثّق النتائج والمتابعة."
    ]
  },
  gloves: {
    en: [
      "Use gloves when contact with blood, body fluids, mucous membranes, broken skin or contaminated equipment is anticipated, or when transmission precautions require them. Choose the proper size and type. Sterile gloves are required for some procedures, and the procedure determines how critical parts and sites must be protected.",
      "Clean your hands before putting gloves on when indicated and after removing them. Change gloves between patients and when moving from dirty to clean work on the same patient. Remove damaged gloves, clean your hands and replace them. Keep used gloves away from shared screens, handles and clean supplies.",
      "After helping a patient with toileting, you need to adjust an oxygen device. Remove and discard the contaminated gloves and clean your hands before touching the clean device. Use a fresh pair only if the next task requires it.",
      "Practical check: justify glove use, show when to change gloves, remove them without contaminating your hands as far as possible and finish with hand hygiene."
    ],
    ar: [
      "استخدم القفازات عند توقع ملامسة الدم أو سوائل الجسم أو الأغشية المخاطية أو الجلد المتضرر أو المعدات الملوثة، أو عندما تقتضيها احتياطات الانتقال. اختر المقاس والنوع المناسبين. تتطلب بعض الإجراءات قفازات معقمة، ويحدد الإجراء كيفية حماية الأجزاء والمواضع الحرجة.",
      "نظّف يديك قبل ارتداء القفازات عند وجود داعٍ وبعد خلعها. بدّلها بين المرضى وعند الانتقال من عمل ملوّث إلى آخر نظيف لدى المريض نفسه. اخلع القفازات التالفة ونظّف يديك واستبدلها. أبعد القفازات المستخدمة عن الشاشات والمقابض المشتركة والمستلزمات النظيفة.",
      "بعد مساعدة مريض على استخدام المرحاض تحتاج إلى تعديل جهاز الأكسجين. اخلع القفازات الملوثة وتخلّص منها ونظّف يديك قبل لمس الجهاز النظيف. استخدم زوجًا جديدًا فقط إذا تطلبته المهمة التالية.",
      "في التقييم العملي، برّر استعمال القفازات وبيّن متى تبدّلها واخلعها مع تجنّب تلويث اليدين قدر الإمكان واختم بنظافتهما."
    ]
  },
  equipment: {
    en: [
      "Shared devices can transfer contamination between patients. Identify whether the device is intended for reuse and what cleaning or reprocessing it requires. A blood pressure cuff generally contacts intact skin, whereas equipment contacting mucous membranes or entering sterile tissue requires a different level of reprocessing. Follow the device and product instructions and the facility protocol.",
      "Remove visible soil and disinfect as directed. Keep surfaces wet for the required product contact time and allow the equipment to dry as instructed. Separate clean equipment from items awaiting reprocessing. If tubing, a cuff or a housing is damaged and cannot be properly cleaned, remove the device from use and report it.",
      "You take a shared pulse oximeter from a patient room and see residue on the clip. Set it aside for proper cleaning and disinfection. Use another ready device for the next patient. Investigate with your supervisor if the label or instructions are unclear.",
      "Practical check: identify the parts handled or touched by the patient, select an approved compatible product, meet the specified wet contact time and store the clean device separately."
    ],
    ar: [
      "قد تنقل الأجهزة المشتركة التلوث بين المرضى. تحقّق من قابلية الجهاز لإعادة الاستخدام وطريقة تنظيفه أو إعادة معالجته. يلامس كُمّ قياس الضغط عادة جلدًا سليمًا، بينما تتطلب المعدات التي تلامس الأغشية المخاطية أو تدخل نسيجًا معقمًا مستوى مختلفًا من إعادة المعالجة. اتبع تعليمات الجهاز والمستحضر وبروتوكول المنشأة.",
      "أزل الأوساخ الظاهرة وطهّر الجهاز حسب التوجيهات. أبقِ الأسطح مبللة طوال مدة التماس التي يشترطها المستحضر واترك المعدات تجف حسب الإرشادات. افصل الأجهزة النظيفة عن الأجهزة التي تنتظر إعادة المعالجة. إذا تضرر أنبوب أو كُم أو غلاف وتعذر تنظيفه جيدًا، فأخرج الجهاز من الخدمة وأبلغ عنه.",
      "أخرجت مقياس تأكسج مشتركًا من غرفة المريض ولاحظت بقايا على المشبك. اعزله للتنظيف والتطهير بطريقة صحيحة. استخدم جهازًا آخر جاهزًا للمريض التالي. تحقّق مع المشرف إذا كانت البطاقة أو التعليمات غير واضحة.",
      "في التقييم العملي، حدّد الأجزاء التي تلمسها الأيدي أو يلامسها المريض واختر مستحضرًا متوافقًا معتمدًا والتزم بمدة التماس الرطبة المحددة وخزّن الجهاز النظيف على حدة."
    ]
  },
  role: {
    en: [
      "Nursing work includes assessment, planning, care, patient education, documentation and evaluation. Gather observations and what the patient reports, compare them with baseline and communicate changes to the team. Reassess after an intervention to determine whether the agreed goal is being met. Include the patient’s priorities in routine decisions.",
      "A student works under an agreed level of supervision. Before accepting a task, clarify who is supervising, what you are authorized to do and what findings must be escalated. During handover, state the current problem, relevant background, recent observations and the action or review needed. Confirm who will take responsibility for follow-up.",
      "A patient who usually walks alone now needs help and seems less alert. Prevent a fall, stay with them as appropriate, alert the supervising nurse and report what changed and when. Arrange prompt assessment through the local escalation pathway and document the facts and actions within your role.",
      "Assignment, competence and authorization are separate questions. When patient status changes, assess what you can safely observe, escalate without delay and confirm the next action."
    ],
    ar: [
      "يشمل عمل التمريض التقييم والتخطيط والرعاية وتثقيف المريض والتوثيق وتقويم النتائج. اجمع الملاحظات وما يذكره المريض وقارنها بحالته المعتادة وانقل التغيرات للفريق. أعد تقييمه بعد التدخل لتحديد مدى تحقق الهدف المتفق عليه. أدرج أولويات المريض في قرارات الرعاية المعتادة.",
      "يعمل الطالب تحت مستوى إشراف متفق عليه. قبل قبول المهمة، حدّد المشرف وما يُسمح لك بفعله والنتائج التي يجب تصعيدها. أثناء التسليم، اذكر المشكلة الحالية والخلفية المهمة والملاحظات الأخيرة والإجراء أو المراجعة المطلوبة. تأكّد ممن سيتولى المتابعة.",
      "احتاج مريض يمشي عادة بمفرده إلى مساعدة وبدا أقل يقظة. امنع السقوط وابق معه حسب الحاجة وأبلغ الممرض المشرف بما تغيّر ووقت تغيّره. نسّق التقييم السريع عبر مسار التصعيد المحلي ووثّق الوقائع والإجراءات ضمن دورك.",
      "التكليف والكفاءة والصلاحية أمور منفصلة. عند تغيّر حالة المريض، قيّم ما تستطيع ملاحظته بأمان وصعّد دون تأخير وتأكّد من الإجراء التالي."
    ]
  }
};

if (typeof module !== 'undefined') module.exports = curriculum;
