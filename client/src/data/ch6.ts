import { mcqList, qaList } from "./types";

export const ch6QA = qaList(6, "short", [
  [
    "Where does the data used in Business Intelligence (BI) systems come from?",
    "بيانات BI بتنبع من مصادر داخلية وخارجية متعددة في كل أنحاء المؤسسة.",
    "BI بيدمج بيانات المعاملات وقواعد التشغيل والمستودعات والبيانات الخارجية.",
  ],
  [
    "Does a manager need deep computer science or data science skills to use BI tools?",
    "لا، المديرين يقدرون يستخدموا أدوات BI الحديثة بكفاءة بدون خبرة عميقة في نظم المعلومات أو علوم البيانات.",
    "الـ Dashboards والواجهات البصرية بتسهل على غير المتخصصين.",
  ],
  [
    "What essential organizational commitment is required for BI efforts to be successful?",
    "لازم الإدارة العليا تكون ملتزمة بقوة باتخاذ القرارات المبنية على البيانات.",
    "بدون دعم الإدارة العليا جهود BI ما بتنجحش.",
  ],
  [
    "What skills are required for a data scientist?",
    "عالم البيانات محتاج خبرة في الرياضيات والإحصاء وبرمجة الحاسوب ومعرفة بمجال الأعمال.",
    "Data scientist = Math + Statistics + Programming + Business knowledge.",
  ],
  [
    "Do creative data scientists focus primarily on inventing novel analytical formulas?",
    "لا، عالم البيانات بيركز على اكتشاف رؤى أعمال قابلة للتنفيذ من البيانات المعقدة، مش مجرد ابتكار معادلات جديدة.",
    "الهدف حل مشاكل عملية واتجاهات مفيدة.",
  ],
  [
    "What is the primary purpose of linear regression in business analytics?",
    "توقع القيمة العددية لمتغير تابع كمي بناءً على متغير مستقل كمي.",
    "Linear regression = Y = a + bX + e.",
  ],
  [
    "In the linear regression equation Y = a + bX + e, what does \"a\" represent?",
    "الـ Y-intercept (نقطة تقاطع الخط مع محور Y).",
    "a = intercept (لما X = صفر)، و b = slope (الميل).",
  ],
  [
    "If an r-squared (r²) value for a linear regression model is 0.85, what does this value signify?",
    "النموذج بيشرح 85% من التباين في المتغير التابع.",
    "r² = نسبة التباين اللي بيشرحها النموذج، فـ 0.85 يعني 85%.",
  ],
  [
    "What is drill-down analysis in business intelligence?",
    "الفحص التفاعلي لبيانات ملخصة على مستوى أعلى بمستويات تفصيل أدق تدريجياً.",
    "Drill-down = تنزل من الملخص للتفاصيل.",
  ],
  [
    "What determines the visual size of a word in a word cloud diagram?",
    "تكرار ظهور الكلمة داخل النص أو المستندات المصدرية.",
    "الكلمة الأكتر تكراراً بتظهر أكبر.",
  ],
  [
    "What does a conversion funnel visual represent in web analytics?",
    "الخطوات المتتالية اللي بيقوم بيها المستهلك من زيارة الموقع لحد إتمام الشراء.",
    "Conversion funnel بيوضح مراحل التسوق أونلاين.",
  ],
  [
    "What is Data Governance in an organization's BI strategy?",
    "مكون أساسي في إدارة البيانات بيحدد الأدوار والمسؤوليات والعمليات عشان البيانات تبقى موثوقة.",
    "Data governance بتضع سياسات الجودة والأمن والامتثال.",
  ],
  [
    "Can business analytics be used for purposes other than forecasting future results?",
    "أيوه، بيستخدم كمان في تحليل الأداء السابق وتحسين العمليات الحالية واكتشاف الشذوذ.",
    "التحليلات بتشمل Descriptive وDiagnostic وPrescriptive غير الـ Predictive.",
  ],
  [
    "How do reporting and querying tools assist business managers?",
    "بيعرضوا البيانات الخام في تقارير ورسوم بيانية وجداول ملخصة سهلة الفهم.",
    "أدوات التقارير بتحول السجلات لشكل بصري للمديرين.",
  ],
  [
    "What is the function of Scenario Manager in Microsoft Excel?",
    "تنفيذ تحليل \"ماذا لو\" (what-if) بتقييم قيم وافتراضات مدخلات مختلفة.",
    "Scenario Manager بيختبر بدائل للمدخلات ويقارن النتائج.",
  ],
]);

