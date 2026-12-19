import { mcqList, qaList } from "./types";

export const ch1QA = qaList(1, "short", [
  [
    "How do data and information differ?",
    "البيانات حقائق خام، أما المعلومات فهي بيانات عولجت ونُظمت لتصبح ذات معنى وفائدة.",
    "البيانات (Data) مجرد حقائق بلا سياق مثل رقم الموظف أو عدد ساعات العمل. لما تتحول لسياق ومعهنى تبقى معلومات (Information) تفيد في القرار.",
  ],
  [
    "How does information differ from knowledge?",
    "المعلومات بيانات ذات معنى، أما المعرفة فهي توظيف المعلومات وتطبيقها، مثل استخدامها لاتخاذ قرار أو إجراء.",
    "المعرفة (Knowledge) هي الوعي بالمعلومات وفهم طريقة استخدامها؛ يعني مرحلة أعلى من المعلومات: تعرف المعلومة وتعرف تعمل بيها إيه.",
  ],
  [
    "Briefly identify six characteristics of data quality.",
    "الدقة تعني مطابقة البيانات للواقع. الاكتمال يعني توافر جميع البيانات المطلوبة. التوقيت المناسب يعني توافر البيانات عند الحاجة. الاتساق يعني خلو البيانات من التناقض. الملاءمة تعني ارتباطها بالغرض. الشفافية تعني وضوح مصدر البيانات وطريقة جمعها ومعالجتها.",
    "دي أشهر صفات جودة البيانات: Accuracy، Completeness، Timeliness، Consistency، Relevance، Transparency، وهي من أكتر الحاجات اللي بتتكرر في الامتحانات.",
  ],
  [
    "What is an information system, and what role does feedback play in it?",
    "نظام المعلومات مجموعة مكونات متكاملة تعالج البيانات لإنتاج المعلومات. وتساعد التغذية الراجعة على تقييم الأداء وتحسين النظام من خلال إظهار نتائجه.",
    "التغذية الراجعة (Feedback) بتقارن المخرجات بالأهداف وبترجع تصحح المدخلات أو المعالجة، فبتحافظ على أداء النظام.",
  ],
  [
    "Name the six basic components of a computerized information system.",
    "الأجهزة (Hardware)، والبرمجيات (Software)، والبيانات (Data)، والشبكات (Networks)، والأفراد (People)، والعمليات (Processes). تتكامل هذه المكونات لتشغيل النظام ومعالجة البيانات.",
    "سؤال متكرر جداً: Hardware, Software, Data, Networks, People, Procedures.",
  ],
  [
    "What is an organization's technology infrastructure?",
    "هي الأجهزة والبرمجيات والشبكات والأدوات التي تدعم إدارة البيانات وتشغيل نظم المعلومات.",
    "البنية التحتية لتقنية المعلومات (IT infrastructure) بتشمل كل الموارد اللي محتاجها النظام: أجهزة وبرمجيات وشبكات وقواعد بيانات.",
  ],
  [
    "Name and briefly explain the three types of information systems classified by scope.",
    "نظم المؤسسة (Enterprise IS) تدعم المنظمة ككل. نظم المجموعة (Group IS) تدعم فريقاً أو مجموعة عمل. النظم الشخصية (Personal IS) تدعم عمل الفرد.",
    "دي مجالات التأثير (Spheres of influence): Personal ثم Workgroup ثم Enterprise.",
  ],
  [
    "What five organizational complements help an information system succeed?",
    "الموظفون المدربون جيداً، والإدارة الداعمة، والسياسات الفعالة، والتقنية المناسبة، والثقافة التعاونية.",
    "انتبه: شراء أحدث تكنولوجيا مش من المكملات التنظيمية. المكملات بشرية وهيكلية وإجرائية مثل تدريب العمال وتحسين العمل الجماعي.",
  ],
  [
    "How do a value chain and a supply chain differ?",
    "تركز سلسلة القيمة على الأنشطة التي تضيف قيمة إلى المنتج أو الخدمة. أما سلسلة التوريد فتركز على تدفق المواد والمنتجات والمعلومات من الموردين إلى العملاء.",
    "Value chain = الأنشطة اللي بتضيف قيمة. Supply chain = تدفق المواد والمعلومات من المورد لحد العميل.",
  ],
  [
    "What activities make up supply chain management?",
    "التخطيط (Plan)، والتوريد (Source)، والتصنيع (Make)، والتسليم (Deliver)، والإرجاع (Return). تدير هذه الأنشطة تدفق السلع من المصدر إلى العميل وما بعد البيع.",
    "احفظ التسلسل: Plan ← Source ← Make ← Deliver ← Return.",
  ],
  [
    "What are common characteristics of a virtual team?",
    "يعمل أعضاء الفريق الافتراضي عن بُعد، وقد تكون خلفياتهم متنوعة، ويتمتعون بالمرونة. ويعتمدون على وسائل التواصل والتنسيق الرقمية بدلاً من الوجود في مكان واحد.",
    "أكبر تحدي للفرق الافتراضية إن الشغل بيبقى مالهوش حدود واضحة فالأعضاء بيحسوا إن يومهم شغل طول الوقت.",
  ],
  [
    "How do sustaining innovation and disruptive innovation differ?",
    "يحسّن الابتكار المستدام (Sustaining innovation) المنتجات أو الخدمات القائمة. أما الابتكار المزعزع (Disruptive innovation) فيُحدث تغييراً كبيراً في السوق أو في قواعد المنافسة.",
    "Sustaining = تحسين منتج موجود. Disruptive = منتج أبسط وأقل أداء في الأول، وبعدين يزاح المنتجات القديمة من السوق.",
  ],
  [
    "What is business process reengineering?",
    "إعادة هندسة عمليات الأعمال هي إعادة تصميم جذرية للعمليات بهدف تحقيق تحسن كبير في الأداء.",
    "BPR = تغيير جذري (Radical redesign) للعمليات والهياكل ونظم المعلومات عشان نتائج كبيرة جداً.",
  ],
  [
    "What is continuous improvement?",
    "هو السعي المتواصل إلى تحسين العمليات والأداء تدريجياً.",
    "Continuous improvement عكس BPR: تحسين تدريجي مستمر وليس تغيير جذري.",
  ],
  [
    "What does the “soft side” of implementing change refer to?",
    "يشير الجانب اللين إلى الجوانب البشرية والثقافية للتغيير، ومنها مواقف الموظفين وسلوكهم وقيمهم. يعتمد نجاح التغيير على تقبّل الأفراد له، لا على التقنية والإجراءات وحدها.",
    "Soft side = الناس والثقافة والمشاعر ومقاومة التغيير، مش الأكواد والأجهزة.",
  ],
  [
    "Draw and briefly explain Leavitt’s Diamond.",
    "تتكون ماسة ليفيت من أربعة عناصر مترابطة: الأشخاص (People)، والتكنولوجيا (Technology)، والهيكل التنظيمي (Structure)، والمهام (Tasks). يؤثر التغيير في أي عنصر منها في العناصر الأخرى.",
    "People + Tasks + Technology + Structure. أي تغيير في عنصر بيأثر على الباقي، وأحدث تكنولوجيا لوحدها مش عنصر.",
  ],
  [
    "What is the role of a chief information officer (CIO) in an organization?",
    "يضع المدير التنفيذي للمعلومات (CIO) استراتيجية تقنية المعلومات، ويدير مواردها وعملياتها، ويساعد على ضمان استخدامها بفاعلية في المنظمة.",
    "CIO بيدير قسم IT كله وبيربط استراتيجية IT بأهداف الشركة.",
  ],
  [
    "What is shadow IT?",
    "تقنية المعلومات الظلية (Shadow IT) هي استخدام الموظفين أو الإدارات لتقنيات أو خدمات تقنية معلومات دون اعتماد رسمي أو إشراف من قسم تقنية المعلومات. وقد يؤدي ذلك إلى مخاطر أمنية أو تتعلق بالخصوصية والتكامل.",
    "Shadow IT = أدوات IT بتستخدم من غير موافقة أو علم قسم IT، وبتفتح مخاطر أمنية.",
  ],
  [
    "Which three functions are commonly used to organize information systems work?",
    "الدعم (Support)، والتطوير (Development)، والعمليات (Operations).",
    "وظائف إدارة نظم المعلومات: Support + Development + Operations.",
  ],
  [
    "What is professional certification?",
    "الشهادة المهنية هي تقييم للمهارات والمعرفة. ويُثبت اجتيازها قدرة الفرد على أداء مهام أو وظائف محددة.",
    "Certification = اختبار للمهارات يثبت إن الشخص قادر ينفذ شغل معين.",
  ],
]);

