import { mcqList, type MCQRow } from "./types";
import type { MCQItem } from "./types";
import { NOTEBOOK_EXAM_BY_CHAPTER } from "./examNotebook";

/** Questions taken from real exam papers in the NotebookLM notebook (Quiz 1, Quiz 2, midterms, finals). */
const ROWS: Record<number, [MCQRow, string[]][]> = {
  1: [
    [["When considering the role of business managers in working with IS, it is useful to divide information systems into these three types:", ["Enterprise IS, group IS, and personal IS", "Small and simple, medium and multifaceted, and large and complex", "Operational, tactical, and strategic", "Management support, operational, and enterprise systems"], 0, "التقسيم حسب نطاق الاستخدام بيكون لأنظمة شخصية، وأنظمة مجموعات، وأنظمة على مستوى المؤسسة."], ["Final 2023", "Final 2024", "Quiz 1"]],
    [["Which of the following is not a true statement regarding the use of virtual teams?", ["Virtual teams enable the organization to enlist the best people in different geographical regions.", "The use of virtual teams provides the ability to staff a team with people who have a wide range of experience.", "It is usually easy and convenient for all members of a virtual team to meet at the same time and place.", "Members of a virtual team may feel that their workday never ends."], 2, "اختلاف الأماكن والجداول الزمنية بيصعّب اجتماع كل أعضاء الفريق الافتراضي في نفس الوقت والمكان."], ["Final 2023", "Final 2024", "Quiz 1"]],
    [["Continuous enhancement of an existing product is an example of ________ innovation.", ["Value chain", "Disruptive", "Sustaining", "Supply chain management"], 2, "الابتكار المستدام بيطوّر منتج موجود باستمرار، بدل ما يستبدله بحل جديد disrupts السوق."], ["Final 2023", "Final 2024", "Quiz 1"]],
    [["The three stages of Lewin’s change model include (1) ceasing old habits; (2) learning new work methods; and (3) ________.", ["Reinforcing changes to make the new process second nature, accepted, and part of the job.", "Fine-tuning existing work processes and systems so they become more streamlined.", "Replacing existing users with new ones.", "Rewarding those responsible for the change."], 0, "المرحلة الأخيرة هي تثبيت التغيير، بحيث تبقى الطريقة الجديدة مقبولة وجزء طبيعي من الشغل."], ["Final 2024", "Quiz 1"]],
    [["The ________ change model is helpful in identifying and addressing negative feelings that make it difficult for users to accept the move to a new information system.", ["Leavitt’s diamond", "Lewin’s force field analysis", "Diffusion of innovation theory", "Lewin’s change model"], 1, "تحليل القوى عند لوين بيوضح القوى اللي بتدفع التغيير أو بتقاومه، وده بيساعد التعامل مع مشاعر الرفض."], ["Final 2023", "Quiz 1"]],
    [["A sustaining innovation is one that initially provides a lower level of performance than the marketplace has grown to accept.", ["True", "False"], 1, "الابتكار المستدام بيطوّر أداء المنتجات القائمة، مش بيبدأ بأداء أقل من المستوى المقبول في السوق."], ["Final 2023", "Midterm 2025"]],
    [["The typical information systems organization is divided into three functions: support, development, and ________.", ["Operations", "Data", "Information", "Knowledge"], 0, "الوظائف الثلاث المعتادة هي الدعم والتطوير والعمليات."], ["Final 2023", "Final 2024"]],
    [["Organizations are considered to be ________ systems, meaning they affect and are affected by the environment.", ["Closed", "Virtual", "Open", "Semi-closed"], 2, "النظام المفتوح بيتبادل التأثير مع البيئة المحيطة وبيتأثر بيها."], ["Final 2023", "Final 2024"]],
    [["In business process reengineering, strong action is taken to solve a serious problem.", ["True", "False"], 0, "صح، إعادة هندسة العمليات بتعتمد على تغيير جذري للعمليات لمعالجة المشكلات وتحسين الأداء."], ["Final 2023", "Final 2024"]],
    [["End users will never be able to master programming and create applications.", ["True", "False"], 1, "غلط، المستخدمون النهائيون يقدروا يطوّروا تطبيقات باستخدام أدوات سهلة أو منصات قليلة البرمجة."], ["Final 2023", "Final 2024"]],
    [["________ is a collection of raw facts organized and processed so that it has additional value beyond the value of the individual facts.", ["Data", "Information", "Knowledge", "Expertise"], 1, "المعلومات هي بيانات اتنظمت واتعالجت وبقت ليها معنى وقيمة أكتر من الحقائق الخام لوحدها."], ["Quiz 1"]],
    [["Turning data into information is a ________, or a set of logically related tasks performed to achieve a defined outcome.", ["Process", "Procedure", "Knowledge", "Supply chain"], 0, "الـ process مجموعة مهام مترابطة منطقيًا بتتنفذ علشان تحقق نتيجة محددة، ومنها تحويل البيانات لمعلومات."], ["Quiz 1"]],
    [["Two quality characteristics that are critical for data used in accounting for the management of company assets are ________.", ["Flexibility and accuracy", "Security and relevancy", "Accuracy and completeness", "Relevancy and economical"], 2, "الدقة والاكتمال مهمين عشان بيانات الأصول تعكس وضع الشركة بشكل صحيح ومايفوتهاش معلومات أساسية."], ["Quiz 1"]],
    [["The ________ is a series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased.", ["Supply chain", "Inbound logistics", "Value chain", "Manufacturing"], 2, "سلسلة القيمة هي الأنشطة اللي بتحوّل المدخلات لمخرجات وتضيف قيمة خلال مراحل العمل."], ["Quiz 1"]],
    [["________ is the term used to describe the information systems and solutions built and deployed by departments other than the IS department.", ["Shadow IT", "Innovators", "Virtual team", "Process"], 0, "تقنية المعلومات الظلية هي الأنظمة والحلول اللي بتنشرها أقسام المؤسسة من غير ما تكون تابعة لقسم نظم المعلومات."], ["Quiz 2"]],
    [["Which of the following is NOT one of the functions of a computer-based information system?", ["Collect data", "Store data", "Apply data", "Process data"], 2, "نظام المعلومات بيجمع البيانات ويعالجها ويخزنها؛ تطبيق البيانات مش وظيفة أساسية مستقلة ضمن القائمة."], ["Quiz 2"]],
    [["Which of the following is not a key organizational complement for successful implementation?", ["Well-trained workers", "Better teamwork", "The latest technology", "New decision rights"], 2, "التكنولوجيا الحديثة مورد تقني، لكنها مش مكمل تنظيمي؛ المكملات التنظيمية تشمل العمالة المدرّبة والعمل الجماعي وتوزيع صلاحيات القرار."], ["Midterm 2025"]],
    [["The activities that lead to getting the right product into the right consumer’s hands at the right time and cost are known as value chain management.", ["True", "False"], 1, "الوصف ده بيشير لإدارة سلسلة الإمداد، مش إدارة سلسلة القيمة؛ لذلك العبارة غلط."], ["Midterm 2025"]],
    [["Which of the following is NOT one of the four main components in Leavitt’s Diamond?", ["People", "Systems", "Tasks", "Technology"], 1, "مكوّنات نموذج ليفيت هي الأفراد، والمهام، والتكنولوجيا، والهيكل التنظيمي؛ الأنظمة مش واحدة منها."], ["Midterm 2025"]],
    [["An information system that operates in the ________ sphere supports two or more people.", ["Personal", "Workgroup", "Enterprise", "Social"], 1, "نظام مجموعة العمل بيخدم اتنين أو أكتر من المستخدمين اللي بيتعاونوا مع بعض."], ["Final 2024"]],
    [["Technology infrastructure includes all hardware, software, ________, networks, and people.", ["Knowledge", "Databases", "Analysis", "Expertise"], 1, "قواعد البيانات عنصر أساسي في البنية التكنولوجية، إلى جانب الأجهزة والبرمجيات والشبكات والأفراد."], ["Final 2024"]],
    [["________ encompasses all activities to get a product to the customer at the right time, quantity, and cost.", ["Supply-chain management", "Value chain", "Continuous management", "Reengineering"], 0, "إدارة سلسلة الإمداد بتنسق الأنشطة اللازمة لتوصيل المنتج للعميل بالوقت والكمية والتكلفة المناسبة."], ["Final 2024"]],
    [["________ is a model that specifies factors leading to better attitudes about an IS and higher usage.", ["Leavitt’s Diamond", "Lewin’s Force Field Analysis", "Lewin’s Change Model", "Technology acceptance model (TAM)"], 3, "نموذج قبول التكنولوجيا بيشرح العوامل اللي بتحسّن اتجاهات المستخدمين نحو النظام وبتزيد استخدامه."], ["Final 2024"]],
    [["Refreezing provides feedback, motivation, and additional training to individuals.", ["True", "False"], 0, "مرحلة إعادة التثبيت بتدعم التغيير الجديد، وممكن تشمل التغذية الراجعة والتحفيز والتدريب."], ["Final 2024"]],
    [["An information system is a set of hardware, software, databases, networks, people, and procedures.", ["True", "False"], 0, "نظام المعلومات بيتكوّن من عناصر مترابطة، منها الأجهزة والبرامج والبيانات والشبكات والأشخاص والإجراءات.}]}"], ["Final 2024"]],
    [["Restraining forces are beliefs and expectations that encourage change.", ["True", "False"], 1, "غلط، القوى المقيِّدة بتقاوم التغيير، إنما القوى الدافعة هي اللي بتشجّع عليه."], ["Final 2024"]],
    [["Shadow IT enables businesses to test quick solutions without IS department delays.", ["True", "False"], 0, "صح، تقنية الظل بتسمح للأقسام بتجربة حلول بسرعة من غير انتظار إجراءات قسم نظم المعلومات."], ["Final 2024"]],
    [["A sustaining innovation initially provides lower performance than accepted.", ["True", "False"], 1, "غلط، الابتكار المستدام بيحسّن الأداء القائم؛ الابتكار اللي بيبدأ بأداء أقل غالباً بيكون ابتكاراً مدمّراً."], ["Final 2024"]],
    [["The value chain concept is only significant for manufacturing products.", ["True", "False"], 1, "غلط، سلسلة القيمة مهمة كمان في تقديم الخدمات، مش في تصنيع المنتجات بس."], ["Final 2024"]],
    [["In quality information, “reliable” means you can check it to make sure it is correct.", ["True", "False"], 1, "غلط، إمكانية فحص المعلومة للتأكد من صحتها معناها إنها قابلة للتحقق؛ الموثوقية معناها الاعتماد عليها."], ["Final 2024"]],
    [["One of the primary roles of a senior IS manager is to communicate with other areas of the organization to determine changing business needs.", ["True", "False"], 0, "ده دور أساسي لمدير نظم المعلومات؛ بيتواصل مع أقسام المؤسسة عشان يفهم احتياجات العمل المتغيرة."], ["Midterm 2024"]],
    [["The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called ________.", ["Parallel computing", "Massively parallel processing", "Multicore processing", "Grid computing"], 3, "الحوسبة الشبكية بتجمع أجهزة كمبيوتر متعددة، ممكن تكون مملوكة لجهات مختلفة، لحل مشكلة مشتركة بشكل منسق."], ["Midterm 2024"]],
    [["________ are used to support engineering and technical users who perform heavy mathematical computing, computer-aided design (CAD), video editing, and other applications requiring a high-end processor.", ["Desktops", "Netbooks", "Workstations", "Notebooks"], 2, "محطات العمل مصممة للتطبيقات الهندسية والتقنية اللي بتحتاج معالجات قوية وقدرات عالية."], ["Midterm 2024"]],
    [["According to the diffusion of innovation theory, ________ are the risk takers, always the first to try new products and ideas.", ["Early majority", "Late majority", "Early adopters", "Innovators"], 3, "المبتكرون هم أول فئة بتجرّب الأفكار والمنتجات الجديدة، وبيكونوا أكثر استعدادًا للمخاطرة."], ["Midterm 2024"]],
    [["New cars come with an onboard computer that controls anti-lock brakes, air bag deployment, fuel injection, etc. The software is known as ________.", ["A multi-user system", "An embedded system", "An enterprise system", "Mobile application software"], 1, "النظام المضمّن بيكون جزءًا من جهاز أو منتج، وبيتحكم في وظائفه زي أنظمة السيارة."], ["Midterm 2024"]],
    [["A clothing store chain tracks the sale of each product at each location. Managers use this information to calculate the organization's profits, track inventory needs, and determine which styles and fabrics are most popular among its customers. This is an example of quality information that is ____________.", ["Flexible", "Economical", "Relevant", "Verifiable"], 2, "المعلومات ملائمة لأنها مرتبطة مباشرة بقرارات الأرباح والمخزون واختيار المنتجات الأكثر شعبية."], ["Midterm 2024"]],
    [["An information system that operates in the _________ sphere of influence supports two or more people who work together to achieve a common goal.", ["Personal", "Workgroup", "Enterprise", "Social"], 1, "نظام مجموعة العمل يدعم شخصين أو أكثر يتعاونون لتحقيق هدف مشترك."], ["Final 2023"]],
    [["Which category of innovation adopters is skeptical of change and new ideas?", ["Early adopter", "Early majority", "Late majority", "Laggards"], 3, "المتأخرون في تبني الابتكار يتشككون في الأفكار الجديدة ويميلون إلى مقاومة التغيير."], ["Final 2023"]],
    [["Shadow IT enables the business to test quick solutions to business needs without delays brought on by involvement of the information systems department.", ["True", "False"], 0, "العبارة صحيحة؛ تقنية المعلومات الظلية ممكن تساعد وحدات العمل تجرب حلول بسرعة من غير انتظار إجراءات قسم نظم المعلومات."], ["Final 2023"]],
    [["In quality information, reliable means that you can check it to make sure it is correct, perhaps by checking many sources for the same information.", ["True", "False"], 1, "العبارة خطأ؛ إمكانية التحقق من صحة المعلومات تُسمى قابلية التحقق، أما الموثوقية فتعني الاعتماد عليها."], ["Final 2023"]],
  ],
  2: [
    [["Today’s mobile phones and some PCs use a touch user interface called a ________ to allow people to control the computer.", ["Multiprocessing user interface", "Command-based user interface", "Speech recognition user interface", "Natural user interface"], 3, "واجهة المستخدم الطبيعية بتسمح بالتفاعل المباشر مع الأجهزة، زي اللمس على الموبايلات وبعض الحواسيب."], ["Final 2023", "Final 2024", "Quiz 2"]],
    [["Which of the following statements is NOT true about a mainframe computer?", ["A mainframe computer offers users high performance and excellent system availability.", "A mainframe computer provides the computing and storage capacity to meet massive data-processing needs.", "A single computer with a single user is typical of a mainframe computer.", "Mainframes are used by large organizations."], 2, "الحاسوب المركزي بيخدم أعداد كبيرة من المستخدمين واحتياجات معالجة ضخمة، مش مستخدم واحد على جهاز واحد."], ["Final 2023", "Final 2024", "Quiz 2"]],
    [["CPU clock speed is the ________ at a predetermined rate.", ["Number of instructions processed", "Number of electronic pulses created", "Number of files created", "Number of memory pages loaded"], 1, "سرعة ساعة المعالج بتعبر عن عدد النبضات الإلكترونية اللي بيولّدها المعالج خلال فترة زمنية محددة."], ["Final 2023", "Final 2024", "Midterm 2025"]],
    [["The use of middleware to connect disparate systems has evolved into an approach called:", ["Cloud computing", "Rapid application development", "Service-oriented architecture", "Software as a Service"], 2, "البنية الموجهة للخدمات بتستخدم خدمات برمجية مترابطة لدمج الأنظمة المختلفة."], ["Final 2023", "Final 2024", "Midterm 2025"]],
    [["Suppose a business wishes to have access to servers and storage devices but does not want to buy them. What is its best choice?", ["Cloud computing—platform as a service", "Cloud computing—software as a service", "Cloud computing—infrastructure as a service", "Internet of Things"], 2, "البنية التحتية كخدمة بتوفر خوادم ومساحات تخزين عبر السحابة من غير ما الشركة تشتري الأجهزة."], ["Final 2023", "Quiz 2"]],
    [["Solid-state storage devices (SSDs) store data in hard disk drives or optical media rather than memory chips.", ["True", "False"], 1, "العبارة غلط؛ أجهزة التخزين ذات الحالة الصلبة بتحفظ البيانات على شرائح ذاكرة، مش أقراص صلبة أو وسائط ضوئية."], ["Final 2023", "Quiz 2"]],
    [["Software that enables users to improve their personal effectiveness, increasing the quantity and quality of their work, is called:", ["Workgroup software", "Enterprise software", "Utility software", "Personal application software"], 3, "البرامج التطبيقية الشخصية بتساعد المستخدم ينجز شغله بكفاءة أكبر وتحسّن كمية وجودة العمل."], ["Midterm 2024", "Midterm 2025"]],
    [["Optimization capabilities can be found in which type of application software?", ["Spreadsheets", "Word-processing software", "Database programs", "Graphics software"], 0, "برامج الجداول الإلكترونية فيها أدوات تحسين بتساعد على إيجاد أفضل حل وفقًا للقيود المحددة."], ["Final 2023", "Final 2024"]],
    [["Programmers can use ________ to create application software without understanding the inner workings of the operating system.", ["Operating software", "Suite software", "Middleware", "APIs"], 3, "واجهات البرمجة بتوفر للمبرمجين وظائف جاهزة للتعامل مع نظام التشغيل من غير معرفة تفاصيله الداخلية."], ["Final 2023", "Final 2024"]],
    [["One of the advantages of off-the-shelf software is that ________.", ["An organization does not have to pay for features it does not require.", "The software always matches current work processes.", "The initial cost is lower because the firm spreads costs.", "The software contains important features, eliminating the need for modification."], 2, "تكلفة البرامج الجاهزة بتتوزع على عدد كبير من المشترين، فغالبًا بتكون تكلفتها الأولية أقل."], ["Final 2023", "Final 2024"]],
    [["Which of the following is a smart way to reduce the impact of software bugs?", ["Register the software to receive alerts and fixes.", "Install the latest software updates.", "Check read-me files or online support.", "All of these answers."], 3, "التسجيل والتحديث ومراجعة ملفات المساعدة كلها خطوات بتقلل أثر أخطاء البرمجيات."], ["Final 2023", "Final 2024"]],
    [["If 10 users can run programs at the same time on the same computer, it is multitasking.", ["True", "False"], 1, "تشغيل برامج لمستخدمين متعددين يُسمى تعدد المستخدمين، أما تعدد المهام فهو تشغيل أكتر من مهمة."], ["Final 2023", "Final 2024"]],
    [["If “color” is an attribute, then “green” is a data item.", ["True", "False"], 0, "صح، اللون هو الصفة، والأخضر قيمة أو عنصر بيانات بيوصف الصفة دي."], ["Final 2023", "Final 2024"]],
    [["Virtual tape technology can decrease data access time, lower the total cost of ownership, and reduce the amount of floor space consumed by tape operations.", ["True", "False"], 0, "تقنية الأشرطة الافتراضية بتسرّع الوصول للبيانات وبتقلل تكلفة التخزين والمساحة المطلوبة."], ["Final 2023", "Midterm 2024"]],
    [["Massively parallel processing systems are a form of multiprocessing that speeds processing by linking hundreds or thousands of processors.", ["True", "False"], 0, "العبارة صح؛ المعالجة المتوازية واسعة النطاق بتربط عدد كبير من المعالجات لتسريع تنفيذ المهام."], ["Quiz 2"]],
    [["Massively parallel processing systems link hundreds or thousands of processors to operate at the same time.", ["True", "False"], 0, "المعالجة المتوازية واسعة النطاق بتربط عددًا كبيرًا من المعالجات عشان تنفّذ العمليات في الوقت نفسه."], ["Midterm 2025"]],
    [["A ________ is a climate- and access-controlled building that houses the computer hardware that delivers services.", ["Data mart", "Data warehouse", "Data center", "Data mine"], 2, "مركز البيانات مبنى مؤمّن ومجهّز للتحكم في الظروف البيئية والوصول، وبيضم أجهزة الكمبيوتر اللي بتقدّم الخدمات."], ["Midterm 2025"]],
    [["________ is the use of a collection of computers owned by many people to work in a coordinated manner.", ["Cloud computing", "Grid computing", "Parallel computing", "Web computing"], 1, "الحوسبة الشبكية بتجمع أجهزة كمبيوتر يملكها أشخاص مختلفون وبتنسّق بينها لإنجاز العمل."], ["Midterm 2025"]],
    [["An operating system with ________ capabilities allows a user to run more than one program concurrently.", ["Networking", "Hardware independence", "Memory management", "Multitasking"], 3, "تعدد المهام بيسمح لنظام التشغيل بتشغيل أكتر من برنامج في الوقت نفسه."], ["Midterm 2025"]],
    [["New cars come with an onboard computer that controls anti-lock brakes. This software is known as:", ["A multi-user system", "An embedded system", "An enterprise system", "Mobile application software"], 1, "النظام المضمّن بيكون جزءًا من جهاز أو منتج، زي الكمبيوتر الموجود في السيارة للتحكم في الفرامل."], ["Midterm 2025"]],
    [["A ________ is a low-cost, centrally managed computer with no internal drives.", ["Nettop computer", "Cloud computer", "Thin client", "Workstation"], 2, "العميل الخفيف جهاز بسيط ورخيص، وبيتم إدارته مركزيًا وبيعتمد على موارد خادم بدل الأقراص الداخلية."], ["Final 2024"]],
    [["Cloud computing software and storage are accessed via:", ["A Web browser", "A mobile computing device", "A search engine", "A virtual private network (VPN)"], 0, "غالبًا بنوصل لبرامج التخزين والحوسبة السحابية من خلال متصفح الويب."], ["Final 2024"]],
    [["________ is an enabling technology that allows systems to manage themselves and adapt.", ["Public cloud", "Private cloud", "Autonomic computing", "Hybrid cloud computing"], 2, "الحوسبة ذاتية الإدارة بتخلي الأنظمة تدير نفسها وتتأقلم تلقائيًا."], ["Final 2024"]],
    [["________ are responsible for the maintenance and operation of computing facilities.", ["System operators", "Chief information officers", "IS security analysts", "Data center managers"], 3, "مديرو مراكز البيانات مسؤولون عن تشغيل مرافق الحوسبة وصيانتها."], ["Final 2024"]],
    [["If a business wants access to servers and storage but does not want to buy them, it can use:", ["The Internet of Things", "IaaS", "SaaS", "PaaS"], 1, "خدمة IaaS بتوفر موارد زي الخوادم والتخزين عبر السحابة بدل ما الشركة تشتريها."], ["Final 2024"]],
    [["SSDs store data in hard disk drives or optical media rather than chips.", ["True", "False"], 1, "غلط، وحدات التخزين ذات الحالة الصلبة بتخزن البيانات على شرائح ذاكرة، مش على أقراص صلبة أو وسائط ضوئية."], ["Final 2024"]],
    [["Virtual tape technology decreases data access time and floor space.", ["True", "False"], 0, "صح، التخزين الشريطي الافتراضي بيسرّع الوصول للبيانات وبيقلل الحاجة لمساحة أجهزة الأشرطة."], ["Final 2024"]],
    [["Utility programs help perform maintenance and compress data files.", ["True", "False"], 0, "صح، برامج الخدمات بتنفّذ مهام صيانة، ومنها ضغط الملفات وإدارة التخزين."], ["Final 2024"]],
    [["Utility programs help to perform maintenance, correct problems, merge and sort sets of data, keep track of computer jobs, and compress data files.", ["True", "False"], 0, "العبارة صحيحة؛ برامج الخدمات بتساعد في الصيانة وإصلاح المشكلات وتنظيم البيانات ومتابعة المهام وضغط الملفات."], ["Final 2023"]],
  ],
  3: [
    [["SQL databases conform to ACID properties, which include atomicity, consistency, isolation, and ________.", ["Duration", "Durability", "Diagram", "None of the above"], 1, "الخاصية الرابعة في قواعد ACID هي الديمومة، أي إن التغييرات المؤكدة تفضل محفوظة."], ["Final 2023", "Final 2024", "Quiz 2"]],
    [["After entering data into a relational database, users can make all of the following basic data manipulations EXCEPT:", ["Projecting", "Organizing", "Joining", "Selecting"], 1, "الاختيار والإسقاط والربط عمليات أساسية على البيانات العلائقية؛ التنظيم مش من العمليات الأساسية المذكورة."], ["Final 2023", "Final 2024", "Quiz 2"]],
    [["Three characteristics associated with big data include volume, velocity, and ________.", ["Vent", "Vault", "Value", "Variety"], 3, "الخصائص الثلاث الشائعة للبيانات الضخمة هي الحجم والسرعة والتنوع."], ["Final 2023", "Final 2024", "Quiz 2"]],
    [["A ________ is a subset of a data warehouse that is used by small- and medium-sized businesses and departments to support decision making.", ["Data model", "Data dictionary", "Data mart", "Data mine"], 2, "مخزن البيانات الفرعي بيحتوي على جزء متخصص من بيانات مستودع البيانات لدعم قرارات قسم أو مؤسسة."], ["Final 2023", "Quiz 2"]],
    [["With ________, the database is stored on a service provider’s server and accessed by the client over a network.", ["Internet access", "Database as a Service", "Software as a Service", "Oracle"], 1, "قاعدة البيانات كخدمة بتكون مستضافة عند مزوّد الخدمة، والعميل بيوصل لها عبر الشبكة."], ["Final 2024", "Midterm 2025"]],
    [["The DAMA defined 10 functions of data management, with the core component being ________.", ["Data quality management", "Data governance", "Data architecture management", "Data modeling"], 1, "حوكمة البيانات هي المكوّن الأساسي اللي بيوجّه وينظّم وظائف إدارة البيانات."], ["Final 2023", "Final 2024"]],
    [["Hadoop has two primary components: a data-processing component called ________ and a distributed file system called ________.", ["MapReduce and HDFS", "MapReduce and SQL", "Hadoop and NoSQL", "Spark and HDFS"], 0, "مكوّنات Hadoop الأساسية هي MapReduce لمعالجة البيانات و HDFS لنظام الملفات الموزّع."], ["Final 2023", "Final 2024"]],
    [["The key concept of the database approach to data management is that ________.", ["All records are in a 2D table", "Multiple information systems share access to a pool of related data", "Only authorized users can access data", "A database administrator owns the data"], 1, "الفكرة الأساسية هي مشاركة أنظمة معلومات متعددة لمجموعة بيانات مترابطة بدل تخزين البيانات بمعزل عن بعضها."], ["Final 2023", "Final 2024"]],
    [["In the ________ process, all data from various sources is converted into a single format.", ["Extract", "Transform", "Load", "Consolidate"], 1, "مرحلة التحويل بتوحّد شكل البيانات وتهيّئها قبل تحميلها في المستودع."], ["Final 2023", "Final 2024"]],
    [["Unstructured data comes from sources such as word-processing documents.", ["True", "False"], 0, "مستندات معالجة الكلمات نصوص غير منظمة، لأنها مش مرتبة في حقول وجداول ثابتة."], ["Final 2023", "Final 2024"]],
    [["DBMSs are used primarily for modeling data.", ["True", "False"], 1, "غلط، الوظيفة الأساسية لنظام إدارة قواعد البيانات هي إنشاء البيانات وتنظيمها وتخزينها واسترجاعها."], ["Final 2023", "Final 2024"]],
    [["The process of detecting and then correcting or deleting incomplete, incorrect, inaccurate, or irrelevant records that reside in a database is called ________.", ["Data administrator", "Data definition language", "Data cleaning", "Data dictionary"], 2, "تنظيف البيانات هو اكتشاف السجلات غير المكتملة أو غير الدقيقة وتصحيحها أو حذفها."], ["Quiz 2"]],
    [["The relational model describes data using a standard tabular format; tables are called relations.", ["True", "False"], 0, "في النموذج العلائقي، البيانات بتتخزن في جداول، والجدول بيتسمى علاقة."], ["Midterm 2025"]],
    [["________ is the term used to describe enormous and complex data collections that traditional software cannot handle.", ["Data warehouse", "Data mart", "Big data", "Knowledge base"], 2, "البيانات الضخمة بتوصف مجموعات بيانات هائلة ومعقدة، والبرامج التقليدية مش قادرة تتعامل معاها بكفاءة."], ["Midterm 2025"]],
    [["The ability to combine two or more tables through common data attributes is called ________.", ["Linking", "Projecting", "Joining", "Primary key"], 2, "الـ joining بيجمع بيانات من جدولين أو أكتر باستخدام صفات مشتركة بينهم."], ["Final 2024"]],
    [["A description of an entire database is called a(n) ________.", ["Data dictionary", "Relational database model", "ER diagram", "Data steward"], 0, "قاموس البيانات بيوصف البيانات الموجودة في قاعدة البيانات، بما فيها تعريفاتها وخصائصها."], ["Final 2024"]],
    [["A(n) ________ database provides a means to store data modeled using means other than relations.", ["SQL", "ER diagram", "NoSQL", "Enterprise diagram"], 2, "قواعد بيانات NoSQL بتدعم نماذج بيانات غير النموذج العلائقي، زي المستندات والرسوم البيانية."], ["Final 2024"]],
    [["A ________ is a subset of a data warehouse used by SMBs and departments.", ["Data dictionary", "Data model", "Data mart", "Data mine"], 2, "الـ data mart جزء أصغر ومتخصص من مستودع البيانات، وبيخدم قسم أو مجموعة مستخدمين محددة."], ["Final 2024"]],
    [["A “store everything” approach saves raw data in a:", ["Data mart", "Data warehouse", "DBMS", "Data lake"], 3, "بحيرة البيانات بتخزن كميات كبيرة من البيانات الخام بصيغها المختلفة."], ["Final 2024"]],
    [["Carlos wants to eliminate columns in a table. He will use projection.", ["True", "False"], 0, "عملية الإسقاط بتختار أعمدة معينة من الجدول، وبالتالي ممكن تستخدم لإزالة أعمدة من النتيجة."], ["Final 2024"]],
    [["A DBA must understand fundamental business and be proficient in DBMS.", ["True", "False"], 0, "صح، لأن مدير قواعد البيانات محتاج يفهم احتياجات العمل ويتقن أنظمة إدارة قواعد البيانات."], ["Final 2024"]],
    [["Organizations typically only collect structured data.", ["True", "False"], 1, "غلط، المؤسسات بتتعامل مع بيانات منظمة وغير منظمة، زي النصوص والصور ومقاطع الفيديو."], ["Final 2024"]],
    [["Consistent principles for data standards and definitions apply across all databases.", ["True", "False"], 0, "صح، توحيد معايير البيانات وتعريفاتها بيساعد على الاتساق بين قواعد البيانات المختلفة."], ["Final 2024"]],
    [["A DBMS serves as an interface between an application and a database.", ["True", "False"], 0, "صح، نظام إدارة قواعد البيانات بيعمل كوسيط بين التطبيق والبيانات المخزنة."], ["Final 2024"]],
    [["Data administrators apply database programming languages to craft databases.", ["True", "False"], 1, "غلط، مسؤول البيانات بيركّز على السياسات والمعايير؛ تصميم قواعد البيانات وبرمجتها من مهام فنية تانية."], ["Final 2024"]],
    [["A(n) ________ is an individual responsible for the management of critical data elements, including identifying and acquiring new data sources; creating and maintaining consistent reference data and master data definitions; and analyzing data for quality and reconciling data issues.", ["Data steward", "Data mart", "Data model", "Data warehouse"], 0, "أمين البيانات مسؤول عن إدارة عناصر البيانات المهمة وضمان جودتها واتساق تعريفاتها."], ["Final 2023"]],
  ],
  5: [
    [["The use of social media in business is called:", ["Social journalism", "Blogging", "Business wikis", "Enterprise 2.0"], 3, "استخدام أدوات التواصل والتعاون الاجتماعي داخل الشركات يُعرف باسم Enterprise 2.0."], ["Final 2023", "Final 2024"]],
    [["A small business owner needs to purchase separate software for each function.", ["True", "False"], 1, "مش لازم يشتري برنامج منفصل لكل وظيفة؛ ممكن يستخدم برامج متكاملة بتغطي وظائف متعددة."], ["Final 2024"]],
    [["Outsourcing global support to third-party distributors is a common solution.", ["True", "False"], 0, "صح، الاستعانة بأطراف خارجية ممكن توفر دعماً عالمياً للشركات من غير ما تدير كل الخدمات بنفسها."], ["Final 2024"]],
    [["Enterprise application software must always be developed specifically for a business.", ["True", "False"], 1, "غلط، ممكن تشتري الشركة برامج مؤسسية جاهزة وتضبطها لتناسب احتياجاتها."], ["Final 2024"]],
    [["_______ is an approach that starts by investigating the general data and information needs of the organization at the strategic level, and then examines more specific data and information needs in functional areas and departments.", ["Data selecting", "Enterprise data modeling", "Data cleansing", "Social graph analysis"], 1, "نمذجة بيانات المؤسسة تبدأ باحتياجات المنظمة الاستراتيجية ثم تفصّل احتياجات الأقسام والمجالات الوظيفية."], ["Final 2023"]],
    [["A small business owner who wants to computerize functions such as accounting, payroll, and inventory management would need to purchase separate software for each function.", ["True", "False"], 1, "ممكن استخدام نظام مؤسسي متكامل لإدارة وظائف متعددة بدل شراء برنامج منفصل لكل وظيفة."], ["Final 2023"]],
    [["If a large organization wants software that will benefit the entire organization—what's known as enterprise application software—the organization must develop it specifically for the business in order to get the functionality required.", ["True", "False"], 1, "العبارة خطأ؛ المؤسسات ممكن تشتري تطبيقات جاهزة على مستوى المؤسسة وتخصصها بدل ما تطورها كلها من الصفر."], ["Final 2023"]],
  ],
  6: [
  ],
};

