import { mcqList, qaList } from "./types";

export const ch2QA = qaList(2, "short", [
  [
    "Name four basic components found in every computer.",
    "وحدة المعالجة المركزية (CPU)، والذاكرة (Memory)، والتخزين (Storage)، وأجهزة الإدخال والإخراج (Input/Output devices).",
    "أي حاسوب لازم يكون فيه CPU + Memory + Storage + Input/Output.",
  ],
  [
    "How does clock speed affect a computer’s instruction processing?",
    "تعني سرعة الساعة الأعلى زيادة عدد دورات المعالجة في الثانية، ما قد يسمح بتنفيذ تعليمات أكثر خلال الفترة الزمنية نفسها.",
    "Clock speed = عدد النبضات (الدورات) الإلكترونية اللي المعالج بيعملها في الثانية، وبتتقاس بالـ GHz (مليار دورة/ثانية).",
  ],
  [
    "What is a multicore processor?",
    "هو معالج يحتوي على نواتين أو أكثر على الشريحة نفسها. وتتيح الأنوية المتعددة تنفيذ المهام، أو أجزاء منها، بالتوازي.",
    "الـ Multicore = أكتر من نواة على نفس الشريحة، وده بيسمح بالتنفيذ المتوازي.",
  ],
  [
    "How does main memory differ from secondary storage?",
    "الذاكرة الرئيسية، مثل RAM، سريعة ومؤقتة. أما التخزين الثانوي، مثل القرص الصلب، فأبطأ ويحتفظ بالبيانات عادةً بعد إيقاف الحاسوب. تحتفظ الذاكرة الرئيسية بالبيانات والبرامج قيد الاستخدام، بينما يُستخدم التخزين الثانوي للاحتفاظ بها مدة أطول.",
    "Main memory = سريعة وvolatile. Secondary storage = أبطأ بس permanent.",
  ],
  [
    "What basic feature distinguishes RAM from ROM?",
    "يمكن القراءة من ذاكرة RAM والكتابة إليها، وهي متطايرة. أما ROM فتحتفظ بمحتواها دون طاقة، وتكون إمكانية تعديلها محدودة عادةً.",
    "RAM: قراءة وكتابة وبتضيع بالكهربا. ROM: بتفضل محتواها حتى لو الكهربا قطعت.",
  ],
  [
    "What is a solid-state storage device?",
    "هو جهاز تخزين يستخدم ذاكرة فلاش ولا يحتوي على أجزاء ميكانيكية متحركة. ومن أمثلته SSD.",
    "SSD فلاش بدون أجزاء متحركة، فبيبقى أسرع وأقل استهلاكاً للطاقة.",
  ],
  [
    "What does scalability mean in computing?",
    "قابلية التوسع هي قدرة النظام على التعامل مع زيادة عبء العمل أو عدد المستخدمين، وغالباً ما تتحقق بإضافة موارد.",
    "Scalability = تقدر تزود قدرة النظام لما المستخدمين أو الشغل يزيدوا.",
  ],
  [
    "What is a virtual machine?",
    "الآلة الافتراضية بيئة برمجية تحاكي حاسوباً فعلياً، ويمكنها تشغيل نظام تشغيل أو تطبيقات كما لو كانت جهازاً مستقلاً.",
    "VM بيئة برمجية بتحاكي حاسوب كامل بنظام تشغيل خاص بيها.",
  ],
  [
    "Name and briefly describe common categories of single-user mobile computers.",
    "الحواسيب المحمولة (Laptops) مناسبة للأعمال العامة. الأجهزة اللوحية (Tablets) تعتمد على شاشات اللمس. الهواتف الذكية (Smartphones) تجمع بين الاتصالات والحوسبة المتنقلة.",
    "Laptops / Tablets / Smartphones هي أشهر أجهزة المستخدم الواحد المتنقلة.",
  ],
  [
    "What is green computing, and what are its main goals?",
    "الحوسبة الخضراء هي تصميم الحواسيب والتقنيات المرتبطة بها واستخدامها بمسؤولية بيئية. ومن أهدافها خفض استهلاك الطاقة والنفايات الإلكترونية والأثر البيئي.",
    "Green computing = تقليل الطاقة والنفايات الإلكترونية في كل مراحل الجهاز.",
  ],
  [
    "How does EPEAT rate computers?",
    "تقيّم أداة EPEAT الحواسيب وفق معايير بيئية، مثل كفاءة الطاقة والمواد المستخدمة وإمكانية إعادة التدوير، ثم تصنفها بحسب مدى استيفائها لهذه المعايير.",
    "EPEAT نظام تصنيف بيئي للأجهزة على حسب كفاءة الطاقة والمواد وإعادة التدوير.",
  ],
  [
    "What three spheres of influence are used to describe the scope of software problems and opportunities?",
    "المجال الشخصي (Personal) يعالج احتياجات الفرد. مجال فريق العمل (Workgroup) يعالج احتياجات مجموعة متعاونة. المجال المؤسسي (Enterprise) يعالج احتياجات المنظمة ككل.",
    "نفس مجالات التأثير اللي في الفصل الأول: Personal وWorkgroup وEnterprise.",
  ],
  [
    "What is the role of an operating system, and what are some of its tasks?",
    "يدير نظام التشغيل موارد الحاسوب ويوفر واجهة بين المستخدم والعتاد والبرامج. ومن مهامه إدارة المعالج والذاكرة والملفات وأجهزة الإدخال والإخراج وتشغيل التطبيقات.",
    "OS = وسيط بين المستخدم والهاردوير، وبيدير الذاكرة والمعالج والملفات.",
  ],
  [
    "What is an application programming interface (API), and what is it used for?",
    "واجهة برمجة التطبيقات (API) مجموعة قواعد وأدوات تسمح للبرامج بطلب خدمات أو بيانات من برامج أو أنظمة أخرى. وهي تسهّل تكامل التطبيقات وتبادل الوظائف والبيانات.",
    "API بتخلي المبرمج يستخدم خدمات الـ OS أو أنظمة تانية من غير ما يفهم كودها الداخلي.",
  ],
  [
    "What is the kernel of an operating system?",
    "النواة (Kernel) هي الجزء الأساسي من نظام التشغيل. تدير موارد النظام وتتواصل مباشرةً مع العتاد.",
    "الـ Kernel هو القلب اللي بيدير الذاكرة والأجهزة.",
  ],
  [
    "Name and briefly explain five basic approaches to managing tasks in operating systems.",
    "المعالجة الدفعية (Batch processing) تنفذ المهام على دفعات. تعدد المهام (Multitasking) يبدّل بين مهام متعددة. تعدد الخيوط (Multithreading) يشغّل خيوطاً متعددة ضمن عملية واحدة. المعالجة المتعددة (Multiprocessing) تستخدم أكثر من معالج أو نواة. تقاسم الوقت (Time-sharing) يوزع وقت المعالج بين المهام أو المستخدمين.",
    "الخمس طرق: Batch, Multitasking, Multithreading, Multiprocessing, Time-sharing.",
  ],
  [
    "What is dual booting, and what is one benefit?",
    "الإقلاع المزدوج هو إعداد حاسوب يحتوي على نظامي تشغيل مثبتين، ويختار المستخدم أحدهما عند بدء التشغيل. يتيح ذلك اختيار النظام المناسب للمهمة، لكنه لا يشغّل النظامين في الوقت نفسه.",
    "Dual boot = نظامين متثبتين تختار بينهم وقت الإقلاع، بس مش بيشتغلوا مع بعض.",
  ],
  [
    "What is an embedded system? Give three examples.",
    "النظام المضمن حاسوب مخصص لأداء وظيفة محددة داخل جهاز أكبر. من أمثلته نظام التحكم في الغسالة، والنظام الإلكتروني للسيارة، والآلة الحاسبة.",
    "Embedded system = برنامج مدمج جوه جهاز مش حاسوب، زي الفرامل ABS في العربية أو الغسالة.",
  ],
  [
    "How does proprietary software differ from off-the-shelf software?",
    "البرمجيات المملوكة (Proprietary software) تتبع جهة تقيّد استخدامها أو تعديلها، وغالباً لا تتيح شيفرتها المصدرية. أما البرمجيات الجاهزة (Off-the-shelf software) فهي معدة مسبقاً ومتاحة للشراء أو الاستخدام. وقد يكون البرنامج مملوكاً وجاهزاً في الوقت نفسه.",
    "Proprietary = مكتوب خصيصاً للشركة ومملوك ليها (ميزة تنافسية). Off-the-shelf = جاهز وغالباً أرخص بس ممكن ما يناسبش العمليات بالظبط.",
  ],
  [
    "What is middleware?",
    "البرمجيات الوسيطة (Middleware) تربط التطبيقات أو الأنظمة وتساعدها على التواصل وتبادل البيانات.",
    "Middleware = طبقة برمجيات بتوصل أنظمة مختلفة ببعض.",
  ],
  [
    "What is software as a service (SaaS)?",
    "البرمجيات كخدمة (SaaS) نموذج تُقدّم فيه البرمجيات عبر الإنترنت. ويستخدمها العملاء عادةً باشتراك بدلاً من تثبيتها وإدارتها محلياً.",
    "SaaS = برنامج باشتراك على الإنترنت من غير تثبيت. IaaS = بنية تحتية، PaaS = منصة للتطوير.",
  ],
  [
    "What are some advantages and disadvantages of open-source software?",
    "من مزايا البرمجيات مفتوحة المصدر انخفاض التكلفة والمرونة وإمكانية فحص الشيفرة. ومن عيوبها احتمال محدودية الدعم الرسمي، والحاجة إلى خبرة فنية، وتفاوت الجودة أو التوافق.",
    "Open-source: رخيص ومرن والكود متاح، بس الدعم ممكن يكون محدود ومحتاج خبرة.",
  ],
  [
    "What are some benefits and drawbacks of frequent software upgrades?",
    "قد تضيف الترقيات ميزات جديدة وإصلاحات أمنية وتحسينات للأداء. لكنها قد تزيد التكلفة، أو تسبب مشكلات توافق أو أعطالاً، وتتطلب وقتاً للتثبيت والتدريب.",
    "الترقيات: مميزات جديدة وإصلاحات، بس تكلفة ومشاكل توافق ووقت تدريب.",
  ],
]);

