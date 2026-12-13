export type Lang = 'en' | 'ar'

export type Session = {
  code: string
  hours: number
  title: Record<Lang, string>
  ilos: Record<Lang, string[]>
  assignment: Record<Lang, string> | null
}

export type Part = {
  number: string
  name: Record<Lang, string>
  instructor: string
  sessions: Session[]
}

// The academy's catalogue. Medical Content Creation is the one open for
// applications; AI PowerPoint Creation is already recorded and available.
// The page lists them in this order.
export type Course = {
  slug: string
  href: string | null
  status: 'open' | 'available' | 'soon'
  title: Record<Lang, string>
  format: Record<Lang, string>
  blurb: Record<Lang, string>
  facts: Record<Lang, string[]>
  instructor: string | null
  // The card thumbnail is drawn in code (Courses.tsx): these are the
  // instructor cutouts it shows (transparent background, made with
  // tools/cutout.py) and the line above the title.
  thumb: { photos: string[]; tag: Record<Lang, string> }
}

export const courses: Course[] = [
  {
    slug: 'medical-content-creation',
    href: '/courses/medical-content-creation/',
    status: 'open',
    title: { en: 'Medical Content Creation', ar: 'صناعة المحتوى الطبي' },
    format: { en: '100% live · 12 sessions', ar: 'مباشر ١٠٠٪ · ١٢ جلسة' },
    blurb: {
      en: 'The full course: strategy, script writing, creative and behavioural writing, then pricing, CV and portfolio. Three instructors, an assignment after almost every session.',
      ar: 'الكورس الكامل: الاستراتيجية، وكتابة السكريبت، والكتابة الإبداعية والسلوكية، ثم التسعير والسيرة الذاتية والبورتفوليو. ثلاثة مدرّبين، وتكليف بعد كل جلسة تقريباً.',
    },
    facts: {
      en: ['12 live sessions', '~20.5 hours', '3 instructors', '11 assignments'],
      ar: ['١٢ جلسة مباشرة', '~٢٠.٥ ساعة', '٣ مدرّبين', '١١ تكليفاً'],
    },
    instructor: null,
    thumb: {
      photos: ['/images/cutout/gena.webp', '/images/cutout/ammar.webp', '/images/cutout/aliaa.webp'],
      tag: { en: 'Live · 3 instructors', ar: 'مباشر · ٣ مدرّبين' },
    },
  },
  {
    slug: 'ai-powerpoint-creation',
    href: null,
    status: 'available',
    title: { en: 'AI PowerPoint Creation', ar: 'إنشاء العروض التقديمية بالذكاء الاصطناعي' },
    format: { en: 'Recorded lectures · watch any time', ar: 'محاضرات مسجّلة · شاهدها في أي وقت' },
    blurb: {
      en: 'Turn any idea in your head into a professional presentation, faster. The fundamentals of PowerPoint, then the AI tools that help you plan, structure and design a deck.',
      ar: 'حوّل أي فكرة في دماغك إلى بريزنتيشن احترافية في أسرع وقت. أساسيات الـ PowerPoint، ثم أدوات الذكاء الاصطناعي التي تساعدك في إعداد وتنظيم وتصميم العرض.',
    },
    facts: {
      en: ['Recorded, start today', 'For assignments, lectures and freelancing', 'Dr. Ahmed Taha'],
      ar: ['مسجّل، ابدأ اليوم', 'للتكليفات والمحاضرات والعمل الحر', 'د. أحمد طه'],
    },
    instructor: 'Dr. Ahmed Taha',
    thumb: {
      photos: ['/images/cutout/ahmed.webp'],
      tag: { en: 'Recorded · start today', ar: 'مسجّل · ابدأ اليوم' },
    },
  },
]

