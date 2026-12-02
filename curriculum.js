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
  }
};

if (typeof module !== 'undefined') module.exports = curriculum;