/** Verified MCQs from the three latest NotebookLM image sources (Final Exam — Form 2). */
const PHOTO_ROWS: Record<number, [MCQRow, string[]][]> = {
  1: [
    [["_____ Feedback in an information system primarily helps an organization to:", ["Increase data storage capacity", "Reduce the need for human involvement", "Monitor and control system processes", "Convert information into knowledge"], 2, "الإجابة الصحيحة: مراقبة عمليات النظام والتحكم فيها. التغذية الراجعة بتساعد المؤسسة تتابع أداء النظام وتضبط عملياته."], ["Final Exam Form 2 — Page 2, Q17 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"]],
    [["Diffusion of Innovation Theory primarily explains:", ["How systems improve efficiency", "Why organizations resist change", "How new systems spread among users", "How technology is developed"], 2, "الإجابة الصحيحة: كيفية انتشار الأنظمة الجديدة بين المستخدمين. نظرية انتشار الابتكار بتشرح تبنّي التقنيات والأفكار الجديدة بمرور الوقت."], ["Final Exam Form 2 — Page 2, Q19 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"]],
    [["Which skill is essential for IS professionals besides technical skills?", ["Physical strength", "Systems developed outside the IS department", "Communication skills", "Sales skills"], 2, "الإجابة الصحيحة: مهارات التواصل. متخصصو نظم المعلومات بيحتاجوا يتواصلوا بوضوح مع الإدارة والمستخدمين بجانب مهاراتهم التقنية."], ["Final Exam Form 2 — Page 2, Q24 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"]],
    [["Shadow IT refers to:", ["Illegal software", "Systems developed outside the IS department", "Backup systems", "Security systems"], 1, "الإجابة الصحيحة: أنظمة تُطوَّر خارج قسم نظم المعلومات. يُستخدم المصطلح للحلول التي تنشئها أقسام العمل دون إدارة قسم IS الرسمي."], ["Final Exam Form 2 — Page 2, Q25 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"]],
    [["A company installs an advanced ERP system, but employees resist using it. This problem BEST reflects a failure in:", ["Technical infrastructure", "Data quality", "Soft side of implementing change", "System security"], 2, "الإجابة الصحيحة: الجانب البشري لتطبيق التغيير. مقاومة الموظفين لاستخدام النظام تشير إلى تحدٍ في إدارة التغيير وسلوك المستخدمين، مش في البنية التقنية نفسها."], ["Final Exam Form 2 — Page 2, Q28 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"]],
    [["To keep information beyond reach of unauthorized users is to keep the information _____.", ["Secure", "Economical", "Simple", "Verifiable"], 0, "الإجابة الصحيحة: آمنة (Secure). حماية المعلومات من وصول غير المصرّح لهم هي خاصية الأمان."], ["Final Exam Form 2 — Page 4, Q55 (WhatsApp Image 2026-12-20 at 1.47.14 AM.jpeg)"]],
  ],
  2: [
    [["The use of 3D printers to build human parts and organs from actual human cells.", ["Printing", "bioprinting", "Point-of-sale (POS)", "Chip Cards"], 1, "الإجابة الصحيحة: الطباعة الحيوية (Bioprinting). بتستخدم طابعات ثلاثية الأبعاد وخلايا حية لإنتاج أنسجة أو أجزاء حيوية."], ["Final Exam Form 2 — Page 3, Q44 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
    [["The part of the computer that speeds processing by executing specific types of instructions while the CPU works on another processing activity.", ["Multiprocessing", "co-processor", "multicore processor", "Parallel computing"], 1, "الإجابة الصحيحة: المعالج المساعد (Co-processor). ينفّذ أنواعًا محددة من التعليمات بالتوازي مع عمل المعالج المركزي، فيسرّع المعالجة."], ["Final Exam Form 2 — Page 3, Q46 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
    [["A computer employed by many users to perform a specific task, such as running network or Internet applications.", ["mobile computer", "supercomputer", "nettop computer", "server"], 3, "الإجابة الصحيحة: الخادم (Server). يقدّم الخادم خدمات أو موارد مشتركة لعدد من المستخدمين والأجهزة."], ["Final Exam Form 2 — Page 3, Q48 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
  ],
  3: [
    [["Which of the following statements is true of a database?", ["It is accessed primarily for use by an organization's database administrator and data administrator.", "It provides an essential foundation for an organization's knowledge management and artificial intelligence systems.", "It is a collection of unstructured data.", "It helps companies analyze information to open new market opportunities."], 1, "الإجابة الصحيحة: قاعدة البيانات أساس مهم لنظم إدارة المعرفة والذكاء الاصطناعي. فهي تنظّم البيانات وتتيح استخدامها بواسطة تطبيقات وأنظمة متعددة."], ["Final Exam Form 2 — Page 3, Q36 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
    [["A field or set of fields that uniquely identifies a record in a database is called a(n) _____.", ["attribute", "data item", "record", "primary key"], 3, "الإجابة الصحيحة: المفتاح الرئيسي (Primary key). قيمته أو مجموعة قيمه بتميّز كل سجل عن غيره داخل الجدول."], ["Final Exam Form 2 — Page 3, Q37 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
    [["Each attribute in a relational database model can be constrained to a range of allowable values called a _____.", ["bandwidth", "scope", "slot", "domain"], 3, "الإجابة الصحيحة: المجال (Domain). بيحدد القيم المسموح بها للصفة في قاعدة البيانات العلائقية."], ["Final Exam Form 2 — Page 3, Q38 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
    [["The action of including only some columns for output while retrieving data is known as _____.", ["selecting", "joining", "projecting", "linking"], 2, "الإجابة الصحيحة: الإسقاط (Projecting). العملية بتختار أعمدة محددة من الجدول لتظهر في الناتج."], ["Final Exam Form 2 — Page 3, Q39 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
    [["_____ is a special-purpose programming language for accessing and manipulating data stored in a relational database.", ["Query by Example (QBE)", "Access", "Structured Query Language (SQL)", "Java"], 2, "الإجابة الصحيحة: لغة الاستعلامات المهيكلة (SQL). تُستخدم للوصول إلى بيانات قواعد البيانات العلائقية ومعالجتها."], ["Final Exam Form 2 — Page 3, Q41 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"]],
    [["_____ use basic graphical symbols to show an organization of and relationships between data.", ["Entity-relationship (ER) diagrams", "hierarchy model", "structure model", "unstructure model"], 0, "الإجابة الصحيحة: مخططات الكيانات والعلاقات (ER diagrams). بتعرض عناصر البيانات والروابط بينها باستخدام رموز رسومية."], ["Final Exam Form 2 — Page 4, Q56 (WhatsApp Image 2026-12-20 at 1.47.14 AM.jpeg)"]],
  ],
};

const EXAM_ROWS_BY_CHAPTER: Record<number, [MCQRow, string[]][]> = { 1: [], 2: [], 3: [], 5: [], 6: [] };

const PHOTO_SOURCE_ALIASES: Record<number, Record<string, string[]>> = {
  1: {
    "When considering the role of business managers in working with IS, it is useful to divide information systems into these three types:": ["Final Exam Form 2 — Page 2, Q22 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"],
  },
  2: {
    "Which of the following is a smart way to reduce the impact of software bugs?": ["Final Exam Form 2 — Page 2, Q23 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"],
    "A ________ is a low-cost, centrally managed computer with no internal drives.": ["Final Exam Form 2 — Page 3, Q47 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"],
    "An operating system with ________ capabilities allows a user to run more than one program concurrently.": ["Final Exam Form 2 — Page 3, Q49 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"],
    "One of the advantages of off-the-shelf software is that ________.": ["Final Exam Form 2 — Page 3, Q53 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"],
    "Programmers can use ________ to create application software without understanding the inner workings of the operating system.": ["Final Exam Form 2 — Page 4, Q54 (WhatsApp Image 2026-12-20 at 1.47.14 AM.jpeg)"],
    "If a business wants access to servers and storage but does not want to buy them, it can use:": ["Final Exam Form 2 — Page 2, Q29 (WhatsApp Image 2026-12-20 at 1.47.15 AM.jpeg)"],
  },
  3: {
    "In the ________ process, all data from various sources is converted into a single format.": ["Final Exam Form 2 — Page 3, Q40 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"],
    "With ________, the database is stored on a service provider’s server and accessed by the client over a network.": ["Final Exam Form 2 — Page 3, Q42 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"],
    "________ is the term used to describe enormous and complex data collections that traditional software cannot handle.": ["Final Exam Form 2 — Page 3, Q45 (WhatsApp Image 2026-12-20 at 1.47.12 AM.jpeg)"],
  },
};

for (const [chapterText, rows] of Object.entries(ROWS)) {
  const declaredChapter = Number(chapterText);
  for (const row of rows) {
    const [question, options] = row[0];
    if (options.length < 3) continue; // Keep the exam hub strictly multiple-choice, not True/False.
    const chapter = declaredChapter === 1 && /grid computing|workstations|embedded system/i.test(question) ? 2 : declaredChapter;
    if (chapter in EXAM_ROWS_BY_CHAPTER) EXAM_ROWS_BY_CHAPTER[chapter].push(row);
  }
}

for (const [chapterText, rows] of Object.entries(PHOTO_ROWS)) {
  const chapter = Number(chapterText);
  if (!(chapter in EXAM_ROWS_BY_CHAPTER)) continue;
  for (const row of rows) EXAM_ROWS_BY_CHAPTER[chapter].push(row);
}

const LEGACY_EXAM_BY_CHAPTER: Record<number, ReturnType<typeof mcqList>> = Object.fromEntries(
  Object.entries(EXAM_ROWS_BY_CHAPTER).map(([chapterText, rows]) => {
    const chapter = Number(chapterText);
    const questions = mcqList(chapter, rows.map(([row]) => row), "exam");
    return [chapter, questions.map((item, index) => ({
      ...item,
      examSources: [...rows[index][1], ...(PHOTO_SOURCE_ALIASES[chapter]?.[item.question] ?? [])],
    }))];
  }),
) as Record<number, ReturnType<typeof mcqList>>;

function normalizeExactText(value: string): string {
  return value.toLowerCase().replace(/_/g, " ").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

function isExactQuestionMatch(left: MCQItem, right: MCQItem): boolean {
  return left.chapter === right.chapter
    && normalizeExactText(left.question) === normalizeExactText(right.question)
    && left.answer === right.answer
    && left.options.length === right.options.length
    && left.options.every((option, index) => normalizeExactText(option) === normalizeExactText(right.options[index]));
}

function mergeExactNotebookRepeats(chapter: number): MCQItem[] {
  const merged = [...(LEGACY_EXAM_BY_CHAPTER[chapter] ?? [])];
  for (const extracted of NOTEBOOK_EXAM_BY_CHAPTER[chapter] ?? []) {
    const exactMatch = merged.findIndex(existing => isExactQuestionMatch(existing, extracted));
    if (exactMatch < 0) {
      merged.push(extracted);
      continue;
    }
    const existing = merged[exactMatch];
    merged[exactMatch] = {
      ...existing,
      examSources: [...new Set([...(existing.examSources ?? []), ...(extracted.examSources ?? [])])],
      examFormat: extracted.examFormat,
      originalStem: extracted.originalStem,
    };
  }
  return merged;
}

export const EXAM_BY_CHAPTER: Record<number, MCQItem[]> = Object.fromEntries(
  [1, 2, 3, 5, 6].map(chapter => [chapter, mergeExactNotebookRepeats(chapter)]),
);