export const instructors = [
  {
    name: 'Dr. Gena Hany',
    nameAr: 'د. جينا هاني',
    role: { en: 'Physician & content creator', ar: 'طبيبة وصانعة محتوى' },
    years: '5+',
    teaches: { en: 'Part 1 — Fundamentals of Medical Content', ar: 'الجزء الأول — أساسيات المحتوى الطبي' },
    photo: '/images/instructor-gena.jpg',
  },
  {
    name: 'Dr. Ammar Al-Amrawy',
    nameAr: 'د. عمار العمراوي',
    role: { en: 'Physician & content creator', ar: 'طبيب وصانع محتوى' },
    years: '5+',
    teaches: { en: 'Part 2 — Script Writing, and the final session', ar: 'الجزء الثاني — كتابة السكريبت، والجلسة الختامية' },
    photo: '/images/instructor-ammar.jpg',
  },
  {
    name: 'Ms. Aliaa Alaa',
    nameAr: 'أ. علياء علاء',
    role: { en: 'Content creator', ar: 'صانعة محتوى' },
    years: '5+',
    teaches: { en: 'Part 3 — Creative & Behavioral Writing', ar: 'الجزء الثالث — الكتابة الإبداعية والسلوكية' },
    photo: '/images/instructor-aliaa.jpg',
  },
]

// Teaches the recorded course, so he is listed on the academy page, not on the
// Medical Content Creation curriculum.
export const academyInstructors = [
  ...instructors.map((i) => ({ ...i, course: 'medical-content-creation' })),
  {
    name: 'Dr. Ahmed Taha',
    nameAr: 'د. أحمد طه',
    role: { en: 'Physician & presentation designer', ar: 'طبيب ومصمم عروض تقديمية' },
    years: '4',
    teaches: { en: 'AI PowerPoint Creation', ar: 'إنشاء العروض التقديمية بالذكاء الاصطناعي' },
    photo: '/images/instructor-ahmed.jpg',
    course: 'ai-powerpoint-creation',
  },
]