export const ch6MCQ = mcqList(6, [
  [
    "Which of the following is TRUE regarding data sources for Business Intelligence (BI)?",
    [
      "Data must come exclusively from a single text file",
      "BI data originates from many disparate internal and external sources",
      "BI data cannot include historical transaction data",
      "BI systems cannot accept cloud-based data",
    ],
    1,
    "BI بيعتمد على مصادر داخلية وخارجية متعددة.",
  ],
  [
    "What determines the display size of a word rendered inside a word cloud?",
    [
      "The number of vowels in the word",
      "The alphabetical order of the word",
      "The frequency of occurrence of the word in source documents",
      "The font style selected by the OS",
    ],
    2,
    "حجم الكلمة بيتحدد بتكرارها في المستندات.",
  ],
  [
    "During which step of the CRISP-DM methodology are modeling techniques applied to prepared data?",
    ["Business understanding", "Data preparation", "Modeling", "Evaluation"],
    2,
    "مرحلة Modeling في CRISP-DM هي اللي بتطبق تقنيات النمذجة.",
  ],
  [
    "Which of the following is NOT a standard capability provided by BI software tools?",
    [
      "Creating graphs of analytical results",
      "Zooming in to view various levels of detail (drill-down)",
      "Providing automated legal advice on which model best suits the data",
      "Linking disparate data sources for deeper insights",
    ],
    2,
    "أدوات BI ما بتقدمش استشارات قانونية تلقائية.",
  ],
  [
    "In the linear regression formula Y = a + bX + e, what does the letter 'a' represent?",
    ["The slope of the line", "The Y-intercept of the regression line", "The total error margin", "The sample size"],
    1,
    "a = نقطة تقاطع الخط مع محور Y.",
  ],
  [
    "An r-squared (r²) value of 0.85 in a linear regression model indicates that the model accounts for what percentage of variation in the dependent variable?",
    ["15%", "50%", "85%", "100%"],
    2,
    "r² = 0.85 يعني النموذج بيشرح 85% من التباين.",
  ],
  [
    "For an organization to achieve real strategic value from its BI initiatives, what is required from leadership?",
    [
      "Top management commitment to data-driven decision making",
      "Complete elimination of all database administrators",
      "Exclusive reliance on basic spreadsheets",
      "Outsourcing all IT operations overseas",
    ],
    0,
    "لازم الإدارة العليا تلتزم بقرارات مبنية على البيانات.",
  ],
  [
    "Data Governance is best defined as:",
    [
      "The physical repair of server hard drives",
      "Defining roles, responsibilities, and processes to ensure data can be trusted",
      "Writing HTML web code for corporate sites",
      "Purchasing off-the-shelf software applications",
    ],
    1,
    "Data governance = أدوار ومسؤوليات وعمليات لضمان موثوقية البيانات.",
  ],
  [
    "The interactive examination of high-level summary data in increasing detail is known as:",
    ["Data entry", "Drill-down analysis", "Linear regression", "Batch accumulation"],
    1,
    "Drill-down analysis = الانتقال من الملخص للتفاصيل.",
  ],
  [
    "A visual diagram summarizing the sequence of steps a consumer takes from web visit to final checkout is a:",
    ["Word cloud", "Conversion funnel", "Scatter diagram", "Network topology"],
    1,
    "Conversion funnel = رحلة المستهلك لحد الشراء.",
  ],
  [
    "Can insurance companies utilize business intelligence software to detect fraudulent claims?",
    ["True", "False"],
    0,
    "صح: شركات التأمين بتستخدم BI لاكتشاف المطالبات المزيفة.",
  ],
  [
    "Which feature in Microsoft Excel is specifically designed to run \"what-if\" scenario analyses?",
    ["AutoSum", "Scenario Manager", "Spell Check", "Font Picker"],
    1,
    "Scenario Manager هو أداة تحليل \"ماذا لو\".",
  ],
  [
    "Is the primary objective of a vehicle routing optimization system to maximize the number of drivers assigned?",
    ["True", "False"],
    1,
    "خطأ: الهدف تقليل المسافة والوقت والتكلفة، مش زيادة عدد السائقين.",
  ],
  [
    "If a professional has strong math and statistics skills, what additional skill is necessary to work as a data scientist?",
    ["Graphic design", "Computer programming", "Manual bookkeeping", "Hardware repair"],
    1,
    "عالم البيانات محتاج برمجة بجانب الرياضيات والإحصاء.",
  ],
  [
    "Software platforms such as Power BI and Tableau fall under which category of BI tools?",
    ["Data visualization tools", "Batch transaction processors", "Physical storage media", "Operating system kernels"],
    0,
    "Power BI وTableau أدوات لعرض البيانات بصرياً (dashboards).",
  ],
]);
