import { mcqList, qaList } from "./types";

export const ch5QA = qaList(5, "short", [
  [
    "What is a Transaction Processing System (TPS)?",
    "نظام يلتقط ويعالج البيانات التفصيلية اللازمة لتحديث سجلات المنظمة عن العمليات الأساسية، مثل إدخال الطلبات والمخزون والرواتب والمحاسبة.",
    "الـ TPS بيعالج المعاملات اليومية المتكررة.",
  ],
  [
    "What is the primary operational difference between batch processing and Online Transaction Processing (OLTP)?",
    "التحديث الفوري للبيانات؛ فالمعالجة الدفعية تجمع السجلات مع الوقت، بينما تعالج OLTP كل معاملة فوراً.",
    "OLTP بيحدث فوراً، Batch بيجمع ويشتغل بعدين.",
  ],
  [
    "What is market segmentation in e-commerce?",
    "تقسيم مجموعة العملاء المحتملين إلى مجموعات فرعية متمايزة بناءً على الخصائص الديموغرافية.",
    "الـ Market segmentation بيقسم العملاء حسب الخصائص الديموغرافية.",
  ],
  [
    "What is Enterprise 2.0?",
    "تطبيق تقنيات Web 2.0 وأدوات الشبكات الاجتماعية داخل سياق المؤسسة.",
    "Enterprise 2.0 = أدوات ويب تعاونية جوه الشركة.",
  ],
  [
    "What is the primary function of an accounting system within an organization's TPS?",
    "تتبع تدفق البيانات المتعلقة بكل التدفقات النقدية التي تؤثر في المنظمة.",
    "نظام المحاسبة بيتابع الحسابات الدائنة والمدينة ودفتر الأستاذ العام.",
  ],
  [
    "Which TPS subsystem is often referred to as the lifeblood of an organization?",
    "نظام معالجة الطلبات (Order processing system).",
    "Order processing هو شريان حياة المنظمة لأنه بيبدأ البيع والتنفيذ.",
  ],
  [
    "What is disintermediation in e-commerce?",
    "إزالة الطبقات التنظيمية الوسيطة في سلسلة التوريد بين المنتجين والمستهلكين.",
    "Disintermediation = شيل تجار الجملة والوسطاء للوصول مباشرة للعميل.",
  ],
  [
    "What is the core feature of an Enterprise Resource Planning (ERP) system's data structure?",
    "قاعدة بيانات مركزية للبيانات التشغيلية والتخطيطية يشترك فيها كل وظائف الأعمال.",
    "ERP = قاعدة بيانات واحدة مشتركة بين كل الأقسام بدل الـ silos.",
  ],
  [
    "What are \"best practices\" in the context of ERP systems?",
    "أكثر الطرق كفاءة وفاعلية لإنجاز عملية أعمال محددة، والمضمنة داخل برمجيات ERP.",
    "Best practices = إجراءات مثلى مبنية في نظام الـ ERP.",
  ],
  [
    "Which market segment do Tier II ERP vendors primarily target?",
    "الشركات متوسطة الحجم التي تتراوح إيراداتها السنوية بين 50 مليون و مليار دولار.",
    "Tier II بيستهدف الشركات المتوسطة (50 مليون – مليار دولار).",
  ],
  [
    "What is the purpose of Customer Relationship Management (CRM) software?",
    "أتمتة ودمج جميع جوانب تفاعل العملاء، والمبيعات، والتسويق، وخدمة العملاء.",
    "CRM = إدارة علاقات العملاء وخدمتهم.",
  ],
  [
    "Does Product Lifecycle Management (PLM) software typically include CRM software?",
    "لا، برمجيات PLM لا تتضمن عادةً برمجيات CRM.",
    "PLM للمنتج (التصميم والهندسة والتصنيع)، CRM للعملاء.",
  ],
  [
    "What is data capture in the transaction processing cycle?",
    "تسجيل البيانات المصدرية بدقة في شكل رقمي بأقل جهد يدوي حتى يمكن إدخالها مباشرة في الحاسوب.",
    "Data capture بأقل جهد يدوي بيقلل الأخطاء.",
  ],
  [
    "Why do organizations frequently need to customize vendor ERP software?",
    "لدمج برمجيات ERP مع الأنظمة القديمة (legacy) والعمليات الفريدة للأعمال.",
    "التخصيص بيوصّل بين وحدات النظام الجاهزة وإجراءات الشركة.",
  ],
  [
    "Are consortium-operated B2B exchanges open to any buyer and seller in a market?",
    "لا، التبادلات المدارة بواسطة تحالفات مقصورة على أعضاء صناعة بعينهم.",
    "Consortium exchanges خاصة بالمشاركين في الصناعة.",
  ],
]);