export const parts: Part[] = [
  {
    number: '01',
    name: { en: 'Fundamentals of Medical Content', ar: 'أساسيات المحتوى الطبي' },
    instructor: 'Dr. Gena Hany',
    sessions: [
      {
        code: '1.1',
        hours: 1.5,
        title: { en: 'The Power of Medical Content', ar: 'قوة المحتوى الطبي' },
        ilos: {
          en: [
            'Why medical content creation matters',
            'Medical ethics in content creation',
            'Will AI replace us?',
            'How to identify reliable sources of medical information',
          ],
          ar: [
            'أهمية صناعة المحتوى الطبي',
            'أخلاقيات المهنة في صناعة المحتوى',
            'هل سيحل الذكاء الاصطناعي مكاننا؟',
            'كيف تتعرّف على المصادر الطبية الموثوقة',
          ],
        },
        assignment: { en: 'Develop a personal SWOT analysis', ar: 'إعداد تحليل SWOT شخصي' },
      },
      {
        code: '1.2',
        hours: 2,
        title: { en: 'Warming Up!', ar: 'تسخين!' },
        ilos: {
          en: [
            'Develop a content brief',
            'Know your audience',
            'Identify appropriate content objectives and formats',
            'Formulate a basic content strategy',
          ],
          ar: [
            'إعداد بريف للمحتوى',
            'اعرف جمهورك',
            'تحديد أهداف المحتوى وصيغه المناسبة',
            'صياغة استراتيجية محتوى أساسية',
          ],
        },
        assignment: {
          en: 'Create a content brief and buyer persona cards',
          ar: 'إنشاء بريف محتوى وكروت شخصيات الجمهور',
        },
      },
      {
        code: '1.3',
        hours: 2,
        title: { en: "Let's Get Some Work Done!", ar: 'يداً على العمل!' },
        ilos: {
          en: [
            'How to create a successful piece of content',
            'The magic of following a structured content strategy',
            "A whole month's content plan: will you accept the challenge?",
          ],
          ar: [
            'كيف تصنع قطعة محتوى ناجحة',
            'سحر الالتزام باستراتيجية محتوى منظّمة',
            'خطة محتوى شهر كامل: هل تقبل التحدي؟',
          ],
        },
        assignment: { en: 'Craft a mini campaign', ar: 'تنفيذ حملة مصغّرة' },
      },
      {
        code: '1.4',
        hours: 1.5,
        title: { en: 'Bonus Points!', ar: 'نقاط إضافية!' },
        ilos: {
          en: ['SEO in a nutshell', 'Design concepts: content creators are artists at heart'],
          ar: ['تحسين محركات البحث باختصار', 'مبادئ التصميم: صانع المحتوى فنان في جوهره'],
        },
        assignment: {
          en: 'Add design concepts to each post created in the previous session',
          ar: 'إضافة مفهوم تصميمي لكل بوست من الجلسة السابقة',
        },
      },
    ],
  },
  {
    number: '02',
    name: { en: 'Script Writing', ar: 'كتابة السكريبت' },
    instructor: 'Dr. Ammar Al-Amrawy',
    sessions: [
      {
        code: '2.1',
        hours: 2,
        title: { en: 'The What & When', ar: 'الماذا والمتى' },
        ilos: {
          en: [
            'What a script is, and why it matters in medicine specifically',
            "Why medical scripts don't go viral (and why that's okay)",
            'Real case discussion, and the AI dilemma',
            'Choosing the right script objective',
            'Why every script has a cost, even without ads',
            'When to commit and when to shift — into and away',
          ],
          ar: [
            'ما هو السكريبت ولماذا له أهمية خاصة في المجال الطبي',
            'لماذا لا تنتشر السكريبتات الطبية — ولماذا هذا أمر طبيعي',
            'مناقشة حالة حقيقية، ومعضلة الذكاء الاصطناعي',
            'اختيار الهدف الصحيح للسكريبت',
            'لماذا لكل سكريبت تكلفة، حتى بدون إعلانات',
            'متى تستمر ومتى تتحوّل',
          ],
        },
        assignment: {
          en: 'Audit real examples, then improve them',
          ar: 'تحليل أمثلة حقيقية ثم تطويرها',
        },
      },
      {
        code: '2.2',
        hours: 2,
        title: { en: 'The How', ar: 'الكيف' },
        ilos: {
          en: [
            'Types of medical scripts and their structure: short-form video (reels), podcasts, motion graphics, long educational videos, and DVC (digital video commercial)',
          ],
          ar: [
            'أنواع السكريبتات الطبية وبنية كل منها: الفيديوهات القصيرة (ريلز)، البودكاست، الموشن جرافيك، الفيديوهات التعليمية الطويلة، والإعلان الرقمي (DVC)',
          ],
        },
        assignment: {
          en: 'Write each of the script forms covered',
          ar: 'كتابة نماذج من كل صيغة تم تناولها',
        },
      },
      {
        code: '2.3',
        hours: 2,
        title: { en: 'Up', ar: 'للأعلى' },
        ilos: {
          en: [
            'Curiosity-driven techniques',
            'Program design & characterization',
            'How production elements change a script’s impact',
            'Visualization & storyboard',
            'Now you are ready to use AI',
          ],
          ar: [
            'تقنيات إثارة الفضول',
            'تصميم البرامج وبناء الشخصيات',
            'كيف تغيّر عناصر الإنتاج تأثير السكريبت',
            'التصوّر البصري والستوري بورد',
            'الآن أنت جاهز لاستخدام الذكاء الاصطناعي',
          ],
        },
        assignment: { en: 'Design a full program plan', ar: 'تصميم خطة برنامج كاملة' },
      },
    ],
  },
  {
    number: '03',
    name: { en: 'Creative & Behavioral Writing', ar: 'الكتابة الإبداعية والسلوكية' },
    instructor: 'Ms. Aliaa Alaa',
    sessions: [
      {
        code: '3.1',
        hours: 1.5,
        title: { en: 'Beyond the Words', ar: 'ما وراء الكلمات' },
        ilos: {
          en: ['Information vs emotion', 'The psychology of impact', 'Writing myths decoded', 'Writer profiles & personal voice'],
          ar: ['المعلومة في مقابل المشاعر', 'سيكولوجية التأثير', 'تفكيك خرافات الكتابة', 'أنماط الكُتّاب والصوت الشخصي'],
        },
        assignment: {
          en: 'Analyse a medical text and identify what it lacks to become more human and more impactful',
          ar: 'تحليل نص طبي وتحديد ما ينقصه ليصبح أكثر إنسانية وتأثيراً',
        },
      },
      {
        code: '3.2',
        hours: 1.5,
        title: { en: 'Think in Angles', ar: 'فكّر بالزوايا' },
        ilos: {
          en: ['Identify creative angles', 'Identify the creative persona', 'Unlimited ideation'],
          ar: ['تحديد الزوايا الإبداعية', 'تحديد الشخصية الإبداعية', 'توليد أفكار بلا حدود'],
        },
        assignment: {
          en: 'Go beyond demographics to human context — link the persona to pain, desire and fear, using patient history responsibly',
          ar: 'تجاوز البيانات الديموغرافية إلى السياق الإنساني — ربط الشخصية بالألم والرغبة والخوف، مع استخدام مسؤول لتاريخ المريض',
        },
      },
      {
        code: '3.3',
        hours: 2,
        title: { en: 'Stories That Stay', ar: 'حكايات تبقى' },
        ilos: {
          en: ['Foundations of story', 'Story structure & arc', 'POV techniques', 'Micro-storytelling'],
          ar: ['أساسيات الحكاية', 'بنية الحكاية وتطورها', 'تقنيات وجهة النظر', 'الحكاية المصغّرة'],
        },
        assignment: {
          en: 'Choose a character and a point of view, build a situation and a turn, find the poignant moment, then condense it into a short format',
          ar: 'اختيار شخصية ووجهة نظر، وبناء موقف وتطوّر، ولحظة مؤثرة، ثم تكثيفها في صيغة قصيرة',
        },
      },
      {
        code: '3.4',
        hours: 1,
        title: { en: 'Human by Design', ar: 'إنساني بالتصميم' },
        ilos: {
          en: ['AI as a creative partner', 'Risks & the golden rule', 'Voice & tone'],
          ar: ['الذكاء الاصطناعي كشريك إبداعي', 'المخاطر والقاعدة الذهبية', 'الصوت والنبرة'],
        },
        assignment: null,
      },
    ],
  },
  {
    number: '04',
    name: { en: 'Final Session — Evaluate & Show', ar: 'الجلسة الختامية — قيّم واعرض' },
    instructor: 'Dr. Ammar Al-Amrawy',
    sessions: [
      {
        code: '4.1',
        hours: 2,
        title: { en: 'Evaluate & Show', ar: 'قيّم واعرض' },
        ilos: {
          en: [
            'Content evaluation — continue, change, or stop?',
            'The metrics that matter for each objective, and reading ad results',
            'Pricing and presenting projects professionally',
            'Resume & portfolio',
            'Personal branding tips',
          ],
          ar: [
            'تقييم المحتوى — استمر، غيّر، أم توقف؟',
            'المؤشرات التي تهم كل هدف، وقراءة نتائج الإعلانات',
            'تسعير المشاريع وعرضها باحترافية',
            'السيرة الذاتية والبورتفوليو',
            'نصائح البراندينج الشخصي',
          ],
        },
        assignment: { en: 'Design your portfolio', ar: 'تصميم البورتفوليو الخاص بك' },
      },
    ],
  },
]

