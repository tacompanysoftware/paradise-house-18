import type { Language } from '../types';

export interface SiteTranslations {
  brandName: string;
  brandSubtitle: string;
  nav: {
    home: string;
    menu: string;
    about: string;
    gallery: string;
    location: string;
    contact: string;
    orderCta: string;
    openMenu: string;
    closeMenu: string;
  };
  theme: {
    toLight: string;
    toDark: string;
    lightLabel: string;
    darkLabel: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    description: string;
    whatsappCta: string;
    callCta: string;
    exploreMenu: string;
    imageAlt: string;
  };
  featured: {
    kicker: string;
    title: string;
    subtitle: string;
    orderItem: string;
  };
  menu: {
    kicker: string;
    title: string;
    subtitle: string;
    note: string;
    categories: {
      all: string;
      coffee: string;
      crepes: string;
      desserts: string;
    };
    priceOnInquiry: string;
    orderWhatsapp: string;
    emptyState: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    pillars: Array<{
      number: string;
      title: string;
      text: string;
    }>;
  };
  interior: {
    kicker: string;
    title: string;
    description: string;
    familyLounge: string;
    familyLoungeDesc: string;
    storefrontDay: string;
    storefrontNight: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      interior: string;
      exterior: string;
      creations: string;
    };
    viewPhoto: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  location: {
    kicker: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    directionsCta: string;
    whatsappDirectCta: string;
    callDirectCta: string;
    socialKicker: string;
    socialTitle: string;
    socialSubtitle: string;
    instagramLabel: string;
    instagramHandle: string;
    facebookLabel: string;
    facebookAction: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    visitUs: string;
    languageLabel: string;
    themeLabel: string;
    rights: string;
  };
  mobileBar: {
    whatsapp: string;
    call: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  ar: {
    brandName: 'Paradise House',
    brandSubtitle: 'Coffee · Crêpes · Desserts',
    nav: {
      home: 'الرئيسية',
      menu: 'قائمتنا',
      about: 'من نحن',
      gallery: 'معرض الصور',
      location: 'موقعنا',
      contact: 'اتصل بنا',
      orderCta: 'اطلب عبر واتساب',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    theme: {
      toLight: 'التبديل إلى الوضع النهاري',
      toDark: 'التبديل إلى الوضع الليلي',
      lightLabel: 'نهاري',
      darkLabel: 'ليلي',
    },
    hero: {
      eyebrow: 'PARADISE HOUSE · COFFEE · CRÊPES · DESSERTS',
      headlinePrefix: 'كل لحظة لها ',
      headlineAccent: 'مذاق أجمل',
      description:
        'قهوة، كريب وحلويات تجمع المذاق المميز بأجواء من الراحة والدفء.',
      whatsappCta: 'اطلب عبر واتساب',
      callCta: 'اتصل بنا',
      exploreMenu: 'تصفح القائمة',
      imageAlt: 'تشيز كيك الشوكولاتة الفاخر مع شعار Paradise House المضيء',
    },
    featured: {
      kicker: 'مختارات Paradise House',
      title: 'إبداعات تُحضّر لترافق أجمل جلساتكم',
      subtitle:
        'تشكيلة مختارة من القهوة الساخنة، الكريب الغني والحلويات المقدمة بعناية في مقهانا بتاسوست.',
      orderItem: 'استفسر أو اطلب الآن',
    },
    menu: {
      kicker: 'قائمة الضيافة',
      title: 'قائمتنا',
      subtitle:
        'اكتشفوا تشكيلة القهوة، الكريب والحلويات. يمكنك الاستفسار عن التوفر اليومي والأسعار والطلب مباشرة عبر واتساب.',
      note: 'ملاحظة: القائمة قابلة للتحديث وفق التحضير اليومي في المقهى — اضغط على أي صنف للتواصل المباشر عبر واتساب.',
      categories: {
        all: 'الكل',
        coffee: 'القهوة',
        crepes: 'الكريب',
        desserts: 'الحلويات',
      },
      priceOnInquiry: 'السعر والتوفر عبر واتساب',
      orderWhatsapp: 'اطلب عبر واتساب',
      emptyState: 'لا توجد عناصر في هذا القسم حالياً.',
    },
    about: {
      kicker: 'عن Paradise House',
      title: 'مكان يجمع المذاق والراحة.',
      lead: 'في قلب تاسوست ببلدية الأمير عبد القادر في جيجل، يقدم Paradise House مساحة دافئة وأنيقة لعشاق القهوة والكريب والحلويات.',
      paragraphs: [
        'صُمم المكان بهوية خضراء زمردية دافئة ولمسات ذهبية هادئة لتكون كل زيارة فرصة للاسترخاء مع العائلة أو الأصدقاء.',
        'نجمع بين تحضير القهوة، الكريب الطازج والحلويات المتنوعة في جلسات مريحة تناسب أوقات المساء والنهار على حد سواء.',
      ],
      pillars: [
        {
          number: '01',
          title: 'القهوة المختارة',
          text: 'مشروبات قهوة دافئة محضرة بعناية لتناسب جلسات الصباح والمساء.',
        },
        {
          number: '02',
          title: 'الكريب الطازج',
          text: 'تشكيلة كريب غنية بلمسات الشوكولاتة، الفستق والمكونات المختارة.',
        },
        {
          number: '03',
          title: 'أجواء عائلية هادئة',
          text: 'قاعة عائلية مخصصة وجلسات أنيقة بتفاصيل دافئة ومريحة للجميع.',
        },
      ],
    },
    interior: {
      kicker: 'أجواء المكان',
      title: 'أجواء صُممت لتستمتع بكل لحظة',
      description:
        'من الواجهة الزمردية المضيئة إلى القاعة العائلية الهادئة وجلسات القهوة المريحة، كل زاوية في Paradise House تعكس الدفء والأناقة.',
      familyLounge: 'القاعة العائلية — Salle Familiale',
      familyLoungeDesc:
        'مساحة رحبة بجدران خضراء زمردية وإضاءة دافئة ومقاعد مريحة للعائلات والأصدقاء.',
      storefrontDay: 'واجهة Paradise House — تاسوست',
      storefrontNight: 'الأجواء المسائية المضيئة للمقهى',
    },
    gallery: {
      kicker: 'معرض الصور',
      title: 'لقطات حقيقية من Paradise House',
      subtitle:
        'تصفحوا صوراً حقيقية من داخل المقهى، الواجهة الخارجية، وأصناف القهوة والكريب والحلويات.',
      filters: {
        all: 'جميع الصور',
        interior: 'القاعة الداخلية',
        exterior: 'الواجهة',
        creations: 'المأكولات والقهوة',
      },
      viewPhoto: 'عرض الصورة',
      closeLightbox: 'إغلاق العارض',
      prevPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
    },
    location: {
      kicker: 'الموقع والتواصل المباشر',
      title: 'زورونا في تاسوست، جيجل',
      subtitle:
        'يسعدنا استقبالكم يومياً في مقرنا بتاسوست أو تلقي طلباتكم واستفساراتكم مباشرة عبر الهاتف وواتساب.',
      addressLabel: 'العنوان',
      addressValue: 'تاسوست، الأمير عبد القادر، جيجل، الجزائر',
      phoneLabel: 'رقم الهاتف وواتساب',
      directionsCta: 'فتح الموقع على خرائط Google',
      whatsappDirectCta: 'مراسلة عبر واتساب',
      callDirectCta: 'اتصال هاتفي مباشر',
      socialKicker: 'حساباتنا الرسمية',
      socialTitle: 'تابعوا أجواء Paradise House',
      socialSubtitle:
        'تابعوا جديد الحلويات، الكريب والقهوة وأجواء المقهى عبر حساباتنا الرسمية.',
      instagramLabel: 'إنستغرام',
      instagramHandle: '@paradisehouse.18',
      facebookLabel: 'فيسبوك',
      facebookAction: 'زيارة صفحة Paradise House',
    },
    footer: {
      tagline: 'قهوة، كريب وحلويات في أجواء دافئة وأنيقة — تاسوست، جيجل.',
      quickLinks: 'روابط سريعة',
      visitUs: 'معلومات التواصل',
      languageLabel: 'اللغة',
      themeLabel: 'المظهر',
      rights: '© Paradise House — جميع الحقوق محفوظة.',
    },
    mobileBar: {
      whatsapp: 'واتساب',
      call: 'اتصال',
    },
  },
  fr: {
    brandName: 'Paradise House',
    brandSubtitle: 'Coffee · Crêpes · Desserts',
    nav: {
      home: 'Accueil',
      menu: 'Menu',
      about: 'À propos',
      gallery: 'Galerie',
      location: 'Localisation',
      contact: 'Contact',
      orderCta: 'Commander WhatsApp',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    theme: {
      toLight: 'Passer en mode jour',
      toDark: 'Passer en mode soirée',
      lightLabel: 'Jour',
      darkLabel: 'Soirée',
    },
    hero: {
      eyebrow: 'PARADISE HOUSE · COFFEE · CRÊPES · DESSERTS',
      headlinePrefix: 'Chaque instant a ',
      headlineAccent: 'meilleur goût',
      description:
        'Café, crêpes et desserts alliant saveurs raffinées, confort et chaleur.',
      whatsappCta: 'Commander sur WhatsApp',
      callCta: 'Appelez-nous',
      exploreMenu: 'Découvrir le menu',
      imageAlt: 'Cheesecake marbré au chocolat devant le logo Paradise House',
    },
    featured: {
      kicker: 'Sélection Paradise House',
      title: 'Des créations pensées pour accompagner vos meilleurs moments',
      subtitle:
        'Une sélection de cafés, crêpes généreuses et desserts préparés avec soin dans notre salon à Tassoust.',
      orderItem: 'Demander sur WhatsApp',
    },
    menu: {
      kicker: 'La Carte',
      title: 'Notre Menu',
      subtitle:
        'Découvrez nos cafés, crêpes et desserts. Vérifiez la disponibilité du jour et commandez directement via WhatsApp.',
      note: 'Note : La carte est modulable selon les préparations du jour — cliquez sur un article pour nous écrire sur WhatsApp.',
      categories: {
        all: 'Tout',
        coffee: 'Café',
        crepes: 'Crêpes',
        desserts: 'Desserts',
      },
      priceOnInquiry: 'Tarif & disponibilité sur WhatsApp',
      orderWhatsapp: 'Commander via WhatsApp',
      emptyState: 'Aucun article disponible dans cette catégorie.',
    },
    about: {
      kicker: 'À propos de Paradise House',
      title: 'Un lieu pour savourer et se détendre.',
      lead: 'Au cœur de Tassoust, Émir Abdelkader à Jijel, Paradise House offre un cadre chaleureux et soigné aux amateurs de café, de crêpes et de desserts.',
      paragraphs: [
        'Pensé dans des tons vert émeraude profonds et des touches dorées délicates, notre salon invite à partager un moment apaisant en famille ou entre amis.',
        'Nous réunissons l’art du café, les crêpes fraîchement préparées et les douceurs sucrées dans une atmosphère accueillante de jour comme en soirée.',
      ],
      pillars: [
        {
          number: '01',
          title: 'Culture Café',
          text: 'Des boissons chaudes préparées avec attention pour vos pauses matinales et soirées.',
        },
        {
          number: '02',
          title: 'Crêpes Fraîches',
          text: 'Des crêpes gourmandes garnies de chocolat, pistache et douceurs variées.',
        },
        {
          number: '03',
          title: 'Salle Familiale',
          text: 'Un espace dédié aux familles avec une assise confortable et un éclairage chaleureux.',
        },
      ],
    },
    interior: {
      kicker: 'L’Atmosphère',
      title: 'Un cadre pensé pour savourer chaque instant',
      description:
        'De la devanture vert émeraude illuminée jusqu’à la salle familiale, chaque détail de Paradise House privilégie la convivialité et l’élégance.',
      familyLounge: 'Salle Familiale',
      familyLoungeDesc:
        'Un espace spacieux aux murs vert émeraude, lumière douce et assises confortables.',
      storefrontDay: 'Façade Paradise House — Tassoust',
      storefrontNight: 'L’ambiance nocturne du salon',
    },
    gallery: {
      kicker: 'Galerie Photos',
      title: 'Instants authentiques chez Paradise House',
      subtitle:
        'Découvrez les photographies réelles de notre façade, notre intérieur et nos créations.',
      filters: {
        all: 'Tout voir',
        interior: 'Intérieur',
        exterior: 'Façade',
        creations: 'Créations',
      },
      viewPhoto: 'Agrandir la photo',
      closeLightbox: 'Fermer la galerie',
      prevPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
    },
    location: {
      kicker: 'Localisation & Contact Direct',
      title: 'Rendez-nous visite à Tassoust, Jijel',
      subtitle:
        'Nous vous accueillons à Tassoust et répondons à vos commandes et demandes directement par téléphone ou WhatsApp.',
      addressLabel: 'Adresse',
      addressValue: 'Tassoust, Emir Abdelkader, Jijel, Algérie',
      phoneLabel: 'Téléphone & WhatsApp',
      directionsCta: 'Ouvrir dans Google Maps',
      whatsappDirectCta: 'Écrire sur WhatsApp',
      callDirectCta: 'Appeler directement',
      socialKicker: 'Réseaux Officiels',
      socialTitle: 'Suivez l’atmosphère Paradise House',
      socialSubtitle:
        'Retrouvez nos dernières créations de crêpes, desserts et cafés sur nos pages officielles.',
      instagramLabel: 'Instagram',
      instagramHandle: '@paradisehouse.18',
      facebookLabel: 'Facebook',
      facebookAction: 'Visiter la page Paradise House',
    },
    footer: {
      tagline: 'Café, crêpes et desserts dans une atmosphère chaleureuse — Tassoust, Jijel.',
      quickLinks: 'Navigation',
      visitUs: 'Contact',
      languageLabel: 'Langue',
      themeLabel: 'Thème',
      rights: '© Paradise House — Tous droits réservés.',
    },
    mobileBar: {
      whatsapp: 'WhatsApp',
      call: 'Appeler',
    },
  },
  en: {
    brandName: 'Paradise House',
    brandSubtitle: 'Coffee · Crêpes · Desserts',
    nav: {
      home: 'Home',
      menu: 'Menu',
      about: 'About',
      gallery: 'Gallery',
      location: 'Location',
      contact: 'Contact',
      orderCta: 'Order via WhatsApp',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    theme: {
      toLight: 'Switch to Daylight Mode',
      toDark: 'Switch to Evening Mode',
      lightLabel: 'Light',
      darkLabel: 'Dark',
    },
    hero: {
      eyebrow: 'PARADISE HOUSE · COFFEE · CRÊPES · DESSERTS',
      headlinePrefix: 'Every moment tastes ',
      headlineAccent: 'sweeter here',
      description:
        'Coffee, crêpes, and desserts crafted for warmth, comfort, and memorable taste.',
      whatsappCta: 'Order on WhatsApp',
      callCta: 'Call Us',
      exploreMenu: 'Explore Menu',
      imageAlt: 'Chocolate marble cheesecake with glowing Paradise House crest',
    },
    featured: {
      kicker: 'Paradise House Selection',
      title: 'Signature creations made for unhurried moments',
      subtitle:
        'A curated glimpse of our specialty coffee, generous crêpes, and handcrafted desserts served in Tassoust.',
      orderItem: 'Inquire on WhatsApp',
    },
    menu: {
      kicker: 'The Café Menu',
      title: 'Our Menu',
      subtitle:
        'Explore our coffee, crêpes, and desserts. Confirm daily availability and order directly via WhatsApp.',
      note: 'Note: Menu items and daily pricing can be confirmed directly with the café — tap any item to message us on WhatsApp.',
      categories: {
        all: 'All',
        coffee: 'Coffee',
        crepes: 'Crêpes',
        desserts: 'Desserts',
      },
      priceOnInquiry: 'Price & availability on WhatsApp',
      orderWhatsapp: 'Order via WhatsApp',
      emptyState: 'No items available in this category.',
    },
    about: {
      kicker: 'About Paradise House',
      title: 'A Place to Enjoy, Relax and Savor.',
      lead: 'Located in Tassoust, Emir Abdelkader, Jijel, Paradise House brings together specialty coffee, fresh crêpes, and desserts in a refined emerald setting.',
      paragraphs: [
        'Designed around deep emerald walls, warm lighting, and subtle gold details, our café creates a welcoming retreat for families and friends.',
        'Whether stopping by for an afternoon coffee or sharing evening desserts, every visit is centered around comfort and hospitality.',
      ],
      pillars: [
        {
          number: '01',
          title: 'Specialty Coffee',
          text: 'Carefully prepared espresso and cappuccino pours tailored for slow conversations.',
        },
        {
          number: '02',
          title: 'Artisanal Crêpes',
          text: 'Freshly made crêpes finished with rich chocolate, pistachio, and sweet toppings.',
        },
        {
          number: '03',
          title: 'Family Seating',
          text: 'A dedicated Salle Familiale lounge designed with warm lighting and comfortable seating.',
        },
      ],
    },
    interior: {
      kicker: 'Interior Experience',
      title: 'Spaces designed to savor every moment',
      description:
        'From our illuminated emerald storefront to the calm family dining lounge, every detail at Paradise House reflects warmth and modern hospitality.',
      familyLounge: 'Salle Familiale Lounge',
      familyLoungeDesc:
        'A serene emerald-walled seating room with warm recessed lighting and welcoming tables.',
      storefrontDay: 'Paradise House Entrance — Tassoust',
      storefrontNight: 'Evening Storefront Ambiance',
    },
    gallery: {
      kicker: 'Photo Gallery',
      title: 'Inside & Outside Paradise House',
      subtitle:
        'Browse real photographs of our café storefront, family interior, and signature coffee, crêpes, and desserts.',
      filters: {
        all: 'All Photos',
        interior: 'Interior',
        exterior: 'Exterior',
        creations: 'Creations',
      },
      viewPhoto: 'View full photo',
      closeLightbox: 'Close gallery viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    location: {
      kicker: 'Location & Direct Ordering',
      title: 'Visit Us in Tassoust, Jijel',
      subtitle:
        'Welcome to our café in Tassoust, Emir Abdelkader. Reach us directly by phone or WhatsApp for orders and inquiries.',
      addressLabel: 'Address',
      addressValue: 'Tassoust, Emir Abdelkader, Jijel, Algeria',
      phoneLabel: 'Phone & WhatsApp',
      directionsCta: 'Find on Google Maps',
      whatsappDirectCta: 'Message on WhatsApp',
      callDirectCta: 'Call Directly',
      socialKicker: 'Official Channels',
      socialTitle: 'Follow the Paradise House Atmosphere',
      socialSubtitle:
        'Stay connected with our latest crêpes, desserts, coffee pours, and evening ambiance.',
      instagramLabel: 'Instagram',
      instagramHandle: '@paradisehouse.18',
      facebookLabel: 'Facebook',
      facebookAction: 'Visit Paradise House Page',
    },
    footer: {
      tagline: 'Coffee, crêpes, and desserts in a warm emerald setting — Tassoust, Jijel.',
      quickLinks: 'Quick Links',
      visitUs: 'Contact',
      languageLabel: 'Language',
      themeLabel: 'Theme',
      rights: '© Paradise House — All rights reserved.',
    },
    mobileBar: {
      whatsapp: 'WhatsApp',
      call: 'Call',
    },
  },
};
