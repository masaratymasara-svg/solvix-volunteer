export type Lang = 'en' | 'ar';

export type Dict = {
  dir: 'ltr' | 'rtl';
  nav: {
    home: string;
    about: string;
    goals: string;
    contact: string;
    getStarted: string;
  };
  hero: {
    badge: string;
    name: string;
    tagline: string;
    description: string;
    readMore: string;
    joinNow: string;
    stats: { volunteers: string; initiatives: string; impact: string; regions: string };
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    body2: string;
    points: string[];
    imageAlt: string;
  };
  goals: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    social: string;
    formTitle: string;
    name: string;
    namePlaceholder: string;
    emailField: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    orReach: string;
    whatsapp: string;
    facebook: string;
    instagram: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contact: string;
    follow: string;
    rights: string;
    madeWith: string;
  };
  theme: { toggle: string; light: string; dark: string };
  lang: { toggle: string; switchTo: string };
  scrollTop: string;
};

export const translations: Record<Lang, Dict> = {
  en: {
    dir: 'ltr',
    nav: {
      home: 'Home',
      about: 'About Us',
      goals: 'Our Goals',
      contact: 'Contact Us',
      getStarted: 'Get Started',
    },
    hero: {
      badge: 'Volunteer Platform · Sudan',
      name: 'Solvix',
      tagline: 'From Volunteer to Real Impact',
      description:
        'We bridge citizens, volunteers, and charitable organizations — turning goodwill into organized, lasting change.',
      readMore: 'Read More',
      joinNow: 'Join Now',
      stats: {
        volunteers: 'Active Volunteers',
        initiatives: 'Initiatives',
        impact: 'People Reached',
        regions: 'Regions Covered',
      },
    },
    about: {
      eyebrow: 'Who We Are',
      title: 'A platform built to make helping effortless',
      lead:
        'Solvix is a volunteer platform that aims to make it easier to reach initiatives and to extend a helping hand to those in need.',
      body:
        'We believe that every person carries the seed of change. Solvix gathers passionate volunteers, trusted organizations, and citizens in need onto one accessible platform — so that no call for help goes unanswered.',
      body2:
        'From emergency relief and food drives to education and awareness campaigns, we connect the right people to the right moment, building a stronger, more compassionate community across Sudan.',
      points: [
        'Transparent initiative discovery',
        'Direct connection with charitable organizations',
        'Verified volunteer opportunities',
        'Real, measurable community impact',
      ],
      imageAlt: 'Volunteers organizing donations together',
    },
    goals: {
      eyebrow: 'Our Goals',
      title: 'What we set out to achieve',
      subtitle:
        'Four clear ambitions guide every initiative we connect and every volunteer we empower.',
      items: [
        {
          title: 'Easier access for citizens',
          desc: 'Make it simple for citizens to find and reach volunteers when help is needed most.',
        },
        {
          title: 'Connecting volunteers to organizations',
          desc: 'Bridge the gap between willing volunteers and the charitable organizations that need them.',
        },
        {
          title: 'A leap in volunteer work across Sudan',
          desc: 'Spark a major, measurable rise in organized volunteer activity throughout the country.',
        },
        {
          title: 'Greater awareness of volunteering',
          desc: 'Grow public awareness of the value and impact of volunteer work in building communities.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact Us',
      title: 'Get in touch with Solvix',
      subtitle:
        'Have a question, an initiative, or want to join? Reach out through any of these channels — we reply to every message.',
      email: 'Email',
      phone: 'Phone / WhatsApp',
      social: 'Find us on',
      formTitle: 'Send us a message',
      name: 'Your Name',
      namePlaceholder: 'Enter your name',
      emailField: 'Your Email',
      emailPlaceholder: 'you@example.com',
      message: 'Your Message',
      messagePlaceholder: 'Write your message here...',
      send: 'Send Message',
      sending: 'Sending...',
      success: 'Thank you! Your message has been recorded. We will reach out soon.',
      error: 'Something went wrong. Please try again or email us directly.',
      orReach: 'Or reach us directly',
      whatsapp: 'WhatsApp',
      facebook: 'Facebook',
      instagram: 'Instagram',
    },
    footer: {
      tagline: 'From volunteer to real impact — building a better tomorrow, together.',
      quickLinks: 'Quick Links',
      contact: 'Contact',
      follow: 'Follow Us',
      rights: 'All rights reserved.',
      madeWith: 'Built with purpose for the community.',
    },
    theme: { toggle: 'Toggle theme', light: 'Light', dark: 'Dark' },
    lang: { toggle: 'Switch language', switchTo: 'العربية' },
    scrollTop: 'Back to top',
  },
  ar: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      goals: 'أهدافنا',
      contact: 'تواصل معنا',
      getStarted: 'ابدأ الآن',
    },
    hero: {
      badge: 'منصة تطوعية · السودان',
      name: 'سولفكس',
      tagline: 'من تطوع إلى أثر حقيقي',
      description:
        'نربط بين المواطنين والمتطوعين والمنظمات الخيرية، لتحويل الخير إلى تغيير منظّم ودائم.',
      readMore: 'اقرأ المزيد',
      joinNow: 'انضم الآن',
      stats: {
        volunteers: 'متطوع نشط',
        initiatives: 'مبادرة',
        impact: 'شخص مستفيد',
        regions: 'منطقة مغطاة',
      },
    },
    about: {
      eyebrow: 'من نحن',
      title: 'منصة وُضعت لتسهيل المساعدة',
      lead:
        'سولفكس منصة تطوعية هدفها تسهيل الوصول للمبادرات وتسهيل المساعدة للمحتاج.',
      body:
        'نؤمن أن كل شخص يحمل بذرة التغيير. تجمع سولفكس المتطوعين الشغوفين والمنظمات الموثوقة والمواطنين المحتاجين على منصة واحدة يسهل الوصول إليها، حتى لا يضيع نداء استغاثة دون رد.',
      body2:
        'من الإغاثة العاجلة وحملات الغذاء إلى التعليم وحملات التوعية، نصل بين الأشخاص المناسبين في اللحظة المناسبة، لبناء مجتمع أقوى وأكثر تكاففاً في كل السودان.',
      points: [
        'اكتشاف المبادرات بشفافية',
        'تواصل مباشر مع المنظمات الخيرية',
        'فرص تطوع موثّقة',
        'أثر مجتمعي حقيقي قابل للقياس',
      ],
      imageAlt: 'متطوعون ينظّمون التبرعات معاً',
    },
    goals: {
      eyebrow: 'أهدافنا',
      title: 'ما نسعى لتحقيقه',
      subtitle: 'أربعة طموحات واضحة توجّه كل مبادرة نربطها وكل متطوع نمكّن.',
      items: [
        {
          title: 'تسهيل وصول المواطن للمتطوع',
          desc: 'نجعل من السهل على المواطن إيجاد المتطوعين والوصول إليهم وقت الحاجة.',
        },
        {
          title: 'ربط المتطوعين بالمنظمات',
          desc: 'نسد الفجوة بين المتطوعين الراغبين والمنظمات الخيرية التي تحتاج إليهم.',
        },
        {
          title: 'قفزة في الأعمال التطوعية بالسودان',
          desc: 'نطلق نهضة كبيرة وقابلة للقياس في العمل التطوعي المنظّم عبر البلاد.',
        },
        {
          title: 'زيادة الوعي بالأعمال التطوعية',
          desc: 'نرفع الوعي العام بقيمة العمل التطوعي وأثره في بناء المجتمعات.',
        },
      ],
    },
    contact: {
      eyebrow: 'تواصل معنا',
      title: 'تواصل مع سولفكس',
      subtitle:
        'هل لديك سؤال أو مبادرة أو ترغب بالانضمام؟ تواصل عبر أي من هذه القنوات — نرد على كل رسالة.',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف / واتساب',
      social: 'تابعنا على',
      formTitle: 'أرسل لنا رسالة',
      name: 'اسمك',
      namePlaceholder: 'أدخل اسمك',
      emailField: 'بريدك الإلكتروني',
      emailPlaceholder: 'you@example.com',
      message: 'رسالتك',
      messagePlaceholder: 'اكتب رسالتك هنا...',
      send: 'إرسال الرسالة',
      sending: 'جارٍ الإرسال...',
      success: 'شكراً لك! تم تسجيل رسالتك وسنتواصل معك قريباً.',
      error: 'حدث خطأ ما. حاول مرة أخرى أو راسلنا عبر البريد مباشرة.',
      orReach: 'أو تواصل معنا مباشرة',
      whatsapp: 'واتساب',
      facebook: 'فيسبوك',
      instagram: 'إنستغرام',
    },
    footer: {
      tagline: 'من تطوع إلى أثر حقيقي — نبني غداً أفضل، معاً.',
      quickLinks: 'روابط سريعة',
      contact: 'تواصل',
      follow: 'تابعنا',
      rights: 'جميع الحقوق محفوظة.',
      madeWith: 'صُمم بعناية من أجل المجتمع.',
    },
    theme: { toggle: 'تبديل المظهر', light: 'فاتح', dark: 'داكن' },
    lang: { toggle: 'تبديل اللغة', switchTo: 'English' },
    scrollTop: 'العودة للأعلى',
  },
};