export const ch2MCQ = mcqList(2, [
  [
    "CPU clock speed is defined as the:",
    [
      "Number of instructions processed per minute",
      "Number of electronic pulses created at a predetermined rate",
      "Total capacity of secondary storage",
      "Time required to reboot the operating system",
    ],
    1,
    "Clock speed = عدد النبضات الإلكترونية بمعدل ثابت.",
  ],
  [
    "CPU clock speed is typically measured in billions of cycles per second, also known as:",
    ["Megahertz (MHz)", "Gigahertz (GHz)", "Terabytes (TB)", "MIPS"],
    1,
    "الجيجاهيرتز = مليار دورة في الثانية.",
  ],
  [
    "A low-cost, centrally managed computer with no internal attached storage drives is called a:",
    ["Workstation", "Thin client", "Mainframe", "Supercomputer"],
    1,
    "Thin client بيعتمد على السيرفر في التخزين والمعالجة.",
  ],
  [
    "Which class of computers represents the most powerful machines with the fastest processing speeds for complex scientific calculations?",
    ["Mainframes", "Thin clients", "Supercomputers", "Nettop computers"],
    2,
    "الـ Supercomputers هي الأقوى للحسابات العلمية المعقدة.",
  ],
  [
    "The ability to increase the processing capability of a computer system to handle more users, data, or transactions is called:",
    ["Virtualization", "Scalability", "Multitasking", "Interoperability"],
    1,
    "Scalability = القدرة على التوسع مع زيادة الشغل.",
  ],
  [
    "The core part of an operating system that controls its most critical processes and manages memory and hardware devices is the:",
    ["User interface", "API", "Kernel", "Device driver"],
    2,
    "الـ Kernel هو الجزء الأساسي في الـ OS.",
  ],
  [
    "Operating system capabilities that allow a computer to execute more than one program concurrently are known as:",
    ["Multithreading", "Multitasking", "Multiprocessing", "Scalability"],
    1,
    "Multitasking = تشغيل أكتر من برنامج في نفس الوقت.",
  ],
  [
    "Software interface definitions that allow programmers to build application software without understanding the internal code of the OS are called:",
    ["Access Control Lists (ACLs)", "Application Programming Interfaces (APIs)", "Command-line interfaces", "Database schemas"],
    1,
    "الـ APIs بتدي المبرمجين خدمات جاهزة من غير ما يفهموا كود الـ OS.",
  ],
  [
    "The evolution of middleware to connect disparate systems across an enterprise into modular, reusable software components is known as:",
    ["Cloud computing", "Service-Oriented Architecture (SOA)", "Grid computing", "Parallel processing"],
    1,
    "SOA = تقسيم الأنظمة لخدمات قابلة لإعادة الاستخدام ومترابطة بالـ middleware.",
  ],
  [
    "A major strategic advantage of proprietary software over off-the-shelf software is that it:",
    [
      "Has a lower initial purchase cost",
      "Is available immediately without development delay",
      "Provides a competitive advantage by meeting unique business needs",
      "Requires no software updates or bug fixes",
    ],
    2,
    "البرمجيات المملوكة المخصصة بتوفر ميزة تنافسية لأنها معمولة لاحتياجات الشركة بالظبط.",
  ],
  [
    "A major disadvantage of off-the-shelf application software is that:",
    [
      "Initial development cost is extremely high",
      "It may not match an organization's specific business processes perfectly",
      "It lacks software documentation and online support",
      "It cannot be used by small businesses",
    ],
    1,
    "البرمجيات الجاهزة ممكن ما تمشيش مع إجراءات الشركة بالظبط.",
  ],
  [
    "The use of a collection of computers, often owned by multiple individuals or organizations, working in a coordinated manner to solve a common problem is called:",
    ["Parallel computing", "Grid computing", "Cloud computing", "Embedded computing"],
    1,
    "Grid computing = تجميع أجهزة كتير (مملوكة لأطراف مختلفة) تحل مشكلة واحدة بشكل منسق.",
  ],
  [
    "A high-speed, special-purpose network that integrates different storage devices into a single storage system connected to enterprise servers is a:",
    ["Network-Attached Storage (NAS)", "Storage Area Network (SAN)", "Virtual Private Network (VPN)", "Direct-Attached Storage (DAS)"],
    1,
    "SAN شبكة تخزين سريعة مخصوصة لربط أجهزة التخزين بالسيرفرات.",
  ],
  [
    "Software built directly into computer hardware chips inside non-computer devices (such as automobile braking systems) is called an:",
    ["Enterprise system", "Embedded system", "Open-source system", "Utility system"],
    1,
    "Embedded system = برنامج على شريحة جوه جهاز مش حاسوب.",
  ],
  [
    "Systems software is primarily designed to:",
    [
      "Help users solve specific business problems like word processing",
      "Coordinate hardware activities and manage system operations",
      "Perform statistical linear regression analysis",
      "Design e-commerce storefronts",
    ],
    1,
    "Systems software بيدير موارد الهاردوير وعمليات النظام، عكس الـ application software.",
  ],
  [
    "Global IT spending on which component now exceeds expenditures on hardware?",
    ["Mainframes", "Power supplies", "Software", "Monitor displays"],
    2,
    "الإنفاق على البرمجيات بقى أكبر من الإنفاق على الهاردوير.",
  ],
  [
    "Which of the following actions is an effective practice for reducing the impact of software bugs?",
    [
      "Registering software to receive bug alerts and patches",
      "Installing the latest software security updates",
      "Checking read-me files and vendor support sites for solutions",
      "All of these answers",
    ],
    3,
    "كل الإجراءات دي (التسجيل، التحديثات، ملفات read-me) بتقلل تأثير الباجز.",
  ],
  [
    "Environmentally conscious practices involving the design, manufacture, use, and disposal of IT hardware are known as:",
    ["Cloud computing", "Autonomic computing", "Green computing", "Grid computing"],
    2,
    "Green computing = كل مراحل حياة الجهاز بشكل صديق للبيئة.",
  ],
  [
    "Logical division of a single physical server's resources to create multiple virtual machines, each running its own OS, is called:",
    ["Server farm", "Server virtualization", "Multiprocessing", "Grid processing"],
    1,
    "Server virtualization = تقسيم سيرفر واحد لعدة أجهزة افتراضية.",
  ],
  [
    "Mainframe computers are characterized by:",
    [
      "Single-user desktop processing",
      "High system performance, data throughput, and excellent availability for large enterprise transactions",
      "Low-cost portable designs without storage drives",
      "Operating exclusively on battery power",
    ],
    1,
    "Mainframes بأداء عالي وموثوقية عالية لعدد كبير من المعاملات.",
  ],
]);
