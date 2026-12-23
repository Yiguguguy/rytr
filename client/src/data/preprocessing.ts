import type { MCQItem } from "./types";

export interface PreprocessingSection {
  id: string;
  title: string;
  titleAr: string;
  questions: MCQItem[];
}

// These supplemental questions intentionally stay outside chapter banks and exam totals.
export const DATA_PREPROCESSING_SECTIONS: PreprocessingSection[] = [
  {
    id: "fruit-shop",
    title: "Problem 1 — The fruit shop",
    titleAr: "تنظيف البيانات والتعويض عن القيم الناقصة",
    questions: [
      {
        id: "pre-p1-q1",
        chapter: 0,
        question: "Before removing the duplicated Apple row, how many missing values are there in the quantity column?",
        options: ["0", "1", "2", "3"],
        answer: 1,
        explanation: "في عمود quantity توجد قيمة واحدة ناقصة، وهي كمية Banana."
      },
      {
        id: "pre-p1-q2",
        chapter: 0,
        question: "After removing the duplicate row, what is the mean of the non-missing price values?",
        options: ["10", "12.5", "15", "20"],
        answer: 2,
        explanation: "بعد حذف صف Apple المكرر، الأسعار المعروفة هي 10 و5 و30؛ متوسطها 15."
      },
      {
        id: "pre-p1-q3",
        chapter: 0,
        question: "After dropping the duplicate row, what value is used to fill the missing quantity when the median is applied?",
        options: ["1", "2", "2.5", "3"],
        answer: 1,
        explanation: "بعد استبعاد القيمة الناقصة، الكميات هي 3 و2 و1؛ الوسيط يساوي 2."
      },
      {
        id: "pre-p1-q4",
        chapter: 0,
        question: "After filling the missing values, what is the total for the Banana row (price × quantity)?",
        options: ["5", "7", "10", "15"],
        answer: 2,
        explanation: "سعر Banana يساوي 5 والكمية المفقودة تُملأ بالوسيط 2؛ إذن الإجمالي 5 × 2 = 10."
      }
    ]
  },
  {
    id: "students-grades",
    title: "Problem 2 — Students and grades",
    titleAr: "دمج الجداول واكتشاف الطلاب بلا درجات",
    questions: [
      {
        id: "pre-p2-q1",
        chapter: 0,
        question: "How many rows are returned by an inner merge of the students and grades tables on `id`?",
        options: ["2", "3", "4", "5"],
        answer: 1,
        explanation: "الدمج الداخلي يحتفظ بالمعرّفات المشتركة فقط: 1 و2 و4، لذلك الناتج يحتوي على 3 صفوف."
      },
      {
        id: "pre-p2-q2",
        chapter: 0,
        question: "How many rows are returned by a left merge with `students` as the left table?",
        options: ["3", "4", "5", "8"],
        answer: 1,
        explanation: "الدمج الأيسر يحتفظ بكل الطلاب الأربعة، حتى لو لم توجد درجة لأحدهم."
      },
      {
        id: "pre-p2-q3",
        chapter: 0,
        question: "Which student has a missing grade after the left merge?",
        options: ["Ali", "Sara", "Omar", "Mona"],
        answer: 2,
        explanation: "Omar رقمه 3 غير موجود في جدول الدرجات؛ لذلك تظهر درجته كقيمة ناقصة بعد الدمج الأيسر."
      },
      {
        id: "pre-p2-q4",
        chapter: 0,
        question: "What grade does Mona have after the left merge?",
        options: ["60", "70", "85", "90"],
        answer: 1,
        explanation: "معرّف Mona هو 4، والدرجة المرتبطة بالمعرّف 4 في الجدول هي 70."
      }
    ]
  },
  {
    id: "scaling-ages",
    title: "Problem 3 — Scaling ages",
    titleAr: "تطبيع القيم باستخدام MinMaxScaler",
    questions: [
      {
        id: "pre-p3-q1",
        chapter: 0,
        question: "Using MinMaxScaler on ages [18, 25, 30, 42], what is the scaled value for age 25 (rounded to three decimals)?",
        options: ["0.143", "0.292", "0.500", "0.583"],
        answer: 1,
        explanation: "تحسب MinMaxScaler القيمة هكذا: (25 − 18) ÷ (42 − 18) = 7 ÷ 24 ≈ 0.292."
      },
      {
        id: "pre-p3-q2",
        chapter: 0,
        question: "Using the same MinMaxScaler, what is the scaled value for age 30?",
        options: ["0.292", "0.417", "0.500", "0.750"],
        answer: 2,
        explanation: "القيمة تساوي (30 − 18) ÷ (42 − 18) = 12 ÷ 24 = 0.500."
      },
      {
        id: "pre-p3-q3",
        chapter: 0,
        question: "What value does MinMaxScaler assign to the minimum age, 18?",
        options: ["-1", "0", "0.5", "1"],
        answer: 1,
        explanation: "أقل قيمة في البيانات تُحوّل إلى بداية النطاق المطلوب، أي 0."
      },
      {
        id: "pre-p3-q4",
        chapter: 0,
        question: "What value does MinMaxScaler assign to the maximum age, 42?",
        options: ["0", "0.5", "0.75", "1"],
        answer: 3,
        explanation: "أعلى قيمة في البيانات تُحوّل إلى نهاية النطاق المطلوب، أي 1."
      }
    ]
  },
  {
    id: "encoding-text",
    title: "Problem 4 — Encoding text columns",
    titleAr: "One-hot encoding والترميز الترتيبي",
    questions: [
      {
        id: "pre-p4-q1",
        chapter: 0,
        question: "With `pd.get_dummies` and columns ordered Color_Blue, Color_Green, Color_Red, what values represent the third input color, Blue?",
        options: ["(0, 0, 1)", "(0, 1, 0)", "(1, 0, 0)", "(1, 1, 0)"],
        answer: 2,
        explanation: "الصف الثالث يحتوي على Blue؛ لذلك تكون Color_Blue = 1 وباقي أعمدة الألوان = 0."
      },
      {
        id: "pre-p4-q2",
        chapter: 0,
        question: "What integer is assigned to `Medium` by the specified Level mapping?",
        options: ["0", "1", "2", "3"],
        answer: 1,
        explanation: "الترتيب المحدد هو Low = 0 وMedium = 1 وHigh = 2."
      },
      {
        id: "pre-p4-q3",
        chapter: 0,
        question: "Which sequence correctly represents the specified ordinal encoding for Low, Medium, and High?",
        options: ["Low=0, Medium=1, High=2", "Low=1, Medium=2, High=3", "Low=2, Medium=1, High=0", "Low=0, Medium=2, High=1"],
        answer: 0,
        explanation: "المطلوب يحافظ على ترتيب المستويات: Low ثم Medium ثم High، وتُسند لها القيم 0 ثم 1 ثم 2."
      },
      {
        id: "pre-p4-q4",
        chapter: 0,
        question: "In `pd.get_dummies(df[\"Color\"], dtype=int)`, what does `dtype=int` specify?",
        options: ["The number of color categories", "The integer data type for the dummy columns", "The order of the categories", "The name of the output index"],
        answer: 1,
        explanation: "المعامل dtype=int يجعل أعمدة one-hot الناتجة من نوع الأعداد الصحيحة بدلًا من القيم المنطقية."
      }
    ]
  },
  {
    id: "first-pipeline",
    title: "Problem 5 — Your first pipeline",
    titleAr: "خطوات معالجة البيانات وPCA",
    questions: [
      {
        id: "pre-p5-q1",
        chapter: 0,
        question: "In the specified pipeline, which step comes immediately after `SimpleImputer`?",
        options: ["PCA", "StandardScaler", "LabelEncoder", "MinMaxScaler"],
        answer: 1,
        explanation: "ترتيب الخطوات في الـPipeline هو: SimpleImputer ثم StandardScaler ثم PCA."
      },
      {
        id: "pre-p5-q2",
        chapter: 0,
        question: "What value is used to fill the missing Height when `SimpleImputer(strategy=\"mean\")` is applied?",
        options: ["160", "162.5", "165", "170"],
        answer: 2,
        explanation: "متوسط قيم Height المعروفة هو (150 + 160 + 170 + 180) ÷ 4 = 165."
      },
      {
        id: "pre-p5-q3",
        chapter: 0,
        question: "How many principal components does `PCA(n_components=1)` retain?",
        options: ["0", "1", "2", "5"],
        answer: 1,
        explanation: "الإعداد n_components=1 يطلب الاحتفاظ بمكوّن رئيسي واحد."
      },
      {
        id: "pre-p5-q4",
        chapter: 0,
        question: "After fitting and transforming the five-row dataset with one PCA component, what is the shape of the result?",
        options: ["(5, 1)", "(1, 5)", "(5, 2)", "(4, 1)"],
        answer: 0,
        explanation: "يبقى عدد الصفوف 5، ويحوّل PCA الميزات إلى مكوّن واحد؛ لذلك يكون الشكل (5, 1)."
      }
    ]
  }
];

export const DATA_PREPROCESSING_QUESTIONS = DATA_PREPROCESSING_SECTIONS.flatMap(section => section.questions);
