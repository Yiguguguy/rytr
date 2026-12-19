export interface Chapter {
  num: number;
  en: string;
  ar: string;
  shortAr: string;
  color: string;
  focus: string[];
}

export const CHAPTERS: Chapter[] = [
  {
    num: 1,
    en: "An Introduction to Information Systems in Organizations",
    ar: "مقدمة في نظم المعلومات داخل المنظمات",
    shortAr: "مقدمة في نظم المعلومات",
    color: "#7b3f9e",
    focus: [
      "المكونات الستة والتغذية الراجعة",
      "البيانات والمعلومات والمعرفة",
      "جودة المعلومات",
      "نموذج لوين وماسة ليفيت",
      "المكملات التنظيمية",
      "الابتكار المستدام مقابل المزعزع",
      "مجالات التأثير ووظائف إدارة نظم المعلومات",
    ],
  },
  {
    num: 2,
    en: "Computer Hardware and Software",
    ar: "العتاد والبرمجيات",
    shortAr: "العتاد والبرمجيات",
    color: "#1e6fb8",
    focus: [
      "برمجيات جاهزة مقابل مملوكة",
      "سرعة الساعة (Clock speed)",
      "تعدد المهام والأنظمة المضمنة",
      "البرمجيات الوسيطة و APIs و SOA",
      "السحابة IaaS / PaaS / SaaS",
      "الحوسبة الشبكية ومراكز البيانات",
      "Thin clients و Mainframes و SSD",
    ],
  },
  {
    num: 3,
    en: "Database Systems and Big Data",
    ar: "أنظمة قواعد البيانات والبيانات الضخمة",
    shortAr: "قواعد البيانات والبيانات الضخمة",
    color: "#2f7d4f",
    focus: [
      "هرمية البيانات",
      "المفتاح الأساسي و Schema و ACID",
      "Selecting / Projecting / Joining",
      "الخصائص الثلاث للبيانات الضخمة",
      "Data warehouse / mart / lake",
      "NoSQL و Hadoop (MapReduce، HDFS)",
      "In-memory و DBA و Data steward",
    ],
  },
  {
    num: 4,
    en: "Telecommunications, Networks, and the Web",
    ar: "الاتصالات والشبكات والويب",
    shortAr: "الاتصالات والشبكات والويب",
    color: "#d0523b",
    focus: [
      "Guided مقابل Wireless",
      "Bandwidth بالـ bits per second",
      "Star و Bus و Mesh",
      "PAN / LAN / MAN / WAN",
      "TCP/IP و IPv6 (128 bit)",
      "HTML و CSS و XML",
      "Intranet و Extranet و IoT",
    ],
  },
  {
    num: 5,
    en: "Electronic Commerce and Enterprise Systems",
    ar: "التجارة الإلكترونية وأنظمة المؤسسات",
    shortAr: "التجارة الإلكترونية وأنظمة المؤسسات",
    color: "#5b5bd6",
    focus: [
      "TPS وأنظمة المحاسبة",
      "Batch processing مقابل OLTP",
      "Market segmentation",
      "Enterprise 2.0",
      "ERP و CRM و PLM",
      "Disintermediation",
      "SME و Vendor tiers",
    ],
  },
  {
    num: 6,
    en: "Business Intelligence and Analytics",
    ar: "ذكاء الأعمال والتحليلات",
    shortAr: "ذكاء الأعمال والتحليلات",
    color: "#b7791f",
    focus: [
      "مصادر بيانات BI",
      "Drill-down analysis",
      "Data scientist ومهاراته",
      "Linear regression (a، b، r²)",
      "Data governance",
      "Conversion funnel و Word cloud",
      "Scenario Manager و CRISP-DM",
    ],
  },
];

export function getChapter(num: number): Chapter | undefined {
  return CHAPTERS.find(c => c.num === num);
}

export const CHAPTER_PARAM = "/chapter/:id";
