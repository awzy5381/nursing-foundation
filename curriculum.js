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
  },
  oralcare: {
    en: [
      "Assess the mouth for discomfort, dryness, bleeding, broken teeth, sores and denture fit. Check the oral care and swallowing plans before gathering a soft toothbrush, toothpaste, a towel and any other approved equipment. Explain the care, obtain agreement and encourage the patient to brush independently when safe.",
      "Position the patient according to the care plan to reduce aspiration risk. Brush tooth surfaces and the gumline gently. Clean dentures separately and store them in a labeled container when removed. For patients unable to spit or manage secretions, use only the prescribed method and get trained assistance with suction if indicated. An order restricting oral intake does not remove the need for mouth care.",
      "A patient with dysphagia starts coughing during mouth care. Pause, help them remain in the recommended safe position and alert your supervisor. Document what happened, the method used and any findings that need follow-up.",
      "OSCE check: verify swallowing precautions, gather the correct equipment, protect the airway, clean teeth and dentures appropriately, and report new bleeding, pain or coughing."
    ],
    ar: [
      "افحص الفم بحثًا عن الألم والجفاف والنزف والأسنان المكسورة والقروح، وتحقق من ملاءمة طقم الأسنان. راجع خطتي العناية بالفم والبلع قبل جمع فرشاة ناعمة ومعجون ومنشفة وأي معدات معتمدة أخرى. اشرح الرعاية واطلب الموافقة وشجّع المريض على تنظيف أسنانه بنفسه متى كان ذلك آمنًا.",
      "ضع المريض وفق الخطة لتقليل خطر الاستنشاق الرئوي. نظّف أسطح الأسنان وخط اللثة برفق. نظّف طقم الأسنان منفصلًا واحفظه في وعاء يحمل بياناته عند نزعه. لمن لا يستطيع البصق أو التعامل مع الإفرازات، التزم بالطريقة المحددة واطلب مساعدة مدرّبة للشفط عند الحاجة. يستمر الاعتناء بالفم حتى عند تقييد التناول الفموي.",
      "بدأ مريض يعاني عسر البلع بالسعال أثناء تنظيف فمه. توقّف وساعده على البقاء في الوضعية الآمنة الموصى بها وأبلغ المشرف. وثّق ما حدث والطريقة المستخدمة والنتائج التي تتطلب المتابعة.",
      "في الاختبار العملي، تحقّق من احتياطات البلع وجهّز المعدات المناسبة واحمِ مجرى الهواء ونظّف الأسنان والطقم بالطريقة الملائمة وأبلغ عن النزف أو الألم أو السعال الجديد."
    ]
  },
  nutrition: {
    en: [
      "Before assisting with meals, match the tray to the patient and confirm diet, allergies, fluid consistency, swallowing instructions and any fasting order. Assess alertness and whether the patient can sit as recommended. Make food accessible and offer adaptive utensils or help opening packages so the patient can do what they are able to do.",
      "Follow the swallowing plan for posture, amount per mouthful, pace and supervision. Allow sufficient time to swallow. Check for food remaining in the mouth when indicated. Avoid changing textures or adding a straw unless consistent with the plan. Record the actual intake, assistance provided and any barriers such as pain, nausea, fatigue or difficulty handling utensils.",
      "A patient develops repeated coughing and a wet voice at lunch. Pause feeding, notify the supervising nurse promptly and follow the swallowing pathway before resuming. If the patient cannot breathe, speak or cough effectively, activate emergency help and follow the choking protocol within your training.",
      "Correct tray, prescribed texture, safe posture and a plan for emerging symptoms are essential checks before feeding."
    ],
    ar: [
      "قبل مساعدة المريض في الوجبة، طابق الصينية مع هويته وتحقق من الحمية والحساسيات وقوام السوائل وتعليمات البلع وأي أمر بالصيام. قيّم اليقظة والقدرة على الجلوس وفق الوضعية الموصى بها. قرّب الطعام وقدّم أدوات مساعدة أو افتح العبوات كي يشارك المريض بحسب قدرته.",
      "اتبع خطة البلع بشأن الوضعية وحجم اللقمة والوتيرة والإشراف. أتح وقتًا كافيًا للبلع. تحقق من بقايا الطعام داخل الفم عند الحاجة. تجنّب تغيير القوام أو إضافة مصاصة ما لم تتوافق مع الخطة. سجّل الكمية المتناولة بالفعل والمساعدة والعوائق مثل الألم والغثيان والإرهاق وصعوبة استخدام أدوات الطعام.",
      "بدأ المريض يسعل مرارًا وتغيّر صوته إلى صوت رطب أثناء الغداء. أوقف الإطعام وأبلغ المشرف بسرعة واتبع مسار تقييم البلع قبل الاستئناف. إذا عجز عن التنفس أو الكلام أو السعال بفعالية فاطلب المساعدة العاجلة واتبع بروتوكول الاختناق ضمن تدريبك.",
      "تحقّق قبل الإطعام من الصينية الصحيحة والقوام المحدد والوضعية الآمنة وكيفية التعامل مع أي أعراض جديدة."
    ]
  },
  hydration: {
    en: [
      "Review typical fluid intake and recent vomiting, diarrhea, fever or reduced access to drinks. Check the care plan for swallowing restrictions, fluid allowance and monitoring orders. Gather observations such as thirst, mouth dryness, dizziness, urine pattern, pulse and recent weight. Consider these findings together because each has other possible causes.",
      "Measure intake and output in consistent units and over a defined interval. Include infusions, tube feeds and other sources as required locally. Distinguish measured from estimated amounts. Daily weight trends can help assess fluid change when measured consistently. New edema, breathlessness or rapid weight gain can indicate fluid accumulation and needs review.",
      "A patient reports poor intake and dizziness on standing after repeated diarrhea. Support safe positioning, check permitted observations and report the loss history and urine trend. Check the fluid plan with the supervising nurse before offering extra drinks, especially when swallowing or fluid restrictions apply.",
      "Compare intake, output, weight and clinical observations. Escalate acute change promptly and follow the prescribed plan rather than inferring fluid needs from a single finding."
    ],
    ar: [
      "راجع مدخول السوائل المعتاد والقيء أو الإسهال أو الحمى أو صعوبة الوصول إلى المشروبات مؤخرًا. راجع قيود البلع وكمية السوائل المسموح بها وتعليمات المراقبة. اجمع ملاحظات عن العطش وجفاف الفم والدوار ونمط التبوّل والنبض والوزن الأخير. فسّرها مجتمعة لأن لكل منها أسبابًا أخرى محتملة.",
      "قِس المدخول والمطروح بوحدات ثابتة وخلال فترة محددة. أدرج التسريب والتغذية الأنبوبية وغيرها حسب المتطلبات المحلية. ميّز القياس الفعلي عن التقدير. يساعد اتجاه الوزن اليومي على تقييم تغير السوائل عند قياسه بطريقة ثابتة. وقد تدل الوذمة الجديدة أو ضيق النفس أو زيادة الوزن السريعة على تراكم السوائل وتحتاج إلى المراجعة.",
      "أفاد المريض بقلة الشرب والدوار عند الوقوف بعد إسهال متكرر. ساعده على اتخاذ وضعية آمنة وقِس الملاحظات المسموح بها وأبلغ عن مرات الفقد واتجاه كمية البول. راجع الخطة مع المشرف قبل تقديم سوائل إضافية خصوصًا عند وجود قيود على البلع أو السوائل.",
      "قارن المدخول والمطروح والوزن والملاحظات السريرية. صعّد التغير الحاد سريعًا واتبع الخطة الموصوفة عوضًا عن تحديد احتياج السوائل من نتيجة منفردة."
    ]
  },
  sleep: {
    en: [
      "Ask about usual sleep timing, naps, nighttime awakenings and what has changed since admission. Check for pain, breathlessness, toileting needs, worry, medication effects and environmental interruptions. Daytime fatigue, poor concentration and unusual sleepiness provide context and may call for broader assessment.",
      "Where clinically appropriate, cluster routine care and reduce light, noise and avoidable interruptions. Maintain ordered observations. Support familiar routines such as a bedtime wash, comfortable positioning or quiet reading. Make the call bell accessible and keep a safe route to the toilet. Reassess whether measures helped.",
      "A patient reports being awakened repeatedly by hallway light and needing to urinate. Adjust the environment within policy, help plan safe toileting and review the timing of care with your supervisor. New confusion or difficulty waking requires prompt assessment before attributing it to poor sleep.",
      "In an exam, identify the specific sleep barrier, choose an appropriate non-drug action and explain how to assess its effect."
    ],
    ar: [
      "اسأل عن أوقات النوم المعتادة والقيلولة والاستيقاظ ليلًا وما تغيّر منذ الدخول. تحرَّ الألم وضيق النفس والحاجة إلى التبول والقلق وتأثير الأدوية والمقاطعات البيئية. يوفر التعب نهارًا وضعف التركيز والنعاس غير المعتاد سياقًا وقد يستدعي تقييمًا أوسع.",
      "اجمع أعمال الرعاية الروتينية في أوقات متقاربة عندما تسمح الحالة، وقلّل الضوء والضوضاء والمقاطعات الممكن تجنبها. واصل المراقبة المطلوبة. ادعم الروتين المألوف مثل غسل الوجه قبل النوم والوضعية المريحة والقراءة الهادئة. ضع زر النداء في المتناول وأبقِ الطريق إلى المرحاض آمنًا. أعد تقييم أثر التدخل.",
      "أخبر المريض أن ضوء الممر والحاجة إلى التبوّل يوقظانه مرارًا. عدّل البيئة ضمن السياسة وخطّط لاستخدام المرحاض بأمان وراجع توقيت الرعاية مع المشرف. يتطلب الارتباك الجديد أو صعوبة الإيقاظ تقييمًا سريعًا قبل عزوهما إلى قلة النوم.",
      "في الاختبار، حدّد عائق النوم واختر تدخلًا مناسبًا غير دوائي واشرح كيف ستقيّم أثره."
    ]
  },
  hygiene: {
    en: [
      "Assess the patient’s preferences and ability to wash, groom and dress. Ask which tasks they wish to do independently. Review fatigue, pain, skin condition, falls risk, support needs and device restrictions. Gather supplies first and protect privacy, warmth and access to the call bell.",
      "During care work from cleaner to more soiled areas and change supplies as needed. Use hand hygiene and task-appropriate protection. Dry skin folds carefully and check for moisture damage, discoloration or pain. Respect the patient’s preferences for hair, shaving and washing, adapting the plan with them when clinical restrictions apply.",
      "A patient can wash their upper body but becomes fatigued standing at the sink. Offer a seated setup, allow rest and offer help with remaining areas after asking permission. Note skin findings, what the patient did independently and which support helped.",
      "Hygiene is an opportunity to assess skin and function while preserving independence and dignity. Match assistance to the patient’s current ability."
    ],
    ar: [
      "قيّم تفضيلات المريض وقدرته على الاغتسال والعناية بمظهره وارتداء الملابس. اسأله عن المهام التي يرغب في أدائها بنفسه. راجع الإرهاق والألم وحالة الجلد وخطر السقوط والحاجة للمساعدة وقيود الأجهزة. جهّز المستلزمات مسبقًا واحمِ الخصوصية والدفء وأتح زر النداء.",
      "انتقل من المناطق الأنظف إلى الأكثر اتساخًا وبدّل المستلزمات حسب الحاجة. نظّف اليدين واستخدم الوقاية الملائمة للمهمة. جفف ثنيات الجلد جيدًا وراقب علامات ضرر الرطوبة وتغيّر اللون أو الألم. احترم تفضيلات المريض للشعر والحلاقة والغسل وعدّل الخطة بمشاركته عند وجود قيود سريرية.",
      "يستطيع المريض غسل الجزء العلوي من جسمه لكنه يتعب عند الوقوف أمام المغسلة. وفّر مكانًا للجلوس وأتح الراحة واعرض المساعدة في المناطق المتبقية بعد الاستئذان. سجّل نتائج فحص الجلد وما استطاع إنجازه بنفسه والدعم الذي أفاده.",
      "تمثل العناية بالنظافة فرصة لتقييم الجلد والوظيفة مع حفظ الاستقلالية والكرامة. اجعل المساعدة ملائمة لقدرة المريض الحالية."
    ]
  },
  bedspace: {
    en: [
      "Check lighting, walking routes, equipment, bed height, brakes and call-bell access at the start of care and after rearranging the space. Keep personal items and prescribed mobility aids within easy reach. Manage cables and tubing so they do not pull on the patient or create trip hazards. Keep emergency access and exit routes clear.",
      "Base safety measures on the mobility and falls plan. Explain when and how to call for help, verify the patient can use the bell and account for hearing, vision or cognitive needs. Follow policy on rails and use the individualized plan because rails can create entrapment or climbing risks.",
      "After moving a patient into a chair, the call bell is behind the bed and IV tubing crosses their walking route. Arrange the tubing safely, move the call bell within reach and confirm an agreed plan for asking for help to stand.",
      "Before leaving, check safe position, brakes as applicable, a clear route, reachable essentials, and a working call bell."
    ],
    ar: [
      "افحص الإضاءة ومسار المشي والمعدات وارتفاع السرير والمكابح وإمكانية الوصول إلى زر النداء مع بدء الرعاية وبعد إعادة ترتيب المكان. ضع الأغراض الشخصية ووسائل الحركة الموصوفة في المتناول. رتّب الأسلاك والأنابيب لتجنّب شدّها على المريض أو التعثر بها. أبقِ طريق الطوارئ والمخرج خاليين.",
      "استند إلى خطة الحركة والوقاية من السقوط. اشرح متى وكيف يطلب المريض المساعدة وتأكد من قدرته على استخدام زر النداء وراعِ السمع والبصر والإدراك. اتبع سياسة حواجز السرير والخطة الفردية إذ قد تنطوي الحواجز على خطر الانحشار أو محاولة التسلق.",
      "بعد إجلاس المريض على كرسي، لاحظت أن زر النداء خلف السرير وأن أنبوب التسريب يقطع مسار المشي. رتّب الأنبوب بأمان وضع زر النداء في المتناول وأكّد طريقة طلب المساعدة على الوقوف.",
      "قبل المغادرة، تحقّق من الوضعية الآمنة والمكابح عند الاقتضاء وخلو المسار وإمكانية الوصول إلى الضروريات وعمل زر النداء."
    ]
  },
  anxiety: {
    en: [
      "Ask what the patient is experiencing and what they are worried about. Use a calm voice, short sentences and enough time to respond. Check for new pain, breathing difficulty, dizziness, confusion or an abrupt change in behavior. A patient can be anxious and have a concurrent physical problem.",
      "When observations suggest clinical deterioration, seek urgent assessment under the local pathway. With a stable patient, explain what happens next, offer simple choices, reduce environmental stimulation and ask whether they want a support person. If language is a barrier, arrange an approved interpreter. Reassess whether distress has decreased.",
      "A patient awaiting a procedure suddenly reports chest pressure and breathlessness. Stay with them, activate the local emergency response and report symptom onset and observations. Continue calm communication while help arrives.",
      "Acknowledge distress and assess for its cause. Sudden chest symptoms or breathing difficulty require prompt clinical escalation even if anxiety is present."
    ],
    ar: [
      "اسأل المريض عمّا يشعر به وما يقلقه. استخدم صوتًا هادئًا وجملًا قصيرة وأتح وقتًا للرد. تحرَّ الألم الجديد وصعوبة التنفس والدوار والارتباك أو التغير المفاجئ في السلوك. قد يصاب المريض بالقلق وتزامنه مشكلة جسدية.",
      "عندما تشير الملاحظات إلى تدهور سريري فاطلب التقييم العاجل وفق المسار المحلي. مع المريض المستقر اشرح الخطوة التالية واعرض خيارات بسيطة وقلّل المثيرات واسأل إن كان يرغب بحضور شخص داعم. رتّب مترجمًا معتمدًا عند وجود حاجز لغوي. أعد تقييم مستوى الضيق.",
      "شعر مريض ينتظر إجراءً بضغط مفاجئ في الصدر وضيق في التنفس. ابقَ معه وفعّل الاستجابة الطارئة المحلية وأبلغ عن بدء الأعراض وملاحظاتك. استمر بالتواصل الهادئ حتى وصول المساعدة.",
      "اعترف بضيق المريض وقيّم أسبابه. تستدعي أعراض الصدر المفاجئة أو صعوبة التنفس تصعيدًا سريريًا سريعًا حتى مع وجود القلق."
    ]
  },
  chain: {
    en: [
      "Infection transmission involves an organism, a reservoir, a route out, a mode of transmission, a route in and a susceptible host. A reservoir can be a person or contaminated equipment. Organisms may leave in respiratory secretions or other body fluids and enter through mucous membranes, breaks in the skin or invasive devices.",
      "Match each preventive action to the part it interrupts. Hand hygiene limits transfer, respiratory hygiene helps contain secretions and appropriate device care protects a potential entry point. Routine environmental cleaning reduces opportunities for indirect contact. Standard precautions apply even when the infection status is unknown.",
      "A shared blood pressure cuff is taken from one bed to another without reprocessing. Identify the shared item as a potential link in indirect contact and stop its reuse until it is cleaned and disinfected according to instructions.",
      "In an exam, follow the organism from source to host, identify the most likely route and name the intervention that interrupts that route."
    ],
    ar: [
      "تشمل سلسلة انتقال العدوى عاملًا ممرضًا ومستودعًا ومنفذ خروج وطريقة انتقال ومنفذ دخول ومضيفًا قابلًا للإصابة. قد يكون المستودع شخصًا أو معدات ملوثة. قد تخرج الكائنات مع الإفرازات التنفسية أو سوائل أخرى وتدخل عبر الأغشية المخاطية أو الجلد المتضرر أو الأجهزة الغازية.",
      "اربط كل إجراء وقائي بالحلقة التي يقطعها. تقلل نظافة اليدين انتقال التلوث وتساعد آداب التنفس على احتواء الإفرازات وتحمي العناية الملائمة بالأجهزة منفذًا محتملًا للدخول. يقلل التنظيف البيئي المنتظم فرص التلامس غير المباشر. تطبّق الاحتياطات القياسية حتى عند جهل حالة العدوى.",
      "انتقل كُمّ مشترك لقياس الضغط بين سريرين دون إعادة معالجة. اعتبر الجهاز المشترك حلقة محتملة للانتقال بالتلامس غير المباشر وأوقف استخدامه حتى يُنظّف ويُطهّر حسب التعليمات.",
      "في الاختبار، تتبّع العامل الممرض من المصدر إلى المضيف وحدد الطريق الأرجح واذكر التدخل الذي يقطع هذا الطريق."
    ]
  },
  cleanaseptic: {
    en: [
      "Clean technique reduces contamination during routine care. Aseptic technique protects vulnerable sites and the parts of equipment that will contact them. A key site might be an insertion site or open wound. A key part might be the tip of a syringe or the contact surface of a sterile dressing. Use the technique and protective equipment specified for the procedure.",
      "Check the supplies and package integrity, perform hand hygiene, and prepare the appropriate field before exposing critical items. Keep key parts and sites untouched or protect them using the approved sterile method. If a key part touches an unclean surface, pause and replace or reprepare it according to the procedure before continuing.",
      "The inside of a sterile dressing contacts the bedside table. Keep it away from the wound, discard it and acquire a replacement. Tell the supervisor, and re-establish the field if other items may have been affected.",
      "OSCE check: identify key parts and sites, prepare a field, protect them during use and respond immediately to a breach."
    ],
    ar: [
      "تقلل التقنية النظيفة التلوث في الرعاية الروتينية. وتحمي تقنية منع التلوث المواضع المعرضة للخطر والأجزاء التي ستلامسها. قد يكون الموضع الحرج مكان إدخال جهاز أو جرحًا مفتوحًا. وقد يكون الجزء الحرج طرف محقنة أو سطح ضماد معقم ملامسًا للجرح. استخدم التقنية والوقاية المحددتين للإجراء.",
      "افحص المستلزمات وسلامة العبوات ونظّف اليدين وجهّز الحقل المناسب قبل كشف الأجزاء الحرجة. تجنّب لمس الأجزاء والمواضع الحرجة أو احمها بالطريقة المعقمة المعتمدة. إذا لامس جزء حرج سطحًا غير نظيف فتوقّف واستبدله أو أعد تحضيره وفق الإجراء قبل الاستمرار.",
      "لامس الوجه الداخلي لضماد معقم طاولة بجانب السرير. أبعده عن الجرح وتخلّص منه وأحضر بديلًا. أبلغ المشرف وأعد تجهيز الحقل إذا كان من المحتمل تلوث عناصر أخرى.",
      "في الاختبار العملي، حدّد الأجزاء والمواضع الحرجة وجهّز الحقل واحمها أثناء العمل واستجب فورًا عند حدوث خرق للتقنية."
    ]
  },
  linen: {
    en: [
      "Follow local instructions for used linen and choose protection based on likely exposure. Handle linen gently and roll soiled surfaces inward when practical. Do not shake or sort it in the patient room. Bag it at the point of use in the designated container and follow local instructions for wet items and leak prevention.",
      "Keep used linen from touching your uniform or clean supplies. Avoid putting it on the floor or another patient’s furniture. Store clean stock in the designated protected area. Perform hand hygiene after handling used linen and removing protection.",
      "While changing sheets, a wet section is saturated with body fluid. Use the appropriate protection and designated leak-resistant containment. Ask for assistance if moving the patient or linen cannot be done safely. If you see a sharp, stop and follow the sharps procedure.",
      "Practical check: prepare the bag, minimize agitation, avoid contaminating nearby surfaces, separate clean stock and finish with hand hygiene."
    ],
    ar: [
      "اتبع التعليمات المحلية للبياضات المستخدمة واختر الوقاية وفق التعرض المتوقع. تعامل معها برفق ولف الأجزاء المتسخة للداخل إن أمكن. لا تهزّها أو تفرزها داخل غرفة المريض. ضعها في الحاوية المخصصة عند مكان الاستخدام واتبع تعليمات المواد المبتلة ومنع التسرب.",
      "أبعد البياضات المستخدمة عن الزي والمستلزمات النظيفة. لا تضعها على الأرض أو أثاث مريض آخر. خزّن البياضات النظيفة في المكان المحمي المخصص. نظّف يديك بعد التعامل مع البياضات المستخدمة وخلع الوقاية.",
      "لاحظت أثناء تبديل الملاءة أن جزءًا مبتلًا مشبع بسوائل الجسم. استخدم الوقاية المناسبة والحاوية المخصصة المقاومة للتسرب. اطلب المساعدة إذا تعذر تحريك المريض أو البياضات بأمان. إذا رأيت أداة حادة، فتوقّف واتبع إجراءاتها.",
      "في التقييم العملي، جهّز الكيس وقلّل التحريك وتجنّب تلويث الأسطح القريبة وافصل البياضات النظيفة واختم بنظافة اليدين."
    ]
  },
  bedbath: {
    en: [
      "Check care needs, consent, privacy, pain and mobility before a bed bath. Review dressings and lines, decide what the patient can do, and gather wash supplies, towels and clean clothing. Check water comfort and temperature using the approved approach, especially if sensation is impaired. Arrange help for turning when needed.",
      "Keep the patient warm and uncover one area at a time. Work from cleaner to more soiled areas with fresh supplies as needed and provide perineal care separately according to the approved procedure. Observe the skin as you wash and dry. Handle lines with care and stop if the patient becomes distressed or unstable.",
      "While turning a patient with assistance, you notice new persistent discoloration over the sacrum. Reduce pressure according to the plan and report the finding promptly. Document the appearance, pain, intervention and tolerance of the bath.",
      "OSCE check: obtain consent, set up equipment, maintain warmth and dignity, demonstrate safe turning, and leave the patient comfortable with help accessible."
    ],
    ar: [
      "تحقّق من احتياجات الرعاية والموافقة والخصوصية والألم والقدرة على الحركة قبل حمام السرير. راجع الضمادات والأنابيب وحدد ما يستطيع المريض فعله وجهّز أدوات الغسل والمناشف والملابس النظيفة. تحقّق من راحة حرارة الماء بالطريقة المعتمدة، خاصة عند ضعف الإحساس. نسّق المساعدة في التقليب عند الحاجة.",
      "حافظ على دفء المريض واكشف منطقة واحدة في كل مرة. انتقل من الأنظف إلى الأشد اتساخًا وبدّل الأدوات عند الحاجة واعتنِ بمنطقة العجان على حدة وفق الإجراء المعتمد. راقب الجلد أثناء الغسل والتجفيف. احمِ الأنابيب وتوقّف إذا ظهر ضيق أو عدم استقرار.",
      "أثناء تقليب المريض بالمساعدة لاحظت تغيّر لون جديدًا ومستمرًا فوق العجز. خفف الضغط وفق الخطة وأبلغ سريعًا. وثّق المظهر والألم والتدخل ومدى تحمّل المريض للاستحمام.",
      "في الاختبار العملي، اطلب الموافقة وجهّز الأدوات وحافظ على الدفء والكرامة وأظهر التقليب الآمن واترك المريض مرتاحًا وقادرًا على طلب المساعدة."
    ]
  },
  bowelcare: {
    en: [
      "Ask about the patient’s usual bowel pattern, last stool, consistency, straining and associated discomfort. Review mobility, intake, previous surgery and medicines that may affect bowel function. Compare the current pattern with baseline and ask whether the patient can access a toilet comfortably and privately.",
      "Offer safe toileting and follow the plan for mobility, drinks and diet. Document stool features and interventions accurately. Observe for progressive distension, vomiting, blood in stool or new severe pain. These findings need clinical assessment before routine approaches to constipation proceed. Check orders and student authorization before giving laxatives or performing rectal care.",
      "A patient taking analgesia has fewer bowel movements and increasing abdominal discomfort. Ask about stool and gas, review recent medicines and report findings to the supervisor. Escalate quickly if vomiting or worsening pain develops.",
      "Bowel assessment considers change from baseline, symptoms and likely contributors. A stool chart can support trend monitoring and communication."
    ],
    ar: [
      "اسأل عن نمط التبرّز المعتاد وآخر مرة وقوام البراز والإجهاد والألم المصاحب. راجع الحركة والمدخول والجراحات السابقة والأدوية التي قد تؤثر في وظيفة الأمعاء. قارن النمط بالحالة المعتادة واسأل عن إمكانية استخدام المرحاض بأمان وخصوصية.",
      "وفّر استخدامًا آمنًا للمرحاض واتبع الخطة المتعلقة بالحركة والسوائل والغذاء. وثّق خصائص البراز والتدخلات بدقة. راقب تمدد البطن المتزايد أو القيء أو الدم في البراز أو الألم الشديد الجديد. تحتاج هذه العلامات إلى تقييم سريري قبل إجراءات الإمساك المعتادة. تحقّق من الأوامر الموصوفة وصلاحية الطالب قبل إعطاء الملينات أو تقديم الرعاية الشرجية.",
      "قلّ عدد مرات التبرّز لدى مريض يتناول مسكنًا وازداد انزعاجه البطني. اسأل عن خروج البراز والغازات وراجع الأدوية الأخيرة وأبلغ المشرف بالنتائج. صعّد سريعًا عند ظهور القيء أو اشتداد الألم.",
      "يراعي تقييم الأمعاء التغير عن الحالة المعتادة والأعراض والعوامل المحتملة. قد يساعد سجل البراز في تتبع التغيرات وإبلاغ الفريق."
    ]
  },
  microbes: {
    en: [
      "Microorganisms include bacteria, microscopic fungi and protozoa. Viruses are infectious agents that replicate using host cells. Many bacteria and fungi live on or in people without causing disease. The chance of illness depends on factors such as exposure route, host defenses and whether organisms enter a normally protected site.",
      "Colonization means an organism is present without corresponding signs of infection. Infection can produce tissue injury, symptoms or systemic changes. Contamination can occur when a specimen collects organisms from an unintended source. Interpreting a result requires knowing the specimen site, symptoms and collection method.",
      "A specimen grows an organism but the patient has no related symptoms. Report the result and context through the usual process. Use the appropriate precautions and avoid assuming that every positive culture requires medication.",
      "Distinguish colonization, contamination and infection. Antibiotics target susceptible bacteria and do not treat viral illness."
    ],
    ar: [
      "تشمل الكائنات الدقيقة البكتيريا والفطريات المجهرية والأوليات. الفيروسات عوامل معدية تتكاثر باستعمال خلايا المضيف. تعيش أنواع كثيرة من البكتيريا والفطريات على الإنسان أو داخله دون إحداث مرض. تتأثر احتمالية المرض بطريق التعرض ودفاعات المضيف ودخول الكائنات إلى موضع محمي عادةً.",
      "يعني الاستعمار وجود الكائن دون علامات عدوى مرتبطة به. وقد تُحدث العدوى أذية نسيجية أو أعراضًا أو تغيرات عامة. قد تتلوث العينة عند التقاط كائنات من مصدر غير مقصود. يتطلب تفسير النتيجة معرفة موضع العينة والأعراض وطريقة الجمع.",
      "نما كائن في عينة دون أعراض مرتبطة به لدى المريض. أبلغ عن النتيجة وسياقها عبر الإجراء المعتاد. اتبع الاحتياطات المناسبة وتجنّب افتراض أن كل زرع إيجابي يحتاج إلى دواء.",
      "ميّز الاستعمار والتلوث والعدوى. تستهدف المضادات الحيوية البكتيريا الحساسة لها ولا تعالج المرض الفيروسي."
    ]
  },
  bedmaking: {
    en: [
      "Explain the plan and gather clean linen and a designated used-linen bag. Check brakes and set a working height appropriate for staff during care. Decide whether the patient can safely transfer or needs an occupied bed change with assistance. Check mobility restrictions and protect lines, drains and dressings.",
      "Keep clean linen separate. With an occupied bed, use the approved turning method and assistance, roll used linen inward and place the clean linen without dragging it over contaminated material. Straighten the clean surface to avoid folds. Return the bed to the patient’s safe position and height, verify comfort and check that the call bell is reachable.",
      "A patient cannot turn independently and has a drain. Get the necessary help and agree who will support the patient and who will manage the drain before moving. Pause if there is pain, tension on the tubing or a change in condition.",
      "OSCE check: separate used and clean linen, maintain patient safety while turning, manage tubing, and restore bed position, comfort and call-bell access."
    ],
    ar: [
      "اشرح الخطة وجهّز البياضات النظيفة وكيس البياضات المستخدمة. افحص المكابح واضبط ارتفاع العمل بما يلائم الطاقم أثناء الرعاية. قرّر ما إذا كان انتقال المريض آمنًا أو يلزم تبديل الفرش وهو على السرير مع المساعدة. راجع قيود الحركة واحمِ الأنابيب والمصارف والضمادات.",
      "افصل البياضات النظيفة. عند بقاء المريض على السرير، استخدم طريقة التقليب المعتمدة والمساعدة، ولف البياضات المستخدمة إلى الداخل وضع النظيفة دون جرّها فوق مواد ملوثة. سوِّ السطح لتفادي الطيات. أعد السرير إلى الوضع والارتفاع الآمنين للمريض وتحقق من راحته ومن وصوله إلى زر النداء.",
      "لا يستطيع المريض التقلب منفردًا ولديه مصرف. اطلب المساعدة اللازمة واتفقوا مسبقًا على من يسند المريض ومن يتولى المصرف. توقف عند الألم أو شد الأنبوب أو تغيّر الحالة.",
      "في الاختبار العملي، افصل البياضات النظيفة عن المستخدمة وحافظ على السلامة أثناء التقليب وأمّن الأنابيب وأعد وضع السرير وراحة المريض وإمكانية وصوله لزر النداء."
    ]
  },
  respect: {
    en: [
      "Ask the patient about preferred language, name, privacy, personal care, meals and spiritual practices as relevant. Individual preferences can differ within any community. Speak directly to the patient, arrange an approved interpreter when needed and use teach-back to check how clearly the plan was explained.",
      "Discuss needs that intersect with care, such as fasting, same-gender assistance or time for prayer. Explain clinical constraints respectfully and work with the patient and team toward a safe feasible plan. Ask whom they want involved and obtain permission before discussing private information with family or companions.",
      "A patient says they plan to fast while receiving medicines. Ask what the fast means for the patient and bring the question to the supervising nurse and the appropriate prescribing team. Avoid independently changing medication timing. Confirm and document the agreed plan.",
      "Explore the individual preference, explain relevant clinical needs, agree on a plan with the patient and record it so the rest of the team can follow it."
    ],
    ar: [
      "اسأل المريض عن اللغة والاسم المفضّلين والخصوصية والعناية الشخصية والوجبات والممارسات الروحية عند الاقتضاء. تختلف التفضيلات بين أفراد المجتمع الواحد. تحدث إلى المريض مباشرة ورتّب مترجمًا معتمدًا عند الحاجة واطلب من المريض شرح الخطة بكلماته للتحقق من وضوحها.",
      "ناقش الاحتياجات المتداخلة مع الرعاية مثل الصيام أو المساعدة من شخص من الجنس نفسه أو وقت الصلاة. اشرح القيود السريرية باحترام واعمل مع المريض والفريق للوصول إلى خطة آمنة قابلة للتطبيق. اسأل عمن يريد إشراكه واستأذنه قبل مناقشة بياناته الخاصة مع العائلة أو المرافقين.",
      "أخبر المريض أنه ينوي الصيام أثناء تلقي الأدوية. اسأله عن تفاصيل صيامه وأحل المسألة إلى الممرض المشرف والفريق المخوّل بالوصف. تجنّب تغيير مواعيد الدواء من تلقاء نفسك. أكّد الخطة المتفق عليها ووثّقها.",
      "تعرّف على تفضيل الفرد واشرح الاحتياجات السريرية ذات الصلة واتفق معه على خطة ودوّنها كي يتمكن الفريق من اتباعها."
    ]
  },
  meds: {
    en: [
      "Start with the active order, the medication administration record and the original label. Verify two patient identifiers and check allergies and recorded reactions. Compare drug, dose, route, formulation and schedule. Review indication, last dose, relevant observations and any hold parameters. If the order is ambiguous or conflicts with the patient’s condition, pause and clarify before preparation.",
      "Prepare for one patient at a time. Follow local rules for interruptions, labeling, barcode scanning and independent double checks. Check calculations and high-alert drugs as required. Explain what will be given and seek agreement. If the patient refuses, explore the reason, notify the supervising nurse and document the refusal. Record administration when it occurs and reassess effect and adverse reactions.",
      "A barcode scans successfully but the patient reports a serious reaction to the same medicine. Stop and reconcile the reaction with the record, supervising nurse and pharmacist or prescriber. A successful scan confirms a technical match and cannot resolve a clinical concern.",
      "OSCE check: identify the patient, reconcile the order and product, review allergies and observations, explain the medicine, document the actual outcome and specify what needs reassessment."
    ],
    ar: [
      "ابدأ بالأمر العلاجي الساري وسجل إعطاء الأدوية والبطاقة الأصلية. تحقّق من معرّفين للمريض وراجع الحساسية والتفاعلات المسجلة. طابق الدواء والجرعة والطريق والشكل الصيدلاني والموعد. راجع دواعي الاستعمال وآخر جرعة والملاحظات ذات الصلة وشروط تعليق الجرعة. إذا غمض الأمر أو تعارض مع حالة المريض، فتوقّف واستوضح قبل التحضير.",
      "حضّر الدواء لمريض واحد في كل مرة. اتبع الضوابط المحلية للمقاطعات ووضع البطاقات ومسح الرمز والتحقق المستقل المزدوج. راجع الحسابات والأدوية عالية الخطورة حسب المطلوب. اشرح للمريض ما سيُعطى واطلب موافقته. عند الرفض، اسأل عن السبب وأبلغ المشرف ووثّق الرفض. سجّل الإعطاء عند حدوثه وأعد تقييم الأثر والتفاعلات الضارة.",
      "نجح مسح الرمز، لكن المريض ذكر تفاعلًا خطيرًا سابقًا مع الدواء نفسه. توقّف وراجع التفاعل مع السجل والمشرف والصيدلي أو الواصف. يؤكد المسح المطابقة التقنية ولا يحلّ المخاوف السريرية.",
      "في الاختبار العملي، تحقّق من الهوية وطابق الأمر والمستحضر وراجع الحساسية والملاحظات واشرح الدواء ووثّق ما حدث بالفعل وحدّد ما يتطلب إعادة التقييم."
    ]
  },
  drugnames: {
    en: [
      "The generic name identifies the active substance. One active substance can be sold under several brand names, and a combination product lists more than one active substance. Check each ingredient alongside the strength, route and release form. Familiar packaging and the initial letters of a name are unreliable identifiers.",
      "Look-alike and sound-alike names can contribute to selection errors. Read the complete name against the current order and confirm clinical purpose. Compare the patient’s home medicines with inpatient orders to identify unintentional duplication. Reconcile discrepancies through the supervising nurse or pharmacist, using the approved reference and documentation system.",
      "A patient brings a cold remedy and has an order for acetaminophen, also called paracetamol. Check whether the remedy already contains the same active ingredient and alert the supervising nurse before either product is given. Cumulative exposure can increase even when brand names differ.",
      "When comparing products, check active ingredients, amount per unit, release form and route before inferring equivalence."
    ],
    ar: [
      "يحدّد الاسم العلمي المادة الفعّالة. قد تباع المادة نفسها تحت أسماء تجارية متعددة، ويحتوي الدواء المركب على أكثر من مادة فعّالة. راجع كل مكوّن مع القوة والطريق وطريقة التحرر. لا تكفي العبوة المألوفة أو الأحرف الأولى للتعرّف على الدواء.",
      "قد يؤدي تشابه الكتابة أو النطق إلى اختيار دواء خاطئ. اقرأ الاسم كاملًا وطابقه بالأمر الساري وتحقّق من الغرض السريري. قارن أدوية المنزل بأوامر التنويم لرصد التكرار غير المقصود. سوِّ التعارض مع المشرف أو الصيدلي باستخدام المرجع ونظام التوثيق المعتمدين.",
      "أحضر المريض علاجًا للزكام ولديه أمر بالباراسيتامول المعروف أيضًا بالأسيتامينوفين. تحقّق هل يحتوي علاج الزكام على المادة نفسها وأبلغ المشرف قبل إعطاء أي منهما. قد يزيد التعرض الكلي رغم اختلاف الأسماء التجارية.",
      "عند مقارنة مستحضرين، افحص المواد الفعالة والكمية لكل وحدة وطريقة التحرر والطريق قبل الحكم بتكافئهما."
    ]
  },
  routes: {
    en: [
      "A route determines where a medicine is delivered and can change absorption and onset. Oral medicines usually travel through the gastrointestinal tract, whereas certain sublingual medicines are absorbed through the tissue under the tongue. Intravenous medicines enter the circulation directly. A topical preparation often acts at the application site, and a transdermal patch delivers drug through the skin over time.",
      "Check the active order against the exact formulation, route and administration device. Review swallowing safety, fasting orders and device access. Never improvise an alternative route or use an oral syringe on IV access. Ask about approved enteral connectors and use local policies for line, port and tube checks. Verify authorization and supervision before administering by any route.",
      "A patient with new swallowing difficulty has an oral tablet due. Pause and check the swallowing plan. Consult the supervising nurse and pharmacy for an authorized formulation or route. A liquid is suitable only if its properties match the swallowing plan and the product can deliver the prescribed dose.",
      "Match the route to the exact product. Changes to route or formulation may require a new order and a revised dose."
    ],
    ar: [
      "يحدّد طريق الإعطاء موضع وصول الدواء وقد يغيّر الامتصاص وبدء المفعول. تمر الأدوية الفموية عادةً عبر الجهاز الهضمي، بينما تُمتص بعض الأدوية تحت اللسان عبر نسيجه. تصل الأدوية الوريدية مباشرة إلى الدورة الدموية. ويعمل المستحضر الموضعي غالبًا في مكان وضعه، بينما توصل اللصقة عبر الجلد الدواء تدريجيًا.",
      "طابق الأمر الساري مع الشكل الصيدلاني الدقيق والطريق وأداة الإعطاء. راجع سلامة البلع وأوامر الصيام وإمكانية استخدام الأجهزة. لا ترتجل طريقًا بديلًا ولا تستخدم محقنة فموية في منفذ وريدي. استفسر عن الوصلات المعوية المعتمدة واتبع الضوابط المحلية لفحص الخطوط والمنافذ والأنابيب. تحقّق من الصلاحية والإشراف قبل الإعطاء.",
      "حلّ موعد قرص فموي لدى مريض ظهرت لديه صعوبة حديثة في البلع. توقّف وراجع خطة البلع. استشر الممرض المشرف والصيدلية لاختيار شكل أو طريق معتمد. يلائم السائل المريض فقط إذا وافقت خصائصه خطة البلع وأتاح المستحضر إعطاء الجرعة المطلوبة.",
      "طابق الطريق مع المستحضر الدقيق. قد يتطلب تغيير الطريق أو الشكل أمرًا جديدًا وتعديل الجرعة."
    ]
  },
  labels: {
    en: [
      "Read the medication name, strength, dosage form, route and storage instructions from the original packaging. Check expiration and any shorter beyond-use time after opening or mixing under local policy. The amount per tablet or per millilitre is different from total amount in a strip, bottle or vial.",
      "Read units before calculating. A simulation label of 125 mg per 5 mL represents 25 mg per mL. A training order for 50 mg requires 2 mL. Verify in reverse by multiplying 2 mL by 25 mg/mL to recover 50 mg. Select an approved measuring device with suitable graduations. Real preparation also requires checking the order, product instructions and local rounding rules.",
      "You find two bottles with the same name and different strengths. Separate them, compare both with the prescription and choose only the verified product. If a label is damaged or a prepared item cannot be identified, set it aside and obtain a verified replacement.",
      "For label questions, distinguish strength, total quantity and prescribed dose. Include units in the calculation and check the answer against the original concentration."
    ],
    ar: [
      "اقرأ اسم الدواء والقوة والشكل الصيدلاني وطريق الإعطاء وتعليمات التخزين من العبوة الأصلية. تحقّق من انتهاء الصلاحية وأي مدة أقصر للاستعمال بعد الفتح أو الخلط حسب السياسة. تختلف كمية الدواء في القرص أو الملليلتر عن الكمية الكلية في الشريط أو العبوة أو القارورة.",
      "اقرأ الوحدات قبل الحساب. بطاقة محاكاة بقوة 125 mg لكل 5 mL تعادل 25 mg لكل 1 mL. يحتاج أمر تدريبي مقداره 50 mg إلى 2 mL. تحقّق عكسيًا بضرب 2 mL في 25 mg/mL لتحصل على 50 mg. اختر أداة قياس معتمدة بتدرّج مناسب. يتطلب التحضير الفعلي أيضًا مراجعة الأمر وتعليمات المنتج وقواعد التقريب المحلية.",
      "وجدت عبوتين تحملان الاسم نفسه بقوتين مختلفتين. افصلهما وقارنهما بالوصفة ولا تستخدم سوى المستحضر المتحقق منه. عند تلف البطاقة أو تعذر تحديد مستحضر محضّر، اعزله وأحضر بديلًا موثوقًا.",
      "في أسئلة البطاقات، ميّز القوة والكمية الكلية والجرعة الموصوفة. اكتب الوحدات في الحساب وطابق الإجابة مع التركيز الأصلي."
    ]
  },
  medunits: {
    en: [
      "Mass and volume describe different quantities. Grams, milligrams and micrograms measure mass. Millilitres measure volume. Conversion between mass and volume requires a concentration. One gram equals 1,000 milligrams, and one milligram equals 1,000 micrograms. Units of biological activity are product-specific and cannot be converted into milligrams without product information.",
      "Write units at each step and cancel matching units. In a simulation, the order is 0.25 g and the product contains 125 mg per tablet. Convert 0.25 g to 250 mg. Then 250 mg divided by 125 mg per tablet gives 2 tablets. Confirm by multiplying 2 tablets by 125 mg per tablet. Use a leading zero before decimal amounts below one and avoid trailing zeros.",
      "In another simulation, a solution order specifies 12 mg and the label reads 4 mg/mL. The required volume is 3 mL. If a calculation gives 30 mL, stop, compare the magnitude with the label and repeat using a second method. Follow local requirements for independent checks before real administration.",
      "Check the desired answer unit, the conversion factor, the concentration and the reverse calculation. Never guess at an ambiguous unit or decimal."
    ],
    ar: [
      "تصف الكتلة والحجم كميتين مختلفتين. يقيس الغرام والملّيغرام والميكروغرام الكتلة، ويقيس الملليلتر الحجم. يتطلب التحويل بين الكتلة والحجم معرفة التركيز. الغرام الواحد يساوي 1,000 ملّيغرام والملّيغرام الواحد يساوي 1,000 ميكروغرام. تخص وحدات النشاط الحيوي كل مستحضر ولا يمكن تحويلها إلى ملّيغرام دون معلومات المنتج.",
      "اكتب الوحدة في كل خطوة واختصر الوحدات المتطابقة. في محاكاة، الجرعة 0.25 g ويحتوي القرص على 125 mg. حوّل 0.25 g إلى 250 mg. ثم اقسم 250 mg على 125 mg لكل قرص لتحصل على قرصين. تحقّق بضرب قرصين في 125 mg للقرص. استخدم صفرًا قبل الفاصلة للقيم الأقل من واحد وتجنّب الأصفار الزائدة بعد الفاصلة.",
      "في محاكاة أخرى، يحدّد الأمر 12 mg والعبوة بتركيز 4 mg/mL. الحجم المطلوب 3 mL. إذا أعطاك الحساب 30 mL، فتوقّف وقارن مقدار الناتج مع البطاقة وأعد الحساب بطريقة ثانية. اتبع متطلبات التحقق المستقل المحلية قبل الإعطاء الفعلي.",
      "تحقّق من وحدة الناتج وعامل التحويل والتركيز والحساب العكسي. لا تخمّن وحدة أو فاصلة عشرية مبهمة."
    ]
  },
  medforms: {
    en: [
      "Tablets, capsules, liquids, patches and other forms deliver medicine in different ways. Modified-release products release drug over time and gastro-resistant forms protect the drug or stomach during transit. Crushing or opening a product can change delivery, expose staff to drug powder or cause the dose to be lost.",
      "Check the exact product and manufacturer instructions, with pharmacy input as needed. Some capsules may be opened under specific instructions even when their contents cannot be crushed. A scored tablet is not automatically suitable for every split dose. For oral liquids, use the required measuring device and shake a suspension only when its instructions specify it.",
      "A patient with a feeding tube has a modified-release tablet due. Pause, confirm tube compatibility and consult the supervising nurse and pharmacy about a suitable prescription. Record the issue and the agreed action rather than changing the form yourself.",
      "Identify the release properties and authorized administration method before splitting, crushing, opening or giving a medicine through a tube."
    ],
    ar: [
      "توصّل الأقراص والكبسولات والسوائل واللصقات وغيرها الدواء بطرق مختلفة. تطلق المستحضرات معدّلة التحرر الدواء بمرور الوقت وتحمي الأشكال المقاومة لعصارة المعدة الدواء أو المعدة أثناء العبور. قد يغيّر السحق أو الفتح طريقة التحرر أو يعرّض العاملين لمسحوق الدواء أو يؤدي إلى فقد جزء من الجرعة.",
      "راجع المستحضر الدقيق وتعليمات الشركة واستشر الصيدلية عند الحاجة. قد تُفتح بعض الكبسولات وفق تعليمات محددة حتى إذا تعذر سحق محتوياتها. لا يعني وجود خط على القرص أنه يصلح لكل جرعة مقسومة. استخدم أداة القياس المطلوبة للسوائل الفموية ورجّ المعلّق إذا نصت تعليماته على ذلك.",
      "حلّ موعد قرص معدّل التحرر لمريض لديه أنبوب تغذية. توقّف وتحقّق من التوافق مع الأنبوب واستشر الممرض المشرف والصيدلية بشأن وصفة مناسبة. وثّق المشكلة والإجراء المتفق عليه دون تغيير الشكل من تلقاء نفسك.",
      "حدّد خصائص التحرر وطريقة الإعطاء المعتمدة قبل التقسيم أو السحق أو الفتح أو الإعطاء عبر أنبوب."
    ]
  },
  allergy: {
    en: [
      "A predictable adverse effect, such as nausea with some medicines, can occur without an allergic mechanism. A drug allergy involves an immune reaction and may present with hives, swelling, respiratory symptoms or other manifestations. The absence of rash does not rule out anaphylaxis. Document the reported reaction precisely and avoid deciding independently that the allergy label can be removed.",
      "Ask for the suspected medicine, timing, symptoms, treatment received and whether the patient subsequently tolerated it. Compare the history with the chart and confirm discrepancies before giving a dose. Record the drug and what happened rather than a vague entry such as “unable to tolerate.” Communicate uncertainty to the team.",
      "After a medicine, a patient develops wheezing and lip swelling. Activate emergency help and alert the supervising nurse immediately. Follow the local anaphylaxis pathway within your training. Report the product, route, time and symptoms so the team can assess and treat promptly.",
      "Distinguish an expected effect from a suspected allergy using the history. Escalate breathing or circulatory symptoms after exposure immediately."
    ],
    ar: [
      "قد يحدث أثر جانبي متوقّع مثل الغثيان مع بعض الأدوية دون آلية تحسسية. تنطوي حساسية الدواء على تفاعل مناعي وقد تظهر بشرى أو تورّم أو أعراض تنفسية أو مظاهر أخرى. لا يستبعد غياب الطفح التأق. وثّق التفاعل المبلغ عنه بدقة وتجنّب حذف تسجيل الحساسية بقرار منفرد.",
      "اسأل عن الدواء المشتبه به والتوقيت والأعراض والعلاج وما إذا تحمّله المريض لاحقًا. قارن القصة بالسجل واستوضح التعارض قبل الجرعة. وثّق الدواء وما حدث بدلًا من إدخال مبهم مثل «لم يتحمّله». أبلغ الفريق عند عدم اليقين.",
      "ظهر أزيز وتورّم في الشفة بعد إعطاء دواء. فعّل الاستجابة الطارئة وأبلغ المشرف فورًا. اتبع مسار التأق المحلي ضمن تدريبك. أبلغ باسم المستحضر وطريق الإعطاء وتوقيته والأعراض ليتمكن الفريق من التقييم والعلاج سريعًا.",
      "ميّز الأثر المتوقع عن الحساسية المشتبه بها بمراجعة القصة. صعّد فورًا عند ظهور أعراض تنفسية أو دورانية بعد التعرض."
    ]
  },
  prn: {
    en: [
      "An as-needed order specifies a medicine for a defined indication. Check the current symptom and severity, previous doses and response, minimum dosing interval and maximum permitted amount. Include other orders that contain the same active ingredient. Review contraindications, observation requirements and the patient’s preferences before deciding with the supervising nurse.",
      "Document the indication and baseline assessment when giving an authorized PRN dose. Reassess after the interval appropriate to the route and medicine. Record the symptom response and adverse effects. Frequent requests, poor response or worsening symptoms can point to a need for reassessment of the underlying problem and care plan.",
      "A patient requests another pain medicine before the next dose is eligible. Check when the dose was actually given and reassess the pain and associated symptoms. Report inadequate relief and discuss available options with the supervising nurse. Keep checking for signs of a new complication.",
      "A request alone does not establish safety. Assess indication, timing, cumulative dose and response, and document what happened."
    ],
    ar: [
      "يحدد أمر الدواء عند الحاجة دواءً لداعٍ معين. تحقّق من العرض الحالي وشدته والجرعات السابقة والاستجابة والفاصل الأدنى والكمية القصوى المسموحة. أدرج الأوامر الأخرى ذات المادة الفعالة نفسها. راجع موانع الاستعمال ومتطلبات المراقبة وتفضيلات المريض قبل اتخاذ القرار مع المشرف.",
      "وثّق دواعي الإعطاء والتقييم الأساسي عند إعطاء جرعة مصرح بها عند الحاجة. أعد التقييم بعد المدة المناسبة للطريق والدواء. سجّل استجابة العرض والآثار الضارة. قد تشير الطلبات المتكررة أو ضعف الاستجابة أو تدهور الأعراض إلى الحاجة لإعادة تقييم السبب وخطة الرعاية.",
      "طلب المريض مسكنًا آخر قبل حلول الوقت المسموح للجرعة التالية. راجع موعد الإعطاء الفعلي وأعد تقييم الألم والأعراض المصاحبة. أبلغ عن عدم كفاية التسكين وناقش الخيارات مع المشرف. واصل تقييم علامات المضاعفات الجديدة.",
      "لا يكفي الطلب لإثبات السلامة. قيّم الداعي والفاصل والجرعة التراكمية والاستجابة ووثّق ما حدث."
    ]
  },
  antibiotic: {
    en: [
      "Antibiotics treat susceptible bacteria. Choice depends on the suspected site and organism, illness severity, allergy history, local resistance and patient factors such as kidney function. Initial treatment may precede organism identification. Culture and susceptibility findings can help the prescriber adjust therapy. Collection timing should follow the order and local protocol, particularly when urgent treatment is due.",
      "Before administration verify allergy history, exact product and route, scheduled time, and required monitoring. Observe for response, intolerance and new diarrhea or rash. Severe breathing difficulty or swelling after a dose requires emergency escalation. Explain prescribed use and why antibiotics should never be shared, saved for future illness or taken for viral colds.",
      "A culture report appears after treatment starts. Confirm that the team has seen the result and communicate changes in temperature, symptoms or other observations. Continue according to the authorized plan while seeking clarification about any proposed change.",
      "Know the indication and monitoring plan. A positive result needs clinical interpretation, and treatment changes require an authorized order."
    ],
    ar: [
      "تعالج المضادات الحيوية البكتيريا الحساسة لها. يعتمد الاختيار على موضع العدوى والعامل المشتبه به والشدة والحساسية والمقاومة المحلية وعوامل مثل وظيفة الكلى. قد يبدأ العلاج قبل تحديد العامل. تساعد نتائج الزرع والحساسية الواصف على تعديل العلاج. اتبع الأمر والبروتوكول المحلي في توقيت أخذ العينات، وخصوصًا عندما يحين علاج عاجل.",
      "قبل الإعطاء راجع تاريخ الحساسية والمستحضر والطريق والموعد والمراقبة المطلوبة. لاحظ الاستجابة وعدم التحمّل والإسهال أو الطفح الجديد. تتطلب صعوبة التنفس الشديدة أو التورم بعد الجرعة تصعيدًا طارئًا. اشرح الالتزام بالوصفة وتجنّب مشاركة المضاد أو تخزينه لمرض لاحق أو استخدامه للزكام الفيروسي.",
      "ظهرت نتيجة الزرع بعد بدء العلاج. تأكّد من اطلاع الفريق عليها وأبلغ عن تغير الحرارة أو الأعراض أو الملاحظات الأخرى. واصل وفق الخطة المعتمدة واستوضح أي تعديل مقترح.",
      "اعرف دواعي الاستعمال وخطة المراقبة. تحتاج النتيجة الإيجابية إلى تفسير سريري ويتطلب تعديل العلاج أمرًا معتمدًا."
    ]
  },
  assessment: {
    en: [
      "Begin by checking safety, introducing yourself and confirming identity when the situation allows. Look at the patient before focusing on the monitor. Note whether they can speak, how hard they are breathing, whether they appear pale or clammy and whether they respond normally. Compare with baseline and ask what has changed and when.",
      "For acute deterioration use ABCDE under supervision. Assess airway patency, breathing and oxygenation, circulation and perfusion, disability including alertness and glucose where indicated, and exposure to look for other relevant signs while maintaining dignity and warmth. Call for help early, address immediate threats within your training, and reassess after interventions. An emergency response takes priority over collecting every observation.",
      "A postoperative patient is newly drowsy with shallow breathing. Stay with the patient, call for urgent help and report the change, recent medicines, breathing pattern and oxygen support. Record times, observations, escalation and response. Repeat observations while awaiting help if safe and within your role.",
      "OSCE check: identify immediate threats, call for help early, assess systematically and communicate the trend and the review needed."
    ],
    ar: [
      "ابدأ بالتحقق من السلامة والتعريف بنفسك وتأكيد الهوية عندما تسمح الحالة. انظر إلى المريض قبل التركيز على الشاشة. لاحظ قدرته على الكلام وجهد التنفس والشحوب أو التعرّق واستجابته المعتادة. قارن بالحالة الأساسية واسأل عمّا تغيّر ومتى.",
      "عند التدهور الحاد، استخدم نهج ABCDE تحت الإشراف. افحص سالكية مجرى الهواء والتنفس والأكسجة والدوران والتروية، ثم قيّم الوظيفة العصبية بما فيها اليقظة وسكر الدم عند الحاجة، واكشف ما يلزم للبحث عن علامات أخرى مع حفظ الكرامة والدفء. اطلب المساعدة مبكرًا وتعامل مع الأخطار الفورية ضمن تدريبك وأعد التقييم بعد التدخلات. الاستجابة الطارئة مقدّمة على استكمال جميع القياسات.",
      "ظهر نعاس جديد وتنفس سطحي لدى مريض بعد الجراحة. ابق معه واطلب مساعدة عاجلة وأبلغ عن التغير والأدوية الأخيرة ونمط التنفس ودعم الأكسجين. وثّق الأوقات والملاحظات والتصعيد والاستجابة. كرّر القياسات حتى تصل المساعدة إذا كان ذلك آمنًا وضمن دورك.",
      "في الاختبار العملي، حدّد الأخطار الفورية واطلب المساعدة مبكرًا وقيّم بصورة منهجية وأبلغ عن اتجاه التغير والمراجعة المطلوبة."
    ]
  },
  temp: {
    en: [
      "Temperature depends partly on the measurement site, device and circumstances. Use an approved method appropriate to the patient’s age, condition and ability to cooperate. Follow the device instructions and infection prevention measures. Record the site and method because a change in technique can affect comparisons.",
      "Interpret temperature alongside symptoms, other observations and recent treatment. Chills, worsening alertness, fast breathing or reduced perfusion increase concern in a patient with a possible infection. A normal temperature does not exclude serious infection. Low temperature can also be concerning when accompanied by deterioration.",
      "A patient with a suspected infection becomes confused and breathes faster, although their latest temperature is normal. Escalate promptly under the local deterioration pathway and report the full trend. Check whether antipyretics were recently given and document the measurement method.",
      "Practical check: choose the site and device, obtain a valid reading, document its context and escalate when the whole clinical picture is concerning."
    ],
    ar: [
      "تتأثر الحرارة جزئيًا بموضع القياس والجهاز والظروف. استخدم طريقة معتمدة تناسب عمر المريض وحالته وقدرته على التعاون. اتبع تعليمات الجهاز والوقاية من العدوى. وثّق الموضع والطريقة لأن تغير التقنية قد يؤثر في المقارنة.",
      "فسّر الحرارة مع الأعراض والقياسات الأخرى والعلاج الأخير. تزيد القشعريرة وتراجع اليقظة وتسارع التنفس أو ضعف التروية من القلق عند احتمال وجود عدوى. لا تستبعد حرارة طبيعية عدوى خطيرة. وقد يثير انخفاض الحرارة القلق إذا ترافق مع تدهور الحالة.",
      "أصبح مريض يُشتبه بعدواه مرتبكًا ويتنفس بسرعة أكبر رغم أن آخر حرارة طبيعية. صعّد سريعًا وفق المسار المحلي للتدهور وأبلغ عن اتجاه القياسات كاملًا. تحقّق من استخدام خافض للحرارة مؤخرًا ووثّق طريقة القياس.",
      "في التقييم العملي، اختر الموضع والجهاز واحصل على قراءة سليمة ووثّق سياقها وصعّد عندما يكون المشهد السريري مقلقًا."
    ]
  },
  pulse: {
    en: [
      "Assess pulse rate, rhythm and strength. For a stable patient, locate the radial pulse with your fingertips while the arm is supported. Count according to the local procedure. If it is irregular, count for a full minute and report the finding. A weak peripheral pulse may be difficult to feel and may require another approved assessment method.",
      "Compare with baseline, activity, pain, temperature, medicines and other observations. An automated device can miscount when the patient moves or the rhythm is irregular. Recheck a surprising reading if safe. Document the site, rate, regularity and symptoms. An irregular pulse suggests a need for further assessment, commonly including ECG when ordered.",
      "A patient develops a new irregular pulse and dizziness. Prevent a fall, seek prompt help and report onset, the measured pulse, blood pressure and associated symptoms if available. Follow the emergency response pathway if there are signs of instability.",
      "Exam point: rate answers how fast. Rhythm answers how regular. Strength and associated symptoms help interpret perfusion and urgency."
    ],
    ar: [
      "قيّم معدل النبض وانتظامه وقوته. لدى المريض المستقر تحسّس النبض الكعبري بأطراف أصابعك مع إسناد الذراع. عدّ وفق الإجراء المحلي. إذا كان غير منتظم فعدّه دقيقة كاملة وأبلغ عن النتيجة. قد يصعب تحسس النبض الطرفي الضعيف وقد يلزم استخدام طريقة تقييم أخرى معتمدة.",
      "قارن بالحالة الأساسية والنشاط والألم والحرارة والأدوية والقياسات الأخرى. قد يخطئ الجهاز الآلي عند الحركة أو عدم انتظام النبض. أعد التحقق من القراءة غير المتوقعة إن كان ذلك آمنًا. وثّق الموضع والمعدل والانتظام والأعراض. يستدعي عدم الانتظام تقييمًا إضافيًا قد يتضمن تخطيط القلب حسب الأمر.",
      "ظهر لدى المريض نبض غير منتظم حديثًا مع دوار. امنع السقوط واطلب المساعدة سريعًا وأبلغ عن البداية والنبض المقاس والضغط والأعراض المصاحبة إن توفرت. اتبع مسار الطوارئ إذا ظهرت علامات عدم الاستقرار.",
      "نقطة اختبارية: المعدل يصف السرعة والإيقاع يصف الانتظام. تساعد القوة والأعراض المصاحبة في تفسير التروية ودرجة الاستعجال."
    ]
  },
  rr: {
    en: [
      "Count one rise and fall of the chest or abdomen as one breath. When possible observe breathing at rest without encouraging the patient to change their pattern. Use the local counting method and a full minute when the pattern is irregular. Observe depth, effort, symmetry, ability to speak and any unusual sounds.",
      "Record the actual count alongside position and oxygen delivery when relevant. Pain, fever, activity and distress can alter the rate. Medicines that depress breathing can reduce both rate and depth. Pulse oximetry estimates oxygen saturation and does not measure ventilation. Interpret the respiratory assessment as a whole.",
      "A patient recently given an opioid becomes difficult to wake and has shallow breaths. Call for urgent help and follow the local response pathway. Share the medicine and timing, breathing rate and pattern, oxygen device and level of alertness.",
      "OSCE check: count accurately, describe effort and depth, and state the escalation action for new distress or reduced responsiveness."
    ],
    ar: [
      "احسب ارتفاع الصدر أو البطن وانخفاضه نفسًا واحدًا. راقب التنفس في الراحة إن أمكن دون دفع المريض إلى تغيير نمطه. استخدم طريقة العد المعتمدة وعدّ دقيقة كاملة إذا كان النمط غير منتظم. راقب العمق والجهد والتماثل والقدرة على الكلام والأصوات غير المعتادة.",
      "سجّل العدد الفعلي إلى جانب الوضعية وطريقة إعطاء الأكسجين عند الاقتضاء. قد يغيّر الألم والحمى والنشاط والضيق المعدل. وقد تقلل الأدوية المثبطة للتنفس معدله وعمقه. يقدّر مقياس التأكسج تشبع الأكسجين ولا يقيس التهوية. فسّر تقييم التنفس بصورة متكاملة.",
      "صعُب إيقاظ مريض تلقى دواءً أفيونيًا مؤخرًا وأصبح تنفسه سطحيًا. اطلب مساعدة عاجلة واتبع مسار الاستجابة المحلي. اذكر اسم الدواء وتوقيته ومعدل التنفس ونمطه وجهاز الأكسجين ومستوى اليقظة.",
      "في الاختبار العملي، عدّ الأنفاس بدقة وصف الجهد والعمق وحدد إجراء التصعيد عند ظهور ضائقة جديدة أو نقص الاستجابة."
    ]
  },
  bp: {
    en: [
      "Systolic pressure reflects arterial pressure during ventricular contraction. Diastolic pressure is the lower pressure between beats. For a routine reading in a stable patient, allow rest as appropriate, support the arm at heart level and use a cuff that fits. Follow device instructions and local guidance on arm selection and positioning.",
      "Record the reading, arm, position and method when relevant. A poorly sized cuff, talking, movement or unsupported arm can affect the result. If a reading is unexpected and the patient is stable, check technique and repeat as appropriate. Review trends and symptoms including dizziness, chest discomfort and new weakness. A diagnosis needs clinical assessment.",
      "After sitting upright, a postoperative patient develops dizziness and cool skin with a new fall in measured pressure. Make the patient safe, get help and report symptoms and trends. Avoid making the patient stand solely to complete additional measurements during deterioration.",
      "OSCE check: choose the correct cuff, support the arm, document the context and respond to a concerning change without delaying help for repeated readings."
    ],
    ar: [
      "يعكس الضغط الانقباضي ضغط الشرايين أثناء انقباض البطين. والضغط الانبساطي هو الضغط الأدنى بين الضربات. للقياس الروتيني لدى المريض المستقر، أتح الراحة عند الاقتضاء واسند الذراع عند مستوى القلب واختر كُمًّا مناسبًا. اتبع تعليمات الجهاز والإرشادات المحلية لاختيار الذراع والوضعية.",
      "وثّق القراءة والذراع والوضعية والطريقة عند الحاجة. قد يؤثر مقاس الكُمّ غير المناسب أو الكلام أو الحركة أو عدم إسناد الذراع في النتيجة. إذا كانت القراءة غير متوقعة والمريض مستقرًا، فتحقّق من التقنية وكرّر القياس عند الاقتضاء. راجع اتجاه القياسات والأعراض مثل الدوار والانزعاج الصدري والضعف الجديد. يتطلب التشخيص تقييمًا سريريًا.",
      "أصيب مريض بعد العملية بدوار وبرودة الجلد مع انخفاض جديد في الضغط بعد الجلوس. أمّن سلامته واطلب المساعدة وأبلغ عن الأعراض واتجاه القياسات. تجنّب إجباره على الوقوف لمجرد إكمال قياسات إضافية أثناء التدهور.",
      "في الاختبار العملي، اختر الكُمّ الصحيح واسند الذراع ووثّق السياق واستجب للتغير المقلق دون تأخير طلب المساعدة لإعادة القياس."
    ]
  },
  spo2: {
    en: [
      "A pulse oximeter uses light to estimate the percentage of hemoglobin carrying oxygen. Choose a suitable probe and site, keep the limb still and wait for a stable measurement with an adequate signal. Compare the displayed pulse with the patient’s pulse when checking plausibility. Record the reading and whether it was obtained on room air or oxygen.",
      "Motion, poor perfusion, cold skin and nail products can affect accuracy. Performance may also vary with skin pigmentation. Review the prescribed target and local oxygen policy. Oxygen saturation does not measure carbon dioxide, ventilation or the total amount of hemoglobin available to carry oxygen.",
      "A patient receiving oxygen has an apparently acceptable saturation but becomes breathless or drowsy. Assess breathing effort and alertness and get prompt help. Report the oxygen device and setting, observed symptoms and saturation trend. Do not wait for the display to fall before escalating.",
      "Check signal quality, the patient’s clinical state and oxygen delivery. Escalate a concerning change even when the reading appears reassuring."
    ],
    ar: [
      "يستخدم مقياس التأكسج النبضي الضوء لتقدير نسبة الهيموغلوبين الحامل للأكسجين. اختر مجسًا وموضعًا مناسبين وثبّت الطرف وانتظر قراءة مستقرة بإشارة كافية. قارن النبض على الشاشة بنبض المريض عند التحقق من معقولية القراءة. وثّق القراءة وهل كانت على هواء الغرفة أم مع أكسجين.",
      "قد تؤثر الحركة وضعف التروية وبرودة الجلد ومستحضرات الأظافر في الدقة. وقد يختلف الأداء باختلاف تصبّغ الجلد. راجع النطاق المستهدف الموصوف وسياسة الأكسجين المحلية. لا يقيس التشبع ثاني أكسيد الكربون أو التهوية أو كمية الهيموغلوبين المتاح لحمل الأكسجين.",
      "يتلقى مريض أكسجينًا وتبدو قراءة تشبعه مقبولة لكنه يصبح ضيق النفس أو ناعسًا. قيّم جهد التنفس واليقظة واطلب مساعدة سريعة. أبلغ عن جهاز الأكسجين وإعداده والأعراض واتجاه التشبع. لا تنتظر انخفاض القراءة قبل التصعيد.",
      "تحقّق من جودة الإشارة وحالة المريض وطريقة إعطاء الأكسجين. صعّد عند تغير مقلق حتى لو بدت القراءة مطمئنة."
    ]
  },
  conscious: {
    en: [
      "Compare responsiveness with the patient’s usual level and recent assessments. Note whether the patient opens their eyes, follows a simple request, speaks coherently and moves as expected. Check that hearing, language and other communication needs have been considered. Within an acute ABCDE assessment, use the facility’s approved alertness scale and record the observed response.",
      "Changes in alertness may accompany impaired oxygenation, circulatory problems, low glucose, infection or medicines. Assess immediate threats and call for help promptly. Report the time first noticed and associated findings such as new weakness, speech change, abnormal breathing or recent sedating medicines. Check bedside glucose when authorized and appropriate.",
      "A previously alert patient becomes difficult to wake. Activate the local emergency response, assess and support airway and breathing within training and document the response to voice and other findings. Avoid oral food, drinks or medicines while swallowing safety is uncertain.",
      "Document the behavior you observed and how it differed from baseline. A sudden decline in responsiveness calls for urgent review."
    ],
    ar: [
      "قارن الاستجابة بالمستوى المعتاد للمريض والتقييمات الأخيرة. لاحظ هل يفتح عينيه ويتبع طلبًا بسيطًا ويتكلم بوضوح ويتحرك كما هو متوقع. راعِ السمع واللغة واحتياجات التواصل الأخرى. في تقييم ABCDE الحاد، استخدم مقياس اليقظة المعتمد بالمنشأة وسجّل الاستجابة الملحوظة.",
      "قد ترافق تغيرات اليقظة ضعف الأكسجة أو مشكلات الدوران أو انخفاض الغلوكوز أو العدوى أو الأدوية. قيّم الأخطار الفورية واطلب المساعدة سريعًا. أبلغ عن وقت الملاحظة الأولى والعلامات المصاحبة مثل ضعف جديد أو تغير الكلام أو تنفس غير طبيعي أو أدوية مهدّئة حديثة. قِس الغلوكوز بجانب السرير عندما تكون مخولًا وعند الاقتضاء.",
      "صعُب إيقاظ مريض كان يقظًا من قبل. فعّل الاستجابة الطارئة المحلية وقيّم مجرى الهواء والتنفس وادعمهما ضمن تدريبك ووثّق الاستجابة للصوت والنتائج الأخرى. تجنّب الطعام والشراب والأدوية الفموية ما دامت سلامة البلع غير مؤكدة.",
      "وثّق السلوك الملحوظ وكيف اختلف عن الحالة الأساسية. يستدعي التراجع المفاجئ في الاستجابة تقييمًا عاجلًا."
    ]
  },
  fluidchart: {
    en: [
      "Define the charting period and use consistent units. Include measured drinks, enteral feeds and flushes, and IV fluids according to local policy. Measure urine, vomit and drain output when ordered. Use a graduated container and label quantities that are estimated. Record time and source so the next nurse can reconcile the totals.",
      "Recorded net balance equals recorded intake minus recorded output. For example, 850 mL intake minus 600 mL output gives a recorded balance of positive 250 mL. The chart may omit unmeasured losses and cannot establish hydration by itself. Compare totals with urine trends, weight, symptoms and observations.",
      "You find a drink documented as offered but the cup is still half full. Measure or estimate what was actually consumed using the approved method and correct the record transparently. Report unexpectedly low urine or signs of fluid accumulation promptly.",
      "Check the time window, measure actual volumes, avoid double counting and communicate any incomplete data before interpreting net balance."
    ],
    ar: [
      "حدّد فترة التسجيل واستخدم وحدات ثابتة. أدرج المشروبات المقاسة والتغذية الأنبوبية والغسل والسوائل الوريدية وفق السياسة المحلية. قِس البول والقيء ومخرجات المصارف عند الطلب. استخدم وعاءً مدرّجًا وبيّن الكميات التقديرية. سجّل الوقت والمصدر ليتمكن الممرض التالي من مطابقة المجاميع.",
      "يساوي رصيد السوائل المسجّل المدخول المسجّل مطروحًا منه المطروح المسجّل. مثلًا، 850 mL مدخولًا ناقص 600 mL مطروحًا يعطي رصيدًا موجبًا قدره 250 mL. قد لا يشمل السجل الفقد غير المقاس ولا يحدد حالة الإماهة بمفرده. قارن المجاميع باتجاه البول والوزن والأعراض والملاحظات.",
      "وجدت مشروبًا سُجّل على أنه قُدّم، لكن نصفه لا يزال في الكوب. قِس أو قدّر الكمية المتناولة فعلًا بالطريقة المعتمدة وصحّح السجل بشفافية. أبلغ سريعًا عن انخفاض غير متوقع في البول أو علامات تراكم السوائل.",
      "راجع الفترة الزمنية وقِس الأحجام الفعلية وتجنّب العد المزدوج وبلّغ عن البيانات الناقصة قبل تفسير الرصيد."
    ]
  },
  specimen: {
    en: [
      "Before collecting a specimen, match the request to two approved patient identifiers. Confirm the sample type, source, container, timing and any preparation. Explain the collection and use appropriate hand hygiene and protection. Check with the laboratory if the requested requirements are unclear.",
      "Label the specimen at the point of collection according to policy. Where required, include the collection time and source. Package and transport it under the specified conditions. An incorrect container, an unlabeled sample or a transport delay may make a result unreliable or require recollection.",
      "A tube label and the request show different identifiers. Set the sample aside and notify the supervising nurse and laboratory. Follow their rejection and recollection procedure. Never guess whose blood is in the tube.",
      "OSCE check: verify identity, select the correct container, collect and label safely, and explain how you would handle a discrepancy."
    ],
    ar: [
      "قبل جمع العينة، طابق الطلب مع معرّفين معتمدين للمريض. تحقّق من نوع العينة ومصدرها والوعاء والتوقيت وأي تحضير. اشرح الإجراء ونظّف يديك واستخدم الوقاية المناسبة. استوضح من المختبر متطلبات الطلب عند غموضها.",
      "ضع بطاقة العينة في مكان الجمع حسب السياسة. أدرج وقت الجمع والمصدر عند الطلب. غلّف العينة وانقلها وفق الشروط المحددة. قد يجعل الوعاء الخاطئ أو غياب البطاقة أو تأخر النقل النتيجة غير موثوقة أو يتطلب إعادة الجمع.",
      "تحمل بطاقة الأنبوب والطلب معرّفات مختلفة. اعزل العينة وأبلغ المشرف والمختبر. اتبع إجراءات الرفض وإعادة الجمع. لا تخمّن لمن يعود الدم في الأنبوب.",
      "في الاختبار العملي، تحقّق من الهوية واختر الوعاء الصحيح واجمع العينة وضع بطاقتها بأمان واشرح كيفية التعامل مع التعارض."
    ]
  },
  cbc: {
    en: [
      "A complete blood count reports red cells and related measures, white cells and platelets. Hemoglobin helps assess oxygen-carrying capacity, and mean corpuscular volume describes average red cell size. A differential shows the distribution of white cell types. Platelets help form the initial plug during clotting.",
      "Read the result with the lab’s reference interval and the patient’s prior results. Low hemoglobin can reflect several causes. White cell changes can occur with infection, inflammation or medicines. Platelet findings matter particularly when the patient is bleeding, bruising or due for a procedure.",
      "A patient with a falling hemoglobin becomes dizzy and pale after surgery. Assess within your role and report symptoms, observations and the trend promptly. Check for visible bleeding as appropriate and escalate any deterioration rather than waiting for another blood draw.",
      "Identify the affected component, compare with baseline and connect the result to symptoms before considering likely causes."
    ],
    ar: [
      "يعرض تعداد الدم الكامل الكريات الحمراء ومقاييسها والكريات البيضاء والصفائح. يساعد الهيموغلوبين على تقييم قدرة حمل الأكسجين، ويصف متوسط حجم الكرية حجم الكريات الحمراء في المتوسط. يبيّن العدّ التفريقي توزيع أنواع الكريات البيضاء. تساعد الصفائح على تكوين السدادة الأولية أثناء التخثر.",
      "اقرأ النتيجة مع المجال المرجعي للمختبر ونتائج المريض السابقة. ينخفض الهيموغلوبين لأسباب متعددة. قد تتغير الكريات البيضاء مع العدوى أو الالتهاب أو الأدوية. تكتسب نتائج الصفائح أهمية خاصة عند النزف أو التكدم أو اقتراب إجراء طبي.",
      "أصبح مريض بعد الجراحة شاحبًا وشعر بالدوار مع انخفاض الهيموغلوبين. قيّم ضمن دورك وأبلغ سريعًا عن الأعراض والملاحظات واتجاه التحاليل. تحرَّ النزف الظاهر عند الاقتضاء وصعّد التدهور دون انتظار عينة أخرى.",
      "حدّد المكوّن المتأثر وقارنه بالقيم السابقة واربط النتيجة بالأعراض قبل التفكير في الأسباب المحتملة."
    ]
  },
  electrolytes: {
    en: [
      "An electrolyte panel commonly includes sodium, potassium, chloride and bicarbonate reported as total carbon dioxide on many chemistry panels. These measurements help assess fluid regulation, neuromuscular function and acid–base balance. Read the exact panel, units and local reference intervals before interpreting a result.",
      "Review vomiting, diarrhea, kidney function, recent fluids and medicines such as diuretics. Compare the result with prior values. Sample hemolysis can raise measured potassium. Follow the laboratory and clinical escalation pathway for a critical or unexpected result even when a sampling problem is possible.",
      "A patient taking a diuretic develops weakness and an abnormal potassium result. Report the value, units, symptoms and recent therapy promptly. Observe and obtain further measurements as directed. Electrolyte replacement requires an authorized order and monitoring plan.",
      "Use the panel and clinical context together. A flagged result, a critical result and a confirmed diagnosis carry different meanings."
    ],
    ar: [
      "تتضمن لوحة الشوارد غالبًا الصوديوم والبوتاسيوم والكلوريد والبيكربونات التي تُعرض كإجمالي ثاني أكسيد الكربون في كثير من تحاليل الكيمياء. تساعد القياسات على تقييم تنظيم السوائل ووظيفة الأعصاب والعضلات والتوازن الحمضي القاعدي. اقرأ الفحوص الفعلية والوحدات والمجالات المرجعية المحلية قبل التفسير.",
      "راجع القيء والإسهال ووظيفة الكلى والسوائل الحديثة والأدوية مثل المدرّات. قارن بالقيم السابقة. قد يرفع انحلال كريات الدم في العينة قيمة البوتاسيوم المقاسة. اتبع مسار التصعيد المخبري والسريري للنتائج الحرجة أو غير المتوقعة حتى عند احتمال وجود مشكلة بالعينة.",
      "ظهر ضعف لدى مريض يتناول مدرًّا وخرجت نتيجة بوتاسيوم غير طبيعية. أبلغ سريعًا بالقيمة والوحدة والأعراض والعلاج الحديث. راقب وأجرِ القياسات الإضافية حسب التوجيه. يتطلب تعويض الشوارد أمرًا معتمدًا وخطة مراقبة.",
      "فسّر اللوحة مع السياق السريري. تختلف دلالة الإشارة إلى قيمة خارج المجال عن القيمة الحرجة وعن التشخيص المؤكد."
    ]
  },
  creatinine: {
    en: [
      "Creatinine comes from normal muscle metabolism and is cleared mainly by the kidneys. Rising levels can suggest reduced filtration. Muscle mass and other factors affect the concentration. The estimated glomerular filtration rate uses creatinine and other variables to estimate filtration and is harder to interpret when creatinine is changing rapidly.",
      "Find a prior result and compare it with recent values and urine output. Review fluid losses, illness and medication exposure. A single creatinine value can miss a meaningful rise from a low baseline. Conversely, a stable higher result can reflect an established baseline.",
      "Following vomiting and poor intake, a patient’s creatinine rises and their urine output drops. Report the trend, time course and accompanying symptoms. Confirm what was actually measured and review the treatment and monitoring plan with your supervisor.",
      "Baseline and change over time matter. A patient can have impaired filtration while still passing urine."
    ],
    ar: [
      "ينتج الكرياتينين عن الاستقلاب العضلي المعتاد وتتخلص منه الكليتان أساسًا. قد يشير ارتفاعه إلى انخفاض الترشيح، ويتأثر تركيزه بكتلة العضلات وعوامل أخرى. يستخدم معدل الترشيح الكبيبي المقدّر الكرياتينين ومتغيرات أخرى ويصعب تفسيره عندما يتغير الكرياتينين بسرعة.",
      "ابحث عن قيمة سابقة وقارنها بالقيم الحديثة وبكمية البول. راجع فقد السوائل والمرض والتعرض للأدوية. قد تخفي قراءة واحدة زيادة مهمة عن قيمة أساسية منخفضة. وقد تعبّر نتيجة أعلى لكنها ثابتة عن القيمة المعتادة.",
      "ارتفع الكرياتينين لدى مريض بعد القيء وقلة المدخول وانخفضت كمية البول. أبلغ عن اتجاه القيم وتوقيت التغير والأعراض المصاحبة. تأكد مما قيس بالفعل وراجع خطة العلاج والمراقبة مع المشرف.",
      "تؤثر القيمة الأساسية والتغير مع الزمن في التفسير. قد يضعف الترشيح مع استمرار إنتاج البول."
    ]
  },
  labflags: {
    en: [
      "Laboratories use reference intervals that depend on the test, method and population. Confirm the units, collection time and applicable interval. A value can fall outside the range without indicating an urgent problem. A critical value requires immediate communication under the local policy. Symptoms can also warrant escalation when a result is within range.",
      "Compare current and prior measurements in matching units. Check possible specimen problems and relevant context such as fasting, medication timing or recent treatment. Report important findings using the exact result, the collection time and the patient’s current condition. Document the recipient and action as required.",
      "The laboratory phones a critical result while the patient appears well. Verify the patient and result, use read-back if required, and notify the responsible clinician promptly. Seek supervised assessment and record the handoff.",
      "Distinguish a reference flag from a critical notification. Neither substitutes for assessing the patient."
    ],
    ar: [
      "تستخدم المختبرات مجالات مرجعية تختلف حسب الاختبار والطريقة والفئة السكانية. تحقّق من الوحدة ووقت الجمع والمجال المناسب. قد تقع قيمة خارج المجال دون أن تمثل مشكلة عاجلة. تتطلب القيمة الحرجة إبلاغًا فوريًا وفق السياسة المحلية. وقد تستدعي الأعراض التصعيد حتى عندما تكون النتيجة ضمن المجال.",
      "قارن القياسات الحالية والسابقة بوحدات متماثلة. تحرّ مشكلات العينة المحتملة والسياق مثل الصيام أو توقيت الدواء أو العلاج الأخير. أبلغ عن النتائج المهمة بذكر القيمة الدقيقة ووقت الجمع وحالة المريض الحالية. وثّق متلقي البلاغ والإجراء حسب المتطلبات.",
      "أبلغ المختبر هاتفيًا عن نتيجة حرجة والمريض يبدو بحالة جيدة. تحقّق من الهوية والنتيجة وأعد قراءتها عند اشتراط ذلك وأبلغ المسؤول السريري فورًا. اطلب التقييم تحت الإشراف ووثّق نقل البلاغ.",
      "ميّز الإشارة إلى خروج قيمة عن المجال من البلاغ عن قيمة حرجة. ولا يغني أي منهما عن تقييم المريض."
    ]
  },
  culture: {
    en: [
      "A culture checks whether microorganisms grow from a specimen. The report may identify an organism and describe susceptibility to selected medicines. The quality and source of the sample affect interpretation. Growth can represent infection, colonization or contamination, depending on the specimen and symptoms.",
      "Use the correct site, timing, technique and container. Collect before antimicrobial treatment when ordered and feasible without delaying urgent care. Label the source precisely and transport promptly under the laboratory’s instructions. Preliminary and final results can differ, so check which is being reported.",
      "A preliminary report identifies growth after treatment has started. Inform the team according to policy and report any clinical changes. Check the authorized plan for monitoring and follow-up results. Treatment decisions depend on the full clinical picture.",
      "A positive culture does not establish infection by itself. Collection quality, specimen source and patient symptoms guide interpretation."
    ],
    ar: [
      "يتحقق الزرع من نمو الكائنات الدقيقة من العينة. قد يحدد التقرير الكائن ويصف حساسيته لأدوية مختارة. تؤثر جودة العينة ومصدرها في التفسير. قد يمثل النمو عدوى أو استعمارًا أو تلوثًا بحسب العينة والأعراض.",
      "التزم بالموضع والتوقيت والتقنية والوعاء الصحيح. اجمع العينة قبل العلاج المضاد للميكروبات عند طلب ذلك وإمكانه دون تأخير رعاية عاجلة. حدّد المصدر بدقة على البطاقة وانقل العينة سريعًا حسب تعليمات المختبر. قد تختلف النتيجة الأولية عن النهائية، لذا تحقّق مما أُبلغ عنه.",
      "أظهر تقرير أولي نموًا بعد بدء العلاج. أبلغ الفريق حسب السياسة واذكر أي تغيرات سريرية. راجع الخطة المعتمدة للمراقبة ومتابعة النتائج. تعتمد قرارات العلاج على الصورة السريرية المتكاملة.",
      "لا يثبت الزرع الإيجابي العدوى وحده. تسترشد قراءة النتيجة بجودة الجمع والمصدر وأعراض المريض."
    ]
  },
  labprep: {
    en: [
      "Start with the exact test and laboratory instructions. Some tests require fasting, timed collection, or a sample before or after treatment. Ask when the patient last ate or drank and when they took relevant medicines or supplements. Use written instructions and teach-back to confirm that the patient understands the preparation.",
      "Check whether plain water is allowed and whether the patient needs a fasting or medication plan from the care team. Avoid independently omitting treatment. Patients using glucose-lowering medicines may need specific instructions when fasting. Record deviations and timing so the team can decide whether to collect or reschedule.",
      "A patient arrives for a fasting test after breakfast. Record what they consumed and when, then contact the laboratory or supervising nurse. If the test is urgent, clarify the collection plan promptly.",
      "Exam point: preparation is test-specific. Accurate communication about what happened protects the interpretation of the result."
    ],
    ar: [
      "ابدأ بالفحص المحدد وتعليمات المختبر. قد يتطلب الفحص صيامًا أو جمعًا في وقت معين أو عينة قبل العلاج أو بعده. اسأل عن آخر طعام أو شراب وتوقيت الأدوية والمكمّلات ذات الصلة. استخدم التعليمات المكتوبة واطلب من المريض شرحها بكلماته للتحقق من فهمها.",
      "تحقّق من السماح بالماء العادي ومن حاجة المريض إلى خطة للصيام أو الأدوية من الفريق. تجنّب إيقاف العلاج من تلقاء نفسك. قد يحتاج من يستخدم أدوية خافضة للسكر إلى تعليمات خاصة عند الصيام. وثّق أي اختلاف وتوقيته ليقرر الفريق الجمع أو إعادة الموعد.",
      "حضر مريض لفحص صائم بعد الإفطار. سجّل ما تناوله ووقته ثم تواصل مع المختبر أو الممرض المشرف. إذا كان الفحص عاجلًا فاستوضح خطة الجمع بسرعة.",
      "نقطة اختبارية: يختلف التحضير حسب الفحص. يساعد البلاغ الدقيق عمّا حدث على تفسير النتيجة."
    ]
  },
  labglucose: {
    references: [["NIDDK · Diabetes tests and diagnosis", "https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis"]],
    en: [
      "A laboratory plasma glucose result measures glucose at the time of collection. A fasting sample follows prescribed preparation, whereas a random sample can be taken regardless of the last meal. An oral glucose tolerance test uses timed samples after a standardized glucose drink. HbA1c answers a different question by reflecting glucose exposure over the preceding months.",
      "Record collection time, fasting status and recent treatment when relevant. Compare values only after checking units and context. A bedside meter helps guide immediate monitoring, while laboratory tests and accepted criteria are used for diagnosis. In the absence of unequivocal hyperglycemia, an abnormal diagnostic result generally requires confirmation.",
      "A sample labeled fasting was taken after breakfast. Report the timing to the supervising nurse and laboratory and follow instructions about correcting the record or repeating the sample. Symptomatic patients still need prompt assessment.",
      "Identify which test was collected and under what conditions before applying a diagnostic threshold."
    ],
    ar: [
      "تقيس نتيجة غلوكوز البلازما في المختبر مستوى الغلوكوز عند جمع العينة. تُجمع عينة الصيام بعد التحضير المحدد، بينما يمكن جمع العينة العشوائية بغض النظر عن آخر وجبة. يستخدم اختبار تحمّل الغلوكوز الفموي عينات موقّتة بعد شراب غلوكوز معياري. ويعكس الهيموغلوبين السكري (HbA1c) التعرض للغلوكوز خلال الأشهر السابقة.",
      "سجّل وقت الجمع وحالة الصيام والعلاج الحديث عند الاقتضاء. راجع الوحدات والسياق قبل مقارنة القيم. يفيد الجهاز بجانب السرير للمراقبة الفورية، بينما تُستخدم الفحوص المخبرية والمعايير المعتمدة للتشخيص. عند غياب فرط سكر واضح، تحتاج النتيجة التشخيصية غير الطبيعية عادةً إلى تأكيد.",
      "جُمعت بعد الإفطار عينة موسومة بأنها صيامية. أبلغ المشرف والمختبر بالتوقيت واتبع التعليمات لتصحيح السجل أو إعادة العينة. ويظل المريض الذي تظهر عليه أعراض بحاجة إلى تقييم سريع.",
      "حدّد الفحص وظروف جمعه قبل تطبيق حد تشخيصي."
    ]
  },
  urinalysis: {
    en: [
      "Urinalysis can include appearance, dipstick chemistry and microscopy. Specific gravity describes how concentrated the urine is. Protein, blood, glucose or ketones can have several explanations. Leukocyte esterase and nitrite can support evaluation for urinary infection in the right setting, interpreted alongside symptoms and other findings.",
      "Check whether the request calls for a clean-catch midstream sample or another method. Explain local collection instructions, use the specified container and avoid touching its inside. Label and send the specimen promptly as directed. Report possible contamination, including menstrual blood, so the result can be interpreted appropriately.",
      "A patient with burning urination reports that they touched the inside of the container. Ask the supervising nurse or laboratory whether recollection is required. Report fever, flank pain or worsening observations promptly and include when symptoms began.",
      "Urinalysis and urine culture answer different questions. Read each result alongside symptoms and sample quality."
    ],
    ar: [
      "قد يشمل تحليل البول المظهر والكيمياء بشريط الفحص والفحص المجهري. تصف الكثافة النوعية مدى تركّز البول. وقد يكون للبروتين أو الدم أو الغلوكوز أو الكيتونات عدة تفسيرات. يدعم إستراز الكريات البيضاء والنتريت تقييم عدوى المسالك في السياق المناسب مع الأعراض وسائر النتائج.",
      "تحقّق هل يتطلب الطلب عينة نظيفة من منتصف مجرى البول أو طريقة أخرى. اشرح تعليمات الجمع المحلية واستخدم الوعاء المحدد وتجنّب لمس داخله. ضع بطاقة العينة وأرسلها سريعًا حسب التوجيه. أبلغ عن احتمال التلوث، بما في ذلك دم الحيض، لتفسير النتيجة على نحو ملائم.",
      "أخبر مريض يشكو حرقة التبوّل أنه لمس داخل الوعاء. اسأل المشرف أو المختبر هل يلزم إعادة الجمع. أبلغ بسرعة عن الحمى أو ألم الخاصرة أو تدهور العلامات واذكر متى بدأت الأعراض.",
      "يجيب تحليل البول وزرع البول عن أسئلة مختلفة. اقرأ كل نتيجة مع الأعراض وجودة العينة."
    ]
  },
  glucose: {
    en: [
      "Bedside blood glucose testing helps monitor treatment and assess symptoms such as sweating, shaking or new confusion. Verify identity, timing and units. Use the approved meter and matching strips. Perform quality checks according to the device and facility policy. Explain the procedure and select a sampling site as instructed.",
      "Use hand hygiene, gloves and a single-use, auto-disabling fingerstick device for assisted monitoring. Dispose of the lancet promptly and clean and disinfect shared meters as directed by their manufacturer. Use a clean, dry sampling site and record the result, time, meal or medicine context and actions taken.",
      "A patient becomes shaky and confused. Get prompt help, check glucose if authorized and follow the local hypoglycemia pathway. Do not give anything orally if swallowing is unsafe. If the reading conflicts with the clinical picture, report it and request confirmation according to policy while responding to deterioration.",
      "OSCE check: confirm timing and identity, prevent cross-contamination, recognize an unexpected result and document follow-up."
    ],
    ar: [
      "يساعد قياس غلوكوز الدم بجانب السرير على متابعة العلاج وتقييم أعراض مثل التعرق والرجفة والارتباك الجديد. تحقّق من الهوية والتوقيت والوحدات. استخدم الجهاز المعتمد والشرائط المتوافقة ونفّذ فحوص الجودة وفق تعليمات الجهاز والمنشأة. اشرح الإجراء واختر موضع العينة حسب التوجيه.",
      "نظّف يديك وارتدِ القفازات واستخدم أداة وخز للإصبع أحادية الاستخدام تتعطل تلقائيًا عند مساعدة المريض في القياس. تخلّص من أداة الوخز سريعًا ونظّف الأجهزة المشتركة وطهّرها وفق توجيهات الشركة. استخدم موضعًا نظيفًا وجافًا وسجّل النتيجة وتوقيتها وسياق الوجبة أو الدواء والإجراءات المتخذة.",
      "ظهرت رجفة وارتباك لدى مريض. اطلب المساعدة سريعًا وقِس الغلوكوز إذا كنت مخولًا واتبع مسار نقص السكر المحلي. تجنّب إعطاء أي شيء فمويًا عند غياب سلامة البلع. إذا خالفت القراءة الصورة السريرية فأبلغ عنها واطلب تأكيدها وفق السياسة مع الاستجابة للتدهور.",
      "في الاختبار العملي، تحقّق من التوقيت والهوية وامنع انتقال التلوث وتعرّف على النتيجة غير المتوقعة ووثّق المتابعة."
    ]
  },
  sodiumbasic: {
    en: [
      "Sodium is the main positively charged ion outside cells and contributes to the balance of water between compartments. Serum sodium is a concentration. It reflects the relationship between water and dissolved sodium and cannot establish whether total body sodium or overall fluid volume is low or high by itself.",
      "Review recent fluid intake and losses, medications, IV fluids, weight and other observations. Both low and high sodium can affect the nervous system. Urgency depends on the change, symptoms and clinical context. Follow the reporting pathway for a critical value and avoid independently changing fluids or attempting correction.",
      "A patient with an abnormal sodium result becomes newly confused. Escalate promptly and report the current and previous result, timing, fluid record and neurologic changes. Seek emergency help for a seizure or markedly reduced responsiveness.",
      "Read the sodium result alongside the fluid assessment and trend. Correction requires an authorized plan and repeat monitoring."
    ],
    ar: [
      "الصوديوم هو الأيون الموجب الرئيس خارج الخلايا ويسهم في توازن الماء بين الحيّزات. صوديوم المصل تركيز يعبّر عن العلاقة بين الماء والصوديوم المذاب ولا يحدد بمفرده انخفاض أو ارتفاع كمية الصوديوم الكلية أو حجم السوائل.",
      "راجع مدخول السوائل وفقدانها مؤخرًا والأدوية والسوائل الوريدية والوزن وسائر الملاحظات. قد يؤثر انخفاض الصوديوم وارتفاعه في الجهاز العصبي. تتوقف درجة الاستعجال على التغير والأعراض والسياق السريري. اتبع مسار الإبلاغ عن القيمة الحرجة وتجنّب تعديل السوائل أو محاولة التصحيح بقرار منفرد.",
      "أصيب مريض بنتيجة صوديوم غير طبيعية بارتباك جديد. صعّد سريعًا وأبلغ عن النتيجة الحالية والسابقة والتوقيت وسجل السوائل والتغير العصبي. اطلب مساعدة طارئة عند الاختلاج أو التراجع الشديد في الاستجابة.",
      "اقرأ قيمة الصوديوم مع تقييم السوائل والاتجاه. يتطلب التصحيح خطة معتمدة ومراقبة متكررة."
    ]
  },
  potassiumbasic: {
    en: [
      "Most potassium is inside cells. The smaller circulating fraction is important for electrical activity in muscles, nerves and the heart. Kidney function, medicines, gastrointestinal losses and movement of potassium between cells and blood can affect the measured concentration.",
      "Compare the result with the previous value, kidney function and clinical findings. Sample hemolysis can falsely raise potassium. Clinical urgency still depends on the value, the patient and local policy. Use the critical-result pathway and follow instructions for repeat collection and ECG assessment when indicated.",
      "A laboratory reports a critical potassium value and flags possible hemolysis. Verify identity and report both details promptly. Assess the patient within your role and obtain the repeat sample and monitoring as directed. Do not wait for symptoms before reporting.",
      "Potassium changes can affect cardiac rhythm. Follow authorized replacement or treatment orders and the required monitoring."
    ],
    ar: [
      "يوجد معظم البوتاسيوم داخل الخلايا. ويسهم الجزء الأصغر في الدم في النشاط الكهربائي للعضلات والأعصاب والقلب. قد تؤثر وظيفة الكلى والأدوية والفقد الهضمي وانتقال البوتاسيوم بين الخلايا والدم في التركيز المقاس.",
      "قارن النتيجة بالقيمة السابقة ووظيفة الكلى والملاحظات السريرية. قد يرفع انحلال الدم بالعينة البوتاسيوم بشكل كاذب. وتظل درجة الاستعجال مرتبطة بالقيمة والمريض والسياسة المحلية. اتبع مسار القيم الحرجة وتعليمات إعادة الجمع وتخطيط القلب عند الحاجة.",
      "أبلغ المختبر عن بوتاسيوم حرج مع احتمال انحلال الدم. تحقّق من الهوية وأبلغ سريعًا عن الأمرين. قيّم المريض ضمن دورك وأعد جمع العينة والمراقبة حسب التوجيه. لا تنتظر الأعراض قبل الإبلاغ.",
      "قد تؤثر تغيرات البوتاسيوم في نظم القلب. اتبع أوامر التعويض أو العلاج المعتمدة والمراقبة المطلوبة."
    ]
  },
  diabetes: {
    en: [
      "In type 1 diabetes, the body makes very little insulin after immune destruction of pancreatic beta cells. In type 2, tissues respond less well to insulin and insulin production can become insufficient. Chronic hyperglycemia can damage nerves, kidneys, eyes and blood vessels.",
      "Review glucose trends with meals, activity, illness and treatment. Ask about thirst, frequent urination and unexplained weight loss. During illness, follow the prescribed monitoring and sick-day plan. Teach the patient how to check their feet and when to seek help for a new wound.",
      "A patient with type 1 diabetes develops vomiting, deep breathing and increasing drowsiness. Escalate urgently for possible ketoacidosis. Report recent insulin, glucose and ketone results if available, without delaying help.",
      "Hypoglycemia and hyperglycemia may both change alertness. Check glucose when authorized and interpret the finding with symptoms and medication timing."
    ],
    ar: [
      "في السكري من النوع الأول ينتج الجسم مقدارًا ضئيلًا جدًا من الإنسولين بعد تدمير مناعي لخلايا بيتا البنكرياسية. وفي النوع الثاني تقل استجابة الأنسجة للإنسولين وقد يصبح إفرازه غير كافٍ. قد يضر فرط السكر المزمن بالأعصاب والكليتين والعينين والأوعية.",
      "راجع اتجاه الغلوكوز مع الطعام والنشاط والمرض والعلاج. اسأل عن العطش والتبوّل المتكرر ونقص الوزن غير المفسَّر. اتبع خطة المراقبة وأيام المرض الموصوفة. علّم المريض فحص قدميه ومتى يطلب المساعدة لجرح جديد.",
      "ظهر قيء وتنفس عميق ونعاس متزايد لدى مريض بالنوع الأول. صعّد عاجلًا لاحتمال الحماض الكيتوني. أبلغ عن آخر جرعات الإنسولين ونتائج الغلوكوز والكيتونات إن توفرت دون تأخير طلب المساعدة.",
      "قد يؤثر نقص السكر وفرطه في اليقظة. افحص الغلوكوز عند السماح وفسّر النتيجة مع الأعراض وتوقيت الدواء."
    ]
  },
  hypertension: {
    en: [
      "Blood pressure is the force of blood against artery walls. Persistent elevation can damage the heart, kidneys, brain and blood vessels even without symptoms. Diagnosis generally depends on appropriately measured and confirmed readings.",
      "Use an appropriate cuff and standardized technique. Compare repeated results with previous readings and ask about symptoms, medication adherence and adverse effects. Support the prescribed home monitoring plan and make sure the patient can explain when to seek help.",
      "A patient with markedly raised blood pressure develops new speech difficulty. Activate the emergency pathway, record symptom onset or last known well time if available, and report the reading without delaying help for repeat measurements.",
      "A high reading requires interpretation. Acute neurologic symptoms, chest pain or breathing difficulty change the urgency."
    ],
    ar: [
      "ضغط الدم هو قوة دفع الدم على جدران الشرايين. قد يؤذي ارتفاعه المستمر القلب والكلى والدماغ والأوعية حتى دون أعراض. يعتمد التشخيص عادةً على قياسات سليمة ومؤكَّدة.",
      "استخدم كُمًّا مناسبًا وطريقة معيارية. قارن القياسات المتكررة بالقيم السابقة واسأل عن الأعراض والالتزام بالأدوية وآثارها الضارة. ادعم خطة المراقبة المنزلية الموصوفة وتحقّق من معرفة المريض متى يطلب المساعدة.",
      "ظهرت صعوبة كلام جديدة لدى مريض ضغطه مرتفع جدًا. فعّل مسار الطوارئ وسجّل بدء الأعراض أو آخر وقت معروف بحالته المعتادة إن توفر، وأبلغ عن القراءة دون تأخير المساعدة لإعادة القياس.",
      "تحتاج القراءة المرتفعة إلى تفسير. تغيّر الأعراض العصبية الحادة أو ألم الصدر أو صعوبة التنفس درجة الاستعجال."
    ]
  },
  asthma: {
    en: [
      "Asthma involves variable narrowing of the airways and inflammation. Patients may experience wheeze, cough, chest tightness or breathlessness. Symptoms can vary over time and with triggers such as viral illnesses, allergens or exercise.",
      "Ask about symptom frequency, nighttime waking, reliever use and recent exacerbations. During an episode observe ability to speak, breathing effort and alertness. Check the inhaler technique and spacer use where appropriate. Explain the roles of prescribed medicines using the patient’s written asthma plan.",
      "A breathless patient can only speak a few words and is becoming exhausted. Call for emergency help. Report symptoms, recent inhaler use and response. Follow the acute asthma pathway within your training.",
      "Wheeze can lessen when airflow is severely reduced. Assess effort, alertness and ability to speak instead of judging severity by wheeze alone."
    ],
    ar: [
      "يتضمن الربو تضيقًا متغيرًا والتهابًا في الممرات الهوائية. قد يعاني المريض الأزيز أو السعال أو ضيق الصدر أو ضيق النفس. تتغير الأعراض مع الوقت ومع محفزات مثل العدوى الفيروسية والمحسسات والجهد.",
      "اسأل عن تكرار الأعراض والاستيقاظ ليلًا واستخدام دواء التخفيف والنوبات الأخيرة. راقب القدرة على الكلام وجهد التنفس واليقظة أثناء النوبة. افحص طريقة استخدام البخاخ والحجرة المساعدة عند الاقتضاء. اشرح أدوار الأدوية الموصوفة باستخدام خطة الربو المكتوبة.",
      "لا يستطيع مريض ضيق النفس إلا نطق بضع كلمات ويزداد إنهاكًا. اطلب المساعدة الطارئة وأبلغ عن الأعراض والبخاخات المستعملة حديثًا والاستجابة. اتبع مسار الربو الحاد ضمن تدريبك.",
      "قد يخف الأزيز عندما ينخفض تدفق الهواء بشدة. قيّم الجهد واليقظة والقدرة على الكلام بدل الحكم على الشدة من الأزيز وحده."
    ]
  },
  pneumonia: {
    en: [
      "Pneumonia is infection of lung tissue. Inflammation and fluid in the air sacs can impair oxygen transfer. Cough, fever, breathlessness and pain with deep breathing may occur. Older patients may present with new confusion or functional decline.",
      "Monitor breathing rate, effort, saturation in context of oxygen delivery, temperature, alertness and intake. Review the treatment plan and response. Use the applicable infection precautions and support authorized positioning, mobility and hydration. Report clinical decline promptly.",
      "A patient treated for pneumonia develops increasing breathing effort and needs more oxygen to stay within the prescribed range. Seek urgent review and report the change, device, settings and other vital sign trends.",
      "Assess the trajectory and the patient’s work of breathing. A single saturation or temperature cannot show whether the illness is improving."
    ],
    ar: [
      "الالتهاب الرئوي عدوى في نسيج الرئة. قد يضعف الالتهاب والسائل في الحويصلات انتقال الأكسجين. قد يظهر سعال وحمى وضيق نفس وألم مع التنفس العميق. وقد يظهر لدى المسن ارتباك جديد أو تراجع وظيفي.",
      "راقب معدل التنفس وجهده والتشبع في سياق الأكسجين والحرارة واليقظة والمدخول. راجع خطة العلاج والاستجابة. استخدم احتياطات العدوى المناسبة وادعم الوضعية والحركة والإماهة المصرح بها. أبلغ سريعًا عن التدهور.",
      "ازداد جهد التنفس لدى مريض يُعالج من الالتهاب الرئوي واحتاج أكسجينًا أكثر للبقاء ضمن النطاق الموصوف. اطلب مراجعة عاجلة وأبلغ عن التغير والجهاز والإعدادات واتجاه العلامات الحيوية.",
      "قيّم مسار الحالة وجهد التنفس. لا تكفي قراءة واحدة للتشبع أو الحرارة لمعرفة التحسن."
    ]
  },
  uti: {
    en: [
      "Lower urinary tract infection may cause burning, urgency, frequency or suprapubic discomfort. Fever, flank pain or systemic illness can indicate more extensive infection. A urine result needs clinical interpretation because bacteria may be present without symptoms.",
      "Ask about symptoms and onset, recent procedures, catheter use and prior treatment. Collect a sample when ordered using the specified method. For an indwelling catheter, use the designated sampling port according to policy. Do not obtain a culture from the drainage bag.",
      "A patient with dysuria develops fever and flank pain. Report the symptoms and observations promptly and follow the local escalation pathway if they appear unwell. Record specimen timing and any antibiotics already received.",
      "Cloudy urine or a positive culture alone does not establish symptomatic UTI. Interpret with symptoms and specimen quality."
    ],
    ar: [
      "قد تسبب عدوى المسالك البولية السفلية حرقة وإلحاحًا وتكرار التبوّل أو انزعاجًا فوق العانة. قد تشير الحمى أو ألم الخاصرة أو الاعتلال العام إلى عدوى أوسع. تحتاج نتيجة البول إلى تفسير سريري لأن البكتيريا قد توجد دون أعراض.",
      "اسأل عن الأعراض وبدايتها والإجراءات الحديثة والقسطرة والعلاج السابق. اجمع العينة عند طلبها بالطريقة المحددة. عند وجود قسطرة دائمة استخدم منفذ أخذ العينات المخصص حسب السياسة. لا تأخذ زرعًا من كيس التصريف.",
      "ظهرت حمى وألم خاصرة لدى مريض يشكو حرقة البول. أبلغ سريعًا عن الأعراض والقياسات واتبع مسار التصعيد المحلي إذا بدا متوعكًا. سجّل توقيت العينة وأي مضادات تلقّاها.",
      "لا يثبت البول العكر أو الزرع الإيجابي وحده عدوى عرضية. فسّر النتيجة مع الأعراض وجودة العينة."
    ]
  },
  anemia: {
    en: [
      "Anemia is a reduction in hemoglobin below an appropriate reference threshold. It lowers oxygen-carrying capacity and can result from blood loss, reduced production or increased red cell destruction. Fatigue, dyspnea on exertion and dizziness are possible.",
      "Compare hemoglobin with baseline and note the red cell indices. Ask about bleeding, diet, chronic illness and relevant medicines. Look for rapid changes and signs of poor perfusion. The underlying cause guides treatment, so a low value does not by itself justify iron.",
      "A patient with falling hemoglobin reports black stools and becomes faint when sitting. Keep them safe, call for urgent help and report bleeding clues and observations. Follow the local emergency pathway if unstable.",
      "Pulse oximetry measures saturation of available hemoglobin. A normal reading can coexist with reduced oxygen-carrying capacity in anemia."
    ],
    ar: [
      "فقر الدم انخفاض الهيموغلوبين عن الحد المرجعي المناسب. يقلل قدرة حمل الأكسجين وقد ينتج عن فقد الدم أو نقص الإنتاج أو زيادة تكسّر الكريات الحمراء. ومن أعراضه المحتملة التعب وضيق النفس مع الجهد والدوار.",
      "قارن الهيموغلوبين بالقيمة الأساسية وراجع مؤشرات الكريات الحمراء. اسأل عن النزف والغذاء والأمراض المزمنة والأدوية ذات الصلة. تحرّ التغير السريع وعلامات ضعف التروية. يحدد السبب العلاج ولا تكفي قيمة منخفضة لبدء الحديد.",
      "أبلغ مريض ينخفض هيموغلوبينه عن براز أسود وكاد يُغمى عليه عند الجلوس. أمّن سلامته واطلب مساعدة عاجلة وأبلغ عن دلائل النزف والملاحظات. اتبع مسار الطوارئ المحلي عند عدم الاستقرار.",
      "يقيس مقياس التأكسج تشبع الهيموغلوبين المتاح. قد تترافق قراءة طبيعية مع ضعف قدرة حمل الأكسجين في فقر الدم."
    ]
  },
  dehydration: {
    en: [
      "Dehydration occurs when water losses exceed intake. Fever, vomiting, diarrhea and difficulty obtaining drinks can contribute. Isolated dry mouth or dark urine is nonspecific. Assess recent intake and losses, urine output, dizziness, alertness and changes in weight and vital signs.",
      "Offer oral fluids only when consistent with swallowing and fluid plans. Review prescribed rehydration, record actual intake and losses and reassess response. Persistent losses may require clinical assessment of electrolytes and kidney function.",
      "A patient with diarrhea is faint, confused and passing little urine. Call for urgent help, prevent a fall and report the trend. Avoid forcing oral intake in someone who cannot swallow safely.",
      "Use trends and symptoms to judge urgency. The safest route and amount of replacement depend on the patient and authorized plan."
    ],
    ar: [
      "يحدث التجفاف عندما يتجاوز فقد الماء مدخوله. قد تسهم الحمى والقيء والإسهال وصعوبة الحصول على الشراب. لا يدل جفاف الفم أو البول الداكن وحده على السبب. قيّم المدخول والفقد الحديثين وكمية البول والدوار واليقظة وتغير الوزن والعلامات الحيوية.",
      "قدّم السوائل الفموية فقط إن وافقت خطتي البلع والسوائل. راجع الإماهة الموصوفة وسجّل المدخول والفقد الفعليين وأعد تقييم الاستجابة. قد يستدعي استمرار الفقد تقييم الشوارد ووظيفة الكلى.",
      "أصبح مريض مصاب بالإسهال مشوشًا وقارب الإغماء وقلّ بوله. اطلب مساعدة عاجلة وامنع السقوط وأبلغ عن اتجاه التغير. تجنّب إجبار من لا يستطيع البلع بأمان على الشرب.",
      "استند إلى الأعراض والاتجاهات لتحديد الاستعجال. يعتمد طريق التعويض وكميته على حالة المريض والخطة المعتمدة."
    ]
  },
  constipation: {
    en: [
      "Constipation can involve hard stools, difficult passage, infrequent stools or a feeling of incomplete emptying. Ask what is usual for this patient. Look for contributing medicines, reduced mobility, low intake and lack of privacy or toilet access.",
      "Review the stool record, fluid and food plan, activity and abdominal symptoms. Support safe toileting and options specified in the care plan. Discuss prescribed laxatives and their effect with your supervisor. Document stool consistency and ease of passage as well as frequency.",
      "A patient with several days without stool now has vomiting, progressive distension and severe pain. Seek urgent assessment before giving routine constipation treatment. Report recent stool and flatus if known.",
      "Change from baseline matters. Severe pain, vomiting, bleeding or failure to pass gas with distension warrants assessment."
    ],
    ar: [
      "قد يتضمن الإمساك برازًا صلبًا أو صعوبة في إخراجه أو قلة التبرز أو شعورًا بعدم الإفراغ. اسأل عمّا هو معتاد للمريض. تحرَّ الأدوية وقلة الحركة وضعف المدخول وغياب الخصوصية أو صعوبة الوصول للمرحاض.",
      "راجع سجل البراز وخطتي السوائل والغذاء والنشاط والأعراض البطنية. ادعم استخدام المرحاض بأمان والخيارات المحددة في الخطة. ناقش الملينات الموصوفة وأثرها مع المشرف. وثّق القوام وسهولة الإخراج إلى جانب التكرار.",
      "لم يتبرز مريض منذ أيام وظهر قيء وتمدد بطني متزايد وألم شديد. اطلب تقييمًا عاجلًا قبل إعطاء علاج الإمساك المعتاد. أبلغ عن آخر براز وغازات إن عُرفا.",
      "يهم التغير عن المعتاد. يستدعي الألم الشديد أو القيء أو النزف أو انقطاع الغازات مع التمدد تقييمًا."
    ]
  },
  edema: {
    en: [
      "Edema is excess fluid in tissues. It may result from raised vascular pressure, impaired lymph drainage, inflammation or lower plasma protein. Look at location, symmetry, onset and whether pressure leaves a temporary indentation. Some edema does not pit.",
      "Observe skin condition, discomfort, mobility and relevant symptoms. Compare with the other limb and earlier measurements where appropriate. Check weight, breathing and fluid trends when systemic retention is suspected. Protect vulnerable skin and follow the authorized plan for positioning or compression.",
      "A patient develops new swelling and pain in one calf. Promptly report it for assessment and avoid massaging the limb. If chest pain or breathlessness develops, activate emergency help.",
      "Differentiate new unilateral swelling from bilateral or generalized swelling. Report the pattern and associated symptoms without assigning a cause on appearance alone."
    ],
    ar: [
      "الوذمة زيادة السوائل في الأنسجة. قد تنتج عن ارتفاع الضغط الوعائي أو ضعف التصريف اللمفي أو الالتهاب أو نقص بروتينات البلازما. لاحظ الموضع والتماثل والبداية وما إذا ترك الضغط انطباعًا مؤقتًا. بعض الوذمات لا تترك انطباعًا.",
      "راقب الجلد والانزعاج والحركة والأعراض المرتبطة. قارن بالطرف الآخر والقياسات السابقة عند الاقتضاء. راجع الوزن والتنفس واتجاه السوائل عند الاشتباه بالاحتباس العام. احمِ الجلد الضعيف واتبع الخطة المعتمدة للوضعية أو الضغط العلاجي.",
      "ظهر تورم وألم جديدان في ربلة واحدة. أبلغ سريعًا للتقييم وتجنّب تدليك الطرف. فعّل الطوارئ عند ظهور ألم الصدر أو ضيق النفس.",
      "ميّز التورم الجديد أحادي الجانب من التورم الثنائي أو العام. أبلغ عن النمط والأعراض المصاحبة دون تحديد السبب من المظهر وحده."
    ]
  },
  heartfailure: {
    en: [
      "In heart failure, impaired filling or pumping limits the heart’s ability to meet the body’s needs. Congestion can cause breathlessness, difficulty lying flat or swelling. Low output may cause fatigue, cool extremities or reduced urine output.",
      "Compare breathing, edema, activity tolerance and weight with baseline. Use consistent conditions for ordered daily weights. Review fluid balance, relevant medicines and their effects. Teach the patient which changes to report and check that they understand the follow-up plan.",
      "A patient with heart failure develops sudden breathlessness at rest and increasing work of breathing. Activate urgent help according to local policy and report the symptoms, saturation and oxygen support, blood pressure and recent fluid trends.",
      "Look for both congestion and poor perfusion. A change from baseline can be more informative than one isolated observation."
    ],
    ar: [
      "في قصور القلب يحد اضطراب الامتلاء أو الضخ من قدرة القلب على تلبية احتياجات الجسم. قد يسبب الاحتقان ضيق النفس أو صعوبة الاستلقاء أو التورم. وقد يسبب انخفاض النتاج التعب وبرودة الأطراف أو قلة البول.",
      "قارن التنفس والوذمة وتحمل النشاط والوزن بالحالة الأساسية. استخدم ظروفًا متسقة عند الوزن اليومي المطلوب. راجع توازن السوائل والأدوية ذات الصلة وأثرها. علّم المريض التغيرات التي يجب الإبلاغ عنها وتحقق من فهم خطة المتابعة.",
      "ظهر ضيق نفس مفاجئ في الراحة وزيادة في جهد التنفس لدى مريض بقصور القلب. فعّل المساعدة العاجلة حسب السياسة وأبلغ عن الأعراض والتشبع ودعم الأكسجين والضغط واتجاهات السوائل الأخيرة.",
      "تحرَّ الاحتقان وضعف التروية معًا. قد يكون التغير عن الحالة الأساسية أغنى بالمعلومات من ملاحظة منفردة."
    ]
  },
  copdbasic: {
    en: [
      "Chronic obstructive pulmonary disease causes persistent airflow limitation. Chronic bronchitis and emphysema can contribute. Breathlessness, cough and sputum are common. An exacerbation is worsening beyond the person’s usual variation and can follow infection or another trigger.",
      "Ask about baseline activity and symptoms, inhaler use and prescribed oxygen. Monitor breathing effort, alertness and saturation against the prescribed target. Check inhaler technique and support smoking cessation and pulmonary rehabilitation referrals where appropriate.",
      "A patient develops increased sputum and breathlessness and is becoming drowsy. Seek urgent help. Report baseline, oxygen device and current symptoms. Follow the acute pathway and the ordered oxygen target.",
      "A saturation reading does not measure carbon dioxide. Review alertness and ventilation alongside oxygenation."
    ],
    ar: [
      "يؤدي مرض الانسداد الرئوي المزمن إلى محدودية مستمرة في تدفق الهواء. قد يسهم التهاب القصبات المزمن والنفاخ الرئوي. يشيع ضيق النفس والسعال والبلغم. التفاقم زيادة تتجاوز التغير المعتاد للمريض وقد يتبع عدوى أو محفزًا آخر.",
      "اسأل عن النشاط والأعراض المعتادة واستخدام البخاخ والأكسجين الموصوف. راقب الجهد واليقظة والتشبع مقارنة بالهدف الموصوف. تحقّق من تقنية البخاخ وادعم الإقلاع عن التدخين والإحالة للتأهيل الرئوي عند الاقتضاء.",
      "ازداد البلغم وضيق النفس لدى مريض وأخذ يشعر بالنعاس. اطلب مساعدة عاجلة وأبلغ عن حالته المعتادة وجهاز الأكسجين والأعراض الحالية. اتبع مسار التفاقم والهدف الموصوف للأكسجين.",
      "لا يقيس التشبع ثاني أكسيد الكربون. راجع اليقظة والتهوية مع الأكسجة."
    ]
  },
  vomiting: {
    en: [
      "Nausea is the sensation of needing to vomit. Vomiting can arise from infection, medicines, pregnancy, surgery or gastrointestinal and neurologic conditions. Ask about onset, frequency, triggers, contents, pain and whether the patient can keep down fluids and prescribed medicines.",
      "Assess alertness, aspiration risk, fluid balance and vital signs. Record the amount and appearance when possible. Give supportive and prescribed care within your role and reassess. Blood or coffee-ground material, severe pain, progressive distension or signs of poor perfusion require prompt assessment.",
      "A postoperative patient has repeated vomiting, abdominal swelling and worsening pain. Protect the airway, call for review and report the timing, output and recent medicines. Check the oral intake and treatment orders before proceeding.",
      "Identify the risk from vomiting and what may be driving it. Document response to antiemetics and ongoing losses."
    ],
    ar: [
      "الغثيان شعور بالرغبة في القيء. وقد ينشأ القيء عن العدوى أو الأدوية أو الحمل أو الجراحة أو اضطرابات الجهاز الهضمي والجهاز العصبي. اسأل عن البداية والتكرار والمحفزات والمحتوى والألم وقدرة المريض على الاحتفاظ بالسوائل والأدوية الموصوفة.",
      "قيّم اليقظة وخطر الاستنشاق الرئوي وتوازن السوائل والعلامات الحيوية. سجّل الكمية والمظهر إن أمكن. قدم الرعاية الداعمة والموصوفة ضمن دورك وأعد التقييم. يستلزم الدم أو مظهر تفل القهوة أو الألم الشديد أو التمدد المتزايد أو علامات ضعف التروية تقييمًا سريعًا.",
      "لدى مريض بعد الجراحة قيء متكرر وانتفاخ بطني وألم متزايد. احمِ مجرى الهواء واطلب المراجعة وأبلغ عن التوقيت والمطروح والأدوية الأخيرة. راجع أوامر التناول الفموي والعلاج قبل الاستمرار.",
      "حدّد خطر القيء وسببه المحتمل. وثّق الاستجابة لمضادات القيء والفقد المستمر."
    ]
  },
  "bls-recognition": {
    en: [
      "Check scene safety, then assess responsiveness. In an adult who is unresponsive and has absent or abnormal breathing, including gasping, suspect cardiac arrest. A health professional trained to check a pulse should assess breathing and pulse together and take no more than 10 seconds to decide.",
      "Call for emergency help and send someone for the AED. Begin CPR when there is no definite pulse, following the applicable age-specific algorithm. Assign clear tasks so the team can activate help, start compressions and bring the AED in parallel.",
      "A patient collapses and makes occasional gasping sounds. Recognize the gasps as abnormal breathing. Activate the response and begin compressions if there is no definite pulse. Do not wait for the monitor to confirm arrest.",
      "The recognition checks should lead directly to action. Gasping can occur during cardiac arrest."
    ],
    ar: [
      "تحقّق من سلامة المكان ثم افحص الاستجابة. اشتبه بتوقف القلب عند بالغ غير مستجيب وتنفسه غائب أو غير طبيعي، بما فيه الشهقات الاحتضارية. يقيّم الممارس المدرّب التنفس والنبض معًا ويستغرق في القرار مدة لا تتجاوز عشر ثوانٍ.",
      "فعّل الطوارئ واطلب من شخص إحضار مزيل الرجفان الآلي. ابدأ الإنعاش إذا لم تجد نبضًا مؤكدًا واتبع خوارزمية الفئة العمرية. حدّد المهام بوضوح لتنفيذ طلب المساعدة والضغطات وإحضار الجهاز بالتوازي.",
      "انهار مريض وأصدر شهقات متقطعة. تعرّف عليها بوصفها تنفسًا غير طبيعي. فعّل الاستجابة وابدأ الضغطات إذا لم تجد نبضًا مؤكدًا. لا تنتظر تأكيد التوقف من الشاشة.",
      "ينبغي أن يقود التقييم مباشرة إلى العمل. قد تحدث الشهقات الاحتضارية أثناء توقف القلب."
    ]
  },
  "bls-adult-cpr": {
    en: [
      "Place the heel of one hand on the lower half of the adult sternum and the other hand on top. With straight arms and shoulders over the hands, compress at 100–120 per minute and to a depth of at least 5 cm while avoiding more than 6 cm.",
      "Allow full recoil after each compression and minimize pauses. If two rescuers are available, plan to change compressors about every two minutes or sooner if fatigued. Coordinate the change with an existing brief pause. Start CPR promptly and use a firm surface where feasible.",
      "During practice a rescuer leans on the chest between compressions and slows as they tire. Give specific feedback about recoil and rate and organize a change of compressor without adding an avoidable interruption.",
      "Good compressions require the correct position, rate and depth, full recoil and minimal interruptions."
    ],
    ar: [
      "ضع كعب يدك على النصف السفلي من قص البالغ وضع الأخرى فوقها. مع استقامة الذراعين ووجود الكتفين فوق اليدين، اضغط بمعدل 100–120 في الدقيقة وبعمق لا يقل عن 5 cm مع تجنّب تجاوز 6 cm.",
      "اسمح بارتداد الصدر كاملًا بعد كل ضغطة وقلّل التوقف. عند توفر منقذين، اتفقا على تبديل من يقوم بالضغط كل دقيقتين تقريبًا أو أبكر عند التعب. نسّقا التبديل مع توقف قصير مطلوب أصلًا. ابدأ الإنعاش سريعًا واستخدم سطحًا ثابتًا إن أمكن.",
      "أثناء التدريب اتكأ المنقذ على الصدر بين الضغطات وتباطأ مع التعب. أعطِ ملاحظات محددة عن الارتداد والمعدل ونسّق تبديل المنقذ دون إضافة توقف غير لازم.",
      "تتطلب الضغطات الجيدة موضعًا ومعدلًا وعمقًا صحيحين وارتدادًا كاملًا وأقل قدر من الانقطاع."
    ]
  },
  "bls-breaths": {
    en: [
      "For trained providers performing adult CPR without an advanced airway, give 30 compressions followed by two breaths. Open the airway using a method appropriate to the situation and use an approved barrier or bag-mask device as trained. Give each breath over about one second, just until the chest visibly rises.",
      "Avoid forceful or excessive breaths and keep the interruption brief. If the chest does not rise, reposition the airway and check the seal before attempting the next breath. Resume compressions promptly. Pediatric ratios and advanced-airway ventilation follow their own algorithms.",
      "During a simulation the first breath produces no visible rise. Correct head position and mask seal, attempt the next breath and resume compressions. Arrange additional trained help rather than allowing repeated attempts to prolong the pause.",
      "For adult CPR without an advanced airway, remember 30 to 2 and visible chest rise with minimal interruption."
    ],
    ar: [
      "لدى البالغ دون مجرى هوائي متقدم، يعطي الممارس المدرب 30 ضغطة ثم نفسين. افتح مجرى الهواء بالطريقة المناسبة للحالة واستخدم حاجزًا معتمدًا أو كيسًا وقناعًا حسب التدريب. أعطِ كل نفس خلال ثانية تقريبًا حتى ترى ارتفاع الصدر.",
      "تجنّب الأنفاس القوية أو المفرطة وأبقِ التوقف قصيرًا. إذا لم يرتفع الصدر فأعد ضبط فتح مجرى الهواء وإحكام القناع قبل النفس التالي. استأنف الضغطات سريعًا. للأطفال والمجرى الهوائي المتقدم خوارزميات خاصة.",
      "في المحاكاة لم يرفع النفس الأول الصدر بوضوح. صحّح وضع الرأس وإحكام القناع وحاول النفس التالي ثم استأنف الضغطات. نسّق مساعدة مدربة إضافية كي لا تطيل المحاولات المتكررة التوقف.",
      "تذكّر 30 إلى 2 للبالغ دون مجرى متقدم وارتفاع الصدر المرئي مع أقل قدر من الانقطاع."
    ]
  },
  "bls-aed": {
    en: [
      "Turn on the AED as soon as it arrives and follow its prompts. Expose the chest, dry pad sites if needed and attach pads as shown on the device. If another rescuer is present, continue compressions during preparation when safe.",
      "Clear the patient during rhythm analysis and shock delivery. Confirm nobody is touching them. After a shock or a no-shock prompt, resume CPR promptly unless the patient shows clear signs of life. Follow the next prompts and clinical team instructions.",
      "One rescuer attaches pads while another compresses. As the AED announces analysis, call “clear” and verify everyone has stopped touching the patient. Restart compressions promptly after the device directs you to do so.",
      "Apply the AED early. Limit pauses to those needed for analysis and shock delivery and keep everyone clear at those times."
    ],
    ar: [
      "شغّل مزيل الرجفان الخارجي الآلي عند وصوله واتبع توجيهاته. اكشف الصدر وجفف مواضع اللصقات عند الحاجة وضعها حسب الرسم. مع وجود منقذ آخر، استمر بالضغطات أثناء التجهيز متى كان آمنًا.",
      "أبعد الجميع عن المريض أثناء تحليل النظم وتوصيل الصدمة. تأكّد من عدم ملامسته. استأنف الإنعاش سريعًا بعد الصدمة أو رسالة عدم التوصية بها ما لم تظهر علامات حياة واضحة. اتبع التعليمات التالية وتوجيهات الفريق.",
      "يضع منقذ اللصقات بينما يجري آخر الضغطات. مع إعلان الجهاز بدء التحليل اطلب الابتعاد وتأكد من توقف الجميع عن اللمس. عاود الضغطات بسرعة عندما يوجّهك الجهاز.",
      "استخدم الجهاز مبكرًا. احصر التوقف فيما يلزم للتحليل والصدمة وأبعد الجميع خلالهما."
    ]
  },
  "bls-child": {
    en: [
      "For child CPR, compress the lower half of the sternum with one or two hands as needed for the child’s size. Aim for 100–120 compressions per minute and approximately one-third of the chest depth, about 5 cm in a child. Allow full chest recoil.",
      "Provide effective breaths as trained. Without an advanced airway, use 30 compressions to two breaths for a single rescuer and 15 to two for two trained rescuers. Call for help and use an AED as soon as possible according to the pediatric algorithm.",
      "Two providers are performing CPR on a child. Agree who compresses, who ventilates and who will obtain the AED. Time pauses for ventilation and coordinate changes so compressions resume promptly.",
      "Remember the child’s depth, full recoil and the change in compression-to-breath ratio when a second trained rescuer joins."
    ],
    ar: [
      "في إنعاش الطفل اضغط على النصف السفلي من القص بيد أو يدين حسب حجمه. استهدف 100–120 ضغطة في الدقيقة وبعمق نحو ثلث الصدر، أي قرابة 5 cm لدى الطفل. اسمح بالارتداد الكامل.",
      "قدّم أنفاسًا فعالة حسب التدريب. دون مجرى متقدم، تكون النسبة 30 ضغطة إلى نفسين لمنقذ واحد و15 إلى نفسين لمنقذين مدرّبين. اطلب المساعدة واستخدم مزيل الرجفان بأسرع ما يمكن حسب خوارزمية الأطفال.",
      "ينعش ممارسان طفلًا. اتفقا على من يضغط ومن يهوّي ومن سيحضر الجهاز. نسّقا توقفات التهوية والتبديل لاستئناف الضغطات سريعًا.",
      "تذكّر عمق ضغطات الطفل والارتداد الكامل وتغيّر نسبة الضغطات للأنفاس عند انضمام منقذ مدرّب ثانٍ."
    ]
  },
  "bls-infant": {
    en: [
      "For infant CPR outside the delivery-room newborn algorithm, compress the sternum at 100–120 per minute to about one-third of chest depth, approximately 4 cm. The current AHA guideline uses the heel of one hand or the two-thumb encircling-hands technique. Permit full recoil.",
      "Provide breaths sufficient for visible chest rise and minimize pauses. Without an advanced airway, use 30 to two for one rescuer and 15 to two for two trained rescuers. Obtain help and an AED promptly and follow the infant algorithm.",
      "In practice the compressions are shallow and recoil is incomplete. Adjust the technique and use feedback if available. Coordinate changes in roles and resume compressions promptly after breaths.",
      "Infant depth is about 4 cm. Use the recommended compression technique and distinguish infant BLS from resuscitation immediately after birth."
    ],
    ar: [
      "في إنعاش الرضيع خارج خوارزمية حديث الولادة في غرفة الولادة، اضغط القص بمعدل 100–120 في الدقيقة إلى نحو ثلث عمق الصدر، أي قرابة 4 cm. تستخدم إرشادات جمعية القلب الأمريكية الحالية كعب يد واحدة أو تقنية الإبهامين مع إحاطة الصدر باليدين. اسمح بالارتداد الكامل.",
      "أعطِ أنفاسًا تكفي لارتفاع الصدر وقلّل التوقف. دون مجرى متقدم، استخدم 30 إلى نفسين لمنقذ واحد و15 إلى نفسين لمنقذين مدرّبين. اطلب المساعدة والجهاز سريعًا واتبع خوارزمية الرضيع.",
      "في التدريب كانت الضغطات سطحية والارتداد ناقصًا. عدّل التقنية واستخدم التغذية الراجعة إذا توفرت. نسّق تبادل الأدوار واستأنف الضغطات سريعًا بعد الأنفاس.",
      "عمق الرضيع نحو 4 cm. استخدم التقنية الموصى بها وميّز إنعاش الرضيع الأساسي عن الإنعاش مباشرة بعد الولادة."
    ]
  },
  "bls-pediatric-breathing": {
    en: [
      "A child or infant with a definite pulse and inadequate breathing needs assisted ventilation. For trained providers, give one breath every two to three seconds and check for chest rise. Reassess pulse according to the pediatric pathway. Start CPR if the pulse is lost or if the algorithm’s low-heart-rate criteria are met despite adequate oxygenation and ventilation.",
      "For pediatric cardiac arrest, apply an AED promptly. Use pediatric attenuation if available and appropriate for the child and device. If unavailable, follow the guideline and device instructions. Place pads so that they do not touch each other.",
      "A small child’s pads would overlap in the usual position. Follow the device’s alternate placement instructions and confirm they do not touch. Keep everyone clear for analysis and shocks and resume CPR promptly afterward.",
      "Confirm the pulse and breathing status to select rescue breathing or CPR. Use an AED promptly when cardiac arrest is identified."
    ],
    ar: [
      "يحتاج الطفل أو الرضيع ذو النبض المؤكد والتنفس غير الكافي إلى تهوية مساعدة. يعطي الممارس المدرّب نفسًا كل ثانيتين إلى ثلاث ويتحقق من ارتفاع الصدر. أعد تقييم النبض وفق مسار الأطفال. ابدأ الإنعاش عند زوال النبض أو تحقق معايير بطء القلب في الخوارزمية رغم كفاية الأكسجة والتهوية.",
      "في توقف قلب الطفل استخدم مزيل الرجفان سريعًا. استخدم مخفّض طاقة الأطفال إذا توفر وناسب الطفل والجهاز. إن لم يتوفر فاتبع الإرشادات وتعليمات الجهاز. ضع اللصقات دون أن تتلامس.",
      "قد تتداخل لصقات طفل صغير في الوضع المعتاد. اتبع تعليمات الوضع البديل للجهاز وتأكد من عدم التلامس. أبعد الجميع أثناء التحليل والصدمات واستأنف الإنعاش سريعًا بعد ذلك.",
      "تحقق من النبض والتنفس لاختيار التنفس الإنقاذي أو الإنعاش. استخدم الجهاز فور التعرف على التوقف القلبي."
    ]
  },
  "bls-choking-adult": {
    en: [
      "Assess whether the person can cough effectively, speak or breathe. Encourage effective coughing and watch for deterioration. With severe obstruction, activate help and use cycles of five back blows followed by five abdominal thrusts for a responsive adult or child. Use chest thrusts instead of abdominal thrusts when indicated, such as in late pregnancy.",
      "If the person becomes unresponsive, lower them safely and begin CPR starting with compressions. Look for an object when opening the airway for breaths and remove it only if visible and accessible. Avoid blind finger sweeps.",
      "A diner stops speaking and can no longer cough effectively. Ask someone to call emergency services and begin the severe choking sequence. If the person becomes unresponsive, transition to CPR.",
      "Effective coughing, severe obstruction and unresponsiveness each require a different response."
    ],
    ar: [
      "قيّم قدرة المصاب على السعال بفعالية أو الكلام أو التنفس. شجّع السعال الفعال وراقب التدهور. عند الانسداد الشديد فعّل المساعدة وبدّل بين خمس ضربات ظهر وخمس دفعات بطنية لدى البالغ أو الطفل المستجيب. استخدم دفعات صدرية بدل البطنية عند الحاجة مثل أواخر الحمل.",
      "إذا فقد المصاب الاستجابة فأنزله بأمان وابدأ الإنعاش بالضغطات. تحرَّ جسمًا غريبًا عند فتح مجرى الهواء للأنفاس وأزله فقط إذا كان مرئيًا ويمكن الوصول إليه. تجنّب المسح الأعمى بالإصبع.",
      "توقف شخص أثناء تناول الطعام عن الكلام وعجز عن السعال بفعالية. اطلب من شخص الاتصال بالطوارئ وابدأ تسلسل الاختناق الشديد. انتقل إلى الإنعاش عند فقد الاستجابة.",
      "يتطلب السعال الفعال والانسداد الشديد وفقد الاستجابة إجراءات مختلفة."
    ]
  },
  "bls-choking-infant": {
    en: [
      "In an infant who cannot cry or cough effectively because of severe obstruction, call for help. With the infant supported and the head lower than the chest, give five back blows followed by five chest thrusts. Repeat while responsive until the obstruction clears or the infant becomes unresponsive.",
      "Support the head and neck during position changes. Do not use abdominal thrusts in infants. If the infant becomes unresponsive, begin CPR starting with compressions. Look for and remove a visible, accessible object when opening the airway for breaths.",
      "During feeding an infant becomes silent and cannot breathe effectively. Activate help and use the infant choking sequence. If responsiveness is lost, switch to infant CPR rather than continuing the responsive-infant sequence.",
      "For severe obstruction with responsiveness, remember five back blows and five chest thrusts. Reassess responsiveness continuously."
    ],
    ar: [
      "عند انسداد شديد يمنع الرضيع من البكاء أو السعال بفعالية، اطلب المساعدة. اسند الرضيع وأبقِ رأسه أخفض من صدره وأعطه خمس ضربات ظهر تتبعها خمس دفعات صدرية. كرّر ما دام مستجيبًا حتى زوال الانسداد أو فقد الاستجابة.",
      "اسند الرأس والعنق عند تغيير الوضعية. لا تستخدم دفعات بطنية للرضيع. عند فقد الاستجابة ابدأ الإنعاش بالضغطات. تحرَّ جسمًا مرئيًا يمكن الوصول إليه وأزله عند فتح مجرى الهواء للأنفاس.",
      "أثناء الرضاعة صمت الرضيع وعجز عن التنفس بفعالية. فعّل المساعدة واتبع تسلسل اختناق الرضيع. إذا فقد الاستجابة فانتقل إلى إنعاش الرضيع بدل متابعة تسلسل المستجيب.",
      "عند الانسداد الشديد مع الاستجابة، تذكّر خمس ضربات ظهر وخمس دفعات صدرية. أعد تقييم الاستجابة باستمرار."
    ]
  },
  analgesic: {
    en: [
      "Assess location, severity, function and possible cause before giving prescribed pain relief. Non-opioid options and opioids differ in benefits and risks. Check for duplicate ingredients, allergies and relevant kidney, liver, bleeding or respiratory risks according to the drug.",
      "Reassess at the appropriate time for the route and document pain, function and adverse effects. With opioids, monitor sedation and breathing using the local protocol. Use ordered non-drug measures when helpful.",
      "A patient becomes difficult to wake after an opioid and breathes shallowly. Call for emergency help and report the medicine, timing and observations. Follow the authorized response.",
      "Document whether the patient can do the activity that pain was limiting. Increasing sedation or impaired breathing requires escalation."
    ],
    ar: [
      "قيّم موضع الألم وشدته والوظيفة والسبب المحتمل قبل إعطاء التسكين الموصوف. تختلف منافع المسكنات الأفيونية وغير الأفيونية ومخاطرها. تحقّق من تكرار المواد الفعالة والحساسية ومخاطر الكلى أو الكبد أو النزف أو التنفس بحسب الدواء.",
      "أعد التقييم في الوقت المناسب للطريق ووثّق الألم والوظيفة والآثار الضارة. راقب التهدئة والتنفس مع الأفيونات حسب البروتوكول. استخدم التدابير غير الدوائية المقررة عند فائدتها.",
      "صعُب إيقاظ مريض بعد أفيون وأصبح تنفسه سطحيًا. اطلب مساعدة طارئة وأبلغ عن الدواء والتوقيت والملاحظات. اتبع الاستجابة المعتمدة.",
      "وثّق قدرة المريض على النشاط الذي كان الألم يحدّه. تستدعي التهدئة المتزايدة أو ضعف التنفس التصعيد."
    ]
  },
  diuretic: {
    en: [
      "Diuretics increase excretion of salt and water. They can be prescribed for fluid overload or blood pressure. Different classes have different effects on potassium. Check the indication, blood pressure, fluid plan and lab monitoring before administering an authorized dose.",
      "Track weight, urine output, swelling and breathlessness as ordered. Watch for dizziness, dehydration and electrolyte changes. Teach safe position changes and discuss timing of doses according to the prescription and patient routine.",
      "A patient has dizziness and a new drop in blood pressure after diuresis. Prevent a fall and report observations, fluid balance and timing to the supervising nurse. Review the next dose with the team.",
      "Use symptoms, weight, output and laboratory trends to assess response. Follow the ordered electrolyte and renal monitoring plan."
    ],
    ar: [
      "تزيد المدرات طرح الملح والماء. قد توصف لفرط السوائل أو ضغط الدم. تختلف الفئات في أثرها على البوتاسيوم. راجع الداعي والضغط وخطة السوائل والمراقبة المخبرية قبل الجرعة المعتمدة.",
      "تابع الوزن وكمية البول والتورم وضيق النفس حسب الأوامر. راقب الدوار والتجفاف وتغير الشوارد. علّم تغيير الوضعية بأمان وناقش توقيت الجرعات وفق الوصفة وروتين المريض.",
      "ظهر دوار وانخفاض جديد في الضغط بعد إدرار البول. امنع السقوط وأبلغ المشرف بالملاحظات وتوازن السوائل والتوقيت. راجع الجرعة التالية مع الفريق.",
      "استخدم الأعراض والوزن والمطروح واتجاه التحاليل لتقييم الاستجابة. التزم بخطة مراقبة الشوارد والكلى."
    ]
  },
  wound: {
    en: [
      "Check the wound type, location and care plan. With consent and appropriate protection, observe edges, surrounding skin, drainage and pain. If measuring is required, use the facility’s method and report length, width and depth only as authorized. Compare with prior documentation.",
      "Record drainage amount, color and other relevant features and describe the skin objectively. Assess new warmth, spreading discoloration, swelling, increasing pain or systemic symptoms. Keep the dressing and assessment plan specific to the wound.",
      "A previously dry wound starts draining and the pain increases. Report the change and associated findings, protect the area and follow the prescribed dressing plan. Seek urgent help for heavy bleeding or systemic deterioration.",
      "Trend the wound and the patient together. Describe what you see and distinguish change in healing from a possible complication."
    ],
    ar: [
      "راجع نوع الجرح وموضعه وخطة العناية. بعد الموافقة وارتداء الوقاية المناسبة، لاحظ الحواف والجلد المحيط والإفرازات والألم. إذا لزم القياس فاستخدم طريقة المنشأة وسجّل الطول والعرض والعمق ضمن صلاحيتك. قارن بالتوثيق السابق.",
      "سجّل كمية الإفرازات ولونها وخصائصها المهمة وصف الجلد بموضوعية. قيّم السخونة الجديدة وانتشار تغير اللون والتورم وتزايد الألم أو الأعراض العامة. اجعل خطة الضماد والتقييم ملائمة للجرح.",
      "بدأ جرح كان جافًا يفرز سوائل وازداد الألم. أبلغ عن التغير والنتائج المرتبطة واحمِ المنطقة واتبع خطة الضماد الموصوفة. اطلب مساعدة عاجلة للنزف الغزير أو التدهور العام.",
      "تابع اتجاه الجرح وحالة المريض معًا. صف ما تراه وميّز تغير الالتئام عن علامات المضاعفات المحتملة."
    ]
  },
  oxygenintro: {
    en: [
      "Oxygen supports oxygenation when clinically indicated. Confirm the authorized target, device and setting and record these with saturation and breathing observations. Establish whether the patient has risk of hypercapnic respiratory failure and use the prescribed target or emergency protocol.",
      "Check device fit, connections, available supply and skin contact. Reassess saturation alongside breathing effort and responsiveness. Oxygen is a fire hazard near flames or smoking. Use appropriate precautions and follow the supervised local escalation plan.",
      "A patient on oxygen becomes more drowsy while saturation remains near target. Call for urgent review and report the device, setting, rate, effort and alertness. Do not rely on saturation to judge ventilation.",
      "Target, device and reassessment all matter. Oxygen delivery does not replace an assessment of breathing."
    ],
    ar: [
      "يدعم الأكسجين الأكسجة عند وجود داعٍ سريري. تحقّق من الهدف والجهاز والإعداد المعتمد وسجّلها مع التشبع وملاحظات التنفس. تحرّ خطر الفشل التنفسي المصحوب بارتفاع ثاني أكسيد الكربون واتبع الهدف الموصوف أو بروتوكول الطوارئ.",
      "افحص ملاءمة الجهاز والوصلات والإمداد ومواضع ملامسة الجلد. أعد تقييم التشبع مع جهد التنفس والاستجابة. يزيد الأكسجين خطر الحريق قرب اللهب أو التدخين. طبّق الاحتياطات واتبع خطة التصعيد المحلية تحت الإشراف.",
      "ازداد نعاس مريض يتلقى أكسجينًا مع بقاء التشبع قريبًا من الهدف. اطلب مراجعة عاجلة وأبلغ عن الجهاز والإعداد والمعدل والجهد واليقظة. لا تعتمد على التشبع لتقييم التهوية.",
      "يهم الهدف والجهاز وإعادة التقييم جميعًا. لا يغني إعطاء الأكسجين عن تقييم التنفس."
    ]
  },
  ivintro: {
    en: [
      "Peripheral IV access delivers medication or fluids into a vein. Verify the order, site, dressing, securement and line label before use. Observe for pain, redness, warmth, swelling, coolness, leakage or an unexpected change in flow. Check compatibility and authorized use before accessing the line.",
      "If infiltration or extravasation is suspected, stop the infusion and seek prompt help. Do not flush the affected line. Follow the agent-specific policy for management, including whether to leave the catheter temporarily for aspiration or treatment.",
      "A patient reports burning and swelling during an infusion. Stop it, alert your supervisor and identify the infused product and time. Follow the protocol and document the site assessment and actions.",
      "Check the site and symptoms even when the pump is still running. Initial management depends on the substance and tissue injury risk."
    ],
    ar: [
      "يوصل المدخل الوريدي المحيطي السوائل أو الأدوية إلى الوريد. تحقّق من الأمر والموضع والضماد والتثبيت وبطاقة الخط قبل الاستعمال. راقب الألم أو الاحمرار أو السخونة أو التورم أو البرودة أو التسرب أو تغير التدفق. تحقّق من التوافق والصلاحية قبل استخدام الخط.",
      "إذا اشتبهت بتسرّب السائل أو الدواء إلى الأنسجة فأوقف التسريب واطلب المساعدة سريعًا. لا تغسل الخط المتأثر. اتبع سياسة المستحضر بشأن التعامل، بما في ذلك إبقاء القسطرة مؤقتًا للشفط أو العلاج عند الحاجة.",
      "أبلغ المريض عن حرقة وتورم أثناء التسريب. أوقف التسريب وأبلغ المشرف وحدد المستحضر والتوقيت. اتبع البروتوكول ووثّق تقييم الموضع والإجراءات.",
      "افحص الموضع والأعراض حتى مع استمرار عمل المضخة. تعتمد المعالجة الأولى على المادة وخطر أذية الأنسجة."
    ]
  },
  catheterintro: {
    en: [
      "An indwelling urinary catheter continuously drains urine. Review the reason it is needed and whether removal is appropriate under local policy. Use hand hygiene, secure the tubing and maintain a closed system. Keep the bag below bladder level and off the floor without obstructing flow.",
      "Measure output from the designated outlet without contaminating it. Obtain a culture through the sampling port when ordered and under approved technique. Observe for pain, leakage, no drainage and signs of infection. Follow routine hygiene and avoid disconnecting the system unnecessarily.",
      "A patient with a catheter reports lower abdominal discomfort and the bag has stopped filling. Look for external kinks or a full bag within scope and report promptly. Do not irrigate without authorization.",
      "Prevent infection by avoiding unnecessary catheter days, maintaining a closed system and keeping drainage unobstructed."
    ],
    ar: [
      "تصرّف القسطرة البولية الدائمة البول باستمرار. راجع سبب الحاجة إليها وإمكانية نزعها حسب السياسة المحلية. نظّف يديك وثبّت الأنبوب وحافظ على نظام مغلق. أبقِ الكيس أدنى من مستوى المثانة وبعيدًا عن الأرض دون عرقلة الجريان.",
      "قِس المطروح من المخرج المخصص دون تلويثه. خذ عينة الزرع من منفذ العينات عند الطلب وبالتقنية المعتمدة. راقب الألم أو التسرب أو توقف التصريف أو علامات العدوى. اتبع النظافة الروتينية وتجنّب فصل النظام دون سبب.",
      "أبلغ حامل قسطرة عن انزعاج أسفل البطن وتوقف امتلاء الكيس. افحص الانثناء الظاهر أو امتلاء الكيس ضمن صلاحيتك وأبلغ سريعًا. لا تغسل القسطرة دون إذن.",
      "قلّل العدوى بتجنّب الأيام غير الضرورية للقسطرة والحفاظ على النظام المغلق وجريان البول دون عائق."
    ]
  },
  insulinbasic: {
    en: [
      "Insulin lowers blood glucose and products differ in onset and duration. Review whether the order provides basal, meal-related or correction insulin. Confirm the exact product, concentration, device, dose in units, timing and available glucose before authorized administration.",
      "Check the meal plan and actual food availability for meal-related doses. Follow the required independent verification. Rotate injection sites per teaching and never share an insulin pen. Monitor for hypoglycemia and follow the facility protocol. Basal insulin in type 1 diabetes requires special attention during fasting.",
      "A patient has meal-related insulin due but lunch is delayed. Check glucose and clarify the timing with the supervising nurse according to the order and policy. Do not independently omit their basal treatment.",
      "Read the exact insulin name and concentration. Match each dose to its indication, timing and monitoring before administration."
    ],
    ar: [
      "يخفض الإنسولين غلوكوز الدم وتختلف مستحضراته في بدء المفعول ومدته. راجع هل الأمر لإنسولين قاعدي أو مرتبط بالوجبة أو للتصحيح. تحقّق من المستحضر والتركيز والجهاز والجرعة بالوحدات والتوقيت والغلوكوز المتاح قبل الإعطاء المصرح به.",
      "افحص خطة الوجبة وتوفر الطعام للجرعات المرتبطة بها. اتبع التحقق المستقل المطلوب. بدّل مواضع الحقن حسب التعليمات ولا تشارك قلم الإنسولين. راقب نقص السكر واتبع بروتوكول المنشأة. يتطلب الإنسولين القاعدي في النوع الأول عناية خاصة أثناء الصيام.",
      "حان موعد إنسولين الوجبة لكن الغداء تأخر. قِس الغلوكوز واستوضح التوقيت من المشرف حسب الأمر والسياسة. لا تحذف الجرعة القاعدية من تلقاء نفسك.",
      "اقرأ اسم الإنسولين وتركيزه بدقة وطابق الجرعة مع داعيها وتوقيتها والمراقبة قبل الإعطاء."
    ]
  },
  anticoag: {
    en: [
      "Anticoagulants reduce clot formation and can increase bleeding risk. Verify the exact agent, indication and schedule. Monitoring differs by medicine. For example, warfarin is monitored with INR, while other agents require different checks. Review relevant renal function, interacting medications and upcoming procedures.",
      "Check for bleeding, unexplained bruising or a drop in hemoglobin. Teach patients to tell their care team about new medicines or supplements. Give advice about missed doses only from the product-specific plan. Confirm procedure and interruption instructions with the team.",
      "A patient taking an anticoagulant falls and strikes their head. Seek urgent assessment even if external bleeding is absent. Report the drug, last dose, mechanism and symptoms.",
      "An INR cannot guide every anticoagulant. Know which test and safety checks apply to the specific treatment."
    ],
    ar: [
      "تقلل مضادات التخثر تكوّن الخثرات وقد تزيد خطر النزف. تحقّق من الدواء والداعي والجدول. تختلف المراقبة باختلاف الدواء. فمثلًا يُراقَب الوارفارين بنسبة INR بينما تتطلب الأدوية الأخرى فحوصًا مختلفة. راجع وظيفة الكلى والأدوية المتداخلة والإجراءات المرتقبة.",
      "تحرَّ النزف والكدمات غير المفسرة وانخفاض الهيموغلوبين. علّم المريض إبلاغ فريقه عن الأدوية أو المكملات الجديدة. استند إلى خطة المستحضر بشأن الجرعات الفائتة. أكّد تعليمات الإجراء وإيقاف العلاج مع الفريق.",
      "سقط مريض يتناول مضاد تخثر وارتطم رأسه. اطلب تقييمًا عاجلًا حتى دون نزف ظاهر. أبلغ عن الدواء وآخر جرعة وطبيعة السقوط والأعراض.",
      "لا توجّه INR كل مضادات التخثر. اعرف الفحص وإجراءات السلامة المرتبطة بالعلاج المحدد."
    ]
  },
  nutrients: {
    en: [
      "Carbohydrates supply glucose or can contribute fiber that supports bowel function. Proteins supply amino acids used in tissue maintenance and repair. Fats provide energy, essential fatty acids and support absorption of fat-soluble vitamins.",
      "Assess the patient's meal pattern and prescribed diet. Distinguish calories from protein intake when evaluating recovery or wound healing. Ask about food access, preferences and symptoms limiting intake. Refer concerns to the dietitian.",
      "A patient recovering from surgery eats fruit and drinks juice but leaves most protein-rich foods. Document what they consume and ask about barriers. Discuss appropriate alternatives with the patient and dietitian.",
      "Each macronutrient has a role. Evaluate the whole diet and clinical context rather than focusing on a single food."
    ],
    ar: [
      "تمد الكربوهيدرات الجسم بالغلوكوز أو بالألياف التي تدعم وظيفة الأمعاء. توفر البروتينات أحماضًا أمينية لصيانة الأنسجة وإصلاحها. توفر الدهون الطاقة والأحماض الدهنية الأساسية وتدعم امتصاص الفيتامينات الذائبة في الدهون.",
      "قيّم نمط الطعام والحمية الموصوفة. ميّز السعرات عن مدخول البروتين عند تقييم التعافي أو الالتئام. اسأل عن توفر الغذاء والتفضيلات والأعراض التي تحدّ من المدخول. أحل المخاوف لاختصاصي التغذية.",
      "يأكل مريض يتعافى من الجراحة الفاكهة ويشرب العصير لكنه يترك معظم الأغذية الغنية بالبروتين. وثّق ما تناوله واسأل عن العوائق وناقش البدائل المناسبة معه ومع اختصاصي التغذية.",
      "لكل مغذٍ كبير وظيفة. قيّم الغذاء كله والسياق السريري بدل التركيز على طعام واحد."
    ]
  },
  nutritionrisk: {
    en: [
      "Nutrition screening identifies patients needing further assessment. Use the locally approved tool and verify current and previous weight, unintended loss, recent intake and the effect of acute illness. Ask about swallowing, symptoms, food access and ability to feed independently.",
      "Record missing data and repeat screening as required by the care setting. Report risk and refer through the nutrition pathway. Prolonged poor intake can require a specific plan for restarting nutrition because of refeeding risk.",
      "A patient has eaten very little for several days and reports looser clothes. Record the history, check available weights and alert the team. Follow the nutrition plan rather than independently starting supplements.",
      "Screening starts the assessment. Identify what changed, why intake is low and who will follow it up."
    ],
    ar: [
      "يحدّد تحرّي خطر سوء التغذية من يحتاج إلى تقييم إضافي. استخدم الأداة المحلية وتحقق من الوزن الحالي والسابق ونقصه غير المقصود والمدخول الحديث وأثر المرض الحاد. اسأل عن البلع والأعراض وتوفر الطعام والقدرة على الأكل باستقلالية.",
      "سجّل البيانات الناقصة وأعد التحري وفق متطلبات مكان الرعاية. أبلغ عن الخطر واتبع مسار الإحالة. قد يستلزم ضعف المدخول لفترة مطولة خطة خاصة لاستئناف التغذية بسبب خطر متلازمة إعادة التغذية.",
      "أكل المريض قليلًا جدًا لعدة أيام وأفاد بأن ملابسه أصبحت فضفاضة. وثّق القصة وافحص الأوزان المتاحة وأبلغ الفريق. اتبع خطة التغذية بدل بدء المكملات دون تنسيق.",
      "يبدأ التقييم بالتحري. حدّد ما تغيّر وسبب ضعف المدخول ومن سيتابع الحالة."
    ]
  },
  swallow: {
    en: [
      "Dysphagia can affect the ability to move food, fluid or medication safely from the mouth to the stomach. Watch for coughing, repeated swallows, a wet voice or food retained in the mouth. Aspiration can also occur without a cough.",
      "Verify the authorized texture, fluid consistency, posture, supervision and pacing. Check oral medicines with pharmacy and the swallowing team when adaptations are needed. Maintain mouth care and follow the scheduled reassessment.",
      "A patient coughs repeatedly and develops a wet voice during a drink. Pause intake and report promptly before offering more. Activate emergency help if the patient cannot breathe, speak or cough effectively.",
      "Follow the individualized plan. A new symptom or change in alertness can make a previously safe plan inappropriate until reassessed."
    ],
    ar: [
      "قد يؤثر عسر البلع في انتقال الطعام أو السوائل أو الدواء بأمان من الفم إلى المعدة. راقب السعال وتكرار البلع والصوت الرطب وبقايا الطعام بالفم. وقد يحدث دخول مواد إلى مجرى التنفس دون سعال.",
      "تحقّق من القوام المسموح واتساق السوائل والوضعية والإشراف والوتيرة. راجع الأدوية الفموية مع الصيدلية وفريق البلع إذا لزم تعديلها. واصل العناية بالفم وإعادة التقييم المقررة.",
      "سعل المريض مرارًا وأصبح صوته رطبًا أثناء الشرب. أوقف التناول وأبلغ سريعًا قبل تقديم المزيد. فعّل الطوارئ إذا تعذر التنفس أو الكلام أو السعال بفعالية.",
      "اتبع الخطة الفردية. قد يجعل عرض جديد أو تغير في اليقظة الخطة السابقة غير ملائمة حتى يُعاد التقييم."
    ]
  },
  dietorders: {
    en: [
      "A diet order can address nutrient limits, texture, fluid consistency or temporary fasting. Check the active order, patient identity, allergies and current swallowing plan against the tray. Clarify inconsistencies with the care team and food service before serving.",
      "Explain restrictions in plain language and ask about culturally suitable choices and preferences. Discuss fasting questions with the relevant team, including medication and hydration plans. Support appropriate alternatives when the prescribed meals are repeatedly declined.",
      "A tray contains a drink that does not match the prescribed consistency. Set it aside and arrange the correct option. Check whether any was consumed and report symptoms or the discrepancy.",
      "Diet safety depends on the details of the active order and the actual food or fluid supplied."
    ],
    ar: [
      "قد يحدد أمر الحمية حدود المغذيات والقوام واتساق السوائل أو الصيام المؤقت. طابق الأمر الساري وهوية المريض والحساسيات وخطة البلع الحالية مع الصينية. استوضح التعارض مع فريق الرعاية وخدمة الطعام قبل التقديم.",
      "اشرح القيود بلغة واضحة واسأل عن الخيارات الملائمة ثقافيًا والتفضيلات. ناقش الصيام مع الفريق المعني بما في ذلك خطة الأدوية والإماهة. ادعم البدائل المناسبة إذا تكرر رفض الوجبات المقررة.",
      "تحتوي الصينية على شراب لا يوافق القوام الموصوف. اعزله ورتّب البديل الصحيح. تحقق هل شرب المريض منه وأبلغ عن الأعراض أو التعارض.",
      "تعتمد سلامة الحمية على تفاصيل الأمر الساري والطعام أو السائل المقدّم فعلًا."
    ]
  },
  weight: {
    en: [
      "Explain the measurement and select a scale appropriate to the patient's mobility and safety. Use the approved calibration and zeroing process. Remove extra items or tare them as instructed. For serial weights use consistent conditions when feasible and record the scale, time and units where relevant.",
      "Interpret trends with clothing, equipment, intake and output and other observations. Rapid change over a short interval may reflect fluid or measurement differences. Never substitute an estimated weight for a measured weight without identifying the estimate and following policy.",
      "A daily weight is higher after the patient was moved to a different scale. Verify the method and recheck if appropriate. Report a confirmed gain with edema, breathlessness or other symptoms.",
      "Consistency matters for trends. For medication calculations verify the recorded value is in kilograms and suitable for the order."
    ],
    ar: [
      "اشرح القياس واختر ميزانًا يلائم حركة المريض وسلامته. اتبع إجراء المعايرة والتصفير. أزل الأغراض الزائدة أو صفّر الوزن معها حسب التعليمات. استخدم ظروفًا متسقة للقياسات المتتابعة إن أمكن وسجّل الميزان والوقت والوحدة عند الحاجة.",
      "فسّر الاتجاه مع الملابس والمعدات والمدخول والمطروح وسائر الملاحظات. قد يعكس التغير السريع السوائل أو اختلاف القياس. لا تستبدل الوزن المقاس بتقدير دون تحديد أنه تقديري واتباع السياسة.",
      "ارتفع الوزن اليومي بعد نقل المريض إلى ميزان آخر. تحقّق من الطريقة وأعد القياس عند الاقتضاء. أبلغ عن زيادة مؤكدة تترافق مع الوذمة أو ضيق النفس أو أعراض أخرى.",
      "يهم اتساق الظروف عند متابعة الاتجاهات. لحساب الأدوية تحقّق من أن الوزن مسجّل بالكيلوغرام ومناسب للأمر."
    ]
  },
  foodrecord: {
    en: [
      "Record what the patient actually consumes, including portions, snacks and prescribed supplements as required. Use the facility’s units and distinguish measured amounts from estimates. Record meals skipped for procedures and include timing when it affects interpretation.",
      "Ask about preferences, nausea, pain, fatigue, swallowing or practical barriers such as missing dentures. Compare patterns across meals and shifts. Report persistent poor intake and record what support was provided and whether it helped.",
      "The intake chart shows breakfast delivered but the tray returns nearly untouched. Document the actual intake, ask about barriers and report recurring low intake. Coordinate appropriate assistance or reassessment.",
      "A delivered tray does not measure intake. Record amounts and the reason for low intake when known."
    ],
    ar: [
      "سجّل ما تناوله المريض فعلًا، بما في ذلك الحصص والوجبات الخفيفة والمكملات الموصوفة حسب المتطلبات. استخدم وحدات المنشأة وميّز القياس من التقدير. سجّل الوجبات الفائتة بسبب الإجراءات والتوقيت عندما يؤثر في التفسير.",
      "اسأل عن التفضيلات والغثيان والألم والإرهاق والبلع والعوائق العملية مثل غياب طقم الأسنان. قارن الأنماط بين الوجبات والمناوبات. أبلغ عن استمرار ضعف المدخول ووثّق الدعم وأثره.",
      "أظهر السجل تقديم الإفطار لكن الصينية عادت شبه كاملة. وثّق المدخول الفعلي واسأل عن العوائق وأبلغ عن تكرار الانخفاض. نسّق المساعدة المناسبة أو إعادة التقييم.",
      "تقديم الصينية لا يقيس المدخول. سجّل الكميات وسبب ضعف المدخول عند معرفته."
    ]
  },
  preop: {
    en: [
      "Verify identity, planned operation and site against the schedule and chart, using the local checklist. Confirm that consent documentation is present and communicate unanswered questions to the responsible clinician. Check allergies, the actual last food and drink, and medication instructions. Report conflicting information before transfer.",
      "Review baseline observations, required tests, skin preparation and assistive devices. The team verifies site marking and other checklist items under facility policy. Explain what happens next and document the checks already performed and those still outstanding.",
      "The patient says they drank a milky beverage after the permitted time. Record what and when, notify the surgical or anesthesia team and await their decision. Avoid assuming the patient is ready because the list says fasting.",
      "Preparation includes reconciliation of information, confirmation of readiness and escalation of discrepancies."
    ],
    ar: [
      "تحقّق من الهوية والعملية والموضع بمطابقتها مع الجدول والسجل باستخدام القائمة المحلية. تأكّد من وجود توثيق الموافقة وأحل الأسئلة المعلقة إلى المسؤول. راجع الحساسية وآخر ما تناوله المريض فعلًا وتعليمات الدواء. أبلغ عن التعارض قبل النقل.",
      "راجع العلامات الأساسية والفحوص المطلوبة وتحضير الجلد والوسائل المساعدة. يتحقق الفريق من علامة الموضع وبنود القائمة حسب السياسة. اشرح الخطوة التالية ووثّق الفحوص المنجزة والباقية.",
      "قال المريض إنه شرب شرابًا بالحليب بعد الوقت المسموح. سجّل النوع والوقت وأبلغ فريق الجراحة أو التخدير وانتظر قراره. تجنّب افتراض الجاهزية لأن القائمة تذكر الصيام.",
      "يشمل التحضير مطابقة المعلومات وتأكيد الجاهزية وتصعيد التعارض."
    ]
  },
  postop: {
    en: [
      "Receive handover about the procedure and anesthesia, blood loss, analgesia, fluids, drains and specific orders. Establish postoperative baseline observations and compare with preoperative status. Assess airway, breathing, circulation, consciousness, pain, nausea and the operative site in order of urgency.",
      "Follow the scheduled observation plan and track changes. Confirm oxygen and fluid orders, support safe positioning and review any mobility restrictions. Look for new breathing problems, heavy bleeding, persistent hypotension, falling alertness or unexpectedly low urine output and escalate as indicated.",
      "Shortly after transfer, a patient becomes clammy and tachycardic and the dressing becomes increasingly stained. Call for urgent review, report the trend and estimated bleeding, and reassess vital signs without delaying help.",
      "Postoperative assessment combines trends, treatment history and the expected recovery for the specific procedure."
    ],
    ar: [
      "تسلّم المعلومات عن العملية والتخدير وفقد الدم والمسكنات والسوائل والمصارف والأوامر الخاصة. حدّد العلامات الأساسية بعد الجراحة وقارنها بما قبلها. قيّم المجرى الهوائي والتنفس والدوران والوعي والألم والغثيان وموضع الجراحة حسب الأولوية.",
      "اتبع جدول المراقبة وتابع التغيّرات. أكّد أوامر الأكسجين والسوائل وادعم الوضعية الآمنة وراجع قيود الحركة. تحرَّ اضطراب التنفس والنزف الغزير واستمرار انخفاض الضغط وتراجع اليقظة أو قلة البول غير المتوقعة وصعّد حسب الحاجة.",
      "بعد النقل بقليل أصبح المريض متعرّقًا وبارد الجلد وتسارع نبضه واتّسعت بقعة الضماد. اطلب مراجعة عاجلة وأبلغ عن الاتجاه والنزف المقدّر وأعد تقييم العلامات دون تأخير المساعدة.",
      "يجمع تقييم ما بعد الجراحة بين الاتجاهات والعلاج السابق والتعافي المتوقع للإجراء المحدد."
    ]
  },
  dressings: {
    en: [
      "Review the procedure, dressing type and order before removing a postoperative dressing. Check the time of the last change and whether the initial dressing should remain in place. Obtain consent, gather supplies and use the required aseptic technique.",
      "Observe edges, surrounding skin, drainage and discomfort. Protect the wound and the key dressing surface from contamination. Document dressing type, appearance, patient tolerance and follow-up. Seek review for spreading redness, increasing drainage or pain, fever or unexpected separation.",
      "A patient’s incision separates during care. Protect the site according to local procedure, call for urgent surgical review and monitor the patient. Do not attempt to push exposed tissue back into the wound.",
      "Changing a surgical dressing starts with checking the order, assessing the wound and protecting the key site."
    ],
    ar: [
      "راجع الإجراء ونوع الضماد والأمر قبل إزالته. تحقّق من وقت آخر تغيير وهل يجب إبقاء الضماد الأول. اطلب الموافقة وجهّز المستلزمات واستخدم تقنية منع التلوث المطلوبة.",
      "لاحظ الحواف والجلد المحيط والإفرازات والألم. احمِ موضع الجرح والوجه الملامس له من التلوث. وثّق نوع الضماد والمظهر والتحمل والمتابعة. اطلب مراجعة لانتشار الاحمرار أو زيادة الإفرازات أو الألم أو الحمى أو الانفصال غير المتوقع.",
      "انفصل شق المريض أثناء العناية. احمِ الموضع حسب الإجراء المحلي واطلب مراجعة جراحية عاجلة وراقب المريض. لا تحاول إعادة النسيج الظاهر إلى الجرح.",
      "يبدأ تغيير الضماد الجراحي بمراجعة الأمر وتقييم الجرح وحماية الموضع الحرج."
    ]
  },
  drains: {
    en: [
      "A drain helps remove fluid or air from a surgical site. Check the type and ordered handling, whether gravity or suction is required and any limits on manipulation. Observe securement, insertion site, tubing and collection chamber without opening the system unnecessarily.",
      "Record amount, appearance and the time interval for each drain separately. Compare with earlier findings. Report new leakage, dislodgement, sudden cessation with symptoms or increasing fresh blood. Empty or reset a system only as trained and directed.",
      "Drain output becomes bright red and increases while the patient feels faint. Seek urgent help, record the amount and time and relay the observations. Check the line without clamping unless directed by protocol or the team.",
      "Trend drainage by device and time. Device-specific orders govern suction, emptying and removal."
    ],
    ar: [
      "يساعد المصرف على إزالة السوائل أو الهواء من موضع الجراحة. راجع النوع والتعامل الموصوف وما إذا كان يحتاج للجاذبية أو الشفط وأي حدود للمناولة. افحص التثبيت والموضع والأنبوب ووعاء التجميع دون فتح النظام بلا حاجة.",
      "سجّل الكمية والمظهر والفترة لكل مصرف على حدة. قارن بما سبق وأبلغ عن التسرب أو الانخلاع أو التوقف المفاجئ مع أعراض أو ازدياد الدم الطازج. أفرغ النظام أو اضبطه فقط حسب التدريب والتوجيه.",
      "أصبح المطروح دمًا أحمر فاتحًا وازداد مع شعور المريض بقرب الإغماء. اطلب مساعدة عاجلة وسجّل الكمية والوقت وأبلغ بالملاحظات. افحص الخط دون إغلاقه بالمشبك ما لم يوجّه البروتوكول أو الفريق بذلك.",
      "تابع التصريف بحسب الجهاز والوقت. تحدد أوامر الجهاز الشفط والتفريغ والنزع."
    ]
  },
  postmobility: {
    en: [
      "Early mobilization, when appropriate, supports recovery and reduces complications of immobility. Review operative restrictions, weight bearing, staff assistance and equipment. Assess alertness, pain, balance and symptoms before standing. Secure drains and IV lines and clear the route.",
      "Progress gradually according to the plan, often from sitting to standing and short walking as tolerated. Check vital signs when required and document distance, assistance and tolerance. Provide help promptly for dizziness, weakness or new breathlessness.",
      "After surgery a patient becomes dizzy at the bed edge. Pause, prevent a fall and return to a safe position with trained assistance. Report symptoms, relevant values and when they occurred before trying again.",
      "Mobilize when the patient and plan allow. Assess before and during activity, and document the assistance required."
    ],
    ar: [
      "تدعم الحركة المبكرة التعافي عند ملاءمتها وتقلل مضاعفات عدم الحركة. راجع قيود الجراحة وتحميل الوزن ومساعدة الطاقم والمعدات. قيّم اليقظة والألم والتوازن والأعراض قبل الوقوف. أمّن المصارف والخطوط وأخلِ المسار.",
      "تدرّج حسب الخطة، من الجلوس إلى الوقوف والمشي القصير بحسب التحمل. قِس العلامات عند الطلب ووثّق المسافة والمساعدة والتحمل. قدّم المساعدة سريعًا عند الدوار أو الضعف أو ضيق النفس الجديد.",
      "شعر مريض بعد الجراحة بالدوار عند حافة السرير. توقّف وامنع السقوط وأعده إلى وضع آمن بمساعدة مدربة. أبلغ عن الأعراض والقيم ذات الصلة وتوقيتها قبل المحاولة التالية.",
      "حرّك المريض عندما تسمح حالته وخطته. قيّم قبل النشاط وأثناءه ووثّق المساعدة اللازمة."
    ]
  },
  discharge: {
    en: [
      "Begin discharge planning early. Review medicines, activity, wound care, follow-up and any equipment or home support. Check transport, access to medicines and the ability to perform required tasks or contact help. Include a caregiver with patient permission where appropriate.",
      "Use clear written and spoken instructions. Ask the patient to explain the plan in their own words and demonstrate key skills when relevant. Give specific instructions about which symptoms need routine contact, urgent clinical review or emergency help. Record gaps and who will address them.",
      "A patient can describe wound care but cannot obtain replacement supplies. Resolve the practical barrier with the team before finalizing the plan and verify how the patient will get follow-up support.",
      "Readiness includes understanding, ability and access. Confirm what the patient will actually do at home and whom they can contact."
    ],
    ar: [
      "ابدأ التخطيط للخروج مبكرًا. راجع الأدوية والنشاط والعناية بالجرح والمتابعة وأي معدات أو دعم منزلي. تحقّق من النقل والوصول للأدوية والقدرة على أداء المهام أو طلب المساعدة. أشرك مقدم الرعاية بإذن المريض عند الاقتضاء.",
      "قدّم تعليمات مكتوبة وشفهية واضحة. اطلب من المريض شرح الخطة بكلماته وإظهار المهارات المهمة عند الحاجة. وضّح الأعراض التي تستدعي اتصالًا اعتياديًا أو تقييمًا عاجلًا أو طوارئ. سجّل الفجوات ومن سيعالجها.",
      "يستطيع المريض شرح رعاية الجرح لكنه لا يستطيع الحصول على المستلزمات البديلة. عالج العائق مع الفريق قبل اعتماد الخطة وتحقق من طريق الحصول على دعم المتابعة.",
      "تشمل الجاهزية الفهم والقدرة وتوفر الموارد. أكّد ما سيفعله المريض فعلًا في المنزل ومن يمكنه الاتصال به."
    ]
  },
  surgerycomfort: {
    en: [
      "Assess pain, nausea, positioning, temperature and the effect of symptoms on breathing and movement. Compare with expected recovery and reassess after prescribed treatment. Offer approved repositioning, warmth or support during movement, and explain how to request help early.",
      "Follow the medication and observation plan, checking sedation and breathing after opioids according to policy. New severe pain, pain out of proportion to expectations or pain with unstable observations requires assessment for complications.",
      "A patient reports worsening pain despite analgesia and feels dizzy. Check observations and the surgical site within your role and seek prompt review rather than repeating an unapproved dose.",
      "Evaluate comfort by function as well as symptom rating. Document what improved and what needs escalation."
    ],
    ar: [
      "قيّم الألم والغثيان والوضعية والحرارة وأثر الأعراض على التنفس والحركة. قارن بالتعافي المتوقع وأعد التقييم بعد العلاج الموصوف. قدّم تغيير الوضعية أو الدفء أو دعم الحركة حسب المسموح واشرح كيفية طلب المساعدة مبكرًا.",
      "اتبع خطة الدواء والمراقبة وافحص التهدئة والتنفس بعد الأفيونات حسب السياسة. يستدعي الألم الشديد الجديد أو غير المتناسب مع المتوقع أو المصحوب بعلامات غير مستقرة تقييم المضاعفات.",
      "أبلغ مريض عن تزايد الألم رغم المسكن وشعر بالدوار. راجع العلامات وموضع الجراحة ضمن دورك واطلب مراجعة سريعة بدل تكرار جرعة غير مصرح بها.",
      "قيّم الراحة بالوظيفة إلى جانب درجة العرض. وثّق ما تحسّن وما يتطلب التصعيد."
    ]
  },
  childgrowth: {
    en: [
      "Growth describes physical change over time. Development describes progression in movement, communication, thinking and social skills. Interpret measurements on the appropriate chart using accurate age and measurement technique. Consider corrected age for prematurity as directed.",
      "Ask caregivers what skills the child uses at home and compare with prior observations. A developmental checklist supports discussion and does not replace formal evaluation. Report loss of previously acquired skills or persistent concerns through the appropriate pathway.",
      "A toddler who previously used several words stops using them. Clarify when the change began and ask about hearing and recent illness. Document examples and refer the concern to the supervising team.",
      "Trends in growth and development are more informative than a single weight or one unobserved milestone."
    ],
    ar: [
      "يصف النمو التغير الجسدي بمرور الوقت. ويصف التطور التقدم في الحركة والتواصل والتفكير والمهارات الاجتماعية. فسّر القياسات على المخطط المناسب بعمر وتقنية دقيقين وراعِ العمر المصحح للخداج حسب التوجيه.",
      "اسأل مقدم الرعاية عن مهارات الطفل في المنزل وقارن بالملاحظات السابقة. تدعم قائمة التطور النقاش ولا تغني عن التقييم الرسمي. أبلغ عن فقد مهارات مكتسبة أو المخاوف المستمرة عبر المسار المناسب.",
      "توقف طفل صغير كان يستخدم عدة كلمات عن استخدامها. استوضح بدء التغير والسمع والمرض الحديث. وثّق أمثلة وأحل القلق إلى الفريق المشرف.",
      "تقدم اتجاهات النمو والتطور معلومات أكثر من وزن واحد أو مهارة لم تُلاحظ في زيارة واحدة."
    ]
  },
  childcommunication: {
    en: [
      "Speak directly to the child in words appropriate for their developmental and communication needs. Explain what the child will see, feel or hear before a procedure. Offer small choices that are genuinely available. Check understanding with a demonstration, picture or the child’s own words.",
      "Involve a trusted caregiver with permission and ask how the child typically signals fear or pain. Respect privacy for adolescents and explain limits of confidentiality under policy. Use an approved interpreter when needed.",
      "A child worries that a blood test will take all their blood. Acknowledge the concern, explain the small sample using simple language and offer a realistic choice about positioning or distraction.",
      "Be honest, concrete and specific. Choose methods that help the child participate safely."
    ],
    ar: [
      "تحدث مباشرة إلى الطفل بكلمات تناسب تطوره واحتياجاته. اشرح ما سيراه أو يشعر به أو يسمعه قبل الإجراء. اعرض خيارات بسيطة متاحة بالفعل. تحقّق من الفهم بإظهار أو صورة أو بكلمات الطفل.",
      "أشرك مقدم رعاية موثوقًا بإذن واسأل كيف يعبّر الطفل عادةً عن الخوف أو الألم. احترم خصوصية المراهق واشرح حدود السرية حسب السياسة. استخدم مترجمًا معتمدًا عند الحاجة.",
      "خشي طفل أن يأخذ الفحص كل دمه. اعترف بمخاوفه واشرح صغر العينة بلغة واضحة واعرض خيارًا واقعيًا بشأن الوضعية أو التشتيت.",
      "كن صريحًا ومحددًا واختر وسائل تمكّن الطفل من المشاركة بأمان."
    ]
  },
  childvitals: {
    en: [
      "Choose age-appropriate equipment and interpret values with the local age-specific chart. Observe breathing and appearance early. Record whether the child was sleeping, crying, febrile or active. Use a correctly sized cuff and ensure the oxygen probe is appropriate.",
      "A trend interpreted with effort, alertness, perfusion and intake is more informative than one value. Repeat an unexpected measurement if safe and validate the method. Use the pediatric early warning pathway and listen when caregivers describe a change from baseline.",
      "An infant has increased breathing effort, reduced feeding and an abnormal respiratory rate even after settling. Seek prompt assessment and report the trend and observed effort. Escalate urgently if the infant becomes lethargic or has pauses in breathing.",
      "Age, context, measurement technique and the child’s appearance guide interpretation and escalation."
    ],
    ar: [
      "اختر معدات تناسب العمر وفسّر القيم وفق المخطط المحلي للفئة العمرية. راقب التنفس والمظهر مبكرًا. سجّل هل كان الطفل نائمًا أو يبكي أو محمومًا أو نشطًا. استخدم كُمًّا ومجس أكسجة مناسبين.",
      "يوفّر الاتجاه مع الجهد واليقظة والتروية والمدخول معلومات أكثر من قيمة واحدة. أعد القياس غير المتوقع إن كان آمنًا وتحقّق من الطريقة. استخدم مسار الإنذار المبكر للأطفال واستمع لوصف مقدم الرعاية للتغير عن المعتاد.",
      "زاد جهد التنفس لدى رضيع وقلّت رضاعته وبقي معدل التنفس غير طبيعي بعد أن هدأ. اطلب التقييم سريعًا وأبلغ عن الاتجاه والجهد. صعّد عاجلًا إذا خمل أو ظهرت توقفات تنفسية.",
      "يوجه العمر والسياق والتقنية ومظهر الطفل تفسير القياس والتصعيد."
    ]
  },
  childpain: {
    en: [
      "Invite self-report when the child can use an age-appropriate pain scale. For a child who cannot self-report, use the approved observational tool and ask caregivers about usual behavior. Assess location, timing, triggers and impact on movement, feeding or sleep.",
      "Combine prescribed pain relief with suitable measures such as caregiver presence, positioning or distraction. Reassess using the same scale when possible and document comfort, function and adverse effects. New severe or escalating pain needs evaluation for a cause.",
      "A nonverbal child guards one leg and avoids standing after a fall. Assess using the approved tool, report the injury history and behavior, and seek review before encouraging weight bearing.",
      "Quiet behavior does not exclude pain. Combine the child’s communication, observation and caregiver knowledge."
    ],
    ar: [
      "اطلب وصف الطفل للألم إن استطاع استخدام مقياس مناسب لعمره. لمن يعجز عن الوصف استخدم أداة الملاحظة المعتمدة واسأل مقدم الرعاية عن السلوك المعتاد. قيّم الموضع والتوقيت والمحفزات والأثر على الحركة أو التغذية أو النوم.",
      "اجمع التسكين الموصوف مع تدابير مناسبة مثل حضور مقدم الرعاية أو تعديل الوضعية أو التشتيت. أعد التقييم بالمقياس ذاته إن أمكن ووثّق الراحة والوظيفة والآثار الضارة. يستدعي الألم الشديد الجديد أو المتزايد تقييم السبب.",
      "يحمي طفل غير ناطق ساقه ويتجنب الوقوف بعد سقوط. قيّم بالأداة المعتمدة وأبلغ عن قصة الإصابة والسلوك واطلب المراجعة قبل تشجيع تحميل الوزن.",
      "لا يستبعد الهدوء الألم. ادمج تواصل الطفل والملاحظة ومعرفة مقدم الرعاية."
    ]
  },
  childfluid: {
    en: [
      "Infants and children can lose fluid through fever, vomiting and diarrhea. Ask about usual intake, recent losses, wet nappies or urine, and alertness. Compare current and recent weight if reliable. Use findings together with perfusion and age-appropriate observations.",
      "Record actual intake and losses and follow the prescribed oral or IV plan. Verify weight in kilograms for fluid orders. Watch whether intake is tolerated and reassess urine output and behavior. Poor perfusion, marked lethargy or inability to drink safely requires urgent review.",
      "A child with vomiting has fewer wet nappies, little intake and is difficult to wake. Call for urgent help and report the history and observed changes. Avoid forcing oral fluid while alertness is impaired.",
      "Trends in weight, urine and clinical state guide assessment. One sign is insufficient to grade severity."
    ],
    ar: [
      "قد يفقد الرضع والأطفال السوائل مع الحمى والقيء والإسهال. اسأل عن المدخول المعتاد والفقد وعدد الحفاضات المبتلة أو البول واليقظة. قارن الوزن الحالي والحديث إن كان موثوقًا. اجمع النتائج مع التروية والملاحظات الملائمة للعمر.",
      "سجّل المدخول والفقد الفعليين واتبع خطة السوائل الفموية أو الوريدية الموصوفة. تحقّق من الوزن بالكيلوغرام عند أوامر السوائل. راقب تحمل المدخول وأعد تقييم البول والسلوك. تستدعي التروية الضعيفة أو الخمول الواضح أو عجز الشرب الآمن مراجعة عاجلة.",
      "تقيأ طفل وقلّت حفاضاته المبتلة ومدخوله وصعب إيقاظه. اطلب المساعدة العاجلة وأبلغ عن القصة والتغيرات. تجنّب إجباره على الشرب مع ضعف اليقظة.",
      "توجّه اتجاهات الوزن والبول والحالة التقييم. لا تكفي علامة واحدة لتحديد الشدة."
    ]
  },
  childmed: {
    en: [
      "Verify a current measured weight in kilograms and check which weight basis the order uses. Distinguish mg/kg per dose from mg/kg per day. Confirm indication, dosing interval, maximum where applicable, product concentration and route. Follow the pediatric reference and independent-check policy.",
      "In a classroom simulation, 2 mg/kg per dose for a 15 kg child equals 30 mg per dose. A hypothetical 10 mg/mL solution would give 3 mL. Recheck by multiplying 3 mL by 10 mg/mL. In practice, check the dose against an approved reference and the patient context before giving it.",
      "A chart shows two recent weights and the liquid concentration differs from the original plan. Stop and reconcile the weight and order with the supervising nurse and pharmacist before preparation.",
      "Confirm whether the calculated number is a daily dose, a single dose or a volume. Stop if any required input is uncertain."
    ],
    ar: [
      "تحقّق من وزن حديث مقاس بالكيلوغرام ومن أساس الوزن في الأمر. ميّز بين mg/kg لكل جرعة وmg/kg يوميًا. راجع الداعي والفاصل والحد الأقصى عند الاقتضاء والتركيز والطريق. التزم بمرجع الأطفال وسياسة التحقق المستقل.",
      "في تمرين، 2 mg/kg لكل جرعة لطفل وزنه 15 kg تساوي 30 mg للجرعة. ويعطي محلول افتراضي بتركيز 10 mg/mL حجمًا قدره 3 mL. تحقّق بضرب الحجم بالتركيز. في الواقع قارن الجرعة بمرجع معتمد وسياق المريض قبل الإعطاء.",
      "ورد وزنان حديثان وظهر اختلاف تركيز السائل عن الخطة الأصلية. توقّف وطابق الوزن والأمر مع المشرف والصيدلي قبل التحضير.",
      "تأكّد هل الناتج جرعة يومية أو جرعة واحدة أو حجم. توقّف إذا كان أي معطى لازم غير مؤكّد."
    ]
  },
  childfamily: {
    en: [
      "Ask the child and family who is involved in everyday care, what works at home and how they prefer to participate. Treat their knowledge as part of assessment. Offer clear explanations and share decisions according to the child’s developmental level and local consent policy.",
      "Negotiate practical roles rather than assuming the family can perform care. Teach the agreed tasks and observe return demonstration where appropriate. Record preferences, communication needs and who has received training. Keep escalation and clinical responsibilities clear.",
      "A parent says the child’s quieter behavior is unusual despite acceptable observations. Ask for examples, reassess and share the concern with the team.",
      "Partnership combines family expertise with clinical assessment and supports the child’s participation."
    ],
    ar: [
      "اسأل الطفل والأسرة عمن يشارك في الرعاية اليومية وما ينجح في المنزل وكيف يفضلون المشاركة. اجعل معرفتهم جزءًا من التقييم. اشرح بوضوح وأشركهم في القرارات وفق تطور الطفل وسياسة الموافقة المحلية.",
      "اتفق على الأدوار العملية بدل افتراض قدرة الأسرة على تقديم الرعاية. علّم المهام المتفق عليها وشاهد إعادة تطبيقها عند الاقتضاء. وثّق التفضيلات واحتياجات التواصل ومن تلقى التدريب. أوضح مسؤوليات الرعاية والتصعيد.",
      "ذكر الوالد أن هدوء الطفل المعتاد مختلف اليوم رغم قياسات مقبولة. اطلب أمثلة وأعد التقييم وانقل القلق للفريق.",
      "تجمع الشراكة خبرة الأسرة والتقييم السريري وتدعم مشاركة الطفل."
    ]
  },
  childbreath: {
    en: [
      "Observe the child’s color, effort, breathing rate, noise, alertness and ability to feed or talk. Retractions, nasal flaring and grunting can indicate increased work. A slowing rate or quieter breathing with exhaustion can be a sign of worsening rather than recovery.",
      "Handle a distressed child gently and allow a position of comfort when safe. Check oxygen saturation with a reliable signal, but escalate based on the whole assessment. Follow the local pediatric emergency pathway for cyanosis, apnea, severe effort or reduced responsiveness.",
      "An infant with fast breathing stops feeding, becomes sleepy and has pauses in breathing. Activate urgent help and report the signs, their sequence and any oxygen support.",
      "Assess effort and alertness as well as rate. A child may deteriorate before a single measurement becomes abnormal."
    ],
    ar: [
      "راقب اللون والجهد ومعدل التنفس والأصوات واليقظة والقدرة على الرضاعة أو الكلام. قد تدل الانكماشات واتساع المنخرين والأنين على زيادة الجهد. قد يشير بطء المعدل أو هدوء التنفس مع الإنهاك إلى التدهور.",
      "تعامل برفق مع الطفل المتضايق واسمح بوضع مريح عندما يكون آمنًا. تحقّق من التشبع بإشارة موثوقة لكن صعّد وفق التقييم الكامل. اتبع مسار الطوارئ للأطفال عند الزرقة أو انقطاع النفس أو الجهد الشديد أو تراجع الاستجابة.",
      "توقف رضيع يتنفس سريعًا عن الرضاعة وأصبح ناعسًا وظهرت فترات انقطاع تنفس. فعّل المساعدة العاجلة وأبلغ عن العلامات وتسلسلها وأي دعم بالأكسجين.",
      "قيّم الجهد واليقظة مع المعدل. قد يتدهور الطفل قبل ظهور خلل في قياس منفرد."
    ]
  },
  play: {
    en: [
      "Play can help a child express concerns, maintain development and cope with unfamiliar care. Choose activities appropriate to age, interests, mobility and infection precautions. Use familiar toys, stories or guided play as desired.",
      "Explain the purpose of play and give the child permission to decline. Use pretend equipment to rehearse an unfamiliar procedure or distraction during a short procedure. Follow comfort and pain plans independently of the activity.",
      "Before a dressing change, a child rehearses with a doll and chooses a story to listen to. Check what helped afterward and document preferences for future care.",
      "Match play to a goal such as preparation, expression or distraction. Check that the activity is safe and acceptable to the child."
    ],
    ar: [
      "قد يساعد اللعب الطفل على التعبير عن مخاوفه والحفاظ على تطوره والتأقلم مع الرعاية غير المألوفة. اختر أنشطة تلائم العمر والاهتمام والحركة واحتياطات العدوى. استخدم ألعابًا مألوفة أو قصصًا أو لعبًا موجّهًا حسب الرغبة.",
      "اشرح الغرض واسمح بالرفض. استخدم أدوات تمثيلية للتمرّن على إجراء غير مألوف أو للتشتيت أثناء إجراء قصير. اتبع خطط الراحة والألم بغض النظر عن النشاط.",
      "تمرّن طفل على تغيير الضماد باستخدام دمية واختار قصة أثناء الإجراء. تحقّق مما ساعده لاحقًا ووثّق التفضيلات للرعاية المقبلة.",
      "اربط اللعب بهدف مثل التحضير أو التعبير أو التشتيت. تحقّق من سلامة النشاط وتقبّل الطفل له."
    ]
  },
  pregnancy: {
    en: [
      "Pregnancy changes circulatory, respiratory and metabolic demands. Blood volume increases and nausea, reflux or fatigue may occur. Assessment depends on gestational age and whether symptoms are new, severe or persistent. Use the documented estimated due date and relevant history.",
      "Ask about pain, bleeding, fluid loss, headache and fetal movement when relevant. Review observations and known risks. Explain how to contact maternity services and when urgent assessment is needed.",
      "A pregnant patient develops severe headache and visual changes. Seek urgent maternity assessment and report gestational age, symptoms and blood pressure if available without delaying help.",
      "Distinguish common discomforts from symptoms that warrant review. Pregnancy-related bleeding, severe pain or reduced fetal movement requires assessment."
    ],
    ar: [
      "يغيّر الحمل متطلبات الدوران والتنفس والاستقلاب. يزداد حجم الدم وقد يحدث الغثيان أو الارتجاع أو التعب. يعتمد التقييم على عمر الحمل وحداثة الأعراض وشدتها واستمرارها. استخدم تاريخ الولادة المتوقع والتاريخ المرضي الموثقين.",
      "اسأل عن الألم والنزف وفقد السوائل والصداع وحركة الجنين عند الاقتضاء. راجع العلامات والمخاطر المعروفة. اشرح طريقة التواصل مع خدمات الأمومة ومتى يلزم تقييم عاجل.",
      "ظهر صداع شديد وتغيّر في الرؤية لدى حامل. اطلب تقييمًا عاجلًا من فريق الأمومة وأبلغ عن عمر الحمل والأعراض والضغط إن توفر دون تأخير المساعدة.",
      "ميّز الأعراض الشائعة مما يحتاج للمراجعة. يتطلب النزف أو الألم الشديد أو نقص حركة الجنين تقييمًا."
    ]
  },
  antenatal: {
    en: [
      "Antenatal visits assess the pregnant patient and fetus, identify risks and plan care. Confirm gestational age and review medical, obstetric and medication history. Ask about symptoms and concerns, and check the tests, screening and observations due for that stage.",
      "Explain that screening estimates risk and some results need confirmatory assessment. Record observations and advise patients how to obtain help between visits. Use the local maternity pathway for elevated blood pressure, concerning symptoms or reduced fetal movement.",
      "A patient reports that fetal movements are less than usual. Arrange prompt contact with maternity assessment according to local policy. Avoid advising them to wait until the next scheduled appointment.",
      "Match the assessment to gestation and individual risk. Confirm the next visit, pending results and contact route before the patient leaves."
    ],
    ar: [
      "تقيّم زيارات الحمل الحامل والجنين وتحدد المخاطر وتخطط للرعاية. تحقّق من عمر الحمل وراجع التاريخ الطبي والتوليدي والأدوية. اسأل عن الأعراض والمخاوف وافحص الفحوص والتحرّي والقياسات المستحقة لهذه المرحلة.",
      "اشرح أن التحري يقدّر الخطر وقد تتطلب النتائج تقييمًا تأكيديًا. وثّق الملاحظات وبيّن طريقة طلب المساعدة بين الزيارات. اتبع مسار الأمومة المحلي عند ارتفاع الضغط أو الأعراض المقلقة أو نقص حركة الجنين.",
      "ذكرت الحامل أن حركة الجنين أقل من المعتاد. نسّق تواصلًا سريعًا مع تقييم الأمومة وفق السياسة ولا تنصح بالانتظار إلى الموعد المقبل.",
      "طابق التقييم مع عمر الحمل والخطر الفردي. أكّد الموعد التالي والنتائج المعلقة وطريق الاتصال قبل المغادرة."
    ]
  },
  labor: {
    en: [
      "The first stage of labor involves cervical change, the second extends from full dilation to birth and the third ends with delivery of the placenta. Observe the contraction pattern and the patient’s comfort and review fetal monitoring and maternal observations according to her risk and the local plan.",
      "Ask about the timing and appearance of fluid loss, bleeding and fetal movements. Provide practical support with consent and report changes to the midwife promptly. Invasive assessments require authorization, competence and the correct indication.",
      "During labor a patient reports new heavy bleeding or continuous severe abdominal pain. Seek emergency maternity help, keep the patient supported and report the timing and observations.",
      "Support comfort while monitoring for changes. Atypical pain, significant bleeding or concerning fetal observations require prompt escalation."
    ],
    ar: [
      "تتضمن المرحلة الأولى تغير عنق الرحم، وتمتد الثانية من الاتساع الكامل إلى الولادة، وتنتهي الثالثة بخروج المشيمة. راقب نمط التقلصات والراحة وراجع مراقبة الجنين وملاحظات الأم بحسب الخطر والخطة المحلية.",
      "اسأل عن توقيت نزول السائل ومظهره والنزف وحركة الجنين. قدم دعمًا عمليًا بموافقة وأبلغ القابلة بالتغيرات سريعًا. تتطلب الفحوص الداخلية صلاحية وكفاءة وداعيًا مناسبًا.",
      "أبلغت امرأة أثناء المخاض عن نزف غزير جديد أو ألم بطني شديد مستمر. اطلب مساعدة توليدية طارئة وادعم سلامتها وأبلغ عن التوقيت والملاحظات.",
      "ادعم الراحة وراقب التغيرات. يتطلب الألم غير المعتاد أو النزف المهم أو مؤشرات الجنين المقلقة تصعيدًا سريعًا."
    ]
  },
  postpartum: {
    en: [
      "After birth, review blood loss, vital signs, pain, uterine assessment as assigned, bladder function and recovery from vaginal or surgical birth. Assess mobility, emotional wellbeing and feeding support needs. Teach the patient what bleeding and discomfort to expect and how to seek help.",
      "Heavy or increasing bleeding, faintness, fever, severe headache, chest pain and breathlessness need timely assessment. Follow the local maternity emergency procedure when symptoms suggest major bleeding or deterioration. Record trends and interventions.",
      "A patient becomes pale and dizzy with rapidly increasing bleeding after birth. Activate emergency help, report timing and estimated blood loss, and assist the team within your training.",
      "The immediate priorities are recognition of deterioration, escalation and frequent reassessment."
    ],
    ar: [
      "بعد الولادة راجع فقد الدم والعلامات الحيوية والألم وتقييم الرحم المكلّف به ووظيفة المثانة والتعافي من الولادة المهبلية أو الجراحية. قيّم الحركة والصحة النفسية والحاجة لدعم التغذية. اشرح النزف والانزعاج المتوقعين وكيفية طلب المساعدة.",
      "يتطلب النزف الغزير أو المتزايد وقرب الإغماء والحمى والصداع الشديد وألم الصدر وضيق النفس تقييمًا في الوقت المناسب. اتبع إجراءات طوارئ الأمومة عند الاشتباه بنزف كبير أو تدهور. وثّق الاتجاهات والتدخلات.",
      "أصبحت المريضة شاحبة ومصابة بالدوار مع ازدياد سريع للنزف بعد الولادة. فعّل الطوارئ وأبلغ عن التوقيت وفقد الدم المقدّر وساعد الفريق ضمن تدريبك.",
      "الأولويات المباشرة هي التعرف على التدهور والتصعيد وإعادة التقييم المتكرر."
    ]
  },
  newbornwarm: {
    en: [
      "Newborns lose heat readily through evaporation, contact with cold surfaces, drafts and nearby cold objects. Dry promptly and remove wet material. For a stable infant, support supervised skin-to-skin care with appropriate covering and keep the airway visible. Use the approved warmer and monitoring when indicated.",
      "Check temperature with the local method and assess breathing, color, activity and feeding. Preterm or unwell infants require particular attention and an individualized thermal plan. Avoid unregulated heat sources and overheating.",
      "A newborn becomes cool and feeds poorly despite routine warming. Report promptly, reassess temperature and clinical findings and follow the neonatal pathway. Do not assume the environment is the only cause.",
      "Prevent heat loss and verify response. Persistent abnormal temperature or poor feeding needs assessment."
    ],
    ar: [
      "يفقد حديث الولادة الحرارة بسهولة بالتبخر وملامسة الأسطح الباردة والتيارات الهوائية والأجسام الباردة القريبة. جففه سريعًا وأزل ما ابتل. للرضيع المستقر ادعم التلامس الجلدي تحت الإشراف بغطاء مناسب مع إبقاء مجرى الهواء مرئيًا. استخدم المدفأة المعتمدة والمراقبة عند الحاجة.",
      "قِس الحرارة بالطريقة المحلية وقيّم التنفس واللون والنشاط والرضاعة. يحتاج الخديج أو المريض عناية خاصة وخطة حرارية فردية. تجنّب مصادر الحرارة غير المضبوطة وفرط التسخين.",
      "برد حديث الولادة وضعفت رضاعته رغم التدفئة المعتادة. أبلغ سريعًا وأعد تقييم الحرارة والعلامات واتبع مسار حديثي الولادة. لا تفترض أن البيئة هي السبب الوحيد.",
      "امنع فقد الحرارة وتحقق من الاستجابة. تستدعي الحرارة غير الطبيعية المستمرة أو ضعف الرضاعة تقييمًا."
    ]
  },
  feeding: {
    en: [
      "Ask about feeding goals and the infant’s feeding cues. Observe positioning, breathing and coordination. When supporting breastfeeding, assess attachment, comfort and signs of milk transfer. For bottle feeding, verify the authorized preparation and use responsive pacing. Follow the individual plan for preterm or unwell infants.",
      "Track feeds, output and weight trends as required. Seek help for persistent pain, ineffective transfer or difficulty maintaining intake. New lethargy, breathing difficulty, poor feeding or fewer wet nappies can require prompt assessment.",
      "An infant repeatedly falls asleep before effective feeding and has declining output. Document the pattern and request review. Help the family with the next feed under the established plan.",
      "Assess effectiveness rather than feed duration alone. Use observation, output and weight together."
    ],
    ar: [
      "اسأل عن أهداف التغذية وإشارات الجوع. راقب الوضعية والتنفس والتناسق. في دعم الرضاعة الطبيعية قيّم التقام الثدي والراحة وعلامات انتقال الحليب. في الرضاعة بالزجاجة تحقّق من التحضير المعتمد وراعِ إشارات الرضيع لضبط الوتيرة. اتبع الخطة الفردية للخديج أو المريض.",
      "تابع الرضعات والمطروح واتجاه الوزن حسب الحاجة. اطلب المساعدة للألم المستمر أو ضعف انتقال الحليب أو صعوبة الحفاظ على المدخول. قد يتطلب الخمول أو صعوبة التنفس أو ضعف الرضاعة أو قلة الحفاضات المبتلة تقييمًا سريعًا.",
      "ينام الرضيع مرارًا قبل الرضاعة الفعالة ويقل مطروحه. وثّق النمط واطلب المراجعة وساعد الأسرة في الرضعة التالية حسب الخطة.",
      "قيّم الفعالية لا مدة الرضعة وحدها. اجمع الملاحظة والمطروح والوزن."
    ]
  },
  newbornsafety: {
    en: [
      "Confirm identity before transfers and procedures. Support the newborn’s head and neck and keep the airway clear when holding or transferring. If an adult is sleepy, sedated or unable to hold the infant safely, help place the infant in the designated cot.",
      "For routine sleep, place the infant on their back on a firm, flat sleep surface with no loose bedding or soft objects. Follow clinical orders for any supervised medical exceptions and reinforce the safe sleep arrangement planned for home.",
      "A drowsy parent is holding an infant and beginning to fall asleep. Assist with a safe transfer to the cot and explain how to call for help with the next feed.",
      "Safe handling and safe sleep are different tasks. Check adult alertness, infant position and the environment."
    ],
    ar: [
      "تحقّق من الهوية قبل النقل والإجراءات. اسند الرأس والعنق وأبقِ مجرى الهواء مفتوحًا أثناء الحمل أو النقل. إذا كان البالغ ناعسًا أو تحت تأثير المهدئات أو عاجزًا عن الحمل الآمن فساعد على وضع الرضيع في مهده المخصص.",
      "للنوم المعتاد ضع الرضيع على ظهره فوق سطح ثابت ومسطح دون أغطية سائبة أو أشياء رخوة. اتبع الأوامر لأي استثناء طبي تحت الإشراف وعزّز ترتيب النوم الآمن في المنزل.",
      "بدأ والد ناعس يغفو وهو يحمل الرضيع. ساعد على نقله إلى المهد بأمان واشرح طريقة طلب المساعدة للرضعة التالية.",
      "الحمل الآمن والنوم الآمن مهمتان مختلفتان. افحص يقظة البالغ ووضعية الرضيع والبيئة."
    ]
  },
  maternalmental: {
    en: [
      "Brief mood changes can occur after birth. Persistent sadness, anxiety, loss of interest or difficulty functioning warrants assessment. Ask privately about sleep, support, coping and safety. Use the approved screening and referral process and document what the patient reports.",
      "Take thoughts of self-harm or harm to the infant seriously. New confusion, hallucinations, unusual beliefs or severe agitation after birth can indicate a psychiatric emergency. Activate urgent help and coordinate safety for the patient and infant.",
      "A postpartum patient reports hearing voices and has scarcely slept. Stay with them where safe, seek emergency clinician help and arrange support for the infant with the team.",
      "Recognize the difference between transient distress, persistent symptoms and signs requiring emergency assessment."
    ],
    ar: [
      "قد تحدث تغيرات مزاجية عابرة بعد الولادة. يستدعي الحزن أو القلق أو فقد الاهتمام أو ضعف الأداء المستمر تقييمًا. اسأل على انفراد عن النوم والدعم والتكيف والسلامة. استخدم التحري والإحالة المعتمدين ووثّق إفادتها.",
      "خذ أفكار إيذاء النفس أو الرضيع بجدية. قد يشير الارتباك الجديد أو الهلاوس أو المعتقدات غير المعتادة أو الهياج الشديد بعد الولادة إلى طارئ نفسي. فعّل المساعدة العاجلة ونسّق سلامة الأم والرضيع.",
      "ذكرت امرأة بعد الولادة أنها تسمع أصواتًا وكادت لا تنام. ابق معها إذا كان ذلك آمنًا واطلب مساعدة سريرية طارئة ونسّق دعم الرضيع مع الفريق.",
      "ميّز الضيق العابر من الأعراض المستمرة والعلامات التي تستدعي تقييمًا طارئًا."
    ]
  },
  newbornchecks: {
    en: [
      "Review birth history, gestational age and any neonatal risks. Observe breathing, color, temperature, tone, responsiveness and feeding. Check the ordered observations and screening schedule. Explain to families that bedside observations and formal screening have different purposes.",
      "Record the method and timing of measurements and compare with prior findings. Escalate abnormal breathing, central cyanosis, persistent temperature instability or reduced responsiveness. Report poor feeding, changes in urine or stool and jaundice according to the neonatal pathway.",
      "A newborn has increasing breathing effort and stops coordinating feeds. Pause the feed and seek urgent neonatal assessment. Report timing, respiratory signs and recent observations.",
      "Observe the infant as a whole. A screening result cannot replace assessment of new symptoms."
    ],
    ar: [
      "راجع قصة الولادة وعمر الحمل والمخاطر الوليدية. راقب التنفس واللون والحرارة والمقوية والاستجابة والرضاعة. تحقّق من جدول القياسات والتحري. اشرح للأسرة اختلاف غرض الملاحظات السريرية عن التحري الرسمي.",
      "سجّل طريقة القياس وتوقيته وقارنه بالسابق. صعّد التنفس غير الطبيعي والزرقة المركزية وعدم استقرار الحرارة المستمر أو نقص الاستجابة. أبلغ عن ضعف الرضاعة وتغير البول أو البراز واليرقان وفق المسار الوليدي.",
      "ازداد جهد التنفس لدى حديث ولادة وفقد تناسق الرضاعة. أوقف الرضعة واطلب تقييمًا وليديًا عاجلًا وأبلغ عن التوقيت وعلامات التنفس والملاحظات الأخيرة.",
      "راقب الرضيع ككل. لا تكفي نتيجة التحري لتقييم الأعراض الجديدة."
    ]
  },
  mentalintro: {
    en: [
      "Mental health assessment considers mood, thinking, behavior, daily function, physical health and social context. Begin with privacy, consent and the patient’s own concerns. Use neutral questions about sleep, appetite, medicines, substance use, support and recent changes.",
      "Assess immediate safety within your role and share concerning findings promptly. Consider physical explanations for abrupt behavioral change, including delirium and medication effects. Document observed behavior and the patient’s words, and agree on follow-up with the team.",
      "A patient admitted for a physical illness becomes withdrawn and stops eating. Ask privately what has changed, review pain and medications and report the concerns for a fuller assessment.",
      "Compare baseline and current function. Escalation depends on safety, physical signs and the speed of change."
    ],
    ar: [
      "يراعي تقييم الصحة النفسية المزاج والتفكير والسلوك والوظيفة اليومية والصحة الجسدية والسياق الاجتماعي. ابدأ بالخصوصية والموافقة ومخاوف المريض. اسأل دون أحكام عن النوم والشهية والأدوية وتعاطي المواد والدعم والتغيرات الحديثة.",
      "قيّم السلامة العاجلة ضمن دورك وانقل النتائج المقلقة سريعًا. تحرَّ أسباب التغير السلوكي المفاجئ الجسدية مثل الهذيان وآثار الأدوية. وثّق السلوك الملحوظ وكلمات المريض واتفق مع الفريق على المتابعة.",
      "انسحب مريض من التفاعل وتوقف عن الأكل أثناء تنويمه لمرض جسدي. اسأل على انفراد عما تغيّر وراجع الألم والأدوية وأبلغ لإجراء تقييم أشمل.",
      "قارن الوظيفة الحالية بالأساسية. يتوقف التصعيد على السلامة والعلامات الجسدية وسرعة التغير."
    ]
  },
  therapeutic: {
    en: [
      "Use open questions, attentive silence and summaries to understand the patient’s priorities. Reflect the emotion you heard and verify your interpretation. Offer information in manageable parts and avoid false reassurance or promises outside your role.",
      "If a patient describes a distressing perception, acknowledge the distress without confirming a belief you cannot verify. Check what they need to feel safe and arrange appropriate assessment. Ask permission before involving others except where safety policy requires action.",
      "A frightened patient says they hear threatening voices. Respond calmly, ask about immediate safety and seek help from the responsible team. Record their words and your response objectively.",
      "Use listening to gather information and build trust. Keep a clear plan for reporting risk and following up."
    ],
    ar: [
      "استخدم الأسئلة المفتوحة والصمت المتنبه والتلخيص لفهم أولويات المريض. اعكس المشاعر التي سمعتها وتحقق من تفسيرك. قدّم المعلومات على دفعات وتجنّب الطمأنة الزائفة أو الوعود خارج دورك.",
      "إذا وصف المريض إدراكًا مزعجًا فاعترف بضيقه دون تأكيد معتقد لا يمكنك التحقق منه. اسأل عما يحتاجه ليشعر بالأمان ورتّب التقييم المناسب. استأذن قبل إشراك الآخرين ما لم تقتضِ سياسة السلامة التدخل.",
      "قال مريض خائف إنه يسمع أصواتًا تهدده. استجب بهدوء واسأل عن السلامة الفورية واطلب مساعدة الفريق المسؤول. وثّق كلماته واستجابتك بموضوعية.",
      "يساعد الاستماع على فهم الحالة وبناء الثقة. حدّد خطة واضحة للإبلاغ عن المخاطر والمتابعة."
    ]
  },
  depression: {
    en: [
      "Depression can involve persistent low mood, loss of interest and changes in energy, sleep, appetite and concentration. Ask about duration and everyday function. Consider bereavement, physical illness and medicines as part of assessment. Screening supports recognition and needs appropriate clinical follow-up.",
      "Ask directly and sensitively about thoughts of self-harm or suicide when there is concern. Report immediate risk and follow local safety procedures. Support the agreed treatment, follow-up and practical steps toward daily activities without judgment.",
      "A patient says they wish they would not wake up. Take the statement seriously, clarify immediate safety within your training, and seek prompt clinical help. Do not promise secrecy.",
      "Look for persistence, functional impact and safety concerns. Document what the patient says and how you escalated."
    ],
    ar: [
      "قد يتضمن الاكتئاب انخفاضًا مستمرًا في المزاج وفقد الاهتمام وتغير الطاقة والنوم والشهية والتركيز. اسأل عن المدة والأداء اليومي. راعِ الفقد والمرض الجسدي والأدوية أثناء التقييم. يساعد التحري على التعرف ويحتاج متابعة سريرية مناسبة.",
      "اسأل مباشرة وبحساسية عن أفكار إيذاء النفس أو الانتحار عند وجود قلق. أبلغ عن الخطر الفوري واتبع إجراءات السلامة. ادعم العلاج والمتابعة المتفق عليهما والخطوات العملية للنشاط اليومي دون أحكام.",
      "قال المريض إنه يتمنى ألا يستيقظ. خذ قوله بجدية واستوضح السلامة العاجلة ضمن تدريبك واطلب المساعدة السريرية سريعًا. لا تعد بالسرية المطلقة.",
      "تحرَّ الاستمرار والأثر الوظيفي ومخاوف السلامة. وثّق ما ذكره المريض وكيف صعّدت."
    ]
  },
  anxietydisorder: {
    en: [
      "Anxiety may include worry, tension, avoidance and physical symptoms. Ask about triggers, frequency and impact on daily life. During acute symptoms assess physical red flags and review recent illness, medicines and substances. Anxiety can coexist with medical problems.",
      "In a stable situation speak slowly, reduce stimulation and ask which coping approaches help. Encourage follow-up if symptoms interfere with life. Avoid minimizing distress or labeling unexplained chest pain or breathlessness as panic before appropriate assessment.",
      "A patient with a history of panic reports chest pressure unlike previous episodes. Arrange urgent clinical assessment and report how it differs. Continue calm communication while help arrives.",
      "Interpret episodes using context, functional impact and safety. New or atypical symptoms need assessment."
    ],
    ar: [
      "قد يتضمن القلق انشغالًا وتوترًا وتجنبًا وأعراضًا جسدية. اسأل عن المحفزات والتكرار والأثر اليومي. أثناء الأعراض الحادة قيّم العلامات الجسدية الخطرة وراجع المرض الحديث والأدوية والمواد. قد يتزامن القلق مع مشكلات طبية.",
      "في الحالة المستقرة تحدث ببطء وقلّل المثيرات واسأل عن طرق التكيف المفيدة. شجّع المتابعة إذا أثرت الأعراض في الحياة. لا تقلل من الضيق ولا تعزُ ألم الصدر أو ضيق النفس غير المفسّر إلى الهلع قبل التقييم المناسب.",
      "أبلغ شخص لديه نوبات هلع سابقة عن ضغط صدري مختلف. رتّب تقييمًا عاجلًا وانقل الاختلاف وواصل التواصل الهادئ أثناء انتظار المساعدة.",
      "فسّر النوبة من خلال السياق والأثر الوظيفي والسلامة. تحتاج الأعراض الجديدة أو غير المعتادة إلى تقييم."
    ]
  },
  confusion: {
    en: [
      "Delirium is an acute change in attention and awareness that often fluctuates. It can present as agitation or quiet withdrawal. Establish baseline from records or people who know the patient. Use the locally approved assessment and report sudden change.",
      "Check for immediate threats and contributors such as infection, hypoxia, dehydration, pain, urinary retention or medicines. Provide orientation, familiar aids and a calm environment while the team assesses. Monitor fluctuation and avoid unnecessary disruption.",
      "An older adult with dementia becomes unusually sleepy and inattentive since morning. Seek prompt assessment for superimposed delirium. Report the timeline, recent medicines and observations.",
      "Acute onset, inattention and fluctuation favor delirium. Dementia does not exclude it."
    ],
    ar: [
      "الهذيان تغير حاد في الانتباه والوعي غالبًا ما يتذبذب. قد يظهر بالهياج أو الانسحاب الهادئ. استوضح الحالة الأساسية من السجلات أو من يعرف المريض. استخدم التقييم المعتمد وأبلغ عن التغير المفاجئ.",
      "تحرَّ الأخطار الفورية والمساهمات كالعدوى ونقص الأكسجة والتجفاف والألم واحتباس البول والأدوية. ساعد على التوجّه وقدّم الوسائل المألوفة وبيئة هادئة أثناء تقييم الفريق. راقب التذبذب وتجنّب الإزعاج غير اللازم.",
      "أصبح مسن مصاب بالخرف منذ الصباح أكثر نعاسًا وضعف انتباهه. اطلب تقييمًا سريعًا لاحتمال هذيان متراكب وأبلغ عن التسلسل والأدوية والملاحظات.",
      "ترجّح البداية الحادة وضعف الانتباه والتذبذب الهذيان. ولا يستبعده وجود الخرف."
    ]
  },
  boundaries: {
    en: [
      "Professional boundaries protect the patient and keep the relationship focused on care. Use approved communication channels and respect privacy. Avoid favors, personal disclosures or outside contact that create dependency, conflicts or unfair treatment. Check local rules for gifts and social media.",
      "Set limits respectfully and offer an appropriate alternative. Bring uncertain situations to a supervisor early. Report safeguarding or boundary concerns according to policy and document facts without judgment.",
      "A patient asks to contact you after discharge through a private social account. Explain the approved clinic contact route and help them obtain discharge support. Discuss persistent requests with a supervisor.",
      "A caring response can include a clear boundary and a reliable alternative contact."
    ],
    ar: [
      "تحمي الحدود المهنية المريض وتُبقي العلاقة مركزة على الرعاية. استخدم قنوات التواصل المعتمدة واحترم الخصوصية. تجنّب الخدمات أو الإفصاحات الشخصية أو الاتصال الخارجي الذي يخلق اعتمادًا أو تضاربًا أو تمييزًا. راجع ضوابط الهدايا ووسائل التواصل.",
      "ضع الحدود باحترام واعرض بديلًا مناسبًا. اعرض المواقف غير الواضحة مبكرًا على المشرف. أبلغ عن شواغل الحماية والحدود حسب السياسة ووثّق الوقائع دون أحكام.",
      "طلب المريض التواصل بعد الخروج عبر حساب خاص. اشرح وسيلة الاتصال المعتمدة بالعيادة وساعده على الحصول على دعم الخروج. ناقش استمرار الطلب مع المشرف.",
      "قد تشمل الاستجابة المتعاطفة حدًا واضحًا وطريقًا بديلًا موثوقًا للتواصل."
    ]
  },
  stress: {
    en: [
      "Stress is a response to demands and can affect sleep, concentration, mood and physical comfort. Ask what is causing it, how long it has lasted and which supports or coping methods are available. Assess whether symptoms affect daily function or safety.",
      "Help the patient choose an achievable action such as identifying one priority, scheduling rest or reaching out to a support person. Seek clinical input when symptoms are persistent, disabling or accompanied by concerning physical signs or safety issues.",
      "A caregiver is exhausted and overwhelmed by several new tasks. Explore which task is most urgent, simplify teaching and connect them with available support. Arrange follow-up rather than assuming the issue is resolved.",
      "Identify stressors, resources, functional impact and safety. Agree on one specific step and how to reassess it."
    ],
    ar: [
      "التوتر استجابة للمطالب وقد يؤثر في النوم والتركيز والمزاج والراحة الجسدية. اسأل عن السبب والمدة والدعم وطرق التكيف. قيّم أثر الأعراض على الوظيفة اليومية أو السلامة.",
      "ساعد المريض على اختيار خطوة ممكنة كتحديد أولوية واحدة أو تنظيم الراحة أو التواصل مع داعم. اطلب رأيًا سريريًا إذا استمرت الأعراض أو عطّلت الوظيفة أو رافقتها علامات جسدية مقلقة أو قضايا سلامة.",
      "أُنهك مقدم رعاية بسبب مهام جديدة متعددة. استوضح أكثرها إلحاحًا وبسّط التعليم وصله بالدعم المتاح. رتّب متابعة بدل افتراض زوال المشكلة.",
      "حدّد مسببات التوتر والموارد والأثر الوظيفي والسلامة. اتفق على خطوة محددة وطريقة إعادة تقييمها."
    ]
  },
  prevention: {
    en: [
      "Primary prevention reduces the likelihood of disease before onset. Secondary prevention aims to detect disease early, and tertiary prevention limits complications of established illness. Health promotion also addresses the environment and resources that shape choices.",
      "Ask which changes matter to the patient and what barriers they face. Use current local recommendations, agree on an achievable action and make a referral when appropriate. Reassess whether the person could act on the plan.",
      "A patient wants to become more active but cannot access a gym. Explore safe and practical alternatives, including walking or a community program, and agree on a starting goal.",
      "Match prevention to the stage of disease and identify how the proposed action reduces risk or complications."
    ],
    ar: [
      "تقلّل الوقاية الأولية احتمال المرض قبل ظهوره. وتهدف الثانوية إلى الكشف المبكر، وتحدّ الثالثية من مضاعفات المرض القائم. ويهتم تعزيز الصحة أيضًا بالبيئة والموارد المؤثرة في الاختيارات.",
      "اسأل عن التغيير المهم للمريض والعوائق. استخدم التوصيات المحلية الحالية واتفق على إجراء ممكن وأحِل عند الاقتضاء. أعد تقييم قدرة الشخص على تنفيذ الخطة.",
      "يرغب المريض بزيادة نشاطه ولا يستطيع الوصول إلى نادٍ. ناقش بدائل آمنة وعملية كالمشي أو برنامج مجتمعي واتفقا على هدف أولي.",
      "اربط الوقاية بمرحلة المرض وحدد كيف يقلل الإجراء الخطر أو المضاعفات."
    ]
  },
  screening: {
    en: [
      "Screening identifies people who may have an increased chance of a condition before they report symptoms. Eligibility and timing depend on the local program and individual risk. A positive result commonly needs diagnostic follow-up. Negative results may miss disease and do not replace evaluation of symptoms.",
      "Explain possible benefits, harms and next steps in accessible language. Confirm how results will be communicated and record arrangements for follow-up. Refer patients with symptoms for the appropriate clinical assessment.",
      "A patient with a recent negative screening result reports new bleeding. Explain why the symptom still needs clinical assessment and direct them to the appropriate pathway.",
      "Screening estimates risk. Follow-up determines what an abnormal finding means."
    ],
    ar: [
      "يحدد التحري أشخاصًا قد يرتفع احتمال إصابتهم بحالة قبل الإبلاغ عن أعراض. تعتمد الأهلية والتوقيت على البرنامج المحلي والخطر الفردي. غالبًا ما تستلزم النتيجة الإيجابية متابعة تشخيصية. وقد تفوّت النتيجة السلبية المرض ولا تغني عن تقييم الأعراض.",
      "اشرح المنافع والأضرار المحتملة والخطوات المقبلة بلغة ميسرة. أكّد طريقة إبلاغ النتائج ووثّق ترتيبات المتابعة. أحل من لديه أعراض للتقييم السريري المناسب.",
      "أبلغ شخص بنتيجة تحرّ سلبية حديثة عن نزف جديد. اشرح لزوم تقييم العرض وأرشده للمسار المناسب.",
      "يقدّر التحري الخطر، وتحدّد المتابعة معنى النتيجة غير الطبيعية."
    ]
  },
  vaccines: {
    en: [
      "Vaccines help prepare the immune system to recognize targets. Check the current national schedule, vaccine records and authorized catch-up plan. Verify the exact product, patient, dose, route, storage integrity and eligibility before administration.",
      "Use the product-specific contraindication and precaution guidance. Explain expected effects, serious symptoms that require urgent help and where the dose is recorded. Follow local observation and adverse event reporting requirements.",
      "A patient cannot recall which doses they received. Seek an official record and ask the immunization team about the authorized catch-up plan. Avoid assuming the series must be restarted.",
      "Consult current local guidance for schedules. Verify eligibility and the product separately before giving a dose."
    ],
    ar: [
      "تساعد اللقاحات على تهيئة الجهاز المناعي للتعرّف على أهداف محددة. راجع الجدول الوطني الحالي وسجل التطعيم وخطة الاستدراك المعتمدة. تحقّق من المستحضر والهوية والجرعة والطريق وسلامة التخزين والأهلية قبل الإعطاء.",
      "استخدم إرشادات موانع الاستعمال والاحتياطات الخاصة بالمستحضر. اشرح الآثار المتوقعة والأعراض الخطرة التي تستدعي المساعدة العاجلة وأين تسجّل الجرعة. اتبع متطلبات المراقبة والإبلاغ المحلية.",
      "لا يتذكر المريض الجرعات التي تلقاها. ابحث عن سجل رسمي واسأل فريق التطعيم عن خطة الاستدراك المعتمدة. لا تفترض ضرورة بدء السلسلة من جديد.",
      "استشر الإرشادات المحلية الحالية للمواعيد. تحقّق من الأهلية والمستحضر على حدة قبل الجرعة."
    ]
  },
  teachback: {
    en: [
      "Explain one or two important actions in plain language, then ask the patient to describe or demonstrate how they will do them. Frame the request as a check of your explanation. Use an interpreter or accessible format when needed.",
      "If the response reveals a gap, explain differently and repeat the check. Break complex skills into steps and perform return demonstration for practical tasks when appropriate. Record what the patient can do and what needs reinforcement.",
      "A patient correctly repeats a medicine name but describes the wrong dosing time. Re-explain using their daily routine and ask them to show when they would take it.",
      "Ask for a concrete action in the patient’s own words. Correct gaps before handing over responsibility."
    ],
    ar: [
      "اشرح إجراءً أو اثنين مهمين بلغة واضحة ثم اطلب من المريض وصف أو إظهار طريقة تنفيذهما. قدّم الطلب باعتباره تحققًا من شرحك. استخدم مترجمًا أو صيغة ميسرة عند الحاجة.",
      "إذا كشف الرد فجوة فأعد الشرح بطريقة مختلفة وكرّر التحقق. قسّم المهارات المعقدة واستخدم إعادة الأداء للمهام العملية عند الاقتضاء. سجّل ما يستطيع المريض عمله وما يحتاج تعزيزًا.",
      "ذكر المريض اسم الدواء صحيحًا لكنه وصف توقيتًا خاطئًا. أعد الشرح باستخدام روتينه واطلب أن يبيّن متى سيتناوله.",
      "اطلب وصف إجراء محدد بكلمات المريض. عالج الفجوات قبل تسليم المسؤولية."
    ]
  },
  homecare: {
    en: [
      "Review the care plan, visit purpose and approved lone-worker procedures before arrival. With permission, assess mobility routes, lighting, medicine storage, equipment, hygiene and emergency contacts. Consider risks to both patient and visiting staff.",
      "Raise concerns respectfully and agree on a feasible change. Check that the patient or caregiver can demonstrate essential tasks and knows whom to call. Report urgent hazards or safeguarding concerns under the applicable pathway.",
      "A patient using a walker has trailing cords across their usual route. Discuss safe rearrangement with consent and verify access to help. Refer persistent hazards to the appropriate team.",
      "Assess the actual home environment. Record the hazard, agreed action and who will follow up."
    ],
    ar: [
      "راجع الخطة وهدف الزيارة وإجراءات العمل المنفرد المعتمدة قبل الوصول. قيّم بإذن مسارات الحركة والإضاءة وتخزين الأدوية والمعدات والنظافة واتصالات الطوارئ. راعِ مخاطر المريض والزائر.",
      "اذكر المخاوف باحترام واتفق على تغيير قابل للتطبيق. تأكّد من قدرة المريض أو مقدم الرعاية على إظهار المهام الأساسية ومعرفة جهة الاتصال. أبلغ عن الأخطار العاجلة أو شواغل الحماية عبر المسار المناسب.",
      "تمتد أسلاك في طريق مريض يستخدم المشّاية. ناقش إعادة الترتيب الآمن بموافقته وتأكد من قدرته على طلب المساعدة. أحل المخاطر المستمرة إلى الفريق المناسب.",
      "قيّم البيئة المنزلية الفعلية وسجّل الخطر والإجراء المتفق عليه ومن سيتابع."
    ]
  },
  access: {
    en: [
      "Barriers can include cost, transport, language, disability, health literacy, work schedules or limited digital access. Ask what made it hard to attend or follow the plan. Use the patient's own explanation instead of assuming they are unwilling.",
      "Offer options within the service, such as interpreting, accessible materials, appointment changes or a referral. Verify whether the option is workable and document the agreed plan. Escalate unmet needs affecting safety.",
      "A patient misses follow-up because it requires an online portal they cannot use. Arrange an accessible contact route with the team and verify the new appointment details.",
      "Identify the specific barrier and confirm that the proposed solution changes what the patient can realistically do."
    ],
    ar: [
      "قد تشمل العوائق التكلفة والنقل واللغة والإعاقة والثقافة الصحية والعمل وضعف الوصول الرقمي. اسأل عمّا صعّب الحضور أو تنفيذ الخطة. استند إلى تفسير المريض بدل افتراض عدم رغبته.",
      "اعرض خيارات الخدمة كالترجمة والمواد الميسرة وتعديل الموعد أو الإحالة. تحقّق من واقعية الخيار ووثّق الخطة. صعّد الاحتياجات غير الملباة التي تؤثر على السلامة.",
      "فاتت المتابعة على المريض لأنها تتطلب بوابة رقمية لا يستطيع استخدامها. رتّب مسار اتصال ميسرًا مع الفريق وأكّد تفاصيل الموعد الجديد.",
      "حدّد العائق بعينه وتحقّق من أن الحل يغيّر ما يستطيع المريض تنفيذه فعلًا."
    ]
  },
  familyeducation: {
    en: [
      "Ask the patient who they want involved and what information may be shared. Establish which tasks the family actually agrees and is able to perform. Explain the goal, demonstrate the steps and check understanding with teach-back and supervised practice where needed.",
      "Provide a written plan, red flags and contact details. Check practical resources such as supplies, time, transport and backup support. Record who was trained and what education remains. Coordinate help when the plan is beyond caregiver capacity.",
      "A family member understands a dressing change but cannot manage the sterile pack due to hand weakness. Refer to the team for another plan before discharge.",
      "Education is complete when the task and escalation plan are understood and the caregiver can carry them out safely."
    ],
    ar: [
      "اسأل المريض عمّن يرغب في إشراكه وما يمكن مشاركته من معلومات. حدّد المهام التي توافق الأسرة عليها وتستطيع تنفيذها. اشرح الهدف واعرض الخطوات وتحقّق من الفهم بطلب الشرح وإعادة الأداء تحت الإشراف عند الحاجة.",
      "قدّم خطة مكتوبة وعلامات الخطر وبيانات الاتصال. راجع الموارد العملية كالمستلزمات والوقت والنقل والدعم البديل. وثّق من تدرّب وما تبقى. نسّق المساعدة إذا تجاوزت الخطة قدرة مقدم الرعاية.",
      "فهم أحد أفراد الأسرة تغيير الضماد لكنه لا يستطيع التحكم بالعبوة المعقمة لضعف يده. أحل الأمر للفريق لخطة بديلة قبل الخروج.",
      "يكتمل التعليم عندما تُفهم المهمة وخطة التصعيد ويستطيع مقدم الرعاية تنفيذهما بأمان."
    ]
  },
  aging: {
    en: [
      "Aging can reduce reserve, muscle strength and recovery from illness. Older adults vary widely in health and function. Establish baseline mobility, cognition, sensory function, nutrition and daily activities from the patient and, with permission, someone who knows them well.",
      "Look for reversible contributors to new limitations, including pain, medication effects, illness and equipment issues. Encourage meaningful activity and independence within the care plan. Report abrupt decline or new confusion promptly.",
      "An older adult who usually walks independently suddenly needs help transferring. Check safety and observations and seek assessment rather than attributing the change to age.",
      "Baseline function and time course guide interpretation. Sudden changes need a clinical explanation."
    ],
    ar: [
      "قد يقل الاحتياطي الجسدي والقوة العضلية وسرعة التعافي مع التقدم بالعمر. يختلف المسنون كثيرًا في صحتهم ووظيفتهم. حدّد الحركة والإدراك والحواس والتغذية والأنشطة المعتادة من المريض ومن يعرفه جيدًا بعد إذنه.",
      "تحرَّ أسباب التراجع القابلة للعلاج مثل الألم وآثار الأدوية والمرض ومشكلات المعدات. شجّع النشاط الهادف والاستقلال وفق الخطة. أبلغ سريعًا عن التراجع المفاجئ أو الارتباك الجديد.",
      "احتاج مسن يمشي عادةً مستقلًا إلى مساعدة مفاجئة في الانتقال. افحص السلامة والملاحظات واطلب تقييمًا بدل عزو التغير إلى العمر.",
      "توجّه الوظيفة الأساسية والتوقيت التفسير. تحتاج التغيرات المفاجئة إلى تفسير سريري."
    ]
  },
  dementia: {
    en: [
      "Dementia causes acquired decline in cognition and daily function. Progression is generally gradual, and the pattern varies by type and person. Learn usual routines, communication style and abilities. Offer simple cues, a familiar setup and time to respond while preserving choice.",
      "Distress can signal pain, hunger, constipation, fear or another unmet need. Consider the environment and assess physical contributors. A sudden change in attention, alertness or behavior requires assessment for delirium or another acute illness.",
      "A patient with dementia resists care at an unfamiliar time. Pause, check comfort and preferences and retry with an agreed approach. If the change is sudden and accompanied by new lethargy, report it promptly.",
      "Support autonomy at the person’s current ability. Identify abrupt changes rather than assuming every symptom is part of dementia."
    ],
    ar: [
      "يسبب الخرف تراجعًا مكتسبًا في الإدراك والوظيفة اليومية. يتطور عادة تدريجيًا ويختلف نمطه حسب النوع والشخص. تعرّف على الروتين والتواصل والقدرات المعتادة. قدّم تلميحات بسيطة وبيئة مألوفة ووقتًا للاستجابة مع حفظ الاختيار.",
      "قد يدل الضيق على ألم أو جوع أو إمساك أو خوف أو حاجة غير ملباة. راعِ البيئة وقيّم العوامل الجسدية. يستدعي التغير المفاجئ في الانتباه أو اليقظة أو السلوك تقييم الهذيان أو مرض حاد آخر.",
      "رفض شخص مصاب بالخرف الرعاية في وقت غير مألوف. توقّف وافحص الراحة والتفضيلات وجرّب مجددًا بأسلوب متفق عليه. إذا كان التغير مفاجئًا مع خمول جديد فأبلغ سريعًا.",
      "ادعم الاستقلال بما يلائم القدرة الحالية. انتبه للتغير المفاجئ ولا تفترض أن كل عرض من الخرف."
    ]
  },
  olderfalls: {
    en: [
      "Ask about previous falls, dizziness, mobility, footwear, vision, continence and medicines. Assess the environment and assistance level. Plan individualized measures such as a clear route, accessible call bell and appropriate mobility aid. Arrange review of modifiable clinical risks.",
      "After a fall, call for help and follow the assessment pathway before moving the patient when injury is possible, unless immediate danger requires relocation. Report head impact, anticoagulant use, pain, neurologic changes and the circumstances of the fall.",
      "A patient taking an anticoagulant reports striking their head in a fall. Seek urgent clinical assessment and share the medicine, last dose if known and observations. Update the prevention plan after review.",
      "Prevent falls with tailored care that preserves mobility. After a fall, assess injury risk and the reason for the event."
    ],
    ar: [
      "اسأل عن السقوط السابق والدوار والحركة والحذاء والبصر والتحكم بالإخراج والأدوية. قيّم البيئة ومستوى المساعدة. خطط لتدابير فردية كمسار خالٍ وزر نداء قريب ووسيلة حركة مناسبة. رتّب مراجعة المخاطر السريرية القابلة للتعديل.",
      "بعد السقوط اطلب المساعدة واتبع مسار التقييم قبل التحريك عند احتمال الإصابة ما لم يتطلب خطر فوري النقل. أبلغ عن ارتطام الرأس ومضادات التخثر والألم والتغيرات العصبية وظروف السقوط.",
      "ارتطم رأس مريض يتناول مضاد تخثر عند السقوط. اطلب تقييمًا عاجلًا وانقل اسم الدواء وآخر جرعة إن عُرفت والملاحظات. حدّث خطة الوقاية بعد المراجعة.",
      "امنع السقوط برعاية فردية تحافظ على الحركة. بعد السقوط قيّم خطر الإصابة وسبب الحدث."
    ]
  },
  polypharmacy: {
    en: [
      "A long medicine list can be appropriate, but increases the need to check interactions, duplication and administration burden. Reconcile what the patient actually takes, including nonprescription products and supplements, with current orders and recent changes.",
      "Look for new dizziness, falls, sedation, confusion or adherence difficulties. Ask about timing and access. Share concerns for a prescriber or pharmacist review and avoid independently discontinuing medicines. Document discrepancies and the agreed follow-up.",
      "A patient brings two brands containing the same active ingredient and takes both. Record the details, flag possible duplication promptly and clarify the authorized regimen.",
      "Reconciliation establishes the active list. Medication review evaluates the ongoing benefit, risk and burden of each item."
    ],
    ar: [
      "قد تكون قائمة الأدوية الطويلة ملائمة لكنها تزيد الحاجة لفحص التداخلات والتكرار وعبء الإعطاء. طابق ما يتناوله المريض فعلًا، بما فيه المستحضرات دون وصفة والمكملات، مع الأوامر الحالية والتغييرات الحديثة.",
      "تحرَّ الدوار أو السقوط أو التهدئة أو الارتباك الجديد وصعوبات الالتزام. اسأل عن التوقيت والوصول. أحل المخاوف للواصف أو الصيدلي وتجنّب الإيقاف دون صلاحية. وثّق التعارض والمتابعة المتفق عليها.",
      "أحضر المريض علامتين تجاريتين بالمادة الفعالة نفسها ويتناولهما معًا. سجّل التفاصيل وأبلغ عن التكرار المحتمل سريعًا واستوضح النظام المعتمد.",
      "تحدّد المطابقة القائمة الفعلية، وتقيّم مراجعة الأدوية المنفعة والخطر والعبء لكل عنصر."
    ]
  },
  sensory: {
    en: [
      "Ask about usual hearing and vision and preferred communication. Ensure glasses or hearing aids are available, clean and functional. Reduce background noise, face the patient and use good lighting without glare. Provide large print or interpreter support where appropriate.",
      "Check understanding and describe the environment and upcoming touch before assisting. Accommodate sensory needs in mobility and falls planning. Report sudden vision or hearing loss through the appropriate urgent pathway.",
      "A patient appears confused during teaching because their hearing aid has no working battery. Address the communication barrier and reassess understanding. Escalate persistent new confusion for clinical assessment.",
      "Check sensory access before inferring poor comprehension. A sudden sensory change needs assessment."
    ],
    ar: [
      "اسأل عن السمع والبصر المعتادين وطريقة التواصل المفضّلة. تأكد من توفر النظارة أو المعين السمعي ونظافته وعمله. قلّل الضوضاء وواجه المريض واستخدم إضاءة جيدة بلا وهج. قدّم طباعة كبيرة أو ترجمة عند الاقتضاء.",
      "تحقّق من الفهم وصف البيئة وأخبر المريض قبل لمسه للمساعدة. راعِ الحواس بخطة الحركة والسقوط. أبلغ عن فقد البصر أو السمع المفاجئ عبر المسار العاجل المناسب.",
      "بدا المريض مرتبكًا أثناء التعليم لأن بطارية معين السمع لا تعمل. عالج عائق التواصل وأعد تقييم الفهم. صعّد الارتباك الجديد المستمر للتقييم السريري.",
      "تحقّق من إمكانية السمع والرؤية قبل افتراض ضعف الفهم. يحتاج التغير الحسي المفاجئ إلى تقييم."
    ]
  },
  independence: {
    en: [
      "Establish what the patient can usually do, what they want to do and where they need help. Assess tasks such as washing, dressing, eating and transfers with consent. Offer equipment, time and prompts to enable participation within the agreed safety plan.",
      "Provide the minimum necessary assistance and reassess if the patient tires or becomes dizzy. Document the level of cueing or assistance and changes over time. Involve rehabilitation or other services for persistent new limitations.",
      "A patient can dress independently once clothes are laid out but cannot stand safely to retrieve them. Set up the task at a safe height and reinforce use of the call bell for items out of reach.",
      "Distinguish setup, supervision and hands-on assistance. Assess independence in the actual context."
    ],
    ar: [
      "حدّد ما يفعله المريض عادةً وما يرغب فيه وأين يحتاج مساعدة. قيّم بموافقته الاغتسال واللباس والأكل والانتقال. قدّم المعدات والوقت والتوجيه لتمكين المشاركة ضمن خطة السلامة المتفق عليها.",
      "قدّم أقل قدر لازم من المساعدة وأعد التقييم عند التعب أو الدوار. وثّق مستوى التوجيه أو المساعدة وتغيره مع الوقت. أشرك التأهيل أو خدمات أخرى عند استمرار قيود جديدة.",
      "يستطيع المريض اللباس بمفرده عندما تُجهّز الملابس لكنه لا يستطيع الوقوف بأمان للحصول عليها. جهّز المهمة بارتفاع آمن وأكّد استخدام زر النداء لما هو خارج المتناول.",
      "ميّز تجهيز المهمة والإشراف والمساعدة المباشرة. قيّم الاستقلال في السياق الفعلي."
    ]
  },
  olderhydration: {
    en: [
      "An older adult may drink less because of reduced thirst, access problems, swallowing difficulty, fear of incontinence or dependency. Review the prescribed fluid plan and ask about usual intake and preferences. Check weight trends, urine, recent losses and changes in alertness.",
      "Offer drinks regularly when allowed and assist with reaching, opening or holding cups. Apply the prescribed consistency and restrictions. Document actual intake and support safe toileting. Report persistent poor intake or acute changes such as faintness or confusion.",
      "A resident leaves drinks untouched because the cup is out of reach. Provide accessible drinks that match the plan and monitor intake. If intake stays low or alertness declines, seek clinical assessment.",
      "Identify why the patient is drinking less. Adapt access and monitoring to their individual plan."
    ],
    ar: [
      "قد يقل شرب المسن بسبب ضعف العطش أو صعوبة الوصول أو عسر البلع أو الخوف من السلس أو الاعتماد على المساعدة. راجع خطة السوائل واسأل عن المدخول والتفضيلات المعتادة. راجع تغير الوزن والبول والفقد وتغير اليقظة.",
      "قدّم الشراب بانتظام عند السماح وساعد في الوصول وفتح الكوب وإمساكه. التزم بالقوام والقيود الموصوفة. وثّق المدخول الفعلي وادعم استخدام المرحاض بأمان. أبلغ عن استمرار ضعف المدخول أو تغيرات حادة مثل قرب الإغماء أو الارتباك.",
      "ترك مقيم المشروبات لأن الكوب بعيد. أتح شرابًا مناسبًا للخطة وراقب المدخول. إذا ظل منخفضًا أو تراجعت اليقظة فاطلب تقييمًا سريريًا.",
      "حدّد سبب نقص الشرب وعدّل الوصول والمراقبة وفق الخطة الفردية."
    ]
  },
  communication: {
    en: [
      "Before a conversation, introduce yourself, confirm identity when appropriate and check privacy, language and communication needs. Ask an open question about what matters to the patient. Listen without interrupting, acknowledge the concern and check your summary with them before moving to advice.",
      "Explain the proposed care in plain language and describe what the patient might notice. Invite questions and ask them to explain the next step in their own words. Use an approved interpreter where needed and speak directly to the patient. Record preferences that affect ongoing care.",
      "A patient nods during an explanation but describes a different procedure when asked to explain it back. Pause preparation, clarify the misunderstanding and check again. Seek the responsible clinician if questions fall outside your role.",
      "Use open questions to gather information, focused questions to clarify it and teach-back to check how well you explained the plan."
    ],
    ar: [
      "قبل الحوار، عرّف بنفسك وتحقّق من الهوية عند الاقتضاء ومن الخصوصية واللغة واحتياجات التواصل. اطرح سؤالًا مفتوحًا عمّا يهم المريض. استمع دون مقاطعة واعترف بمخاوفه وتحقّق من دقة ملخصك معه قبل تقديم المشورة.",
      "اشرح الرعاية المقترحة بلغة واضحة وصِف ما قد يلاحظه المريض. ادعه لطرح الأسئلة واطلب منه شرح الخطوة التالية بكلماته. استخدم مترجمًا معتمدًا عند الحاجة وتحدث مباشرة مع المريض. سجّل التفضيلات التي تؤثر في الرعاية المستمرة.",
      "أومأ المريض أثناء الشرح لكنه وصف إجراءً مختلفًا عندما طُلب منه شرحه. أوقف التحضير ووضّح سوء الفهم وتحقّق مرة أخرى. أحِل الأسئلة التي تتجاوز دورك للممارس المسؤول.",
      "استخدم الأسئلة المفتوحة لجمع المعلومات والمركّزة لاستيضاحها واطلب إعادة الشرح للتحقق من وضوح الخطة."
    ]
  },
  priorities: {
    en: [
      "Prioritization starts with immediate threats to airway, breathing, circulation and consciousness. When a patient may be unstable, assess and summon help within your scope. Consider time-sensitive treatment, safety risks, recent changes and who can assist. Reorder tasks as new information arrives.",
      "For stable patients, compare the consequences of delaying each task. Review scheduled treatment, mobility assistance and patient preferences. Agree with the supervising nurse which tasks can be delegated, who will complete them and when to check back.",
      "One patient needs routine hygiene, another has medication due soon and a third develops new breathing difficulty. Attend promptly to the breathing concern and activate help as indicated. Ask the supervisor to cover the other patient’s time-sensitive treatment.",
      "Prioritization is dynamic. State which patient you would see first, what risk drives the decision and how you will cover the remaining care."
    ],
    ar: [
      "يبدأ ترتيب الأولويات بالأخطار المباشرة على مجرى الهواء والتنفس والدوران والوعي. عند احتمال عدم الاستقرار، قيّم واطلب المساعدة ضمن صلاحيتك. راعِ العلاج المرتبط بالوقت ومخاطر السلامة والتغيرات الأخيرة ومن يستطيع المساعدة. أعد ترتيب المهام عند ورود معلومات جديدة.",
      "للمرضى المستقرين، قارن عواقب تأخير كل مهمة. راجع العلاج المجدول ومساعدة الحركة وتفضيلات المريض. اتفق مع المشرف على ما يمكن تفويضه ومن سينجزه ومتى تراجعه.",
      "يحتاج مريض إلى العناية بالنظافة واقترب موعد دواء آخر وظهرت صعوبة تنفس لدى ثالث. اذهب سريعًا إلى من يعاني صعوبة التنفس وفعّل المساعدة عند الحاجة. اطلب من المشرف تغطية العلاج المرتبط بالوقت للمريض الآخر.",
      "تتغير الأولويات حسب الحالة. حدّد من ستراه أولًا والخطر وراء قرارك وكيف ستغطي الرعاية الباقية."
    ]
  },
  placement: {
    en: [
      "Before placement, confirm orientation, reporting times, supervisor, learning outcomes and policies for confidentiality, infection prevention and clinical skills. Identify skills requiring direct supervision and agree how to obtain help, including during handover and emergencies.",
      "Set one or two observable goals for the shift, such as documenting an assessment or safely preparing equipment. Ask for supervision before attempting unfamiliar care. Request specific feedback and keep learning notes free of identifying information. Report a safety concern through the approved pathway.",
      "A student is asked to administer a medicine they have never prepared. Explain the limits of your experience, ask for direct supervision and clarify who will verify the steps. Arrange another learning opportunity if appropriate support is unavailable.",
      "A placement goal does not confer authorization. Identify the supervision required and how progress will be assessed."
    ],
    ar: [
      "قبل التدريب السريري، أكّد التهيئة وأوقات الحضور والمشرف ومخرجات التعلم وسياسات السرية والوقاية والمهارات السريرية. حدّد المهارات التي تتطلب إشرافًا مباشرًا واتفق على كيفية طلب المساعدة أثناء التسليم والطوارئ.",
      "ضع هدفًا أو هدفين قابلين للملاحظة للمناوبة مثل توثيق تقييم أو تجهيز المعدات بأمان. اطلب الإشراف قبل الرعاية غير المألوفة. اطلب تغذية راجعة محددة واحفظ ملاحظات التعلم دون معلومات مُعرّفة. أبلغ عن مخاوف السلامة عبر المسار المعتمد.",
      "طُلب من طالب إعطاء دواء لم يسبق له تحضيره. وضّح حدود خبرتك واطلب الإشراف المباشر وحدّد من يراجع الخطوات. رتّب فرصة تعلم أخرى إذا تعذّر الدعم المناسب.",
      "لا يمنح هدف التدريب صلاحية العمل. حدّد الإشراف اللازم وطريقة تقييم التقدم."
    ]
  },
  reflection: {
    en: [
      "Choose a specific event and describe what happened, what you observed and what you did. Identify what influenced the outcome and compare the approach with relevant guidance or feedback. Protect confidentiality in learning records.",
      "Turn feedback into an action you can observe on the next shift. Agree on a practice opportunity, who will observe and what would count as improvement. Reflection supports learning alongside timely reporting when an event affects patient safety.",
      "Your supervisor notes that your report lacked a clear request. Review the conversation and practise ending the next report with the action needed and expected timing. Ask the supervisor whether the next handover made the action clear.",
      "Good reflection links a specific event to an explanation, a change and a way to check improvement."
    ],
    ar: [
      "اختر حدثًا محددًا وصِف ما وقع وما لاحظته وما فعلته. حدّد العوامل المؤثرة وقارن النهج بالإرشادات أو التغذية الراجعة. احمِ السرية في سجلات التعلم.",
      "حوّل التغذية الراجعة إلى إجراء يمكن ملاحظته في المناوبة المقبلة. اتفق على فرصة التدريب ومن سيراقب وما يدل على التحسن. يدعم التأمل التعلم إلى جانب الإبلاغ في الوقت المناسب عندما يمس الحدث سلامة المريض.",
      "أشار المشرف إلى أن بلاغك لم يتضمن طلبًا واضحًا. راجع الحوار وتدرّب على إنهاء البلاغ التالي بالإجراء المطلوب وتوقيته. اطلب رأي المشرف في وضوح الإجراء في التسليم التالي.",
      "يربط التأمل الجيد حدثًا محددًا بتفسير وتغيير وطريقة للتحقق من التحسن."
    ]
  },
  studyplan: {
    en: [
      "Review clinical placement outcomes and compare them with your existing evidence. Identify skills that need more supervised practice and areas where you need stronger clinical reasoning. Arrange opportunities with the supervisor early and define what successful performance will look like.",
      "Schedule short reviews during placement to check progress and agree the next step. Record de-identified evidence with feedback and date. Identify a realistic alternative or simulation opportunity if patient availability or supervision limits access to a skill.",
      "You have observed wound care but have limited supervised practice. Agree on preparation you can do now and when a supervisor can observe your technique. Record what needs further practice after the session.",
      "Translate a broad goal into an observable task, appropriate supervision, evidence and a review date."
    ],
    ar: [
      "راجع مخرجات التدريب السريري وقارنها بأدلتك الحالية. حدّد المهارات التي تحتاج إلى ممارسة إضافية تحت الإشراف ومجالات الاستدلال السريري التي تحتاج تقوية. رتّب الفرص مبكرًا مع المشرف وحدّد شكل الأداء الناجح.",
      "حدّد مراجعات قصيرة أثناء التدريب للتحقق من التقدم والاتفاق على الخطوة التالية. احفظ الأدلة بعد إزالة المعرّفات مع التاريخ والتغذية الراجعة. حدّد بديلًا عمليًا أو فرصة محاكاة إذا حدَّ توفر المرضى أو الإشراف من ممارسة المهارة.",
      "شاهدت العناية بالجروح لكن ممارستك تحت الإشراف محدودة. اتفق على ما يمكنك تحضيره الآن ومتى يشاهد المشرف أداءك. سجّل ما يحتاج إلى تدريب إضافي بعد الجلسة.",
      "حوّل الهدف العام إلى مهمة ملحوظة وإشراف مناسب ودليل وموعد مراجعة."
    ]
  },
  prioritization: {
    en: [
      "At the beginning of a shift, check the assigned care plans, scheduled medicines, observations and activities. Identify which tasks depend on another team member, test result, meal or transport. Allow time for reassessment after care and update the plan when priorities change.",
      "Group compatible tasks when it helps the patient and preserves ordered timing. Make clear which delegated tasks require follow-up. Protect time-sensitive care during interruptions and use the team to cover tasks you cannot complete safely.",
      "A test is delayed and a patient has a meal-related medicine due. Clarify the revised fasting and medicine instructions and tell the team which tasks need rescheduling. Record the change where others can see it.",
      "Routine organization anticipates dependencies and reassessment. A written schedule needs updating when timing or clinical status changes."
    ],
    ar: [
      "في بداية المناوبة، راجع خطط الرعاية المكلّف بها والأدوية والقياسات والأنشطة المجدولة. حدّد المهام المرتبطة بعضو آخر أو نتيجة فحص أو وجبة أو نقل. أتح وقتًا لإعادة التقييم وحدّث الخطة عند تغير الأولويات.",
      "اجمع المهام المتوافقة عندما يفيد ذلك المريض ويحافظ على التوقيت المطلوب. أوضح المهام المفوّضة التي تستلزم متابعة. احمِ الرعاية المرتبطة بالوقت عند المقاطعات واطلب تغطية ما يتعذر إنجازه بأمان.",
      "تأخر فحص وحان موعد دواء مرتبط بالوجبة. استوضح تعليمات الصيام والدواء المعدلة وأبلغ الفريق بالمهام التي تحتاج إلى إعادة جدولة. وثّق التغيير في موضع يراه المعنيون.",
      "يتوقع التنظيم الروتيني الاعتماد بين المهام وإعادة التقييم. حدّث الجدول عند تغير التوقيت أو الحالة."
    ]
  },
  handoverpractice: {
    en: [
      "Use the facility’s structured format. Start with patient identification, location and the current concern. Include only background that affects the next action. State key observations with times, recent trends and treatment or assessment already performed.",
      "Finish with the action you need, the urgency and any pending result. Confirm who will act and by when. Invite clarification and use read-back where policy requires it. Use an authorized channel and protect confidentiality.",
      "A patient has rising breathing effort after surgery. State the change first, give the procedure and relevant medicines, report current observations and ask for a prompt bedside review. Confirm who is coming and what to monitor meanwhile.",
      "A useful handover identifies the problem, the evidence and the action expected of the receiver."
    ],
    ar: [
      "استخدم نموذج المنشأة المنظّم. ابدأ بهوية المريض ومكانه والمشكلة الحالية. اذكر الخلفية المؤثرة في الخطوة التالية فقط. اذكر القياسات المهمة وأوقاتها واتجاهها الحديث والعلاج أو التقييم المنفّذ.",
      "اختتم بالإجراء المطلوب ومدى استعجاله وأي نتيجة معلقة. أكّد المسؤول عن التنفيذ والموعد. أتح الاستيضاح وأعد قراءة المعلومات عند اشتراط السياسة. استخدم قناة معتمدة واحمِ السرية.",
      "ازداد جهد التنفس بعد الجراحة. ابدأ بالتغير واذكر العملية والأدوية ذات الصلة والملاحظات الحالية واطلب مراجعة سريعة بجانب السرير. أكّد من سيأتي وما يجب مراقبته في الأثناء.",
      "يحدد التسليم المفيد المشكلة وأدلتها والإجراء المنتظر من المستلِم."
    ]
  },
  examrevision: {
    en: [
      "Practise with a timed scenario and an agreed marking guide. Identify the task, patient context and available equipment before acting. Demonstrate consent, identity checks, hand hygiene and safety checks as relevant. Verbalize what would change your plan and when you would call for help.",
      "After a station, compare performance with the guide. Separate missed safety steps from minor sequencing issues. Repeat the task with targeted feedback. Practise documenting findings and reporting the next action as well as performing the skill.",
      "During a mock station you obtain a concerning oxygen reading but continue the routine checklist. Practise pausing, assessing breathing, requesting help and reporting the abnormal finding before resuming routine tasks.",
      "Use the station’s actual instructions and marking scheme. Show your assessment, safety actions and reassessment."
    ],
    ar: [
      "تدرّب باستخدام سيناريو محدد الوقت ودليل تقييم متفق عليه. حدّد المهمة وحالة المريض والمعدات المتاحة قبل العمل. أظهر الموافقة والتحقق من الهوية ونظافة اليدين وفحوص السلامة عند الاقتضاء. اذكر ما قد يغيّر خطتك ومتى تطلب المساعدة.",
      "بعد المحطة، قارن أداءك بالدليل وميّز خطوات السلامة الفائتة من مشكلات الترتيب البسيطة. أعد المهمة مع تغذية راجعة محددة. تدرّب على توثيق النتائج والإبلاغ عن الخطوة التالية إلى جانب تنفيذ المهارة.",
      "في محطة تجريبية حصلت على قراءة أكسجة مقلقة لكنك واصلت القائمة الروتينية. تدرّب على التوقف وتقييم التنفس وطلب المساعدة والإبلاغ عن الخلل قبل استئناف المهام الروتينية.",
      "اتبع تعليمات المحطة ودليلها الفعليين. أظهر التقييم وإجراءات السلامة وإعادة التقييم."
    ]
  },
  escalationpractice: {
    en: [
      "Escalate when observations cross local thresholds, important trends worsen or clinical concern persists. State what changed, how quickly and what support the patient is receiving. Give the location and relevant observations. Request a concrete action with a timeframe.",
      "While waiting, continue assessment within your role and document the call and response. Use the next level of the escalation pathway if the patient worsens, the response is delayed or the concern remains unresolved. Confirm that the receiver understood the urgency.",
      "A patient becomes newly confused and tachypneic after an earlier request for review. Recontact the team or activate the appropriate response, report the new changes and ask for immediate bedside assessment.",
      "An escalation is complete when the concern is received, a response is agreed and reassessment continues."
    ],
    ar: [
      "صعّد عندما تتجاوز العلامات الحدود المحلية أو تتدهور الاتجاهات المهمة أو يستمر القلق السريري. اذكر ما تغيّر وسرعته والدعم الحالي. حدّد الموقع والملاحظات ذات الصلة واطلب إجراءً محددًا في وقت واضح.",
      "أثناء الانتظار واصل التقييم ضمن دورك ووثّق الاتصال والاستجابة. استخدم المستوى التالي من مسار التصعيد إذا تدهورت الحالة أو تأخر الرد أو بقي القلق دون حل. تأكّد من فهم المتلقي درجة الاستعجال.",
      "ظهر ارتباك جديد وتسارع التنفس بعد طلب مراجعة سابق. أعد الاتصال بالفريق أو فعّل الاستجابة المناسبة وأبلغ عن التغير واطلب تقييمًا فوريًا بجانب السرير.",
      "يكتمل التصعيد بوصول القلق والاتفاق على الاستجابة واستمرار إعادة التقييم."
    ]
  },
  clinicalnotes: {
    en: [
      "Read the care plan alongside current orders and recent observations. Identify priority problems, measurable goals, interventions, timing and reassessment criteria. Check restrictions such as mobility, oral intake and observation frequency before providing care.",
      "Compare the plan with the patient’s current needs and report discrepancies. Document objective findings with time, action, response and whom you notified. Follow the approved amendment process for corrections. Record uncertainty explicitly where needed.",
      "The plan lists independent mobility but the patient now needs assistance and reports dizziness. Make the patient safe, notify the supervising nurse and document your assessment. Ask the team to update the plan.",
      "Read the goal and reassessment criteria as well as the intervention. A plan needs review when the patient’s condition changes."
    ],
    ar: [
      "اقرأ خطة الرعاية مع الأوامر الحالية والملاحظات الأخيرة. حدّد المشكلات ذات الأولوية والأهداف القابلة للقياس والتدخلات والتوقيت ومعايير إعادة التقييم. افحص قيود الحركة والتناول الفموي وتكرار المراقبة قبل تقديم الرعاية.",
      "قارن الخطة باحتياجات المريض الحالية وأبلغ عن التعارض. وثّق النتائج الموضوعية ووقتها والإجراء والاستجابة ومن أُبلغ. اتبع طريقة التصحيح المعتمدة واذكر عدم اليقين صراحة عند الحاجة.",
      "تذكر الخطة الحركة المستقلة لكن المريض يحتاج الآن لمساعدة ويشكو الدوار. أمّن سلامته وأبلغ المشرف ووثّق تقييمك واطلب من الفريق تحديث الخطة.",
      "اقرأ الهدف ومعايير إعادة التقييم مع التدخل. تحتاج الخطة إلى مراجعة عند تغير حالة المريض."
    ]
  },
  skillcheck: {
    en: [
      "Review the indication, contraindications, equipment and local procedure with the supervisor. Check your authorization and arrange the required supervision. Explain the procedure to the patient and confirm identity, agreement and readiness. Prepare for foreseeable complications and know where to get help.",
      "Practise first in simulation when appropriate. During patient care, stop if the condition, order or equipment differs from what you expected. Reassess effect and tolerance after completion and document what was done. Seek feedback tied to specific steps.",
      "You are about to use familiar equipment but the model and controls differ. Pause, ask the supervisor to demonstrate or verify the device and reconsider whether you can proceed safely.",
      "Safe practice includes knowing when to stop. Competence is specific to the task, equipment and clinical context."
    ],
    ar: [
      "راجع الداعي والموانع والمعدات والإجراء المحلي مع المشرف. تحقّق من صلاحيتك ورتّب الإشراف المطلوب. اشرح الإجراء للمريض وأكّد الهوية والموافقة والجاهزية. استعد للمضاعفات المتوقعة واعرف جهة طلب المساعدة.",
      "ابدأ بالمحاكاة عند الاقتضاء. أثناء الرعاية توقّف إذا اختلفت الحالة أو الأمر أو المعدات عما توقعت. أعد تقييم الأثر والتحمل بعد الإتمام ووثّق ما فعلت. اطلب تغذية راجعة عن خطوات محددة.",
      "أوشكت على استخدام جهاز مألوف لكن طرازه وضوابطه تختلف. توقّف واطلب من المشرف إظهار طريقة الاستخدام أو التحقق منه وأعد النظر في إمكان الاستمرار بأمان.",
      "تشمل الممارسة الآمنة معرفة متى تتوقف. تتعلق الكفاءة بالمهمة والمعدات والسياق السريري."
    ]
  },
  emergencycall: {
    en: [
      "Know how to activate the facility’s emergency response and where equipment is stored before the shift. In an emergency, give the precise location first, then the type of response needed and the immediate threat. Ask someone by name to bring equipment or direct the team.",
      "If several people are present, assign assessment, calling and equipment in parallel. Confirm the message was received. Continue appropriate immediate care within training and prepare a short handover when responders arrive. Document times and actions afterward.",
      "A patient collapses in a treatment room away from the ward. Tell the caller the building, floor and room and request the emergency team and AED. Begin the appropriate response with help already present.",
      "A useful call identifies exactly where to go, what is happening and what response is needed."
    ],
    ar: [
      "اعرف قبل المناوبة كيفية تفعيل طوارئ المنشأة ومكان المعدات. في الطوارئ اذكر الموقع الدقيق أولًا ثم نوع الاستجابة والخطر المباشر. اطلب من شخص بعينه إحضار المعدات أو إرشاد الفريق.",
      "عند وجود عدة أشخاص، وزّع التقييم والاتصال وإحضار المعدات بالتوازي. أكّد وصول البلاغ. واصل الرعاية الفورية ضمن التدريب وجهّز تسليمًا مختصرًا عند وصول المستجيبين. وثّق الأوقات والإجراءات لاحقًا.",
      "انهار مريض في غرفة علاج بعيدة عن القسم. أعطِ المتصل اسم المبنى والطابق والغرفة واطلب فريق الطوارئ ومزيل الرجفان. ابدأ الاستجابة المناسبة بمساعدة الحاضرين.",
      "يحدد البلاغ المفيد الموقع بدقة وما يحدث والاستجابة المطلوبة."
    ]
  },
  examquestions: {
    en: [
      "Read the final question to identify the decision required, then return to the scenario for supporting cues. Separate baseline findings from new changes and distinguish immediate priorities from later interventions. Check qualifiers such as first, most urgent or requires follow-up.",
      "Compare each option with the patient’s condition, scope of practice and the question’s timeframe. After answering, explain the likely harm prevented or outcome supported by the best choice. Keep an error log organized by missed cue, knowledge gap or misread question.",
      "You select care that is appropriate later but the scenario describes a new breathing problem. Review which details signaled urgency and write why early assessment and escalation take priority in that question.",
      "Use practice to improve clinical reasoning. Check current SCFHS materials separately for official SNLE format and requirements."
    ],
    ar: [
      "اقرأ السؤال الأخير لتحديد القرار المطلوب ثم ارجع إلى الحالة لالتقاط الدلائل. ميّز المعطيات المعتادة من التغيرات الجديدة والأولويات الفورية من التدخلات اللاحقة. انتبه إلى كلمات مثل أولًا أو الأكثر إلحاحًا أو يحتاج متابعة.",
      "قارن كل خيار بحالة المريض ونطاق الممارسة والإطار الزمني للسؤال. بعد الإجابة اشرح الضرر الذي يمنعه أفضل خيار أو النتيجة التي يدعمها. سجّل أخطاءك بحسب الدليل الفائت أو الفجوة المعرفية أو سوء القراءة.",
      "اخترت رعاية تلائم مرحلة لاحقة بينما تصف الحالة مشكلة تنفسية جديدة. راجع التفاصيل الدالة على الاستعجال واكتب لماذا يتقدم التقييم المبكر والتصعيد في هذا السؤال.",
      "استخدم التدريب لتحسين الاستدلال السريري. راجع مواد الهيئة السعودية للتخصصات الصحية الحالية لصيغة اختبار الرخصة ومتطلباته الرسمية."
    ]
  },
  emerghelp: {
    en: [
      "Check scene safety and look immediately at responsiveness and breathing. A person who is unresponsive and not breathing normally may be in cardiac arrest. Occasional gasps are abnormal breathing. Activate emergency help, ask for an AED and follow the applicable BLS algorithm without delay.",
      "If the patient is breathing but appears critically ill, start a structured assessment within your role and address immediate threats as trained. Use the emergency pathway for severe breathing difficulty, major bleeding or sudden loss of responsiveness. Continue reassessment and communicate what changed and when.",
      "A patient collapses at the bedside and gasps intermittently. Ask a named colleague to call the emergency team and another to bring the AED. Follow the trained arrest assessment and begin CPR when indicated.",
      "Recognize a time-critical threat, summon the right help and start the appropriate first actions in parallel."
    ],
    ar: [
      "تحقّق من سلامة المكان وافحص فورًا الاستجابة والتنفس. قد يكون غير المستجيب الذي لا يتنفس طبيعيًا في توقف قلبي. الشهقات المتقطعة تنفس غير طبيعي. فعّل الطوارئ واطلب مزيل الرجفان الآلي واتبع خوارزمية دعم الحياة الأساسي دون تأخير.",
      "إذا كان المريض يتنفس لكنه يبدو في حالة حرجة، فابدأ تقييمًا منظمًا ضمن دورك وتعامل مع الأخطار المباشرة حسب تدريبك. استخدم مسار الطوارئ عند صعوبة التنفس الشديدة أو النزف الكبير أو فقد الاستجابة المفاجئ. واصل إعادة التقييم وأبلغ عمّا تغيّر ومتى.",
      "انهار مريض بجانب السرير وأصدر شهقات متقطعة. اطلب من زميل محدد استدعاء فريق الطوارئ ومن آخر إحضار الجهاز. اتبع تقييم التوقف حسب التدريب وابدأ الإنعاش عند الحاجة.",
      "تعرّف على الخطر المرتبط بالوقت واطلب المساعدة المناسبة وابدأ الخطوات الأولى بالتوازي."
    ]
  },
  chestpain: {
    en: [
      "New chest pressure, tightness or discomfort can indicate an acute emergency, particularly with sweating, breathlessness, nausea, faintness or pain spreading to the arm, jaw or back. Symptoms vary across patients. Ask about onset, duration and associated symptoms while looking for instability.",
      "Stop exertion, help the patient into a safe position and activate the local urgent or emergency pathway. Obtain observations and support ECG collection if authorized without delaying help. Report relevant history and medicines. Follow local protocols and orders for treatment.",
      "A patient develops chest pressure and sweating during mobilization. Stop activity, stay with them, call for urgent help and report the onset, symptoms and available observations. Reassess responsiveness and breathing while waiting.",
      "A normal initial observation or less typical pain does not rule out a serious cause. Escalate a concerning presentation early."
    ],
    ar: [
      "قد يشير ضغط أو ضيق أو انزعاج صدري جديد إلى طارئ، خصوصًا مع التعرق أو ضيق النفس أو الغثيان أو قرب الإغماء أو امتداد الألم إلى الذراع أو الفك أو الظهر. تختلف الأعراض بين المرضى. اسأل عن البداية والمدة والأعراض المصاحبة مع تحرّي عدم الاستقرار.",
      "أوقف المجهود وساعد المريض على وضعية آمنة وفعّل المسار العاجل أو الطارئ المحلي. قِس العلامات وساعد في إجراء تخطيط القلب إذا كنت مخولًا دون تأخير المساعدة. أبلغ عن التاريخ والأدوية ذات الصلة واتبع البروتوكولات والأوامر للعلاج.",
      "شعر مريض بضغط صدري وتعرق أثناء الحركة. أوقف النشاط وابق معه واطلب مساعدة عاجلة وأبلغ عن البداية والأعراض والقياسات المتاحة. أعد تقييم الاستجابة والتنفس في الانتظار.",
      "لا تستبعد قراءة أولية طبيعية أو صورة ألم غير نمطية سببًا خطيرًا. صعّد مبكرًا عند وجود ما يثير القلق."
    ]
  },
  stroke: {
    en: [
      "Suspect stroke with sudden facial droop, arm weakness or speech difficulty. Sudden visual changes, loss of balance or severe unexplained headache can also occur. Activate the local stroke or emergency response immediately, even if symptoms improve. Record when symptoms began or the last time the patient was known to be at baseline.",
      "Assess airway, breathing and circulation and check glucose if authorized without delaying activation. Keep the patient safe and follow the swallowing pathway before oral food, drinks or medicines. Report baseline function, key observations and relevant medicines such as anticoagulants.",
      "During a routine check, a patient suddenly has slurred speech and one arm drifts down. Activate the stroke response and report the change and last known well time. Keep them under observation and prepare a short handover.",
      "Recognize sudden focal changes, act immediately and give the team a reliable timeline."
    ],
    ar: [
      "اشتبه بالسكتة عند تدلّي الوجه أو ضعف الذراع أو اضطراب الكلام المفاجئ. قد تحدث أيضًا تغيرات بصرية مفاجئة أو فقد التوازن أو صداع شديد غير مفسر. فعّل فورًا مسار السكتة أو الطوارئ المحلي حتى لو تحسنت الأعراض. سجّل وقت البداية أو آخر وقت معروف كان فيه المريض على حالته المعتادة.",
      "قيّم مجرى الهواء والتنفس والدوران وافحص الغلوكوز إذا كنت مخولًا دون تأخير التفعيل. حافظ على سلامة المريض واتبع مسار البلع قبل الطعام أو الشراب أو الأدوية الفموية. أبلغ عن الوظيفة الأساسية والقياسات المهمة والأدوية ذات الصلة كمضادات التخثر.",
      "أثناء فحص روتيني ظهر تلعثم مفاجئ وهبطت إحدى الذراعين. فعّل استجابة السكتة وأبلغ عن التغير وآخر وقت معروف للحالة المعتادة. واصل المراقبة وجهّز تسليمًا مختصرًا.",
      "تعرّف على التغيرات البؤرية المفاجئة وتصرّف فورًا وقدّم للفريق تسلسلًا زمنيًا موثوقًا."
    ]
  },
  hypoglycemia: {
    en: [
      "Low blood glucose may cause sweating, tremor, hunger, palpitations, confusion or reduced responsiveness. Review recent insulin or other glucose-lowering medicines, missed meals, exertion and illness. Check bedside glucose when available and authorized while assessing safety.",
      "Follow the local hypoglycemia pathway. Give oral fast-acting carbohydrate only if the patient is sufficiently alert and can swallow safely. If swallowing is unsafe or responsiveness is reduced, activate urgent help, give nothing orally and follow the authorized emergency treatment plan. Recheck glucose and symptoms at the interval specified by the pathway.",
      "An inpatient who received insulin misses lunch and becomes confused and sweaty. Get help, check glucose if authorized and assess swallowing safety before any oral treatment. Report the reading, timing, treatment and response.",
      "Prompt recognition, safe treatment route and repeat assessment all matter. Consider recurrence after initial correction."
    ],
    ar: [
      "قد يسبب نقص غلوكوز الدم التعرق أو الرجفة أو الجوع أو الخفقان أو الارتباك أو نقص الاستجابة. راجع الإنسولين أو الأدوية الخافضة للسكر حديثًا والوجبات الفائتة والجهد والمرض. افحص الغلوكوز بجانب السرير عند توفره والسماح به مع تقييم السلامة.",
      "اتبع مسار نقص السكر المحلي. أعطِ كربوهيدرات سريعة المفعول فمويًا فقط إذا كان المريض يقظًا بما يكفي ويبلع بأمان. إذا لم يكن البلع آمنًا أو نقصت الاستجابة ففعّل المساعدة العاجلة ولا تعطِ شيئًا فمويًا واتبع خطة الطوارئ المعتمدة. أعد فحص الغلوكوز والأعراض في الوقت المحدد بالمسار.",
      "فات الغداء على مريض تلقى الإنسولين فأصبح مشوشًا ومتعرقًا. اطلب المساعدة وافحص الغلوكوز إذا كنت مخولًا وقيّم سلامة البلع قبل أي علاج فموي. أبلغ عن القراءة والتوقيت والعلاج والاستجابة.",
      "يهم التعرف السريع والطريق الآمن وإعادة التقييم. راعِ احتمال تكرار النقص بعد التصحيح الأولي."
    ]
  },
  allergicemergency: {
    en: [
      "Suspect anaphylaxis after a possible trigger when airway, breathing or circulation problems develop rapidly. Hoarseness, stridor, wheeze, collapse or hypotension are concerning. Skin changes can support recognition and can be absent. Ask about likely exposure without delaying emergency activation.",
      "Activate the local emergency response. Intramuscular adrenaline is the first-line treatment and should be given promptly by an authorized responder according to the protocol, using age-appropriate instructions. Position the patient according to symptoms and protocol and avoid sudden standing. Monitor and prepare for further care as directed.",
      "A patient develops lip swelling, wheeze and faintness shortly after a medicine. Call for emergency help immediately, alert the team to the likely trigger and report onset and symptoms. Follow the anaphylaxis pathway within your training.",
      "Recognize airway, breathing and circulation involvement. Do not wait for a rash before acting."
    ],
    ar: [
      "اشتبه بالتأق إذا ظهرت بسرعة بعد تعرض محتمل مشكلات في مجرى الهواء أو التنفس أو الدوران. تثير بحة الصوت أو الصرير أو الأزيز أو الانهيار أو انخفاض الضغط القلق. وقد تساعد علامات الجلد على التعرف وقد تغيب. اسأل عن التعرض المحتمل دون تأخير تفعيل الطوارئ.",
      "فعّل الاستجابة الطارئة المحلية. الأدرينالين العضلي علاج الخط الأول ويعطيه المستجيب المخوّل سريعًا حسب البروتوكول وتعليمات الفئة العمرية. ضع المريض حسب الأعراض والبروتوكول وتجنّب الوقوف المفاجئ. راقب واستعد لمواصلة الرعاية حسب التوجيه.",
      "ظهر تورم الشفاه والأزيز وقرب الإغماء بعد دواء بقليل. اطلب الطوارئ فورًا ونبّه الفريق للمحفز المحتمل وأبلغ عن البداية والأعراض. اتبع مسار التأق ضمن تدريبك.",
      "تعرّف على تأثر مجرى الهواء والتنفس والدوران. لا تنتظر ظهور طفح قبل التصرف."
    ]
  },
  seizure: {
    en: [
      "During a convulsive seizure, note the start time, clear nearby hazards and protect the person’s head if safe. Do not restrain movements or put anything in their mouth. Observe initial movements, breathing and responsiveness. Call for assistance using the local pathway.",
      "When movements stop, check breathing and follow the appropriate response. Use a side-lying position when the person is breathing and it is safe to do so. Seek emergency help for prolonged or repeated seizures without recovery, breathing difficulty, serious injury or a first known seizure. Follow any authorized rescue plan.",
      "A patient has repeated convulsions and does not regain awareness between them. Call for emergency help and report the start time, sequence and recovery status. Continue safety and airway observations within your role.",
      "Time the event and evaluate recovery. Protect from injury and avoid restraint or oral objects."
    ],
    ar: [
      "أثناء الاختلاج سجّل وقت البداية وأبعد الأخطار القريبة واحمِ الرأس إن أمكن بأمان. لا تقيّد الحركات ولا تضع شيئًا في الفم. راقب الحركات الأولى والتنفس والاستجابة. اطلب المساعدة عبر المسار المحلي.",
      "عند توقف الحركات افحص التنفس واتبع الاستجابة المناسبة. استخدم وضعية جانبية إذا كان المريض يتنفس وكان ذلك آمنًا. اطلب الطوارئ عند نوبة مطوّلة أو متكررة دون تعافٍ أو صعوبة تنفس أو إصابة خطيرة أو أول نوبة معروفة. اتبع خطة الإنقاذ المعتمدة إن وجدت.",
      "تكررت الاختلاجات دون استعادة الوعي بينها. اطلب المساعدة الطارئة وأبلغ عن وقت البداية والتسلسل وحالة التعافي. واصل مراقبة السلامة ومجرى الهواء ضمن دورك.",
      "احسب مدة الحدث وقيّم التعافي. احمِ من الأذية وتجنّب التقييد أو وضع أشياء في الفم."
    ]
  },
  bleeding: {
    en: [
      "External bleeding can become life-threatening when it flows rapidly, pools or soaks through materials. Internal bleeding may be suspected from symptoms such as pallor, sweating, faintness, worsening pain or deterioration, even without visible blood. Be alert after injury or procedures and when the patient takes anticoagulants.",
      "Activate appropriate help. Use protection and apply firm direct pressure to accessible external bleeding when appropriate. Follow the local major bleeding procedure for escalation and trained use of additional equipment. Monitor breathing, circulation and alertness and report site, timing, estimated loss and relevant medicines.",
      "A postoperative dressing rapidly becomes saturated and the patient is pale and dizzy. Call for urgent help, stay with the patient and follow the local surgical bleeding response. Report the trend rather than waiting for an exact volume.",
      "Early deterioration can precede a marked pressure drop. Report clinical signs and rate of change as well as estimated loss."
    ],
    ar: [
      "قد يهدد النزف الخارجي الحياة عندما يتدفق سريعًا أو يتجمع أو يشبع المواد. قد يُشتبه بنزف داخلي عند الشحوب والتعرّق وقرب الإغماء والألم المتزايد أو التدهور حتى دون دم ظاهر. انتبه بعد الإصابة أو الإجراءات وعند استعمال مضادات التخثر.",
      "فعّل المساعدة المناسبة. استخدم الوقاية وطبّق ضغطًا مباشرًا محكمًا على النزف الخارجي الممكن الوصول إليه عند الاقتضاء. اتبع إجراءات النزف الكبير للتصعيد واستخدام المعدات الإضافية حسب التدريب. راقب التنفس والدوران واليقظة وأبلغ عن الموضع والتوقيت والفقد المقدّر والأدوية.",
      "تشبّع ضماد بعد الجراحة سريعًا وأصبح المريض شاحبًا ومصابًا بالدوار. اطلب مساعدة عاجلة وابق معه واتبع الاستجابة المحلية للنزف الجراحي. أبلغ عن الاتجاه دون انتظار حساب حجم دقيق.",
      "قد يسبق التدهور المبكر الانخفاض الواضح في الضغط. أبلغ عن العلامات وسرعة التغير إضافة إلى الفقد المقدّر."
    ]
  },
  deterioration: {
    en: [
      "Compare observations with baseline and look for change in breathing, pulse, pressure, temperature, alertness, urine output and oxygen requirement. Use the local early warning system and scheduled monitoring. Clinical concern can justify escalation even when the score is below a numeric trigger.",
      "For acute change, ask for assistance and assess with ABCDE within your role. Treat immediate threats as trained and reassess after interventions. Document trends, support already given and the agreed response. If concern persists or the patient worsens, use the next level of escalation.",
      "A patient’s respiratory rate and oxygen requirement rise over several checks and they become less interactive. Seek urgent review and report the trend, device settings and new behavior. Continue observation and reassessment while waiting.",
      "A warning score supports escalation. The trend and the patient’s clinical appearance can change the urgency even when a single result seems acceptable."
    ],
    ar: [
      "قارن القياسات بالحالة الأساسية وابحث عن تغير التنفس والنبض والضغط والحرارة واليقظة والبول والحاجة إلى الأكسجين. استخدم نظام الإنذار المبكر المحلي والمراقبة المقررة. قد يستدعي القلق السريري التصعيد ولو بقيت الدرجة أقل من الحد الرقمي.",
      "عند التغير الحاد اطلب المساعدة وقيّم وفق ABCDE ضمن دورك. تعامل مع الأخطار الفورية حسب التدريب وأعد التقييم بعد التدخلات. وثّق الاتجاهات والدعم المقدم والاستجابة المتفق عليها. إذا استمر القلق أو تدهورت الحالة فاستخدم المستوى التالي للتصعيد.",
      "ارتفع معدل التنفس والحاجة للأكسجين خلال عدة قياسات وأصبح المريض أقل تفاعلًا. اطلب مراجعة عاجلة وأبلغ عن الاتجاه وإعدادات الجهاز والسلوك الجديد. واصل المراقبة وإعادة التقييم أثناء الانتظار.",
      "تدعم درجة الإنذار التصعيد. قد يغيّر الاتجاه ومظهر المريض السريري درجة الاستعجال حتى عندما تبدو قراءة منفردة مقبولة."
    ]
  },
  "acls-overview": {
    en: [
      "Adult advanced life support builds on high-quality CPR and early defibrillation. The team works in parallel to deliver compressions, manage ventilation, identify rhythm, obtain access, give authorized medicines and investigate reversible causes. The team leader assigns roles and coordinates rhythm checks.",
      "Students work within assigned roles and supervision. Repeat instructions back, announce completion and report problems with equipment or patient response. Prepare a clear timeline of rhythm changes, shocks and treatments to support decisions and handover.",
      "On arrival, you are assigned documentation. Record the actual times of rhythm checks, shocks and medicine administration, and speak up if a time or event is unclear. Confirm each event with the team.",
      "Clear roles and closed-loop communication support CPR quality and a reliable record."
    ],
    ar: [
      "يبني دعم الحياة القلبي المتقدم للبالغين على الإنعاش الجيد وإزالة الرجفان المبكرة. يعمل الفريق بالتوازي لأداء الضغطات والتهوية وتحديد النظم وتأمين المدخل وإعطاء الأدوية المصرح بها وتحري الأسباب القابلة للعكس. يوزع القائد الأدوار وينسق فحوص النظم.",
      "يعمل الطلاب ضمن أدوارهم وتحت الإشراف. أعد التعليمات بصوت واضح وأعلن إتمامها وأبلغ عن مشكلات المعدات أو الاستجابة. جهّز تسلسلًا زمنيًا لتغيرات النظم والصدمات والعلاجات لدعم القرار والتسليم.",
      "عند وصولك كُلّفت بالتوثيق. سجّل الأوقات الفعلية لفحوص النظم والصدمات وإعطاء الأدوية واذكر أي غموض. أكّد كل حدث مع الفريق.",
      "تدعم الأدوار الواضحة والتواصل مغلق الحلقة جودة الإنعاش وموثوقية السجل."
    ]
  },
  "acls-shockable": {
    en: [
      "Ventricular fibrillation and pulseless ventricular tachycardia are shockable arrest rhythms. Identify the rhythm during a planned brief pause and interpret it with the patient’s clinical status. Defibrillation is performed promptly by the authorized team using the device and current algorithm.",
      "Continue compressions during preparation when safe. Clear all contact before delivering the shock. Resume compressions immediately after shock delivery, then reassess at the next scheduled check unless clinical signs indicate earlier evaluation. Record rhythm, shock and response.",
      "The rhythm check shows ventricular fibrillation during a simulation. Prepare for the assigned shock role, confirm that everyone is clear and be ready to resume compressions without an avoidable pause.",
      "Shockable arrest rhythms require early defibrillation and high-quality CPR with minimal interruptions."
    ],
    ar: [
      "الرجفان البطيني وتسرّع البطين عديم النبض نظمان قابلان للصدم. حدّد النظم أثناء توقف قصير مخطط وفسّره مع الحالة السريرية. يزيل الفريق المخول الرجفان سريعًا حسب الجهاز والخوارزمية الحالية.",
      "واصل الضغطات أثناء التجهيز متى كان آمنًا. أوقف كل ملامسة قبل توصيل الصدمة. استأنف الضغطات فور الصدمة ثم أعد التقييم في الفحص المقرر التالي ما لم تستدعِ العلامات تقييمًا أبكر. وثّق النظم والصدمة والاستجابة.",
      "أظهر فحص النظم رجفانًا بطينيًا في المحاكاة. جهّز دورك المكلف به وتأكد من ابتعاد الجميع واستعد لاستئناف الضغطات دون توقف يمكن تجنبه.",
      "تتطلب النظم القابلة للصدم إزالة رجفان مبكرة وإنعاشًا جيدًا قليل الانقطاع."
    ]
  },
  "acls-nonshockable": {
    en: [
      "Asystole is the absence of discernible ventricular activity. Pulseless electrical activity is organized electrical activity without a detectable pulse. The team confirms the rhythm and clinical status, including checking leads or gain when a flat tracing may reflect equipment issues.",
      "Both rhythms call for high-quality CPR, prompt epinephrine according to the adult algorithm and evaluation for reversible causes. Defibrillation is reserved for a shockable rhythm if one develops. Continue timed reassessment and document changes.",
      "The monitor shows an organized rhythm during a brief check but there is no definite pulse. Announce the finding, resume CPR promptly and follow the team’s nonshockable pathway.",
      "Organized electrical activity does not prove circulation. The rhythm and the clinical pulse assessment inform the next action."
    ],
    ar: [
      "توقف الانقباض غياب النشاط البطيني القابل للرصد. النشاط الكهربائي عديم النبض نشاط منظم دون نبض محسوس. يؤكد الفريق النظم والحالة السريرية ويتحقق من الأقطاب أو تضخيم الإشارة عند احتمال خلل في التخطيط المسطح.",
      "يتطلب النَّظمان إنعاشًا عالي الجودة وإبينفرين مبكرًا وفق خوارزمية البالغين وتقييم الأسباب القابلة للعكس. يُخصص الصدم لنظم قابل للصدم إن ظهر. واصل التقييم الموقّت ووثّق التغيرات.",
      "أظهرت الشاشة نظمًا منظمًا في فحص مختصر دون نبض مؤكد. أعلن النتيجة واستأنف الإنعاش سريعًا واتبع مسار الفريق لغير القابل للصدم.",
      "لا يثبت النشاط الكهربائي المنظم وجود دوران. يحدد النظم وفحص النبض السريري الخطوة التالية."
    ]
  },
  "acls-cycle": {
    en: [
      "During adult arrest, the team normally works through approximately two-minute CPR periods between rhythm checks. Plan role changes, check readiness for defibrillation when appropriate and coordinate treatment without interrupting compressions unnecessarily.",
      "At a brief check, determine whether the rhythm is shockable or whether an organized rhythm warrants a pulse check. Resume CPR promptly if circulation is not established. Use intervals to review CPR quality, record interventions and consider reversible causes.",
      "Near the end of a CPR period, the current compressor tires. Arrange the next compressor and equipment before the brief check so the team can resume promptly.",
      "Know what happens during CPR and what requires a brief pause. Keep timing visible to the team."
    ],
    ar: [
      "أثناء توقف القلب لدى البالغ يعمل الفريق عادةً في دورات إنعاش مدتها نحو دقيقتين بين فحوص النظم. خطّط لتبديل الأدوار وتحقق من جاهزية إزالة الرجفان عند الاقتضاء ونسّق العلاج دون قطع الضغطات دون داعٍ.",
      "أثناء الفحص القصير حدّد قابلية النظم للصدم أو حاجة النظم المنظم لفحص النبض. استأنف الإنعاش سريعًا إذا لم يثبت عودة الدوران. راجع الجودة ووثّق التدخلات وفكّر في الأسباب القابلة للعكس بين الفحوص.",
      "تعب المنقذ قرب نهاية الدورة. جهّز المنقذ التالي والمعدات قبل الفحص القصير كي يستأنف الفريق سريعًا.",
      "اعرف ما يحدث أثناء الإنعاش وما يتطلب توقفًا وجيزًا. اجعل التوقيت واضحًا للفريق."
    ]
  },
  "acls-medicines": {
    en: [
      "Epinephrine appears in the adult arrest algorithm for both rhythm branches, with timing that depends on the branch. Amiodarone or lidocaine may be considered for VF or pulseless VT that persists despite defibrillation. Use the current algorithm and local medication policy.",
      "Support authorized medication checks and closed-loop communication. Confirm the requested product, concentration, route and documented time. Never supply a dose from memory when the team needs verification. Keep medication preparation from delaying compressions or shock delivery.",
      "A team member requests a medicine and two products with different concentrations are present. Read the label back and seek immediate verification before preparation. Record when the verified dose is actually given.",
      "Recognize medicines by their role in the algorithm and verify product and administration details under protocol."
    ],
    ar: [
      "يظهر الإبينفرين في فرعي خوارزمية توقف قلب البالغ ويختلف توقيته باختلاف الفرع. يمكن النظر في الأميودارون أو الليدوكائين للرجفان البطيني أو تسرع البطين عديم النبض المستمر رغم إزالة الرجفان. استخدم الخوارزمية الحالية وسياسة الأدوية المحلية.",
      "ادعم فحوص الأدوية المصرح بها والتواصل مغلق الحلقة. أكّد المستحضر المطلوب والتركيز والطريق والوقت الموثَّق. لا تعتمد على الذاكرة وحدها للتحقق من الجرعة. تجنّب تأخير الضغطات أو الصدمة بسبب التحضير.",
      "طلب أحد أفراد الفريق دواء ووُجد مستحضران بتركيزين مختلفين. أعد قراءة البطاقة واطلب تحققًا فوريًا قبل التحضير. وثّق وقت إعطاء الجرعة المتحقق منها بالفعل.",
      "تعرّف على الأدوية بحسب دورها في الخوارزمية وتحقق من المستحضر وتفاصيل الإعطاء وفق البروتوكول."
    ]
  },
  "acls-causes": {
    en: [
      "The team searches for reversible contributors while CPR continues. The common Hs are hypovolemia, hypoxia, hydrogen ion excess, hypo- or hyperkalemia and hypothermia. The Ts include tension pneumothorax, cardiac tamponade, toxins and pulmonary or coronary thrombosis.",
      "Use the history, preceding observations and response to care to identify plausible causes. Gather results and equipment as assigned. Testing and treatment are directed by the arrest team and should avoid unnecessary interruptions in CPR.",
      "A patient arrests shortly after major bleeding. Report the timing, estimated loss and available access to the leader while the team continues resuscitation. The history informs which reversible cause to assess first.",
      "Use the list as a prompt. Prioritize causes supported by the patient’s circumstances."
    ],
    ar: [
      "يبحث الفريق عن العوامل القابلة للعكس مع استمرار الإنعاش. تشمل أسباب H الشائعة نقص الحجم ونقص الأكسجة وفرط أيونات الهيدروجين ونقص أو فرط البوتاسيوم وانخفاض الحرارة. وتشمل أسباب T استرواح الصدر الضاغط والاندحاس القلبي والسموم والخثار الرئوي أو التاجي.",
      "استخدم التاريخ والقياسات السابقة والاستجابة لتحديد الأسباب المحتملة. اجمع النتائج والمعدات حسب التكليف. يدير فريق الإنعاش الفحوص والعلاج مع تجنّب انقطاع الضغطات دون ضرورة.",
      "توقف قلب مريض بعد نزف كبير بقليل. أبلغ القائد عن التوقيت والفقد المقدّر والمدخل المتاح مع استمرار الإنعاش. يساعد التاريخ على ترتيب الأسباب المحتملة.",
      "استخدم القائمة للتذكير وقدّم الأسباب التي تدعمها ظروف المريض."
    ]
  },
  "acls-periarrest": {
    en: [
      "With a pulse present, determine whether the slow or fast rhythm is associated with poor perfusion. Concerning findings include hypotension, acute change in mental status, signs of shock, ischemic chest discomfort and acute heart failure. Obtain observations and rhythm information promptly when authorized.",
      "Activate urgent help for instability. Prepare equipment, access and monitoring as directed. Management differs for bradycardia and tachycardia and depends on the rhythm and clinical findings. If the patient loses their pulse, promptly follow the arrest algorithm.",
      "A patient with a fast rhythm becomes pale, confused and hypotensive. Call for emergency review and report the rhythm, pulse and signs of instability. Be ready to support the authorized team’s next action.",
      "Assess symptoms and perfusion along with rate. A pulse changes the treatment pathway."
    ],
    ar: [
      "عند وجود نبض، حدّد ما إذا ترافق النظم البطيء أو السريع مع ضعف التروية. تشمل العلامات المقلقة انخفاض الضغط والتغير الحاد في الوعي وعلامات الصدمة والانزعاج الصدري الإقفاري وقصور القلب الحاد. احصل على القياسات ومعلومات النظم بسرعة ضمن صلاحيتك.",
      "فعّل المساعدة العاجلة عند عدم الاستقرار. جهّز المعدات والمدخل والمراقبة حسب التوجيه. يختلف التعامل مع بطء القلب وتسرّعه بحسب النظم والحالة. إذا زال النبض، فاتبع خوارزمية التوقف سريعًا.",
      "أصبح مريض ذو نظم سريع شاحبًا ومشوشًا مع انخفاض الضغط. اطلب مراجعة طارئة وأبلغ عن النظم والنبض وعلامات عدم الاستقرار. استعد لدعم الخطوة التالية للفريق المخول.",
      "قيّم الأعراض والتروية إلى جانب المعدل. يغير وجود النبض مسار العلاج."
    ]
  },
  "acls-rosc": {
    en: [
      "Return of spontaneous circulation begins a new critical phase. Confirm signs of circulation with the team, then reassess airway, ventilation, oxygenation and blood pressure. Follow ordered targets and watch for recurrent instability or arrest. Record the relevant times and changes.",
      "Support the handover for definitive care, including the suspected cause, initial rhythm, treatments, time of circulation returning and current neurologic and cardiorespiratory status. Follow the post-arrest pathway for investigations, temperature management and monitoring as directed.",
      "A pulse returns after resuscitation but blood pressure remains low. Report the finding promptly, support reassessment and prepare the team’s ordered circulatory support. Keep equipment available for recurrence.",
      "Circulation returning is a transition to ongoing critical care. Reassess continuously and provide a precise timeline."
    ],
    ar: [
      "تبدأ بعودة الدوران التلقائي مرحلة حرجة جديدة. أكّد علامات الدوران مع الفريق ثم أعد تقييم المجرى الهوائي والتهوية والأكسجة والضغط. اتبع الأهداف الموصوفة وراقب تكرر عدم الاستقرار أو التوقف. سجّل الأوقات والتغيرات ذات الصلة.",
      "ادعم التسليم للرعاية النهائية مع السبب المحتمل والنظم الأولي والعلاجات ووقت عودة الدوران والحالة العصبية والقلبية التنفسية الحالية. اتبع مسار ما بعد التوقف للفحوص وإدارة الحرارة والمراقبة حسب التوجيه.",
      "عاد النبض بعد الإنعاش لكن الضغط ظل منخفضًا. أبلغ سريعًا وادعم إعادة التقييم وجهّز الدعم الدوراني الموصوف. أبقِ المعدات جاهزة إذا تكرر التوقف.",
      "تمثل عودة الدوران انتقالًا إلى رعاية حرجة مستمرة. أعد التقييم وقدم تسلسلًا زمنيًا دقيقًا."
    ]
  },
  "documentation": {
    en: [
      "Write a timely account that another clinician can use. Include the date and time, relevant assessment findings, care provided, patient response and next action. Attribute information to its source. For example, distinguish a patient’s report of dizziness from a measured blood pressure.",
      "Use approved abbreviations and the authorized record. Record whom you notified and when. If entering information later, identify it as a late entry and include the actual event time if known. Correct errors through the approved process so the original record remains traceable.",
      "A patient reports dizziness while standing. Record the position, reported symptoms, observations, assistance provided and who will reassess. Avoid copying yesterday’s mobility assessment as if it were current.",
      "A useful entry answers what changed, what was done and who owns the next action."
    ],
    ar: [
      "اكتب توثيقًا في الوقت المناسب يمكن لممارس آخر استخدامه. اذكر التاريخ والوقت والنتائج المهمة والرعاية المقدمة واستجابة المريض والإجراء التالي. انسب المعلومات لمصدرها، مثل التفريق بين دوار أبلغ عنه المريض وضغط مقاس.",
      "استخدم الاختصارات المعتمدة والسجل المصرح به. سجّل من أبلغته ومتى. عند الإدخال المتأخر حدّده كذلك واذكر وقت الحدث الفعلي إن عُرف. صحّح الأخطاء بالإجراء المعتمد مع الحفاظ على إمكانية تتبع الأصل.",
      "أبلغ مريض عن دوار عند الوقوف. سجّل الوضعية والأعراض المبلغ عنها والقياسات والمساعدة المقدمة ومن سيعيد التقييم. تجنّب نسخ تقييم حركة الأمس على أنه حالي.",
      "يوضح التوثيق المفيد ما تغيّر وما تم ومن سيتولى الإجراء التالي."
    ]
  },
  "handover": {
    en: [
      "Begin with identifiers, acuity and the immediate concern. Summarize the relevant diagnosis, baseline, current support and recent changes. Use the unit’s structured format and include the action list and contingencies for deterioration.",
      "Specify who owns each pending result or treatment and when it is due. Allow questions and ask the receiver to summarize critical actions. Use an authorized channel and protect privacy. Update the receiving nurse promptly if the patient changes before transfer.",
      "A patient has an urgent repeat blood test pending. Give the collection time, reason for repeating, expected reporting window and escalation criteria. Confirm who will check it after handover.",
      "Handover transfers responsibility. Explicitly name the action, owner and timeframe."
    ],
    ar: [
      "ابدأ بالمعرّفات وحدّة الحالة والقلق المباشر. لخّص التشخيص المهم والحالة الأساسية والدعم الحالي والتغيرات الأخيرة. استخدم النموذج المنظّم للوحدة وأدرج الإجراءات والخطة عند التدهور.",
      "حدّد المسؤول عن كل نتيجة أو علاج معلّق والوقت المطلوب. أتح الأسئلة واطلب من المتلقي تلخيص الإجراءات الحرجة. استخدم قناة معتمدة واحمِ الخصوصية. حدّث الممرض المستلم سريعًا إذا تغيّرت الحالة قبل النقل.",
      "لدى مريض فحص دم عاجل مكرر ونتيجته معلقة. اذكر وقت الجمع وسبب الإعادة والوقت المتوقع للنتيجة ومعايير التصعيد. أكّد من سيتحقق منها بعد التسليم.",
      "ينقل التسليم المسؤولية. حدّد الإجراء والمسؤول والوقت بوضوح."
    ]
  },
  "falls": {
    en: [
      "Call for assistance and assess responsiveness, airway, breathing, circulation and possible injury. Ask about head impact, pain and loss of consciousness if the patient can respond. Avoid moving a patient with a possible fracture or spinal injury before trained assessment unless immediate danger requires it.",
      "Follow the local post-fall pathway for observations, head injury assessment and documentation. Identify relevant medicines such as anticoagulants and recent symptoms. Record the circumstances and update prevention measures after clinical review.",
      "An anticoagulated patient is found on the floor and cannot recall whether they hit their head. Seek urgent clinical assessment, report the uncertainty and medicine details and monitor according to the pathway.",
      "After a fall, assess injury and deterioration before routine prevention work. Communicate what is known and what remains uncertain."
    ],
    ar: [
      "اطلب المساعدة وقيّم الاستجابة ومجرى الهواء والتنفس والدوران والإصابة المحتملة. اسأل عن ارتطام الرأس والألم وفقد الوعي إن أمكن. تجنّب تحريك من يُحتمل أن لديه كسرًا أو إصابة بالعمود الفقري قبل التقييم المدرّب ما لم يقتضِ خطر فوري ذلك.",
      "اتبع مسار ما بعد السقوط المحلي للقياسات وتقييم إصابة الرأس والتوثيق. حدّد الأدوية المهمة كمضادات التخثر والأعراض الحديثة. سجّل الظروف وحدّث الوقاية بعد المراجعة السريرية.",
      "وُجد مريض يتناول مضاد تخثر على الأرض ولا يتذكر ارتطام رأسه. اطلب تقييمًا عاجلًا وأبلغ عن عدم اليقين والدواء وراقب حسب المسار.",
      "بعد السقوط قيّم الإصابة والتدهور قبل الوقاية الروتينية. انقل ما هو معلوم وما بقي غير مؤكد."
    ]
  },
  "team": {
    en: [
      "Clarify each person’s role and the immediate patient goal. Share relevant observations with the appropriate clinician and confirm that urgent information was received. Use closed-loop communication for time-sensitive tasks. Ask for clarification when responsibility or instructions are unclear.",
      "When requesting assistance, state the task, skills required, timeframe and when to report back. Check the outcome and retain accountability for work within your role. Involve the patient and relevant professionals when the plan crosses disciplines.",
      "A mobility plan appears to conflict with a new postoperative restriction. Pause the transfer, verify the current order and coordinate clarification with the nurse and rehabilitation team before resuming.",
      "Effective teamwork makes responsibilities, decision authority and follow-up clear."
    ],
    ar: [
      "وضّح دور كل شخص والهدف المباشر للمريض. شارك الملاحظات المهمة مع الممارس المناسب وتأكد من وصول المعلومات العاجلة. استخدم التواصل مغلق الحلقة في المهام المرتبطة بالوقت. اطلب الاستيضاح عند غموض المسؤولية أو التعليمات.",
      "عند طلب المساعدة حدّد المهمة والمهارة المطلوبة والإطار الزمني وموعد الرد. راجع النتيجة واحتفظ بالمسؤولية عما يقع ضمن دورك. أشرك المريض والتخصصات المعنية عندما تتقاطع أدوارها.",
      "بدت خطة الحركة متعارضة مع قيد جديد بعد الجراحة. أوقف النقل وتحقق من الأمر الحالي ونسّق التوضيح مع الممرض وفريق التأهيل قبل الاستئناف.",
      "يوضح العمل الجماعي المسؤوليات وصلاحية القرار والمتابعة."
    ]
  },
  "medrecon": {
    en: [
      "Build the best available medication history using the patient’s account and other reliable sources, such as bottles, dispensing records or prior lists. Include prescribed and nonprescription products, strengths, routes, schedules and what the patient actually takes. Record the last dose when relevant.",
      "Compare the history against active orders at transitions. Flag omissions, duplicates, unexplained changes and differences in strength or timing. Ask the responsible clinician or pharmacist to resolve them. Record what was confirmed, what remains uncertain and who will follow up.",
      "A patient uses a different insulin concentration from the admission list. Pause preparation of the unclear dose, verify the actual product and schedule, and escalate the discrepancy promptly. Continue the authorized monitoring plan.",
      "Reconciliation compares sources and resolves discrepancies. The verified list supports, but does not itself authorize, administration."
    ],
    ar: [
      "اجمع أفضل تاريخ دوائي متاح من المريض ومصادر موثوقة أخرى كالعبوات وسجلات الصرف والقوائم السابقة. أدرج الأدوية الموصوفة وغير الموصوفة والقوة والطريق والجدول وما يتناوله فعليًا. سجّل آخر جرعة عند الحاجة.",
      "قارن التاريخ بالأوامر السارية عند انتقال الرعاية. أبرز السهو والتكرار والتغير غير المفسر واختلاف القوة أو التوقيت. اطلب من الممارس المسؤول أو الصيدلي حلها. وثّق ما تأكّد وما بقي غير واضح ومن سيتابع.",
      "يستخدم مريض تركيز إنسولين مختلفًا عن قائمة الدخول. أوقف تحضير الجرعة المبهمة وتحقق من المستحضر والجدول وصعّد التعارض سريعًا. واصل خطة المراقبة المعتمدة.",
      "تقارن المطابقة المصادر وتحلّ التعارضات. تدعم القائمة المتحققة الإعطاء، ويبقى الأمر المعتمد لازمًا."
    ]
  },
  "orientation": {
    en: [
      "Find the person supervising your first shifts and review how the unit allocates patients and escalates concerns. Locate emergency equipment, contacts, infection prevention supplies and medication policies. Confirm how to access records and which tasks require competency confirmation.",
      "Set a manageable assignment with the preceptor. Ask how to cover breaks, access pharmacy and obtain support when staffing or workload changes. Confirm key instructions in your own words and identify one goal for the shift.",
      "The ward uses a pump model you have never handled. Inform the preceptor and arrange supervised training before using it independently. Know whom to call if the pump alarms while you are providing care.",
      "Local orientation includes systems, equipment, escalation and boundaries of practice."
    ],
    ar: [
      "حدّد المشرف على المناوبات الأولى وراجع كيفية توزيع المرضى وتصعيد المخاوف. اعرف مواقع معدات الطوارئ وجهات الاتصال ومستلزمات الوقاية وسياسات الأدوية. تحقّق من الوصول للسجل والمهام التي تستلزم إثبات الكفاءة.",
      "اتفق مع المرشد على تكليف يمكن إدارته. اسأل عن تغطية الاستراحات والوصول للصيدلية والحصول على الدعم إذا تغيّر الطاقم أو العبء. أعد التعليمات الأساسية بكلماتك وحدد هدفًا للمناوبة.",
      "تستخدم الوحدة مضخة لم تستعمل طرازها من قبل. أبلغ المرشد ورتّب تدريبًا تحت الإشراف قبل الاستخدام المستقل. اعرف جهة الاتصال إذا أطلقت المضخة إنذارًا أثناء الرعاية.",
      "تشمل التهيئة المحلية الأنظمة والمعدات والتصعيد وحدود الممارسة."
    ]
  },
  "workload": {
    en: [
      "At the start of the shift, list unstable patients, time-critical activities and tasks needing follow-up. Agree on cover with the charge nurse and check which tasks can be assigned to appropriately trained staff. Set checkpoints for reassessment and protect time for medication verification.",
      "Reprioritize when a patient deteriorates or resources change. Raise workload risks early using specific examples and the time each action is needed. Document delays as required and hand over unfinished work explicitly.",
      "Two scheduled treatments are due while a patient deteriorates. Activate appropriate help and ask the charge nurse to arrange cover for the treatments. Confirm who accepted each task and reassess your remaining priorities.",
      "Escalate capacity limits before essential care is missed. Verify delegated work and communicate delays."
    ],
    ar: [
      "في البداية حدّد المرضى غير المستقرين والمهام الحرجة زمنيًا وما يحتاج متابعة. اتفق على التغطية مع المسؤول وحدد ما يمكن إسناده إلى طاقم مدرّب. ضع نقاطًا لإعادة التقييم واحمِ وقت التحقق الدوائي.",
      "أعد ترتيب الأولويات عند تدهور المريض أو تغير الموارد. ارفع مخاطر العبء مبكرًا بأمثلة محددة وتوقيت كل إجراء. وثّق التأخير حسب السياسة وسلّم العمل غير المكتمل بوضوح.",
      "حان موعد علاجين أثناء تدهور مريض. فعّل المساعدة واطلب من المسؤول تغطية العلاجين. أكّد من قبل كل مهمة وأعد ترتيب بقية الأولويات.",
      "صعّد محدودية القدرة قبل فوات الرعاية الأساسية. تحقّق من العمل المسند وأبلغ عن التأخير."
    ]
  },
  "speakingup": {
    en: [
      "Voice a safety concern promptly and describe the immediate risk and the action you need. Use respectful, specific language. State clearly when a task should pause while a concern is checked. For urgent danger, follow the emergency or escalation pathway.",
      "If the initial response does not address the concern, repeat it and escalate to the next responsible person. Record patient assessments and actions in the clinical record as appropriate and follow a separate safety reporting process when required.",
      "You notice that a specimen label does not match the patient. Ask the team to pause, state the mismatch, and verify identity under policy. Escalate if someone intends to proceed without resolving it.",
      "Speak early, describe the specific risk, request action and verify that the concern was addressed."
    ],
    ar: [
      "اذكر قلق السلامة سريعًا وحدّد الخطر الفوري والإجراء المطلوب. استخدم عبارات محترمة ومحددة وبيّن متى يجب إيقاف المهمة للتحقق. عند الخطر العاجل اتبع مسار الطوارئ أو التصعيد.",
      "إذا لم يعالج الرد الأول المشكلة فأعد طرحها وصعّد للمسؤول التالي. سجّل تقييمات المريض وإجراءاته في السجل عند الاقتضاء واتبع مسار بلاغ السلامة المنفصل عند اشتراطه.",
      "لاحظت أن بطاقة العينة لا تطابق المريض. اطلب التوقف واذكر التعارض وتحقق من الهوية حسب السياسة. صعّد إذا كان هناك توجه للاستمرار دون حله.",
      "تكلّم مبكرًا وصِف الخطر المحدد واطلب إجراءً وتحقق من معالجة القلق."
    ]
  },
  "incident": {
    en: [
      "When an incident occurs, first protect the patient, assess for harm and obtain help. Write factual clinical notes with observations and care provided. Use the separate reporting system for incidents and near misses, according to policy. Preserve relevant information through authorized channels.",
      "Describe what happened, when and under what conditions. Avoid speculation or assigning blame. Participate in review and disclosure within your role. Identify process changes and how the team will check whether they help.",
      "A mislabeled supply is noticed before it reaches the patient. Remove it from use according to policy and report the near miss, including where it was found and what prevented harm.",
      "Immediate care, clinical documentation and reporting serve different purposes. A near miss can reveal a process risk."
    ],
    ar: [
      "عند وقوع حادث احمِ المريض أولًا وقيّم الضرر واطلب المساعدة. اكتب ملاحظات سريرية واقعية عن القياسات والرعاية. استخدم نظام الإبلاغ المنفصل للحوادث وشبه الحوادث حسب السياسة. احفظ المعلومات ذات الصلة عبر القنوات المعتمدة.",
      "صِف ما حدث ومتى وفي أي ظروف. تجنّب الافتراضات وإلقاء اللوم. شارك في المراجعة والإفصاح ضمن دورك. حدّد تغييرات العملية وطريقة تحقق الفريق من فائدتها.",
      "اكتُشفت بطاقة خاطئة على مستلزم قبل وصوله للمريض. أخرجه من الاستخدام حسب السياسة وأبلغ عن شبه الحادث ومكان العثور عليه وما منع الأذى.",
      "تختلف أغراض الرعاية الفورية والتوثيق والبلاغ. قد يكشف شبه الحادث خطرًا في طريقة العمل."
    ]
  },
  "wellbeing": {
    en: [
      "Fatigue can impair attention, judgment and reaction time. Identify warning signs such as repeated rereading, near misses and difficulty staying awake. Plan adequate sleep around shifts and use breaks and cover arrangements. Discuss repeated fatigue with the charge nurse or occupational health.",
      "Before a safety-critical task, ask for a second check or support if concentration is impaired. Report unsafe workload or staffing through the locally approved route. Consider a safe travel plan when too tired to drive.",
      "After consecutive night shifts, a nurse notices repeated calculation mistakes during preparation. Pause, seek cover and a required independent check, and tell the charge nurse about the fatigue concern.",
      "Personal habits, staffing, break coverage and reporting all contribute to fatigue risk management."
    ],
    ar: [
      "قد يضعف الإرهاق الانتباه والحكم وسرعة الاستجابة. انتبه لكثرة إعادة القراءة وشبه الحوادث وصعوبة البقاء يقظًا. خطط لنوم كافٍ حول المناوبات واستخدم الاستراحات وتغطيتها. ناقش تكرر الإرهاق مع المسؤول أو الصحة المهنية.",
      "قبل مهمة حرجة للسلامة، اطلب تحققًا إضافيًا أو دعمًا إذا ضعف التركيز. أبلغ عن عبء أو ملاك غير آمن عبر المسار المحلي. خطط لتنقل آمن عندما يمنعك التعب من القيادة بأمان.",
      "بعد مناوبات ليلية متتالية لاحظ الممرض أخطاء حسابية متكررة أثناء التحضير. أوقف المهمة واطلب التغطية والتحقق المستقل المطلوب وأبلغ المسؤول عن الإرهاق.",
      "تسهم العادات الفردية والملاك وتغطية الاستراحات والإبلاغ في ضبط خطر الإرهاق."
    ]
  },
  "askhelp": {
    en: [
      "Ask for help when a task exceeds your competence, an order is unclear, a patient changes or your assignment creates competing safety risks. Identify the concern, what you have checked and when you need assistance. Use the appropriate escalation route for time-critical risks.",
      "Confirm who will help, when and what you should do meanwhile. If the first person is unavailable and the issue remains urgent, contact the next responsible clinician. Document the clinical concern and response when relevant.",
      "You have never used the device needed for an urgent medication. Ask a competent nurse to take over or directly supervise preparation and communicate the timing risk to the charge nurse.",
      "A specific request makes help actionable. Describe the patient risk and agree on a next step."
    ],
    ar: [
      "اطلب المساعدة عندما تتجاوز المهمة كفاءتك أو يغمض الأمر أو تتغير حالة المريض أو يخلق التكليف مخاطر متنافسة. اذكر القلق وما تحققت منه ومتى تحتاج الدعم. استخدم مسار التصعيد المناسب للمخاطر المرتبطة بالوقت.",
      "أكّد من سيساعد ومتى وما ستفعله في الانتظار. إذا تعذر الوصول للأول وبقي الأمر عاجلًا فاتصل بالممارس المسؤول التالي. وثّق القلق السريري والاستجابة عند الاقتضاء.",
      "لم تستخدم الجهاز اللازم لدواء عاجل من قبل. اطلب من ممرض كفء تولي المهمة أو الإشراف المباشر وأبلغ المسؤول عن خطر التأخير.",
      "يجعل الطلب المحدد المساعدة قابلة للتنفيذ. صِف خطر المريض واتفق على الخطوة التالية."
    ]
  },
  "startshift": {
    en: [
      "Receive handover and check which patients are most unwell, what support they need and what is due soon. Review isolation, falls and swallowing precautions, time-sensitive medicines, devices and pending results. Verify information that directly affects early care against the record or bedside assessment.",
      "Create a brief task plan with reassessment points and identify who covers when you are unavailable. Complete early safety checks, then update the plan after seeing the patients and as results or changes arise.",
      "The handover mentions a pending lab and an increasing oxygen requirement. See the patient promptly, clarify the current device and observations, and confirm who will follow the lab.",
      "Start with acuity, immediate hazards and timed commitments. Validate key information before acting."
    ],
    ar: [
      "استلم التسليم وحدّد من هو أشد اعتلالًا والدعم المطلوب وما يحين قريبًا. راجع العزل والسقوط والبلع والأدوية الحساسة للوقت والأجهزة والنتائج المعلقة. تحقّق من المعلومات المؤثرة في الرعاية المبكرة من السجل أو التقييم بجانب السرير.",
      "أنشئ خطة مهام مختصرة بنقاط لإعادة التقييم وحدّد من يغطيك عند غيابك. أنجز فحوص السلامة المبكرة وحدّث الخطة بعد رؤية المرضى وعند ورود نتائج أو تغيرات.",
      "ذكر التسليم فحصًا معلقًا وزيادة الحاجة للأكسجين. راجع المريض سريعًا وتحقق من الجهاز والقياسات الحالية وأكّد من سيتابع الفحص.",
      "ابدأ بحدة الحالة والأخطار المباشرة والالتزامات الموقّتة. تحقّق من المعلومات الأساسية قبل العمل."
    ]
  },
  "endshift": {
    en: [
      "Review completed observations, medicines, care and changes before handover. Update the record promptly and identify unfinished actions, pending results, follow-up and contingencies. Check that the receiving nurse has the most recent assessment and relevant orders.",
      "Use the authorized handover format. Name who will check each priority and when. Invite questions and confirm critical points. If a new finding appears after handover, tell the receiving clinician and update the record.",
      "A result returns just after you hand over. Contact the receiving nurse, report the result and its urgency, and agree who will act before closing the loop.",
      "The shift ends with an explicit transfer of follow-up responsibility and a record the next clinician can use."
    ],
    ar: [
      "راجع القياسات والأدوية والرعاية والتغيرات قبل التسليم. حدّث السجل سريعًا وحدّد الإجراءات غير المنجزة والنتائج المعلقة والمتابعة والخطط البديلة. تحقّق من حصول المستلم على التقييم الأخير والأوامر المهمة.",
      "استخدم صيغة التسليم المعتمدة وسمِّ من يراجع كل أولوية ومتى. أتح الأسئلة وأكّد النقاط الحرجة. إذا ظهرت نتيجة جديدة بعد التسليم فأبلغ المستلم وحدّث السجل.",
      "ظهرت نتيجة بعد التسليم مباشرة. تواصل مع الممرض المستلم وأبلغ بالنتيجة واستعجالها واتفق على المسؤول قبل إغلاق الحلقة.",
      "تنتهي المناوبة بنقل واضح لمسؤولية المتابعة وسجل يستطيع الممارس التالي استخدامه."
    ]
  },
  "feedbacknew": {
    en: [
      "Ask for feedback about a specific event or skill. Listen to observed facts and clarify what a better performance would look like. Compare advice with local policy and speak with the preceptor if expectations appear inconsistent.",
      "Agree on one practical change, when you will practise it and who can observe. Recheck progress after a few shifts and record de-identified examples where appropriate. Raise patient safety issues through the proper pathway when they require immediate action.",
      "A preceptor says your medicine checks were rushed. Agree to prepare with protected time, ask them to observe the next administration and review which checks were completed reliably.",
      "Convert feedback into an observable change and a scheduled review."
    ],
    ar: [
      "اطلب تغذية راجعة عن حدث أو مهارة محددة. استمع إلى الوقائع الملحوظة واستوضح كيف يبدو الأداء الأفضل. قارن المشورة بالسياسة المحلية وناقش المرشد عند تضارب التوقعات.",
      "اتفق على تغيير عملي واحد وموعد ممارسته ومن سيراقب. راجع التقدم بعد عدة مناوبات وسجّل أمثلة دون معرّفات عند الاقتضاء. ارفع قضايا السلامة عبر المسار المناسب إذا استلزمت إجراءً فوريًا.",
      "أخبرك المرشد أن فحوص الدواء كانت مستعجلة. اتفق على وقت محمي للتحضير واطلب ملاحظته للإعطاء التالي وراجع الفحوص التي أُنجزت بثبات.",
      "حوّل التغذية الراجعة إلى تغيير ملحوظ ومراجعة مجدولة."
    ]
  },
  "code-role": {
    en: [
      "Before an emergency, learn the local response roles and identify which tasks you are authorized to perform. On arrival, check in with the leader and accept a specific role, such as compressions, equipment support or recording, within competence.",
      "Confirm the assignment aloud and coordinate handoffs for time-sensitive roles. Avoid taking actions outside the agreed role unless directed. If you cannot perform a task safely, state the limitation immediately so the team can reassign it.",
      "You arrive with equipment and no role. Report what you brought and ask the leader where you can help. Confirm the assignment and update the team when it is complete.",
      "A clear role supports parallel work and reduces missed or duplicated actions."
    ],
    ar: [
      "قبل الطوارئ تعرّف على أدوار الاستجابة المحلية والمهام المصرح لك بها. عند الوصول تواصل مع القائد وتسلّم دورًا محددًا ضمن كفاءتك كالضغطات أو دعم المعدات أو التوثيق.",
      "أكّد المهمة بصوت واضح ونسّق تسليم الأدوار المرتبطة بالوقت. التزم بالدور المتفق عليه ما لم تُوجَّه بغيره. إذا تعذّر أداء مهمة بأمان فاذكر الحد فورًا ليعيد الفريق توزيعها.",
      "وصلت بالمعدات دون دور. اذكر ما أحضرت واسأل القائد أين يمكنك المساعدة. أكّد التكليف وحدّث الفريق عند إتمامه.",
      "يدعم وضوح الدور العمل بالتوازي ويقلل السهو والتكرار."
    ]
  },
  "code-communication": {
    en: [
      "In resuscitation, direct instructions to a specific person. The receiver repeats the task, the sender corrects or confirms it and the receiver reports completion. Use short callouts for vital changes such as a new rhythm, shock delivered or return of circulation.",
      "Keep reports audible and focused. If an instruction is ambiguous or unsafe, ask for immediate clarification. When handing over a role, state current status, recent actions and what is due next. Do not assume an order was carried out until confirmed.",
      "A medicine order is called out over several voices. The assigned clinician repeats the product and route for confirmation and announces the actual administration time afterward.",
      "Closed-loop communication confirms receipt, accuracy and completion. A callout shares a change the whole team needs to hear."
    ],
    ar: [
      "في الإنعاش وجّه التعليمات إلى شخص محدد. يعيد المستلم المهمة ويصححها المرسل أو يؤكدها ثم يعلن المستلم إتمامها. استخدم نداءات قصيرة للتغيرات المهمة كنظم جديد أو صدمة أو عودة الدوران.",
      "اجعل البلاغ مسموعًا ومركّزًا. إذا غمضت تعليمات أو بدت غير آمنة، فاطلب الاستيضاح فورًا. عند تسليم الدور اذكر الوضع الحالي والإجراءات الأخيرة وما يستحق تاليًا. لا تفترض التنفيذ حتى يؤكَّد.",
      "أُعلن أمر دوائي وسط أصوات متعددة. أعاد الممارس المكلّف اسم المستحضر والطريق للتأكيد ثم أعلن وقت الإعطاء الفعلي.",
      "يؤكد التواصل مغلق الحلقة الاستلام والدقة والإتمام. ويبلغ النداء الجماعي تغيرًا يحتاج الجميع إلى سماعه."
    ]
  },
  "code-quality": {
    en: [
      "Support high-quality adult chest compressions by watching rate, depth, recoil and pauses. Current adult targets include 100–120 per minute and at least 5 cm depth while avoiding more than 6 cm. Use feedback devices when available and report drift to the team.",
      "Plan a compressor change about every two minutes or sooner with fatigue. Arrange people and equipment before rhythm checks and minimize interruption. Clear the patient for shock and promptly resume compressions afterward when indicated.",
      "The compressor is tiring and the feedback device shows shallow compressions. Alert the leader and arrange a replacement at the next brief planned pause or sooner if quality cannot be maintained.",
      "Check the quality of compressions throughout the event. Plan staffing and equipment to avoid preventable pauses."
    ],
    ar: [
      "ادعم جودة ضغطات صدر البالغ بمراقبة المعدل والعمق والارتداد والتوقفات. تستهدف الإرشادات 100–120 في الدقيقة وعمقًا لا يقل عن 5 cm مع تجنّب تجاوز 6 cm. استخدم أجهزة التغذية الراجعة عند توفرها وأبلغ الفريق عن الانحراف.",
      "خطط لتبديل من يقوم بالضغط كل دقيقتين تقريبًا أو أبكر مع التعب. رتّب الطاقم والمعدات قبل فحص النظم وقلّل الانقطاع. أبعد الجميع عن المريض للصدمة واستأنف الضغطات سريعًا بعدها عند الحاجة.",
      "تعب القائم بالضغط وأظهر الجهاز ضغطات سطحية. أبلغ القائد ورتب بديلًا عند الوقفة القصيرة التالية أو أبكر إذا تعذّر الحفاظ على الجودة.",
      "تابع جودة الضغطات طوال الحدث ونظّم الطاقم والمعدات لتجنّب التوقفات الممكن منعها."
    ]
  },
  "code-documentation": {
    en: [
      "Use the approved code record and a common time reference when possible. Record recognition and CPR start, rhythm checks, shocks, medication times, changes in airway support, return of circulation or the end of resuscitation. Confirm uncertain events aloud and mark estimates clearly.",
      "Give the receiving team a concise timeline and current support needs. In the authorized debrief, identify what helped, where delays occurred and one actionable improvement. Protect confidentiality and keep the clinical record factual.",
      "Times differ between the monitor and the handwritten record. Reconcile using available verified sources according to policy and label remaining uncertainty. Do not invent a timestamp to complete the form.",
      "The record supports clinical handover. Debriefing uses the event to identify specific improvements."
    ],
    ar: [
      "استخدم سجل الإنعاش المعتمد ومرجعًا موحدًا للوقت عند الإمكان. سجّل التعرف على التوقف وبداية الإنعاش وفحوص النظم والصدمات وأوقات الأدوية وتغير دعم المجرى الهوائي وعودة الدوران أو انتهاء الإنعاش. أكّد الأحداث غير الواضحة بصوت مسموع وحدّد التقديرات.",
      "أعطِ الفريق المستلم تسلسلًا مختصرًا واحتياجات الدعم الحالية. في المراجعة المعتمدة حدّد ما ساعد وأين حدث تأخير وتحسينًا قابلًا للتنفيذ. احمِ السرية وأبقِ السجل واقعيًا.",
      "اختلف الوقت بين الشاشة والسجل الورقي. طابقه بالمصادر الموثقة المتاحة حسب السياسة واذكر ما بقي غير مؤكد. لا تختلق وقتًا لاستكمال النموذج.",
      "يدعم السجل التسليم السريري، وتستخلص مراجعة الحدث تحسينات محددة."
    ]
  },
  "adpie": {
    "en": [
      "A complete nursing assessment combines subjective information, such as pain or dizziness, with objective information, such as observed gait or measured vital signs. Group related cues and clarify missing or conflicting data. A nursing diagnosis describes a response or vulnerability that nursing care can address. For example, impaired mobility describes a functional problem and can apply across several medical conditions.",
      "Planning sets a patient-centered outcome and selects interventions with rationales. Implementation includes checking prerequisites, performing or coordinating the intervention within scope and documenting what happened. During evaluation, compare the patient’s actual response with the planned outcome and record whether it was met, partially met or unmet. Revise the assessment, goal or intervention when the findings warrant it.",
      "A patient recovering from surgery hopes to transfer to a chair. They report dizziness at the bed edge. Help them into a safe position, notify your supervisor and document the findings. Reassess before mobilizing again, and change the level of assistance or timing with the team.",
      "Evaluation answers whether the outcome was achieved. If it was not achieved, revisit the cues and contributing factors before repeating the intervention."
    ],
    "ar": [
      "يجمع التقييم التمريضي معلومات ذاتية مثل الألم أو الدوار ومعلومات موضوعية مثل المشية الملحوظة أو العلامات الحيوية المقاسة. اجمع الدلائل المرتبطة واستوضح البيانات الناقصة أو المتعارضة. يصف التشخيص التمريضي استجابة أو قابلية لمشكلة يمكن للرعاية التمريضية التعامل معها. فمثلًا يصف ضعف الحركة مشكلة وظيفية قد ترافق حالات طبية متعددة.",
      "يحدد التخطيط هدفًا يهم المريض ويختار التدخلات مع مبرراتها. يشمل التنفيذ التحقق من المتطلبات وأداء التدخل أو تنسيقه ضمن الصلاحية وتوثيق ما حدث. في التقويم قارن الاستجابة الفعلية بالنتيجة المخططة وسجّل هل تحققت كليًا أو جزئيًا أو لم تتحقق. راجع التقييم أو الهدف أو التدخل بحسب النتائج.",
      "يأمل مريض بعد الجراحة الانتقال إلى الكرسي لكنه أبلغ عن دوار عند حافة السرير. ساعده في اتخاذ وضع آمن وأبلغ المشرف ووثّق النتائج. أعد التقييم قبل التحريك مجددًا وعدّل مستوى المساعدة أو التوقيت مع الفريق.",
      "يجيب التقويم عمّا إذا تحقق الهدف. إذا لم يتحقق فراجع الدلائل والعوامل المساهمة قبل تكرار التدخل."
    ]
  },
  "nursing-diagnosis": {
    "en": [
      "Start with the patient’s concerns and group relevant cues. If the clues conflict, check measurement technique, look at baseline and seek additional assessment. Distinguish the medical condition from the response you are caring for. A patient admitted for pneumonia might need help clearing secretions or may have reduced activity tolerance, depending on their findings.",
      "For a current problem, connect the response with supported contributors and signs. For a risk diagnosis, list the relevant risk factors without claiming the complication has already happened. Follow the terminology and documentation convention taught by your program or used by the facility. Rank problems by urgency, consequence and the patient’s priorities.",
      "A patient is unsteady and has received a sedating medicine. In the absence of an injury, address the risk of falling and identify support for mobility. If a fall has occurred and the patient reports severe pain, assess and escalate the possible injury according to the local pathway.",
      "Choose the diagnosis that fits the cues. Distinguish an existing functional limitation from a potential complication, since each requires a different goal and reassessment."
    ],
    "ar": [
      "ابدأ بمخاوف المريض واجمع الدلائل المرتبطة. إذا تعارضت، تحقّق من تقنية القياس وراجع الحالة الأساسية واطلب تقييمًا إضافيًا. ميّز الحالة الطبية من الاستجابة التي تعتني بها. قد يحتاج مريض منوَّم بسبب التهاب رئوي مساعدة في التخلص من الإفرازات أو يعاني ضعف تحمل النشاط بحسب النتائج.",
      "في المشكلة الحالية اربط الاستجابة بالعوامل الداعمة والعلامات. وفي تشخيص الخطر اذكر عوامل الخطر دون الادعاء بحدوث المضاعفة. اتبع المصطلحات وطريقة التوثيق المعتمدة في برنامجك أو منشأتك. رتّب المشكلات وفق الاستعجال والعواقب وأولويات المريض.",
      "مريض غير ثابت الحركة تلقى مهدئًا. عند غياب الإصابة عالج خطر السقوط وحدّد الدعم اللازم للحركة. إذا حدث سقوط وأبلغ المريض عن ألم شديد، قيّم الإصابة المحتملة وصعّد وفق المسار المحلي.",
      "اختر التشخيص المطابق للدلائل. ميّز القيد الوظيفي الحالي من المضاعفة المحتملة لأن لكل منهما هدفًا وإعادة تقييم مختلفين."
    ]
  },
  "care-planning": {
    "en": [
      "Agree on what matters to the patient, their starting ability and realistic support needs. A measurable outcome could be: by the end of the shift, the patient transfers to a chair with the documented level of assistance and without dizziness. The outcome describes an observable result. Preparing the environment and assisting with the transfer are interventions that support it.",
      "For each intervention, record the action, timing or frequency, any restrictions and the reason for doing it. Consider who will carry it out and what would trigger reassessment. At review, compare actual performance with the target and ask what hindered or helped. Update the goal or intervention, and hand over the new plan to the next clinician.",
      "A patient can sit independently but still needs help standing and declines transfer due to pain. Document what was achieved, review pain and mobility with the team and agree when to reassess. Preserve assistance and escalation instructions in the handover.",
      "State the expected behavior, support level and timeframe. Document the actual outcome and what will change if it falls short."
    ],
    "ar": [
      "اتفق على ما يهم المريض وقدرته الابتدائية ومستوى الدعم الواقعي. مثال لهدف قابل للقياس: ينتقل المريض إلى الكرسي بنهاية المناوبة بمستوى المساعدة الموثق ودون دوار. يصف الهدف نتيجة ملحوظة. أما تجهيز المكان والمساعدة على الانتقال فتدخلات تدعم الهدف.",
      "لكل تدخل سجّل الإجراء والتوقيت أو التكرار والقيود وسبب تنفيذه. فكّر بمن سينفّذه ومتى تلزم إعادة التقييم. قارن الأداء الفعلي بالهدف واسأل عمّا أعاق أو ساعد. حدّث الهدف أو التدخل وسلّم الخطة الجديدة للممارس التالي.",
      "يستطيع المريض الجلوس بمفرده لكنه يحتاج مساعدة للوقوف ورفض الانتقال بسبب الألم. وثّق ما تحقق وراجع الألم والحركة مع الفريق واتفق على إعادة التقييم. حافظ على تعليمات المساعدة والتصعيد في التسليم.",
      "اذكر السلوك المتوقع والدعم والإطار الزمني. وثّق النتيجة الفعلية وما سيتغيّر إذا لم تتحقق."
    ]
  },
  "health-history": {
    "en": [
      "Confirm identity and introduce the purpose of the interview. Arrange privacy and interpreting support as needed. Begin with an open question, then clarify onset, location, quality, severity, timing, triggers and accompanying symptoms as relevant. Check what the patient has already tried and whether the concern changes their usual activity or sleep.",
      "Review pertinent diagnoses, previous episodes, recent procedures, medicines and reported allergies. Ask about relevant social or functional factors without assuming the answers. Document direct observations separately from what the patient or caregiver reports. If the patient cannot give a full history, identify the available source and label uncertainty rather than filling gaps.",
      "During an interview about nausea, the patient suddenly reports new chest pressure and becomes sweaty. Stop the routine interview, summon appropriate help and report the symptoms and timing. Return to the remaining history when clinically safe.",
      "Open questions help uncover the patient’s concern. Focused questions establish detail, but red flags determine when the interview should pause."
    ],
    "ar": [
      "تحقّق من الهوية وعرّف بهدف المقابلة. رتّب الخصوصية والترجمة عند الحاجة. ابدأ بسؤال مفتوح ثم استوضح البداية والموضع والطبيعة والشدة والتوقيت والمحفزات والأعراض المصاحبة حسب الحاجة. اسأل عمّا جرّبه المريض وهل تغير نشاطه المعتاد أو نومه.",
      "راجع التشخيصات ذات الصلة والنوبات السابقة والإجراءات الحديثة والأدوية والحساسيات المبلغ عنها. اسأل عن العوامل الاجتماعية أو الوظيفية ذات الصلة دون افتراض الإجابة. وثّق الملاحظات المباشرة منفصلة عن رواية المريض أو مقدم الرعاية. إذا لم يستطع المريض تقديم تاريخ كامل فاذكر المصدر المتاح وما بقي غير مؤكد.",
      "خلال مقابلة عن الغثيان، أبلغ المريض فجأة عن ضغط صدري جديد وأصبح متعرقًا. أوقف المقابلة الروتينية واطلب المساعدة المناسبة وأبلغ عن الأعراض وتوقيتها. استكمل بقية التاريخ عندما تصبح الحالة آمنة.",
      "تكشف الأسئلة المفتوحة قلق المريض وتحدّد الأسئلة المركزة التفاصيل، بينما تحدد علامات الخطر متى يجب إيقاف المقابلة."
    ]
  }
};

if (typeof module !== 'undefined') module.exports = curriculum;