export const pillars = [
  {
    title: { en: 'Instructors who are doctors', ar: 'مدرّبون أطباء' },
    body: {
      en: 'Physicians who also create content, so the marketing advice and the medical judgement come from the same person.',
      ar: 'أطباء يصنعون محتوى بأنفسهم، فتأتي النصيحة التسويقية والحكم الطبي من الشخص نفسه.',
    },
  },
  {
    title: { en: 'An assignment after every session', ar: 'تكليف بعد كل جلسة' },
    body: {
      en: 'Eleven of the twelve sessions end with real work — a brief, a campaign, a storyboard, a portfolio.',
      ar: 'إحدى عشرة جلسة من أصل اثنتي عشرة تنتهي بعمل حقيقي — بريف، حملة، ستوري بورد، بورتفوليو.',
    },
  },
  {
    title: { en: 'Work on real client projects', ar: 'العمل على مشاريع عملاء حقيقية' },
    body: {
      en: 'Strong work can be published on actual client platforms, not kept in a folder.',
      ar: 'العمل المتميز يمكن نشره على منصات عملاء حقيقية، لا أن يبقى في مجلد.',
    },
  },
  {
    title: { en: '100% live, never recorded', ar: '١٠٠٪ مباشر، وليس مسجلاً' },
    body: {
      en: 'Every session is live: discussion, questions, and feedback in the room.',
      ar: 'كل جلسة مباشرة: مناقشة وأسئلة وملاحظات في الوقت نفسه.',
    },
  },
  {
    title: { en: 'Feedback on your own work', ar: 'ملاحظات على عملك أنت' },
    body: {
      en: 'Continuous assessment and progress tracking, with individual written feedback.',
      ar: 'تقييم مستمر ومتابعة للتقدّم، مع ملاحظات مكتوبة لكل مشارك.',
    },
  },
  {
    title: { en: 'Backed by a working agency', ar: 'بخبرة وكالة تعمل فعلياً' },
    body: {
      en: 'Years of medical marketing at Code Blue, taught from real client projects rather than theory.',
      ar: 'سنوات من التسويق الطبي في كود بلو، تُدرّس من مشاريع عملاء حقيقية لا من النظريات.',
    },
  },
  {
    title: { en: 'The Code Blue Family', ar: 'عائلة كود بلو' },
    body: {
      en: 'Access to instructors and professional support continues after graduation.',
      ar: 'التواصل مع المدرّبين والدعم المهني يستمر بعد التخرّج.',
    },
  },
  {
    title: { en: 'Ends where the career starts', ar: 'ينتهي حيث تبدأ المهنة' },
    body: {
      en: 'The last part covers pricing, CV, portfolio, freelancing and personal branding.',
      ar: 'الجزء الأخير يتناول التسعير والسيرة الذاتية والبورتفوليو والعمل الحر والبراندينج الشخصي.',
    },
  },
]

