export const ROUTES = {
  // الصفحات الرئيسية
  HOME: '/',
  FEATURES: '/features',
  HOW_IT_WORKS: '/how-it-works',
  TESTIMONIALS: '/testimonials',
  PRICING: '/pricing',
  CONTACT: '/contact',
  
  // صفحات المصادقة
  SIGNUP: '/signup',
  LOGIN: '/login',
  
  // صفحات ثانوية
  ABOUT: '/about',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  FAQ: '/faq'
};

export const NAVIGATION = [
  { id: 1, path: ROUTES.HOME, label: 'الرئيسية', icon: '🏠' },
  { id: 2, path: ROUTES.FEATURES, label: 'المميزات', icon: '⭐' },
  { id: 3, path: ROUTES.HOW_IT_WORKS, label: 'كيف تعمل', icon: '🔄' },
  { id: 4, path: ROUTES.TESTIMONIALS, label: 'آراء العملاء', icon: '💬' },
  { id: 5, path: ROUTES.PRICING, label: 'الأسعار', icon: '💰' },
  { id: 6, path: ROUTES.CONTACT, label: 'اتصل بنا', icon: '📞' }
];

export const FOOTER_LINKS = {
  PRODUCT: [
    { label: 'المميزات', path: ROUTES.FEATURES },
    { label: 'كيف تعمل', path: ROUTES.HOW_IT_WORKS },
    { label: 'الأسعار', path: ROUTES.PRICING },
    { label: 'التجربة المجانية', path: ROUTES.SIGNUP }
  ],
  COMPANY: [
    { label: 'من نحن', path: ROUTES.ABOUT },
    { label: 'اتصل بنا', path: ROUTES.CONTACT },
    { label: 'الوظائف', path: '/careers' },
    { label: 'المدونة', path: '/blog' }
  ],
  LEGAL: [
    { label: 'سياسة الخصوصية', path: ROUTES.PRIVACY },
    { label: 'شروط الخدمة', path: ROUTES.TERMS },
    { label: 'ملفات تعريف الارتباط', path: '/cookies' }
  ]
};