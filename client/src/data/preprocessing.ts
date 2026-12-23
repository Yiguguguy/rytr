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
    id: "missing-values",
    title: "Missing Values and Duplicate Rows",
    titleAr: "القيم الناقصة والصفوف المكررة",
    questions: [
      {
        id: "pre-missing-count",
        chapter: 0,
        question: "What does `sales.isnull().sum()` report in this workflow?",
        options: [
          "The number of non-empty cells in each column",
          "The count of missing values in each column",
          "A list of every duplicated row",
          "The mean value in each column",
        ],
        answer: 1,
        explanation: "تحدد `isnull()` الخلايا الناقصة، ثم تجمع `sum()` هذه العلامات لكل عمود؛ الناتج يوضح عدد القيم الناقصة ولا يعوّضها.",
      },
      {
        id: "pre-duplicate-removal",
        chapter: 0,
        question: "Which pandas operation removes repeated rows from `sales`?",
        options: ["`fillna()`", "`isnull()`", "`merge()`", "`drop_duplicates()`"],
        answer: 3,
        explanation: "تزيل `drop_duplicates()` الصفوف المتطابقة المكررة من الجدول، بينما الدوال الأخرى تفحص القيم أو تملؤها أو تدمج الجداول.",
      },
      {
        id: "pre-imputation-strategies",
        chapter: 0,
        question: "Which imputation strategy matches the PDF workflow for the missing price and quantity values?",
        options: [
          "Use the median for price and the mean for quantity",
          "Drop every row that contains a missing value",
          "Use the mean for price and the median for quantity",
          "Fill both columns with the same constant",
        ],
        answer: 2,
        explanation: "المعالجة المحددة في الملف تستخدم المتوسط لعمود السعر والوسيط لعمود الكمية؛ المهم اختيار الطريقة المناسبة لكل عمود.",
      },
      {
        id: "pre-row-total",
        chapter: 0,
        question: "What does `sales[\"total\"] = sales[\"price\"] * sales[\"quantity\"]` do?",
        options: [
          "Adds the price and quantity columns into one table-wide value",
          "Creates a row-level total from each row's price and quantity",
          "Counts how many products appear in the table",
          "Removes rows with missing prices or quantities",
        ],
        answer: 1,
        explanation: "ينشئ التعبير عمود `total` بضرب السعر في الكمية داخل كل صف، بعد معالجة القيم الناقصة.",
      },
    ],
  },
  {
    id: "table-merges",
    title: "Joining Student and Grade Tables",
    titleAr: "دمج جدول الطلاب مع جدول الدرجات",
    questions: [
      {
        id: "pre-inner-merge",
        chapter: 0,
        question: "Which records can appear after an inner merge of `students` and `grades` on `id`?",
        options: [
          "Only records whose `id` appears in both tables",
          "Every student, including those without a matching grade",
          "Every grade, including grades without a matching student",
          "Only records whose names are identical",
        ],
        answer: 0,
        explanation: "الدمج الداخلي يحتفظ بالسجلات التي لها مفتاح `id` مشترك في الجدولين فقط.",
      },
      {
        id: "pre-left-merge",
        chapter: 0,
        question: "When `students` is the left table, what does a left merge preserve?",
        options: [
          "Only students that have a matching grade",
          "Every student row, with missing grade data when there is no match",
          "Only grade rows with a matching student",
          "Only rows with complete values in every column",
        ],
        answer: 1,
        explanation: "الدمج الأيسر يحتفظ بكل صفوف جدول `students`؛ وإذا لم توجد درجة مطابقة تظهر قيمة الدرجة ناقصة.",
      },
      {
        id: "pre-find-ungraded",
        chapter: 0,
        question: "After a left merge, which expression selects students who have no matching grade?",
        options: [
          "`left[left[\"grade\"].notnull()]`",
          "`left.drop_duplicates()`",
          "`left[left[\"grade\"].isnull()]`",
          "`left.merge(grades, how=\"inner\")`",
        ],
        answer: 2,
        explanation: "بعد الدمج الأيسر، الصف غير المطابق تكون درجة الطالب فيه ناقصة؛ لذلك يختار `isnull()` الطلاب بلا درجة.",
      },
      {
        id: "pre-merge-key",
        chapter: 0,
        question: "Why does the workflow merge the tables on `id`?",
        options: [
          "To pair rows by their current position in each table",
          "To sort students by their names before joining",
          "To replace missing grades with an identifier",
          "To match each grade to the student with the same identifier",
        ],
        answer: 3,
        explanation: "يعمل `id` كمفتاح مشترك يربط كل درجة بالطالب الصحيح، بدل الاعتماد على ترتيب الصفوف أو الاسم.",
      },
    ],
  },
  {
    id: "feature-scaling",
    title: "Feature Scaling",
    titleAr: "تحجيم الخصائص باستخدام MinMaxScaler",
    questions: [
      {
        id: "pre-minmax-purpose",
        chapter: 0,
        question: "What is the purpose of applying `MinMaxScaler` to the `Age` feature?",
        options: [
          "Rescale the feature relative to its observed minimum and maximum",
          "Replace every age with the name of its row",
          "Remove the `Age` column from the DataFrame",
          "Convert the feature into unordered text categories",
        ],
        answer: 0,
        explanation: "يعيد `MinMaxScaler` تحجيم القيم اعتمادًا على أصغر وأكبر قيمة في البيانات إلى المجال المطلوب.",
      },
      {
        id: "pre-scaled-column",
        chapter: 0,
        question: "What is the effect of assigning the transformed values to `df[\"Age_minmax\"]`?",
        options: [
          "It deletes the original `Age` feature",
          "It stores the scaled feature in a separate column",
          "It converts the DataFrame into a list of labels",
          "It fills missing values in every column",
        ],
        answer: 1,
        explanation: "إسناد الناتج إلى `Age_minmax` ينشئ عمودًا جديدًا للقيم المحجّمة ويُبقي عمود `Age` الأصلي موجودًا.",
      },
      {
        id: "pre-scaler-fit-transform",
        chapter: 0,
        question: "What does `fit_transform` do when used with `MinMaxScaler`?",
        options: [
          "It only renames the input feature",
          "It removes all rows that contain an age value",
          "It learns the scaling parameters and returns transformed values",
          "It merges the feature with the grades table",
        ],
        answer: 2,
        explanation: "تتعلم مرحلة `fit` حدود التحجيم من البيانات، ثم تطبق `transform` لإرجاع القيم بعد تحجيمها.",
      },
      {
        id: "pre-two-dimensional-input",
        chapter: 0,
        question: "Why does the code select `df[[\"Age\"]]` as the scaler input?",
        options: [
          "It converts the feature to a string before scaling",
          "It selects every column in the DataFrame",
          "It forces the scaler to discard the feature name",
          "It provides the feature as a two-dimensional table expected by the transformer",
        ],
        answer: 3,
        explanation: "استخدام قوسين حول اسم العمود يعيد DataFrame ثنائي الأبعاد، وهو الشكل المعتاد الذي تتوقعه أدوات التحويل في scikit-learn.",
      },
    ],
  },
  {
    id: "categorical-encoding",
    title: "Categorical Encoding",
    titleAr: "ترميز الألوان والمستويات",
    questions: [
      {
        id: "pre-one-hot-result",
        chapter: 0,
        question: "What does `pd.get_dummies(df[\"Color\"])` produce for a categorical color feature?",
        options: [
          "A single column containing the average color",
          "Separate indicator columns for the distinct colors",
          "A sorted list of the original rows",
          "A single ordinal rank for every color",
        ],
        answer: 1,
        explanation: "ينشئ one-hot encoding عمودًا دالًا لكل فئة لون، من غير إعطاء الألوان ترتيبًا رقميًا مصطنعًا.",
      },
      {
        id: "pre-nominal-color",
        chapter: 0,
        question: "Why is one-hot encoding suitable for `Color` in the PDF example?",
        options: [
          "Colors have a required low-to-high ranking",
          "It uses the row order to infer color importance",
          "It avoids implying an artificial order among nominal color categories",
          "It replaces every color with a missing value",
        ],
        answer: 2,
        explanation: "الألوان فئات اسمية لا يوجد بينها ترتيب طبيعي؛ الترميز الأحادي يمثلها من غير الإيحاء بأن لونًا أكبر أو أعلى من لون آخر.",
      },
      {
        id: "pre-ordinal-order",
        chapter: 0,
        question: "What property should the encoding of `Low`, `Medium`, and `High` preserve?",
        options: [
          "Their intended order from lower to higher level",
          "The alphabetical order of the color names",
          "The order in which rows happen to appear",
          "The number of missing values in each category",
        ],
        answer: 0,
        explanation: "مستويات `Low` و`Medium` و`High` لها ترتيب معنوي، لذلك يجب أن يعكس الترميز هذا الترتيب.",
      },
      {
        id: "pre-encoding-distinction",
        chapter: 0,
        question: "Which statement distinguishes the two encoding methods used in the PDF?",
        options: [
          "Both methods only remove duplicate rows",
          "One-hot encoding imputes values, while ordinal encoding scales them",
          "One-hot encoding creates indicator columns, while ordinal encoding assigns ordered codes",
          "Ordinal encoding creates one column for every possible category",
        ],
        answer: 2,
        explanation: "ينشئ one-hot أعمدة مؤشرات للفئات، أما الترميز الترتيبي فيسند رموزًا تعكس ترتيب مستويات `Level`.",
      },
    ],
  },
  {
    id: "preprocessing-pipeline",
    title: "Preprocessing Pipeline",
    titleAr: "التعويض والتحجيم وتقليل الأبعاد",
    questions: [
      {
        id: "pre-pipeline-imputer",
        chapter: 0,
        question: "What does `SimpleImputer(strategy=\"mean\")` contribute to the pipeline?",
        options: [
          "It removes every feature that contains a missing value",
          "It fills missing feature values using the mean learned from available data",
          "It converts numeric features into color labels",
          "It reduces the data to principal components",
        ],
        answer: 1,
        explanation: "يملأ `SimpleImputer` القيم الناقصة بمتوسط العمود الذي يتعلمه من القيم المتاحة أثناء التدريب.",
      },
      {
        id: "pre-pipeline-standardization",
        chapter: 0,
        question: "Why is `StandardScaler` applied before PCA in the pipeline?",
        options: [
          "To make features use comparable standardized scales before dimensionality reduction",
          "To restore missing rows after PCA has run",
          "To convert every feature into a category name",
          "To sort the observations by their original values",
        ],
        answer: 0,
        explanation: "يضع `StandardScaler` الخصائص على مقاييس معيارية متقاربة قبل PCA، حتى لا تهيمن خاصية لمجرد اختلاف مقياسها.",
      },
      {
        id: "pre-pipeline-pca-purpose",
        chapter: 0,
        question: "What is the role of PCA at the end of this preprocessing workflow?",
        options: [
          "Join the height and weight tables by an identifier",
          "Detect and remove duplicate observations",
          "Encode ordered categories as indicator columns",
          "Compress the feature representation into fewer dimensions",
        ],
        answer: 3,
        explanation: "يستخدم PCA المكونات الرئيسية لتمثيل البيانات بخصائص أقل، أي لتقليل الأبعاد وضغط التمثيل.",
      },
      {
        id: "pre-pipeline-transform",
        chapter: 0,
        question: "What happens when `pipe.fit_transform(df)` is called?",
        options: [
          "Only the first pipeline step runs and the remaining steps are skipped",
          "The pipeline learns required parameters and applies each step in order",
          "The original DataFrame is sorted without being transformed",
          "The input labels are used to train a classification model",
        ],
        answer: 1,
        explanation: "يتعلم الـPipeline معاملات الخطوات المطلوبة ثم يمرر البيانات بينها بالترتيب المحدد، ويعيد الناتج بعد اكتمال التحويلات.",
      },
    ],
  },
];

export const DATA_PREPROCESSING_QUESTIONS = DATA_PREPROCESSING_SECTIONS.flatMap(section => section.questions);