export const outcomes = {
  en: [
    'A content strategy and a full month’s content plan you built yourself',
    'Scripts in five formats: reels, podcast, motion graphics, long-form and DVC',
    'A mini campaign, a storyboard and a full program plan',
    'A portfolio designed in the final session',
    'A CV and a pricing approach you can quote clients with',
  ],
  ar: [
    'استراتيجية محتوى وخطة محتوى لشهر كامل من إعدادك',
    'سكريبتات في خمس صيغ: ريلز، بودكاست، موشن جرافيك، فيديو طويل، وإعلان رقمي',
    'حملة مصغّرة وستوري بورد وخطة برنامج كاملة',
    'بورتفوليو تصممه في الجلسة الختامية',
    'سيرة ذاتية وطريقة تسعير تتعامل بها مع العملاء',
  ],
}

export const faq = [
  {
    q: { en: 'Do I have to be a doctor?', ar: 'هل يجب أن أكون طبيباً؟' },
    a: {
      en: 'The course is built for doctors, medical students and pharmacists, and for writers already working on medical accounts. The material assumes you are comfortable with medical information and the ethics around it.',
      ar: 'الكورس مُعدّ للأطباء وطلاب الطب والصيادلة، ولمن يكتب بالفعل لحسابات طبية. المحتوى يفترض أنك مرتاح في التعامل مع المعلومة الطبية وأخلاقياتها.',
    },
  },
  {
    q: { en: 'Are the sessions recorded?', ar: 'هل تُسجَّل الجلسات؟' },
    a: {
      en: 'The course is 100% live — that is the point of it. Recording policy for missed sessions is confirmed with your group before the start.',
      ar: 'الكورس مباشر ١٠٠٪ وهذا جوهره. سياسة التسجيل في حال تفويت جلسة تُحدَّد مع مجموعتك قبل البداية.',
    },
  },
  {
    q: { en: 'How much work is expected between sessions?', ar: 'ما حجم العمل المطلوب بين الجلسات؟' },
    a: {
      en: 'One assignment after almost every session, each designed to take an evening rather than a weekend. They build on each other, so skipping one costs you the next.',
      ar: 'تكليف واحد بعد كل جلسة تقريباً، كل منها مصمم ليأخذ مساءً واحداً لا عطلة كاملة. التكليفات متصلة، فتفويت واحد يكلّفك التالي.',
    },
  },
  {
    q: { en: 'Does applying mean I have a seat?', ar: 'هل التقديم يعني أن لي مقعداً؟' },
    a: {
      en: 'No. Applications are reviewed, then we contact you about the next cohort, the schedule and the fee.',
      ar: 'لا. تُراجَع الطلبات، ثم نتواصل معك بخصوص الدفعة القادمة والجدول والرسوم.',
    },
  },
]