export const ch5MCQ = mcqList(5, [
  [
    "Market segmentation divides a pool of potential customers into subgroups based on what characteristic?",
    ["Operating system preference", "Demographic characteristics", "Network bandwidth", "Data warehouse size"],
    1,
    "التقسيم بيتم حسب الخصائص الديموغرافية.",
  ],
  [
    "Which transaction processing method accumulates transactions over time to process them in a single group?",
    ["Online Transaction Processing (OLTP)", "Batch processing", "Grid processing", "Real-time processing"],
    1,
    "Batch processing بيجمع المعاملات ويعالجها مرة واحدة.",
  ],
  [
    "In a TPS, which subsystem tracks the flow of data related to all cash flows affecting an organization?",
    ["Order processing system", "Accounting system", "Product lifecycle system", "Social networking system"],
    1,
    "نظام المحاسبة بيتابع التدفقات النقدية.",
  ],
  [
    "Which transaction processing subsystem is referred to as the lifeblood of an organization?",
    ["Order processing system", "Human resources system", "Data governance system", "Middleware system"],
    0,
    "Order processing = شريان حياة المنظمة.",
  ],
  [
    "Tier II ERP software vendors primarily target companies in which revenue range?",
    ["Over $1 billion", "Under $50 million", "$50 million to $1 billion", "Less than $1 million"],
    2,
    "Tier II للشركات المتوسطة من 50 مليون لمليار دولار.",
  ],
  [
    "In the context of ERP systems, what are the most efficient and effective ways to complete a business process called?",
    ["Current approaches", "Streamlined processes", "Best practices", "Process improvements"],
    2,
    "Best practices مبنية جوه الـ ERP packages.",
  ],
  [
    "Payroll processing and utility billing are typically handled using which processing method?",
    ["Grid processing", "Online transaction processing (OLTP)", "Online analytical processing (OLAP)", "Batch processing"],
    3,
    "الرواتب والفواتير الدورية بتتعالج على دفعات في أوقات قليلة الضغط.",
  ],
  [
    "A key feature of an enterprise resource planning (ERP) system is that it:",
    [
      "Isolates business functions from sharing data",
      "Employs a central database shared by all business functions",
      "Operates without a database management system",
      "Excludes accounting and financial data",
    ],
    1,
    "ERP بيستخدم قاعدة بيانات مركزية مشتركة.",
  ],
  [
    "What is the primary difference between batch processing and OLTP?",
    ["The type of computer processor used", "The timely update of data", "The number of system administrators", "The programming language used"],
    1,
    "الفرق الأساسي: تحديث البيانات فوراً (OLTP) مقابل التأخير (Batch).",
  ],
  [
    "Conversion to an e-commerce or m-commerce system helps organizations improve which operational area?",
    ["CPU clock speed", "Accuracy of order processing and fulfillment", "Network cable thickness", "Physical store rent"],
    1,
    "الأنظمة الرقمية بتقلل الأخطاء في الطلبات وتنفيذها.",
  ],
  [
    "When an event occurs in an OLTP system, when is the database updated?",
    ["Overnight at the end of the month", "Immediately upon transaction execution", "Only after manual audit approval", "Weekly during maintenance windows"],
    1,
    "OLTP بيحدث فوراً لحظة تنفيذ المعاملة.",
  ],
  [
    "Which business subsystem handles purchasing, purchase order processing, receiving, and accounts payable?",
    ["Order entry system", "Purchasing system", "Customer relationship management system", "Executive support system"],
    1,
    "نظام المشتريات بيتعامل مع أوامر الشراء والاستلام والحسابات الدائنة.",
  ],
  [
    "In business terminology, what does the acronym SME stand for?",
    ["Systems Management Engineer", "Small and Medium-sized Enterprises", "Strategic Marketing Executive", "Software Maintenance Environment"],
    1,
    "اختصار SME يعني المؤسسات الصغيرة والمتوسطة (Small and Medium-sized Enterprises).",
  ],
  [
    "Which enterprise software system manages data across product inception, design, engineering, and manufacture?",
    ["Product Lifecycle Management (PLM)", "Customer Relationship Management (CRM)", "Online Transaction Processing (OLTP)", "Transaction Processing System (TPS)"],
    0,
    "PLM بيدير دورة حياة المنتج من التصميم للتصنيع.",
  ],
  [
    "Are consortium-operated e-commerce exchanges open to any buyer and seller in a market?",
    ["True", "False"],
    1,
    "خطأ: التبادلات دي مقصورة على أعضاء الصناعة.",
  ],
]);
