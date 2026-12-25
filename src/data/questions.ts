import { StageDefinition } from '../types/game';

export const STAGES: StageDefinition[] = [
  {
    id: 1,
    title: 'السؤال الأول: أساسيات الأمن السيبراني',
    shortTitle: 'الأمن السيبراني',
    unitLabel: 'الوحدة الأولى · الأمن السيبراني',
    pageNumber: 218,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 12,
    trueFalseItems: [
      {
        id: 's1_q1',
        number: 1,
        statement: 'يرتبط الأمن السيبراني بحماية أجهزة الحاسب والشبكات والبرامج والبيانات من الوصول غير المصرح به.',
        correctAnswer: 'true',
        explanation: 'نعم، هذا هو التعريف الأساسي للأمن السيبراني.',
      },
      {
        id: 's1_q2',
        number: 2,
        statement: 'يهتم الأمن السيبراني في المقام الأول بمنع الوصول غير المصرح به إلى البيانات.',
        correctAnswer: 'true',
        explanation: 'صحيح، منع الوصول غير المصرح به إلى البيانات من أولويات الأمن السيبراني.',
      },
      {
        id: 's1_q3',
        number: 3,
        statement: 'تشبه الجريمة الإلكترونية النشاط الإجرامي التقليدي، بها جانٍ ومجني عليه وأداة الجريمة.',
        correctAnswer: 'true',
        explanation: 'صحيح، أركان الجريمة الإلكترونية تماثل أركان الجريمة التقليدية.',
      },
      {
        id: 's1_q4',
        number: 4,
        statement: 'يمكن أن يؤدي الاختراق الأمني إلى سيطرة المتسللين على معلومات قيمة، والوصول إليها مثل: حسابات الشركات والمعلومات الشخصية للعملاء.',
        correctAnswer: 'true',
        explanation: 'صحيح، الاختراق الأمني يعرّض الحسابات والبيانات الشخصية للخطر.',
      },
      {
        id: 's1_q5',
        number: 5,
        statement: 'يتم استخدام مصطلح اختراق البيانات بالتناوب مع مصطلح الاختراق الأمني.',
        correctAnswer: 'true',
        explanation: 'صحيح كما ورد في المقرر، رغم أن اختراق البيانات يحدث كنتيجة للاختراق الأمني.',
      },
      {
        id: 's1_q6',
        number: 6,
        statement: 'يمكن أن تؤدي سرقة كلمة المرور إلى اختراق العديد من الأنظمة الأخرى عبر الإنترنت.',
        correctAnswer: 'true',
        explanation: 'صحيح، خاصة عند تكرار نفس كلمة المرور في عدة حسابات.',
      },
      {
        id: 's1_q7',
        number: 7,
        statement: 'هجوم الوسيط هو نوع من الهجوم السيبراني يحصل فيه المهاجم على وصول غير مصرح به إلى الخادم أو الشبكة.',
        correctAnswer: 'false',
        explanation: 'خطأ، هجوم الوسيط يقوم على اعتراض الاتصال بين طرفين دون علمهما.',
      },
      {
        id: 's1_q8',
        number: 8,
        statement: 'جدار الحماية والتحقق الثنائي أو المتعدد هما طريقتان لمنع الجرائم الإلكترونية.',
        correctAnswer: 'true',
        explanation: 'صحيح، وهما من أهم وسائل الحماية والوقاية.',
      },
      {
        id: 's1_q9',
        number: 9,
        statement: 'هجوم الفدية هو نوع من البرامج الضارة المصمّمة لقفل جهاز الحاسب أو منع الوصول إلى ملفاته؛ لابتزاز الضحية بدفع أموال مقابل إلغاء تأمين هذا القفل.',
        correctAnswer: 'true',
        explanation: 'صحيح، هذا هو وصف برمجيات الفدية (Ransomware).',
      },
      {
        id: 's1_q10',
        number: 10,
        statement: 'لا يُعدُّ هجوم الفدية خطيرًا إذا لم تكن هناك مواد حساسة على جهاز الحاسب.',
        correctAnswer: 'false',
        explanation: 'خطأ، هجوم الفدية يظل خطيرًا لأنه قد يقفل الجهاز ويعطل الملفات والنظام بأكمله.',
      },
      {
        id: 's1_q11',
        number: 11,
        statement: 'تُعدُّ ملفات تعريف الارتباط، وتاريخ التصفح، وكلمات المرور المحفوظة أمثلة على البيانات التي يجمعها المتصفح عبر الإنترنت.',
        correctAnswer: 'true',
        explanation: 'صحيح، يحتفظ المتصفح بهذه البيانات لتحسين تجربة التصفح.',
      },
      {
        id: 's1_q12',
        number: 12,
        statement: 'إذا لم تحذف بيانات التصفح بشكل دوري، فسيعمل متصفحك أو جهاز الحاسب الخاص بك بشكل بطيء.',
        correctAnswer: 'true',
        explanation: 'صحيح، تراكم بيانات التصفح والملفات المؤقتة يبطئ المتصفح.',
      },
    ],
  },
  {
    id: 2,
    title: 'السؤال الثاني: النوافذ المنبثقة والخصوصية الرقمية',
    shortTitle: 'النوافذ والخصوصية',
    unitLabel: 'الوحدة الأولى · المواطنة الرقمية',
    pageNumber: 219,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 12,
    trueFalseItems: [
      {
        id: 's2_q1',
        number: 1,
        statement: 'يقتصر استخدام النوافذ المنبثقة على المعلنين لجذب الانتباه.',
        correctAnswer: 'false',
        explanation: 'خطأ، تُستخدم النوافذ المنبثقة أحيانًا لعرض معلومات أو تنبيهات مفيدة أيضًا.',
      },
      {
        id: 's2_q2',
        number: 2,
        statement: 'يمكن للنوافذ المنبثقة تثبيت تطبيقات ضارة أو تثبيت برنامج لتسجيل ضغطات المفاتيح على النظام.',
        correctAnswer: 'true',
        explanation: 'صحيح، بعض النوافذ المنبثقة الضارة تحاول تثبيت برمجيات خبيثة.',
      },
      {
        id: 's2_q3',
        number: 3,
        statement: 'تمنع برمجيات حظر النوافذ المنبثقة جميع استخدامات النوافذ المنبثقة.',
        correctAnswer: 'false',
        explanation: 'خطأ، قد لا تمنعها جميعًا وقد تحظر أحيانًا نوافذ مفيدة.',
      },
      {
        id: 's2_q4',
        number: 4,
        statement: 'يمكن لمجرمي الإنترنت استخدام المعلومات الشخصية لتنفيذ هجمات إلكترونية.',
        correctAnswer: 'true',
        explanation: 'صحيح، مثل التصيد الاحتيالي وسرقة الهوية.',
      },
      {
        id: 's2_q5',
        number: 5,
        statement: 'يمكن تثبيت البرمجيات الضارة على الجهاز الشخصي من خلال خداع المستخدم للكشف عن معلومات حساسة.',
        correctAnswer: 'true',
        explanation: 'صحيح، ويُعرف ذلك بأساليب الهندسة الاجتماعية والخداع.',
      },
      {
        id: 's2_q6',
        number: 6,
        statement: 'لا يستطيع رؤية ما تنشر عبر الإنترنت إلا أصدقائك ومتابعيك.',
        correctAnswer: 'false',
        explanation: 'خطأ، قد يراه آخرون إذا كانت الإعدادات عامة أو عبر إعادة المشاركة.',
      },
      {
        id: 's2_q7',
        number: 7,
        statement: 'تتضمن المعلومات الشخصية التي لا ينبغي مشاركتها عبر الإنترنت أرقام بطاقات الائتمان أو بطاقات الخصم.',
        correctAnswer: 'true',
        explanation: 'صحيح، يجب عدم مشاركة البيانات المالية الحساسة إطلاقًا.',
      },
      {
        id: 's2_q8',
        number: 8,
        statement: 'تحتوي مواقع الشبكات الاجتماعية على إعدادات خصوصية محددة سابقاً أو افتراضية يمكن تعديلها لمزيد من الحماية.',
        correctAnswer: 'true',
        explanation: 'صحيح، يُنصح دائمًا بمراجعة وتخصيص إعدادات الخصوصية.',
      },
      {
        id: 's2_q9',
        number: 9,
        statement: 'ليس من الضروري مراجعة سياسات جهة العمل فيما يتعلق باستخدام وسائل التواصل الاجتماعي.',
        correctAnswer: 'false',
        explanation: 'خطأ، من المهم مراجعتها والالتزام بها.',
      },
      {
        id: 's2_q10',
        number: 10,
        statement: 'لا تتغير سياسات الخصوصية لمواقع الشبكات الاجتماعية بمرور الوقت.',
        correctAnswer: 'false',
        explanation: 'خطأ، تقوم المنصات بتحديث سياسات الخصوصية بشكل دوري.',
      },
      {
        id: 's2_q11',
        number: 11,
        statement: 'من الضروري قبول جميع طلبات الصداقة الواردة على حسابك في شبكات التواصل الاجتماعي.',
        correctAnswer: 'false',
        explanation: 'خطأ، يجب قبول الطلبات من الأشخاص المعروفين والموثوقين فقط.',
      },
      {
        id: 's2_q12',
        number: 12,
        statement: 'حظر العضو على مواقع التواصل الاجتماعي يوقف قدرته على التفاعل معك.',
        correctAnswer: 'true',
        explanation: 'صحيح، الحظر يمنع المستخدم من التواصل أو التفاعل مع حسابك.',
      },
    ],
  },
  {
    id: 3,
    title: 'السؤال الثالث: قواعد البيانات ومكوناتها',
    shortTitle: 'قواعد البيانات',
    unitLabel: 'الوحدة الثانية · قواعد البيانات',
    pageNumber: 220,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 12,
    trueFalseItems: [
      {
        id: 's3_q1',
        number: 1,
        statement: 'عند استخدام قواعد البيانات في الأعمال التجارية، من السهل إضافة البيانات أو تعديلها أو حذفها.',
        correctAnswer: 'true',
        explanation: 'صحيح، هذه من أبرز مميزات قواعد البيانات.',
      },
      {
        id: 's3_q2',
        number: 2,
        statement: 'نظام إدارة قواعد البيانات (DBMS) هو برنامج يسمح للمستخدمين بإدارة قاعدة البيانات وصيانتها والتحكم فيها والوصول إليها.',
        correctAnswer: 'true',
        explanation: 'صحيح، مثل مايكروسوفت أكسس.',
      },
      {
        id: 's3_q3',
        number: 3,
        statement: 'الحقل في قاعدة البيانات له خصائص تحدد البيانات التي تُدخل فيه.',
        correctAnswer: 'true',
        explanation: 'صحيح، مثل نوع البيانات وحجم الحقل.',
      },
      {
        id: 's3_q4',
        number: 4,
        statement: 'تتكون قاعدة البيانات من جداول، وهي مجموعات من الحقول التي تحتوي على بيانات لعنصر معين.',
        correctAnswer: 'true',
        explanation: 'صحيح، الجدول هو الوحدة الأساسية لتنظيم البيانات.',
      },
      {
        id: 's3_q5',
        number: 5,
        statement: 'يوفر نظام إدارة قاعدة البيانات طريقة آمنة وفعالة لتخزين البيانات وإدارتها.',
        correctAnswer: 'true',
        explanation: 'صحيح، إذ يدعم الصلاحيات والأمان والنسخ الاحتياطي.',
      },
      {
        id: 's3_q6',
        number: 6,
        statement: 'تستخدم البنوك قواعد البيانات لتخزين معلومات عن عملائها، مثل المعلومات الشخصية والحسابات المصرفية.',
        correctAnswer: 'true',
        explanation: 'صحيح، وتُعد البنوك من أكثر الجهات اعتمادًا على قواعد البيانات.',
      },
      {
        id: 's3_q7',
        number: 7,
        statement: 'تتمثل إحدى ميزات استخدام قواعد البيانات في أنها تجعل من السهل مشاركة البيانات بين المستخدمين.',
        correctAnswer: 'true',
        explanation: 'صحيح، تسهل المشاركة المنظمة والآمنة للبيانات.',
      },
      {
        id: 's3_q8',
        number: 8,
        statement: 'لإنشاء قاعدة بيانات، تحتاج أولاً إلى تحديد الغرض من قاعدة البيانات والبيانات المحددة التي سيتم تخزينها.',
        correctAnswer: 'true',
        explanation: 'صحيح، هذه هي الخطوة الأولى في التحليل والتصميم.',
      },
      {
        id: 's3_q9',
        number: 9,
        statement: 'تتضمن صيانة قاعدة البيانات أداء مهام مثل النسخ الاحتياطي للبيانات ومراقبة الأداء وتحديث هيكلة قاعدة البيانات.',
        correctAnswer: 'true',
        explanation: 'صحيح، هذه المهام الأساسية لضمان استمرارية وكفاءة القاعدة.',
      },
      {
        id: 's3_q10',
        number: 10,
        statement: 'تتكون عملية بناء قاعدة البيانات من تحديد وتحليل المتطلبات وتصميم قاعدة البيانات.',
        correctAnswer: 'true',
        explanation: 'صحيح، ضمن مراحل دورة حياة قاعدة البيانات.',
      },
      {
        id: 's3_q11',
        number: 11,
        statement: 'المفتاح الأساسي (Primary Key) مفيد لربط الجداول معًا.',
        correctAnswer: 'true',
        explanation: 'صحيح، يميز كل سجل بشكل فريد ويُستخدم في بناء العلاقات بين الجداول.',
      },
      {
        id: 's3_q12',
        number: 12,
        statement: 'العلاقات بين الجداول ضرورية لدمج البيانات في جداول بحيث يمكنك استخراج البيانات ذات الصلة من جداول مختلفة.',
        correctAnswer: 'true',
        explanation: 'صحيح، العلاقات تمنع التكرار وتسمح بربط المعلومات.',
      },
    ],
  },
  {
    id: 4,
    title: 'السؤال الرابع: العلاقات والاستعلامات والتقارير',
    shortTitle: 'العلاقات والاستعلامات',
    unitLabel: 'الوحدة الثانية · مايكروسوفت أكسس',
    pageNumber: 221,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 11,
    trueFalseItems: [
      {
        id: 's4_q1',
        number: 1,
        statement: 'هناك ثلاثة أنواع من العلاقات: علاقة رأس برأس، وعلاقة رأس بأطراف، وعلاقة أطراف بأطراف.',
        correctAnswer: 'true',
        explanation: 'صحيح، هذه هي الأنواع الثلاثة للعلاقات بين الجداول.',
      },
      {
        id: 's4_q2',
        number: 2,
        statement: 'في علاقة رأس برأس، يقترن كل سجل في الجدول الأول بأكثر من سجل واحد في الجدول الثاني حيث لا يلزم أن يكون عدد السجلات في الجدولين متساويًا.',
        correctAnswer: 'false',
        explanation: 'خطأ، في علاقة رأس برأس يقترن كل سجل بسجل واحد فقط في الجدول الآخر.',
      },
      {
        id: 's4_q3',
        number: 3,
        statement: 'فرض التكامل المرجعي هو إعداد يتسبب في عدم الحفاظ على دقة البيانات والتطابق بين الجداول ذي الصلة.',
        correctAnswer: 'false',
        explanation: 'خطأ، فرض التكامل المرجعي يحافظ على دقة وتطابق البيانات بين الجداول المرتبطة.',
      },
      {
        id: 's4_q4',
        number: 4,
        statement: 'عند تمكين التتالي، يتم حذف السجلات ذات الصلة إذا حذفت سجل في الجدول الأساسي.',
        correctAnswer: 'true',
        explanation: 'صحيح، خيار تتالي حذف السجلات يحذف السجلات المرتبطة تلقائيًا.',
      },
      {
        id: 's4_q5',
        number: 5,
        statement: 'تسمح لك الاستعلامات بتصفية وتحديد سجلات معينة من قاعدة بيانات.',
        correctAnswer: 'true',
        explanation: 'صحيح، الاستعلامات تُستخدم لاسترجاع وتصفية البيانات وفق معايير.',
      },
      {
        id: 's4_q6',
        number: 6,
        statement: 'لا يمكن للاستعلامات جمع البيانات من جداول متعددة في قاعدة بيانات.',
        correctAnswer: 'false',
        explanation: 'خطأ، يمكن للاستعلامات جمع بيانات من عدة جداول مرتبطة.',
      },
      {
        id: 's4_q7',
        number: 7,
        statement: 'تمكنك الاستعلامات من عرض السجلات التي تفي بالمعايير المحددة التي تحددها.',
        correctAnswer: 'true',
        explanation: 'صحيح، هذه وظيفة معايير الاستعلام (Criteria).',
      },
      {
        id: 's4_q8',
        number: 8,
        statement: 'يتيح لك حفظ الاستعلام إعادة استخدامه دون إعادة إنشائه، مما يوفر الوقت والجهد.',
        correctAnswer: 'true',
        explanation: 'صحيح، ويمكن تشغيله في أي وقت لعرض أحدث البيانات.',
      },
      {
        id: 's4_q9',
        number: 9,
        statement: 'تتيح لك التقارير في قواعد البيانات تقديم البيانات بطريقة منسقة ومنظمة، مما يسهل العثور على المعلومات وتحليلها.',
        correctAnswer: 'true',
        explanation: 'صحيح، التقارير مصممة لعرض وطباعة البيانات بشكل منسق.',
      },
      {
        id: 's4_q10',
        number: 10,
        statement: 'يساعدك فرز البيانات في تقارير مايكروسوفت أكسس في تنظيم البيانات وتقديمها بطريقة واضحة، ويسهل التعرف على الأنماط والاتجاهات.',
        correctAnswer: 'true',
        explanation: 'صحيح، الفرز والتجميع يعززان وضوح التقارير.',
      },
      {
        id: 's4_q11',
        number: 11,
        statement: 'عند إنشاء تقرير في مايكروسوفت أكسس، يمكنك تضمين بيانات من جدول واحد في التقرير.',
        correctAnswer: 'false',
        explanation: 'خطأ، يمكن تضمين بيانات من أكثر من جدول أو استعلام في التقرير الواحد.',
      },
    ],
  },
  {
    id: 5,
    title: 'السؤال الخامس: التجارة الإلكترونية ونماذجها',
    shortTitle: 'التجارة الإلكترونية',
    unitLabel: 'الوحدة الثالثة · التجارة الإلكترونية',
    pageNumber: 222,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 10,
    trueFalseItems: [
      {
        id: 's5_q1',
        number: 1,
        statement: 'خدمة تتبع توصيل المنتج هي إحدى الخدمات التي تعتمد عليها التجارة الإلكترونية.',
        correctAnswer: 'true',
        explanation: 'صحيح، من خدمات الشحن والتوصيل في المتاجر الإلكترونية.',
      },
      {
        id: 's5_q2',
        number: 2,
        statement: 'التسوق عبر الإنترنت (Online Shopping) معفى من الضرائب.',
        correctAnswer: 'false',
        explanation: 'خطأ، يخضع التسوق عبر الإنترنت للضرائب والرسوم النظامية.',
      },
      {
        id: 's5_q3',
        number: 3,
        statement: 'يعدُّ نظام شركة إلى شركة (Business to Business) أحد نماذج التجارة الإلكترونية الثلاثة.',
        correctAnswer: 'true',
        explanation: 'صحيح، النماذج الثلاثة هي B2B وB2C وC2C.',
      },
      {
        id: 's5_q4',
        number: 4,
        statement: 'في نموذج التجارة الإلكترونية من شركة إلى مستهلك (Business to Consumer)، يتبادل المستهلكون المنتجات والخدمات والمعلومات مع بعضهم البعض عبر الإنترنت.',
        correctAnswer: 'false',
        explanation: 'خطأ، هذا تعريف نموذج مستهلك إلى مستهلك (C2C).',
      },
      {
        id: 's5_q5',
        number: 5,
        statement: 'توفر التجارة الإلكترونية عددًا محدودًا من عمليات الشراء ولا تدعم الدفع المتزامن.',
        correctAnswer: 'false',
        explanation: 'خطأ، توفر التجارة الإلكترونية خيارات واسعة وتدعم الدفع الإلكتروني المتزامن.',
      },
      {
        id: 's5_q6',
        number: 6,
        statement: 'موقع إيباي (eBay)، هو أحد أمثلة الأسواق الإلكترونية المستقلة.',
        correctAnswer: 'true',
        explanation: 'صحيح، يُعد eBay مثالًا على السوق الإلكتروني المستقل.',
      },
      {
        id: 's5_q7',
        number: 7,
        statement: 'جنرال إلكتريك (General Electric) هو أحد أمثلة الأسواق الموجَّهة للمورد.',
        correctAnswer: 'true',
        explanation: 'صحيح، كما ورد في أمثلة المقرر الدراسي.',
      },
      {
        id: 's5_q8',
        number: 8,
        statement: 'تقدم أسواق السلع الافتراضية (Virtual Goods) الخدمات أو المنتجات التي تعزز فرص التبرّع الفردية للحالات المحتاجة في مختلف المجالات.',
        correctAnswer: 'false',
        explanation: 'خطأ، أسواق السلع الافتراضية تختص بالمنتجات الرقمية والافتراضية داخل الألعاب والتطبيقات.',
      },
      {
        id: 's5_q9',
        number: 9,
        statement: 'أداة LocalWP هي أداة عبر الإنترنت لإنشاء متجر إلكتروني باستخدام ووردبريس (WordPress).',
        correctAnswer: 'false',
        explanation: 'خطأ، LocalWP أداة تعمل محليًا على جهاز الحاسب وليس عبر الإنترنت.',
      },
      {
        id: 's5_q10',
        number: 10,
        statement: 'عند التسوق عبر الإنترنت، يمكنك دائمًا حذف منتج أو تغيير كميته في سلة المشتريات قبل الشراء.',
        correctAnswer: 'true',
        explanation: 'صحيح، يمكن تعديل سلة المشتريات قبل إتمام عملية الدفع.',
      },
    ],
  },
  {
    id: 6,
    title: 'السؤال السادس: الدفع الإلكتروني وأمان المتاجر',
    shortTitle: 'الدفع الإلكتروني',
    unitLabel: 'الوحدة الثالثة · الدفع الآمن',
    pageNumber: 223,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 12,
    trueFalseItems: [
      {
        id: 's6_q1',
        number: 1,
        statement: 'التحويل الإلكتروني للأموال (Electronic Fund Transfer) هو تقنية مستخدمة على نطاق واسع في التجارة الإلكترونية.',
        correctAnswer: 'true',
        explanation: 'صحيح، يُستخدم لتحويل الأموال رقميًا بين الحسابات.',
      },
      {
        id: 's6_q2',
        number: 2,
        statement: 'التسويق الإلكتروني هو عملية تقديم محتوى وسائط رقمية مثل الصوت، والفيديو، والكتب الإلكترونية، وألعاب الفيديو، والبرامج الأخرى التي يتم شراؤها من خلال التجارة الإلكترونية.',
        correctAnswer: 'false',
        explanation: 'خطأ، هذا وصف التوزيع الإلكتروني للمحتوى الرقمي وليس التسويق الإلكتروني.',
      },
      {
        id: 's6_q3',
        number: 3,
        statement: 'لا يمكنك استخدام بطاقات الائتمان أو الخصم في التسوق عبر الإنترنت؛ لأنها تتطلب من العميل زيارة متجر فعلي لاستخدامها.',
        correctAnswer: 'false',
        explanation: 'خطأ، يمكن استخدامها بسهولة في المتاجر الإلكترونية.',
      },
      {
        id: 's6_q4',
        number: 4,
        statement: 'يمكن الدفع بواسطة الهاتف الذكي باستخدام تقنية الاتصال قريب المدى (Near-Field Communication (NFC)).',
        correctAnswer: 'true',
        explanation: 'صحيح، تُستخدم تقنية NFC للدفع اللاتلامسي بالهاتف.',
      },
      {
        id: 's6_q5',
        number: 5,
        statement: 'تحتوي المحفظة الإلكترونية على مكونين أساسيين: الأجهزة والبرنامج.',
        correctAnswer: 'false',
        explanation: 'خطأ، تتكون المحفظة الإلكترونية من البرمجيات والمعلومات/البيانات.',
      },
      {
        id: 's6_q6',
        number: 6,
        statement: 'محفظة أبل باي (Apple Pay) هو مثال لمحفظة عبر الإنترنت.',
        correctAnswer: 'true',
        explanation: 'صحيح، Apple Pay محفظة رقمية إلكترونية.',
      },
      {
        id: 's6_q7',
        number: 7,
        statement: 'باستخدام باي بال (PayPal)، يمكن لمستخدمي باي بال تحويل الأموال إلى طرف ثالث مباشرة، كما يتم الاحتفاظ بسرية معلومات المشتري من هجمات الإختراق.',
        correctAnswer: 'true',
        explanation: 'صحيح، لا تُكشف بيانات البطاقة للبائع مباشرة.',
      },
      {
        id: 's6_q8',
        number: 8,
        statement: 'عند استخدام باي بال (PayPal)، لا توجد رسوم على البائع عند الشراء، ولكن تُخصم نسبة من المال من المشتري.',
        correctAnswer: 'false',
        explanation: 'خطأ، الرسوم تُفرض على البائع وليس المشتري.',
      },
      {
        id: 's6_q9',
        number: 9,
        statement: 'إذا كان رابط الموقع URL في شريط العناوين يبدأ بـ "http" بدلاً من "https"، فهذا يعني أنه اتصال آمن (Secure).',
        correctAnswer: 'false',
        explanation: 'خطأ، الاتصال الآمن المشفر يبدأ بـ "https" وليس "http".',
      },
      {
        id: 's6_q10',
        number: 10,
        statement: 'التحقق بواسطة فيزا (Visa) ونورتون سيل (Norton Seal) من إشارات الثقة التي تشير إلى أن التعاملات في المتجر الإلكتروني مؤمنة.',
        correctAnswer: 'true',
        explanation: 'صحيح، تعد من شارات الأمان والثقة للمتاجر الإلكترونية.',
      },
      {
        id: 's6_q11',
        number: 11,
        statement: 'التخفيضات الكبيرة أو موقع ذو تصميم رديء أو لغة غير سليمة كلها علامات على احتيال محتمل عبر الإنترنت.',
        correctAnswer: 'true',
        explanation: 'صحيح، يجب الحذر من هذه المؤشرات والتحقق من موثوقية المتجر.',
      },
      {
        id: 's6_q12',
        number: 12,
        statement: 'بعد تقديم الطلبات عبر الإنترنت أو تحديث بيانات حسابك، يجب عليك الخروج من المتجر الإلكتروني كإجراء أمني.',
        correctAnswer: 'true',
        explanation: 'صحيح، تسجيل الخروج يحمي حسابك خاصة على الأجهزة المشتركة.',
      },
    ],
  },
  {
    id: 7,
    title: 'السؤال السابع: تتبع مخرجات بايثون (القوائم)',
    shortTitle: 'قوائم بايثون',
    unitLabel: 'الوحدة الرابعة · البرمجة بلغة بايثون',
    pageNumber: 224,
    kind: 'python_trace',
    instructions: 'اقرئي المقطع البرمجي التالي ثم اختاري النتيجة الصحيحة التي تظهر على الشاشة لكل أمر طباعة:',
    itemCount: 4,
    codeSnippet: `fruits=["apple","orange","banana"]
print(fruits)
fruits.remove("apple")
fruits.append("cherry")
print(fruits)
fruits.sort()
print(fruits)
fruits.reverse()
print(fruits)`,
    traceSteps: [
      {
        id: 's7_q1',
        number: 1,
        prompt: 'ناتج الطباعة الأولى: print(fruits) بعد إنشاء القائمة',
        options: [
          "['apple', 'orange', 'banana']",
          "['apple', 'banana', 'orange']",
          "['orange', 'banana', 'apple']",
        ],
        correctAnswer: "['apple', 'orange', 'banana']",
        explanation: 'تُطبع القائمة بنفس ترتيب العناصر الذي أُنشئت به.',
      },
      {
        id: 's7_q2',
        number: 2,
        prompt: 'ناتج الطباعة الثانية: بعد remove("apple") و append("cherry")',
        options: [
          "['orange', 'banana', 'cherry']",
          "['cherry', 'orange', 'banana']",
          "['apple', 'orange', 'banana', 'cherry']",
        ],
        correctAnswer: "['orange', 'banana', 'cherry']",
        explanation: 'تُحذف apple وتُضاف cherry في نهاية القائمة.',
      },
      {
        id: 's7_q3',
        number: 3,
        prompt: 'ناتج الطباعة الثالثة: بعد fruits.sort()',
        options: [
          "['banana', 'cherry', 'orange']",
          "['orange', 'cherry', 'banana']",
          "['orange', 'banana', 'cherry']",
        ],
        correctAnswer: "['banana', 'cherry', 'orange']",
        explanation: 'الدالة sort() ترتب العناصر أبجديًا تصاعديًا.',
      },
      {
        id: 's7_q4',
        number: 4,
        prompt: 'ناتج الطباعة الرابعة: بعد fruits.reverse()',
        options: [
          "['orange', 'cherry', 'banana']",
          "['banana', 'cherry', 'orange']",
          "['cherry', 'banana', 'orange']",
        ],
        correctAnswer: "['orange', 'cherry', 'banana']",
        explanation: 'الدالة reverse() تعكس ترتيب عناصر القائمة الحالية.',
      },
    ],
  },
  {
    id: 8,
    title: 'السؤال الثامن: المكتبات البرمجية',
    shortTitle: 'المكتبات البرمجية',
    unitLabel: 'الوحدة الرابعة · المكتبات في بايثون',
    pageNumber: 225,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 5,
    trueFalseItems: [
      {
        id: 's8_q1',
        number: 1,
        statement: 'المكتبة البرمجية منظمة بحيث يمكن استخدامها بواسطة برامج متعددة ذات طبيعة مختلفة.',
        correctAnswer: 'true',
        explanation: 'صحيح، هذا الغرض الرئيس من تنظيم الأكواد في مكتبات.',
      },
      {
        id: 's8_q2',
        number: 2,
        statement: 'يتم تثبيت مكتبة بايثون القياسية تلقائيًا عند تثبيت بايثون.',
        correctAnswer: 'true',
        explanation: 'صحيح، المكتبة القياسية تأتي مدمجة مع تثبيت بايثون.',
      },
      {
        id: 's8_q3',
        number: 3,
        statement: 'إذا استوردت جميع الدوال، سيتم زيادة المقطع البرمجي في البرنامج النهائي دون أي سبب.',
        correctAnswer: 'true',
        explanation: 'صحيح، لذا يُفضل استيراد الدوال المطلوبة فقط.',
      },
      {
        id: 's8_q4',
        number: 4,
        statement: 'تحتوي عينات المقطع البرمجي الخارجي دائمًا على وثائق صحيحة وكاملة.',
        correctAnswer: 'false',
        explanation: 'خطأ، ليس بالضرورة أن تكون جميع العينات الخارجية موثقة بدقة.',
      },
      {
        id: 's8_q5',
        number: 5,
        statement: 'يعدُّ إعادة استخدام التعليمات البرمجية من الممارسات الجيدة دائمًا، حيث يوفر السرعة والموثوقية في عملية البرمجة.',
        correctAnswer: 'true',
        explanation: 'صحيح، يقلل الأخطاء ويسرّع التطوير.',
      },
    ],
  },
  {
    id: 9,
    title: 'السؤال التاسع: إكمال كود tkinter لرسم الشكل',
    shortTitle: 'واجهة tkinter',
    unitLabel: 'الوحدة الرابعة · الرسوميات',
    pageNumber: 225,
    kind: 'tkinter_fill',
    instructions: 'املئي الفراغات في المقطع البرمجي الآتي لرسم المربع الأصفر بإطار أحمر داخل نافذة زرقاء بعنوان My Window:',
    itemCount: 6,
    codeSnippet: `from {s9_q1} import*
window=Tk()
window.title("{s9_q2}")
canvas=Canvas(bg="{s9_q3}",width=400,height=400)
canvas.pack()
canvas.create_rectangle(150,{s9_q4},300,{s9_q5},width=3,
outline="{s9_q6}",fill="yellow")
window.mainloop()`,
    tkinterBlanks: [
      {
        id: 's9_q1',
        number: 1,
        label: 'اسم المكتبة الرسومية',
        placeholder: 'اختر المكتبة',
        options: ['tkinter', 'turtle', 'math'],
        correctAnswer: 'tkinter',
        explanation: 'تُستخدم مكتبة tkinter لإنشاء النوافذ والواجهات الرسومية.',
      },
      {
        id: 's9_q2',
        number: 2,
        label: 'عنوان النافذة',
        placeholder: 'اختر العنوان',
        options: ['My Window', 'Yellow Box', 'Canvas'],
        correctAnswer: 'My Window',
        explanation: 'كما يظهر في شريط عنوان النافذة الموضحة بالصورة: My Window.',
      },
      {
        id: 's9_q3',
        number: 3,
        label: 'لون خلفية اللوحة (bg)',
        placeholder: 'اختر اللون',
        options: ['blue', 'green', 'white'],
        correctAnswer: 'blue',
        explanation: 'خلفية النافذة في الصورة باللون الأزرق (blue).',
      },
      {
        id: 's9_q4',
        number: 4,
        label: 'الإحداثي الرأسي الأول (y1)',
        placeholder: 'اختر الرقم',
        options: ['150', '50', '350'],
        correctAnswer: '150',
        explanation: 'لرسم مربع متمركز في لوحة 400×400 يكون y1 = 150 مطابقًا لـ x1 = 150.',
      },
      {
        id: 's9_q5',
        number: 5,
        label: 'الإحداثي الرأسي الثاني (y2)',
        placeholder: 'اختر الرقم',
        options: ['300', '200', '400'],
        correctAnswer: '300',
        explanation: 'لإكمال أضلاع المربع بطول 150 بكسل يكون y2 = 300 مطابقًا لـ x2 = 300.',
      },
      {
        id: 's9_q6',
        number: 6,
        label: 'لون الإطار الخارجي (outline)',
        placeholder: 'اختر اللون',
        options: ['red', 'black', 'yellow'],
        correctAnswer: 'red',
        explanation: 'الإطار المحيط بالمربع الأصفر في الصورة باللون الأحمر (red).',
      },
    ],
  },
  {
    id: 10,
    title: 'السؤال العاشر: تتبع مخرجات بايثون (القواميس)',
    shortTitle: 'قواميس بايثون',
    unitLabel: 'الوحدة الرابعة · القواميس',
    pageNumber: 226,
    kind: 'python_trace',
    instructions: 'اقرئي المقطع البرمجي التالي ثم اختاري النتيجة الصحيحة التي تظهر على الشاشة لكل أمر طباعة:',
    itemCount: 4,
    codeSnippet: `numbers = {1:"One", 2:"Two", 3:"Three"}
print(numbers)
k=numbers.keys()
print(k)
v=numbers.values()
print(v)
numbers.clear()
print(numbers)`,
    traceSteps: [
      {
        id: 's10_q1',
        number: 1,
        prompt: 'ناتج الطباعة الأولى: print(numbers)',
        options: [
          "{1: 'One', 2: 'Two', 3: 'Three'}",
          "['One', 'Two', 'Three']",
          "(1, 2, 3)",
        ],
        correctAnswer: "{1: 'One', 2: 'Two', 3: 'Three'}",
        explanation: 'يُطبع القاموس كاملاً مع أزواج المفتاح والقيمة.',
      },
      {
        id: 's10_q2',
        number: 2,
        prompt: 'ناتج الطباعة الثانية: print(k) بعد numbers.keys()',
        options: [
          'dict_keys([1, 2, 3])',
          "dict_values(['One', 'Two', 'Three'])",
          '[1, 2, 3]',
        ],
        correctAnswer: 'dict_keys([1, 2, 3])',
        explanation: 'الدالة keys() تعيد جميع مفاتيح القاموس.',
      },
      {
        id: 's10_q3',
        number: 3,
        prompt: 'ناتج الطباعة الثالثة: print(v) بعد numbers.values()',
        options: [
          "dict_values(['One', 'Two', 'Three'])",
          'dict_keys([1, 2, 3])',
          "{'One', 'Two', 'Three'}",
        ],
        correctAnswer: "dict_values(['One', 'Two', 'Three'])",
        explanation: 'الدالة values() تعيد جميع قيم القاموس.',
      },
      {
        id: 's10_q4',
        number: 4,
        prompt: 'ناتج الطباعة الرابعة: print(numbers) بعد numbers.clear()',
        options: ['{}', '[]', 'None'],
        correctAnswer: '{}',
        explanation: 'الدالة clear() تحذف جميع العناصر فيصبح القاموس فارغًا {}.',
      },
    ],
  },
  {
    id: 11,
    title: 'السؤال الحادي عشر: القوائم ثنائية الأبعاد',
    shortTitle: 'القوائم المتداخلة',
    unitLabel: 'الوحدة الرابعة · الفهرسة',
    pageNumber: 227,
    kind: 'mcq_list',
    instructions: 'اختاري الإجابة الصحيحة لما ستتم طباعته بواسطة المقاطع البرمجية الآتية:',
    itemCount: 3,
    mcqItems: [
      {
        id: 's11_q1',
        number: 1,
        code: `list=[1,"a",[35,"e"]]\nprint(list[2][1])`,
        options: ['1', 'a', 'e'],
        correctAnswer: 'e',
        explanation: 'الفهرس [2] يشير إلى [35,"e"]، والفهرس [1] داخله يشير إلى "e".',
      },
      {
        id: 's11_q2',
        number: 2,
        code: `list=[[1,2],["a","b"],[35,"e"]]\nprint (list [1][0])`,
        options: ['a', 'b', '1'],
        correctAnswer: 'a',
        explanation: 'الفهرس [1] يشير إلى ["a","b"]، والفهرس [0] داخله يشير إلى "a".',
      },
      {
        id: 's11_q3',
        number: 3,
        code: `list=[["a",2],[5,"d"],[3,"e"]]\nprint (list [0][1])`,
        options: ['2', '5', '3'],
        correctAnswer: '2',
        explanation: 'الفهرس [0] يشير إلى ["a",2]، والفهرس [1] داخله يشير إلى الرقم 2.',
      },
    ],
  },
  {
    id: 12,
    title: 'السؤال الثاني عشر: التعامل مع الملفات في بايثون',
    shortTitle: 'إدارة الملفات',
    unitLabel: 'الوحدة الرابعة · الملفات',
    pageNumber: 227,
    kind: 'true_false',
    instructions: 'حدّدي الجملة الصحيحة والجملة الخطأ لكل عبارة مما يأتي:',
    itemCount: 3,
    trueFalseItems: [
      {
        id: 's12_q1',
        number: 1,
        statement: 'لفتح ملف للقراءة، استخدم الوضع "k".',
        correctAnswer: 'false',
        explanation: 'خطأ، الوضع الصحيح لفتح ملف للقراءة هو "r" (Read).',
      },
      {
        id: 's12_q2',
        number: 2,
        statement: 'يحذف الملف السابق في الملف عندما تستخدم الوضع "w".',
        correctAnswer: 'true',
        explanation: 'صحيح، الوضع "w" يمسح المحتوى السابق ويكتب محتوى جديدًا.',
      },
      {
        id: 's12_q3',
        number: 3,
        statement: 'يمكنك استخدام الوضع "a" لإلحاق نص جديد في الملف.',
        correctAnswer: 'true',
        explanation: 'صحيح، الوضع "a" (Append) يضيف النص في نهاية الملف دون حذف ما قبله.',
      },
    ],
  },
];