export const ui = {
  en: {
    dir: 'ltr',
    brand: 'Code Blue Academy',
    nav: { curriculum: 'Curriculum', instructors: 'Instructors', apply: 'Apply', why: 'Why this course' },
    langSwitch: 'العربية',
    langHref: '/ar/',
    kicker: 'Code Blue Academy · Cohort-based',
    h1a: 'Medical content',
    h1b: 'creation course',
    lede:
      'A live, twelve-session course for doctors who want their medical knowledge to actually land — taught by physicians who create content, from the real projects of a medical marketing agency.',
    stats: [
      { n: '12', l: 'live sessions' },
      { n: '20.5', l: 'hours' },
      { n: '3', l: 'instructors' },
      { n: '11', l: 'assignments' },
    ],
    cta: 'Apply for the next cohort',
    ctaSub: 'Applications are by WhatsApp. No payment at this stage.',
    whoTitle: 'Who it is for',
    who: [
      'Doctors and medical students who post, or keep meaning to',
      'Physicians building a personal brand rather than a hobby page',
      'Medical writers and content creators working on clinical accounts',
      'Anyone whose content is medically correct and still ignored',
    ],
    whoNote:
      'Not for you if you want a certificate without the assignments: eleven of the twelve sessions end with work you have to hand in.',
    whyTitle: 'Why this course',
    whyLede: 'Eight things that are true about it, and are not true about most content courses.',
    curriculumTitle: 'The curriculum',
    curriculumLede:
      'Four parts, twelve live sessions, about twenty and a half hours. Each session lists its intended learning outcomes and the work that follows it.',
    part: 'Part',
    session: 'Session',
    hours: 'h',
    ilosLabel: 'You will be able to',
    assignmentLabel: 'Assignment',
    noAssignment: 'No assignment — the part closes here',
    instructorsTitle: 'Who teaches it',
    instructorsLede: 'Three practitioners. Two of them are doctors, and all three create content for a living.',
    teaches: 'Teaches',
    years: 'years of experience',
    outcomesTitle: 'What you leave with',
    outcomesLede: 'Not notes. Work.',
    logisticsTitle: 'Dates, fee and format',
    logisticsLede: 'The next cohort is being scheduled now.',
    logistics: [
      { k: 'Format', v: '100% live, interactive sessions online' },
      { k: 'Length', v: '12 sessions · about 20.5 hours in total' },
      { k: 'Language', v: 'Arabic, with English course materials' },
      { k: 'Start date', v: 'Announced to applicants first' },
      { k: 'Fee', v: 'Sent with your application reply' },
      { k: 'Seats', v: 'Limited, to keep the feedback personal' },
    ],
    faqTitle: 'Questions',
    formTitle: 'Apply on WhatsApp',
    formLede:
      'No forms. Send us a message and a real person from the academy replies — with the schedule, the fee and anything else you want to ask.',
    whatsapp: {
      button: 'Apply on WhatsApp',
      or: 'or message',
      steps: [
        'Message us on WhatsApp — the first line is already written for you',
        'Tell us a little about yourself and which course you want',
        'We reply with the schedule, the fee and how to book your seat',
      ],
    },
    footerNote: 'Code Blue Academy is the training arm of Code Blue Marketing Solutions.',
    backToSite: 'codebluebusiness.com',
  },
  ar: {
    dir: 'rtl',
    brand: 'أكاديمية كود بلو',
    nav: { curriculum: 'المنهج', instructors: 'المدرّبون', apply: 'التقديم', why: 'لماذا هذا الكورس' },
    langSwitch: 'English',
    langHref: '/',
    kicker: 'أكاديمية كود بلو · دفعات محدودة',
    h1a: 'كورس صناعة',
    h1b: 'المحتوى الطبي',
    lede:
      'كورس مباشر من اثنتي عشرة جلسة للأطباء الذين يريدون لمعرفتهم الطبية أن تصل فعلاً — يدرّسه أطباء يصنعون محتوى، انطلاقاً من مشاريع حقيقية لوكالة تسويق طبي.',
    stats: [
      { n: '١٢', l: 'جلسة مباشرة' },
      { n: '٢٠.٥', l: 'ساعة' },
      { n: '٣', l: 'مدرّبين' },
      { n: '١١', l: 'تكليفاً' },
    ],
    cta: 'قدّم للدفعة القادمة',
    ctaSub: 'التقديم عبر واتساب. لا يوجد دفع في هذه المرحلة.',
    whoTitle: 'لمن هذا الكورس',
    who: [
      'الأطباء وطلاب الطب الذين ينشرون، أو ينوون النشر دائماً',
      'الأطباء الذين يبنون علامة شخصية لا صفحة هواية',
      'كُتّاب المحتوى الطبي ومن يعمل على حسابات عيادات ومراكز',
      'كل من محتواه صحيح طبياً ومع ذلك لا يراه أحد',
    ],
    whoNote:
      'ليس لك إن كنت تريد شهادة بدون تكليفات: إحدى عشرة جلسة من اثنتي عشرة تنتهي بعمل عليك تسليمه.',
    whyTitle: 'لماذا هذا الكورس',
    whyLede: 'ثمانية أمور صحيحة عنه، وغير صحيحة عن معظم كورسات المحتوى.',
    curriculumTitle: 'المنهج',
    curriculumLede:
      'أربعة أجزاء، اثنتا عشرة جلسة مباشرة، نحو عشرين ساعة ونصف. كل جلسة تعرض مخرجات التعلم والعمل الذي يليها.',
    part: 'الجزء',
    session: 'الجلسة',
    hours: 'س',
    ilosLabel: 'ستكون قادراً على',
    assignmentLabel: 'التكليف',
    noAssignment: 'لا تكليف — ينتهي الجزء هنا',
    instructorsTitle: 'من يدرّسه',
    instructorsLede: 'ثلاثة ممارسين. اثنان منهم أطباء، وثلاثتهم يصنعون المحتوى كمهنة.',
    teaches: 'يدرّس',
    years: 'سنوات خبرة',
    outcomesTitle: 'ماذا تخرج به',
    outcomesLede: 'ليست ملاحظات. بل أعمال.',
    logisticsTitle: 'المواعيد والرسوم والصيغة',
    logisticsLede: 'الدفعة القادمة قيد الجدولة الآن.',
    logistics: [
      { k: 'الصيغة', v: 'جلسات مباشرة وتفاعلية ١٠٠٪ عبر الإنترنت' },
      { k: 'المدة', v: '١٢ جلسة · نحو ٢٠.٥ ساعة' },
      { k: 'اللغة', v: 'العربية، والمواد بالإنجليزية' },
      { k: 'موعد البداية', v: 'يُعلن للمتقدمين أولاً' },
      { k: 'الرسوم', v: 'تُرسل مع الرد على طلبك' },
      { k: 'المقاعد', v: 'محدودة، لتبقى الملاحظات شخصية' },
    ],
    faqTitle: 'أسئلة',
    formTitle: 'قدّم عبر واتساب',
    formLede:
      'بدون نماذج. أرسل لنا رسالة ويرد عليك شخص حقيقي من الأكاديمية — بالجدول والرسوم وأي شيء تريد أن تسأل عنه.',
    whatsapp: {
      button: 'قدّم عبر واتساب',
      or: 'أو راسلنا على',
      steps: [
        'راسلنا على واتساب — أول رسالة مكتوبة لك بالفعل',
        'عرّفنا بنفسك قليلاً وبالكورس الذي تريده',
        'نرد عليك بالجدول والرسوم وطريقة حجز مقعدك',
      ],
    },
    footerNote: 'أكاديمية كود بلو هي الذراع التدريبي لـ Code Blue Marketing Solutions.',
    backToSite: 'codebluebusiness.com',
  },
} as const