export const ch1MCQ = mcqList(1, [
  [
    "What type of innovation results in enhancements to existing products, services, and ways of operating?",
    ["Disruptive innovation", "Sustaining innovation", "Radical innovation", "Breakthrough innovation"],
    1,
    "الابتكار المستدام بيحسن منتجات وخدمات موجودة بالفعل.",
  ],
  [
    "Which of the following represents the correct sequence of the three stages in Lewin's Change Model?",
    ["Moving, Unfreezing, Refreezing", "Unfreezing, Moving, Refreezing", "Refreezing, Moving, Unfreezing", "Unfreezing, Refreezing, Moving"],
    1,
    "مراحل لوين: Unfreezing ثم Moving ثم Refreezing.",
  ],
  [
    "Which change model is specifically designed to identify and address negative feelings and restraining forces that hinder system acceptance?",
    ["Leavitt's Diamond", "Diffusion of Innovation Theory", "Lewin's Force Field Analysis", "Business Process Reengineering"],
    2,
    "تحليل القوى عند لوين بيوازن القوى الدافعة بالتغيير مع القوى المعيقة (المقاومة) له.",
  ],
  [
    "Which of the following is NOT one of the four main interconnected components of Leavitt's Diamond?",
    ["People", "Tasks", "Structure", "The latest technology"],
    3,
    "ماسة ليفيت: People وTasks وTechnology وStructure؛ مش \"أحدث تكنولوجيا\".",
  ],
  [
    "Which of the following is NOT considered a key organizational complement for successful information system implementation?",
    ["Well-trained workers", "Better teamwork", "Purchasing the latest technology", "New decision rights"],
    2,
    "المكملات التنظيمية تغييرات بشرية وإجرائية، مش شراء أحدث الأجهزة.",
  ],
  [
    "Raw facts such as an employee number or total hours worked in a week are called:",
    ["Information", "Data", "Knowledge", "Insights"],
    1,
    "البيانات حقائق خام لسه ما اتعالجتش.",
  ],
  [
    "What component of a computer-based information system provides a corrective reaction to monitor and control system performance?",
    ["Input mechanism", "Processing unit", "Feedback mechanism", "Output report"],
    2,
    "آلية التغذية الراجعة بتقارن المخرجات بالأهداف وبتعمل تصحيح.",
  ],
  [
    "An information system that supports two or more people who work together to achieve a common goal operates in which sphere of influence?",
    ["Personal", "Workgroup", "Enterprise", "Global"],
    1,
    "الشغل المشترك بين أكتر من شخص = Workgroup IS.",
  ],
  [
    "The typical information systems organization in an enterprise is divided into three primary functions: support, development, and:",
    ["Operations", "Data entry", "Marketing", "Security"],
    0,
    "الوظائف التلاتة: Support وDevelopment وOperations.",
  ],
  [
    "What is the term used to describe information technology solutions deployed by business departments without the approval or knowledge of the IS department?",
    ["Cloud IT", "Shadow IT", "Enterprise IT", "Virtual IT"],
    1,
    "Shadow IT: أدوات IT بتستخدم من غير إشراف قسم IT.",
  ],
  [
    "Information that can be trusted and relied upon because it is error-free possesses which quality characteristic?",
    ["Complete", "Timely", "Accurate", "Accessible"],
    2,
    "المعلومة الخالية من الأخطاء = Accurate.",
  ],
  [
    "Which of the following primary value chain activities involves transforming raw materials into finished products in a manufacturing firm?",
    ["Inbound logistics", "Operations", "Outbound logistics", "Service"],
    1,
    "Operations في سلسلة القيمة هي مرحلة التصنيع.",
  ],
  [
    "Organizations are described as open systems because they:",
    [
      "Operate without internal procedures",
      "Affect and are affected by their external environment",
      "Share all proprietary code with competitors",
      "Rely exclusively on open-source software",
    ],
    1,
    "النظام المفتوح بيتأثر بالبيئة الخارجية وبيأثر فيها.",
  ],
  [
    "What type of innovation initially provides lower performance than accepted market standards but eventually displaces established products?",
    ["Sustaining innovation", "Incremental innovation", "Disruptive innovation", "Continuous innovation"],
    2,
    "الابتكار المزعزع بيبدأ بأداء أقل وبعدين يزاح المنتجات القديمة.",
  ],
  [
    "Which of the following is a major operational challenge associated with managing virtual teams?",
    [
      "Reduced access to global talent",
      "Members feeling their work day never ends",
      "Inability to staff people with diverse backgrounds",
      "High physical office rental costs",
    ],
    1,
    "الفرق الافتراضية بتعاني من إن الشغل مالهوش حدود واضحة.",
  ],
  [
    "Radical redesign of business processes, organizational structures, and information systems to achieve dramatic performance improvements is known as:",
    ["Continuous improvement", "Business process reengineering (BPR)", "Quality assurance", "Downsizing"],
    1,
    "BPR = إعادة تصميم جذرية لتحقيق تحسن كبير.",
  ],
  [
    "What executive role is responsible for aligning IS strategy with overall corporate goals and managing the entire IT organization?",
    ["Database Administrator (DBA)", "Chief Information Officer (CIO)", "Software Engineer", "System Operator"],
    1,
    "الـ CIO بيحدد استراتيجية IT ويشغّل قسم IT كله.",
  ],
  [
    "When implementing new systems, the \"soft side of change\" specifically focuses on managing:",
    ["Software code updates", "Hardware server replacement", "People, culture, and emotional reactions", "Network bandwidth upgrades"],
    2,
    "الجانب اللين = الناس والثقافة والمشاعر.",
  ],
  [
    "Knowledge is best defined as:",
    [
      "Raw unformatted symbols",
      "Summarized statistical reports",
      "The awareness and understanding of a set of information and how it can be applied",
      "A collection of database tables",
    ],
    2,
    "المعرفة = فهم المعلومات وكيفية تطبيقها.",
  ],
  [
    "Which of the following includes hardware, software, databases, networks, people, and procedures used to collect and store enterprise data?",
    ["Information technology infrastructure", "Social network", "Data lake", "Operating system kernel"],
    0,
    "البنية التحتية لتقنية المعلومات بتشمل كل الموارد دي.",
  ],
]);