export function getStageById(stageId: number): StageDefinition | undefined {
  return STAGES.find((stage) => stage.id === stageId);
}

export function getStageAnswerKey(stage: StageDefinition): Record<string, string> {
  const key: Record<string, string> = {};
  if (stage.trueFalseItems) {
    for (const item of stage.trueFalseItems) key[item.id] = item.correctAnswer;
  }
  if (stage.traceSteps) {
    for (const step of stage.traceSteps) key[step.id] = step.correctAnswer;
  }
  if (stage.tkinterBlanks) {
    for (const blank of stage.tkinterBlanks) key[blank.id] = blank.correctAnswer;
  }
  if (stage.mcqItems) {
    for (const item of stage.mcqItems) key[item.id] = item.correctAnswer;
  }
  return key;
}

export function scoreStageAnswers(
  stage: StageDefinition,
  answers: Record<string, string>
): { correctCount: number; totalCount: number } {
  const key = getStageAnswerKey(stage);
  const itemIds = Object.keys(key);
  let correctCount = 0;
  for (const id of itemIds) {
    if (answers[id] !== undefined && answers[id] === key[id]) {
      correctCount += 1;
    }
  }
  return { correctCount, totalCount: itemIds.length };
}

export function getTotalQuestionsCount(): number {
  return STAGES.reduce((acc, s) => acc + s.itemCount, 0);
}