// Academy-level copy for the home page. The course page keeps using `ui`.
export const home = {
  en: {
    kicker: 'Code Blue Academy · Training for medical professionals',
    h1a: 'Skills doctors',
    h1b: 'are never taught',
    lede:
      'The training arm of Code Blue Marketing Solutions. We teach the practical skills a medical career now depends on and medical school leaves out — starting with how to make content and presentations that people actually understand.',
    stats: [
      { n: '2', l: 'courses running' },
      { n: '4', l: 'instructors' },
      { n: '13', l: 'sessions of material' },
    ],
    cta: 'See the courses',
    coursesTitle: 'Courses',
    coursesLede:
      'Two are running now. More are being built — each one starts as a real need we keep hearing from doctors.',
    status: { open: 'Applications open', available: 'Available now', soon: 'Coming soon' },
    seeCourse: 'See the full course',
    applyWhatsapp: 'Apply on WhatsApp',
    moreTitle: 'More on the way',
    moreBody:
      'The academy is new and the catalogue is growing. Tell us on WhatsApp what you are stuck on — it genuinely shapes what we build next.',
    nav: 'Courses',
    instructorsTitle: 'Who teaches here',
    instructorsLede: 'Practising doctors and content professionals, teaching what they do for a living.',
    backToAcademy: 'All courses',
  },
  ar: {
    kicker: 'أكاديمية كود بلو · تدريب لأهل المهن الطبية',
    h1a: 'مهارات لا',
    h1b: 'تُدرَّس في الطب',
    lede:
      'الذراع التدريبي لـ Code Blue Marketing Solutions. ندرّس المهارات العملية التي صارت المهنة الطبية تعتمد عليها ولا تُدرَّس في كلية الطب — بدايةً من صناعة محتوى وعروض تقديمية يفهمها الناس فعلاً.',
    stats: [
      { n: '٢', l: 'كورس متاح' },
      { n: '٤', l: 'مدرّبين' },
      { n: '١٣', l: 'جلسة من المحتوى' },
    ],
    cta: 'اطّلع على الكورسات',
    coursesTitle: 'الكورسات',
    coursesLede:
      'اثنان متاحان الآن. وغيرهما قيد الإعداد — كل كورس يبدأ من حاجة حقيقية نسمعها من الأطباء.',
    status: { open: 'التقديم مفتوح', available: 'متاح الآن', soon: 'قريباً' },
    seeCourse: 'اطّلع على الكورس كاملاً',
    applyWhatsapp: 'قدّم عبر واتساب',
    moreTitle: 'والمزيد قادم',
    moreBody:
      'الأكاديمية جديدة والقائمة تكبر. اكتب لنا على واتساب ما الذي تحتاجه — هذا فعلاً يحدد ما نبنيه بعد ذلك.',
    nav: 'الكورسات',
    instructorsTitle: 'من يدرّس هنا',
    instructorsLede: 'أطباء ممارسون ومحترفو محتوى، يدرّسون ما يعملون به فعلاً.',
    backToAcademy: 'كل الكورسات',
  },
} as const

export const totals = {
  sessions: parts.reduce((n, p) => n + p.sessions.length, 0),
  hours: parts.reduce((n, p) => n + p.sessions.reduce((h, s) => h + s.hours, 0), 0),
  assignments: parts.reduce((n, p) => n + p.sessions.filter((s) => s.assignment).length, 0),
}
