import type { FeaturedProduct, GalleryItem, MenuItem } from '../types';

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'featured-sharing-crepe',
    category: 'crepes',
    primary: true,
    name: {
      ar: 'كريب المشاركة الكبير (أوريو وفستق)',
      fr: 'Grande Crêpe à Partager (Oreo & Pistache)',
      en: 'Signature Sharing Crêpe (Oreo & Pistachio)',
    },
    subtitle: {
      ar: 'تحلية مميزة',
      fr: 'Création Signature',
      en: 'Signature Creation',
    },
    description: {
      ar: 'تحفة كريب عائلية مغطاة بالشوكولاتة الغنية، بسكويت الأوريو، خطوط الشوكولاتة البيضاء والفستق المطحون.',
      fr: 'Grande crêpe conviviale nappée de chocolat fondant, biscuits Oreo, chocolat blanc et éclats de pistache.',
      en: 'Generous sharing crêpe layered with rich chocolate, Oreo biscuits, white chocolate drizzle, and pistachio.',
    },
    image: '/assets/aistudio/image_c4f4b909.png',
    imageAlt: {
      ar: 'كريب المشاركة الكبير بالأوريو والفستق في مقهى Paradise House',
      fr: 'Grande crêpe à partager Oreo et pistache chez Paradise House',
      en: 'Signature sharing crêpe with Oreo and pistachio at Paradise House',
    },
  },
  {
    id: 'featured-cappuccino',
    category: 'coffee',
    name: {
      ar: 'كابتشينو Paradise House',
      fr: 'Cappuccino Paradise House',
      en: 'Paradise House Cappuccino',
    },
    subtitle: {
      ar: 'قهوة مختارة',
      fr: 'Café Signature',
      en: 'Signature Coffee',
    },
    description: {
      ar: 'إسبريسو متوازن مع رغوة حليب مخملية ورشة كاكاو دافئة في فنجاننا الخاص.',
      fr: 'Espresso équilibré couronné d’une mousse de lait veloutée et d’une touche de cacao.',
      en: 'Balanced espresso topped with velvety micro-foam and a warm dusting of cocoa.',
    },
    image: '/assets/aistudio/image_40733f38.png',
    imageAlt: {
      ar: 'فنجان كابتشينو يحمل شعار Paradise House',
      fr: 'Tasse de cappuccino Paradise House',
      en: 'Paradise House branded cappuccino cup',
    },
  },
  {
    id: 'featured-crepe-pistachio',
    category: 'crepes',
    name: {
      ar: 'كريب الشوكولاتة والفستق وجوز الهند',
      fr: 'Crêpe Chocolat, Pistache & Coco',
      en: 'Pistachio & Coconut Chocolate Crêpe',
    },
    subtitle: {
      ar: 'من ركن الكريب',
      fr: 'Atelier Crêpes',
      en: 'Crêperie Craft',
    },
    description: {
      ar: 'شرائح كريب غنية بالشوكولاتة الداكنة والبيضاء مع فستق مطحون وكرات جوز الهند.',
      fr: 'Crêpes nappées de chocolat noir et blanc, éclats de pistache et douceurs coco.',
      en: 'Freshly folded crêpe slices layered with dark chocolate, white drizzle, pistachio, and coconut.',
    },
    image: '/assets/aistudio/image_2f4a6c7b.png',
    imageAlt: {
      ar: 'كريب الشوكولاتة والفستق وجوز الهند في Paradise House',
      fr: 'Crêpe chocolat pistache et coco chez Paradise House',
      en: 'Pistachio and coconut chocolate crêpe at Paradise House',
    },
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'coffee-cappuccino',
    category: 'coffee',
    name: {
      ar: 'كابتشينو Paradise House',
      fr: 'Cappuccino Paradise House',
      en: 'Paradise House Cappuccino',
    },
    description: {
      ar: 'فنجان كابتشينو برغوة كريمية ناعمة ورشة كاكاو، مثالي لأوقات الصباح والمساء.',
      fr: 'Cappuccino onctueux à la mousse veloutée et cacao finement saupoudré.',
      en: 'Rich espresso layered with silky steamed milk foam and delicate cocoa.',
    },
    image: '/assets/aistudio/image_40733f38.png',
    imageAlt: {
      ar: 'كابتشينو Paradise House',
      fr: 'Cappuccino Paradise House',
      en: 'Paradise House Cappuccino',
    },
  },
  {
    id: 'coffee-espresso',
    category: 'coffee',
    isPlaceholder: true,
    name: {
      ar: 'إسبريسو وقهوة مختصة',
      fr: 'Espresso & Cafés Classiques',
      en: 'Espresso & Classic Coffee',
    },
    description: {
      ar: 'اختيارات القهوة الساخنة المتوفرة يومياً في المقهى — استفسر عن التحضيرات المتاحة عبر واتساب.',
      fr: 'Sélection de cafés chauds préparés à la demande — disponibilité à confirmer sur WhatsApp.',
      en: 'Daily brewed espresso selections — confirm today’s coffee offerings directly on WhatsApp.',
    },
    image: '/assets/aistudio/image_9831df7c.png',
    imageAlt: {
      ar: 'أجواء القهوة داخل مقهى Paradise House',
      fr: 'Espace café à l’intérieur de Paradise House',
      en: 'Coffee lounge interior at Paradise House',
    },
  },
  {
    id: 'crepe-sharing-oreo',
    category: 'crepes',
    name: {
      ar: 'كريب المشاركة الكبير (أوريو وفستق)',
      fr: 'Grande Crêpe à Partager (Oreo & Pistache)',
      en: 'Signature Sharing Crêpe (Oreo & Pistachio)',
    },
    description: {
      ar: 'تحفة كريب عائلية مغطاة بالشوكولاتة، بسكويت الأوريو، خطوط الشوكولاتة البيضاء والفستق.',
      fr: 'Grande crêpe conviviale garnie de chocolat, biscuits Oreo, chocolat blanc et pistaches.',
      en: 'Generous sharing crêpe crowned with Oreo, white chocolate drizzle, and crushed pistachio.',
    },
    image: '/assets/aistudio/image_c4f4b909.png',
    imageAlt: {
      ar: 'كريب المشاركة الكبير بالأوريو والفستق',
      fr: 'Grande crêpe à partager Oreo et pistache',
      en: 'Large sharing crêpe with Oreo and pistachio',
    },
  },
  {
    id: 'crepe-pistachio-coco',
    category: 'crepes',
    name: {
      ar: 'كريب الشوكولاتة والفستق وجوز الهند',
      fr: 'Crêpe Chocolat, Pistache & Coco',
      en: 'Pistachio & Coconut Crêpe',
    },
    description: {
      ar: 'قطع كريب مزينة بصوص الشوكولاتة، رشة الفستق الأخضر وكرات جوز الهند البيضاء.',
      fr: 'Assortiment de crêpes au chocolat, pistaches concassées et boules noix de coco.',
      en: 'Artfully plated crêpe slices topped with cocoa glaze, pistachio crumbs, and coconut truffles.',
    },
    image: '/assets/aistudio/image_2f4a6c7b.png',
    imageAlt: {
      ar: 'كريب الشوكولاتة والفستق وجوز الهند',
      fr: 'Crêpe chocolat pistache et coco',
      en: 'Pistachio and coconut crêpe',
    },
  },
  {
    id: 'dessert-marble-cheesecake',
    category: 'desserts',
    name: {
      ar: 'تشيز كيك الشوكولاتة الرخامي',
      fr: 'Cheesecake Marbré au Chocolat',
      en: 'Marble Chocolate Cheesecake',
    },
    description: {
      ar: 'تشيز كيك فاخر بطبقات الشوكولاتة الرخامية، غاناش الشوكولاتة اللامع ورقائق الشوكولاتة.',
      fr: 'Cheesecake marbré sur base biscuitée, coulis de chocolat fondant et copeaux.',
      en: 'Velvety marble cheesecake draped in dark chocolate ganache and crisp curls.',
    },
    image: '/assets/aistudio/image_53838259.png',
    imageAlt: {
      ar: 'تشيز كيك الشوكولاتة الرخامي',
      fr: 'Cheesecake marbré au chocolat',
      en: 'Marble chocolate cheesecake',
    },
  },
  {
    id: 'dessert-oreo-cup',
    category: 'desserts',
    name: {
      ar: 'كوب الشوكولاتة والأوريو',
      fr: 'Coupe Fondante Chocolat & Oreo',
      en: 'Oreo Chocolate Dessert Cup',
    },
    description: {
      ar: 'كوب تحلية غني بكريمة الشوكولاتة المخفوقة الكثيفة مع قطعة أوريو مقرمشة.',
      fr: 'Coupe gourmande de crème chocolatée onctueuse surmontée d’un biscuit Oreo.',
      en: 'Indulgent whipped chocolate mousse cup finished with a crisp Oreo half.',
    },
    image: '/assets/aistudio/image_2d11fe99.png',
    imageAlt: {
      ar: 'كوب الشوكولاتة والأوريو في Paradise House',
      fr: 'Coupe chocolat et Oreo chez Paradise House',
      en: 'Oreo chocolate dessert cup at Paradise House',
    },
  },
  {
    id: 'dessert-strawberry-tart',
    category: 'desserts',
    name: {
      ar: 'تارتليت الكريمة والفراولة',
      fr: 'Tartelette Crème & Fraise Fraîche',
      en: 'Strawberry Cream Tartlet',
    },
    description: {
      ar: 'تارت ذهبية محشوة بكريمة خفيفة ناعمة ومزينة بقطعة فراولة طازجة.',
      fr: 'Pâte sablée dorée garnie de crème légère et d’une fraise fraîche.',
      en: 'Golden pastry shell piped with light chantilly cream and crowned with fresh strawberry.',
    },
    image: '/assets/aistudio/image_41406bfb.png',
    imageAlt: {
      ar: 'تارتليت الكريمة والفراولة',
      fr: 'Tartelette crème et fraise',
      en: 'Strawberry cream tartlet',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior-main',
    category: 'interior',
    span: 'tall',
    image: '/assets/aistudio/image_9831df7c.png',
    title: {
      ar: 'القاعة العائلية — Salle Familiale',
      fr: 'Salle Familiale — Intérieur',
      en: 'Salle Familiale — Interior',
    },
    caption: {
      ar: 'جدران زمردية، إضاءة دافئة ومقاعد مخصصة للعائلات مع شعار Paradise House.',
      fr: 'Murs vert émeraude, éclairage chaleureux et espace familial accueillant.',
      en: 'Signature emerald walls, warm lighting, and comfortable family seating.',
    },
  },
  {
    id: 'gal-cheesecake',
    category: 'creations',
    span: 'wide',
    image: '/assets/aistudio/image_53838259.png',
    title: {
      ar: 'تشيز كيك الشوكولاتة الرخامي',
      fr: 'Cheesecake Marbré au Chocolat',
      en: 'Marble Chocolate Cheesecake',
    },
    caption: {
      ar: 'تحلية الشوكولاتة الفاخرة أمام الشعار المضيء للمقهى.',
      fr: 'Notre cheesecake marbré devant le logo lumineux Paradise House.',
      en: 'Signature marble cheesecake framed by the illuminated Paradise House crest.',
    },
  },
  {
    id: 'gal-exterior-opening',
    category: 'exterior',
    span: 'standard',
    image: '/assets/aistudio/image_dad516f7.png',
    title: {
      ar: 'واجهة الافتتاح — Paradise House',
      fr: 'Façade & Entrée Paradise House',
      en: 'Grand Opening Storefront',
    },
    caption: {
      ar: 'الواجهة الزمردية الأنيقة لمقهى Paradise House في تاسوست، جيجل.',
      fr: 'L’entrée vert émeraude et or de Paradise House à Tassoust, Jijel.',
      en: 'The signature emerald storefront of Paradise House in Tassoust, Jijel.',
    },
  },
  {
    id: 'gal-cappuccino',
    category: 'creations',
    span: 'standard',
    image: '/assets/aistudio/image_40733f38.png',
    title: {
      ar: 'كابتشينو Paradise House',
      fr: 'Cappuccino Signature',
      en: 'Signature Cappuccino',
    },
    caption: {
      ar: 'فنجان كابتشينو ساخن مع حبوب القهوة المحمصة.',
      fr: 'Tasse de cappuccino servie avec grains de café torréfiés.',
      en: 'Warm cappuccino served in custom Paradise House porcelain.',
    },
  },
  {
    id: 'gal-exterior-night',
    category: 'exterior',
    span: 'standard',
    image: '/assets/aistudio/image_0c578f14.png',
    title: {
      ar: 'الواجهة المسائية المضيئة',
      fr: 'Façade Nocturne Illuminée',
      en: 'Illuminated Evening Storefront',
    },
    caption: {
      ar: 'لافتة Paradise المضيئة والمدخل الخشبي الدافئ في ساعات المساء.',
      fr: 'Enseigne lumineuse et boiseries chaleureuses en soirée.',
      en: 'Illuminated signage and warm timber accents at dusk.',
    },
  },
  {
    id: 'gal-crepe-sharing',
    category: 'creations',
    span: 'standard',
    image: '/assets/aistudio/image_c4f4b909.png',
    title: {
      ar: 'كريب المشاركة بالأوريو والفستق',
      fr: 'Grande Crêpe Oreo & Pistache',
      en: 'Oreo & Pistachio Sharing Crêpe',
    },
    caption: {
      ar: 'كريب مقطعة للمشاركة ومزينة بالأوريو والشوكولاتة والفستق.',
      fr: 'Crêpe grand format garnie de biscuits Oreo, chocolat et pistaches.',
      en: 'Large sharing crêpe topped with Oreo, chocolate, and pistachio.',
    },
  },
  {
    id: 'gal-oreo-cup',
    category: 'creations',
    span: 'standard',
    image: '/assets/aistudio/image_2d11fe99.png',
    title: {
      ar: 'كوب الشوكولاتة والأوريو',
      fr: 'Coupe Chocolat & Oreo',
      en: 'Oreo Chocolate Cup',
    },
    caption: {
      ar: 'تحلية الشوكولاتة الكثيفة مع لمسة الأوريو من ركن الحلويات.',
      fr: 'Coupe chocolatée onctueuse garnie d’un biscuit Oreo.',
      en: 'Rich chocolate dessert cup crafted fresh in-house.',
    },
  },
  {
    id: 'gal-strawberry-tart',
    category: 'creations',
    span: 'standard',
    image: '/assets/aistudio/image_41406bfb.png',
    title: {
      ar: 'تارتليت الكريمة والفراولة',
      fr: 'Tartelette Crème & Fraise',
      en: 'Strawberry Cream Tartlet',
    },
    caption: {
      ar: 'تارتليت ناعمة بالكريمة المخفوقة والفراولة الطازجة.',
      fr: 'Tartelette légère à la crème fouettée et fraise fraîche.',
      en: 'Crisp tartlet filled with whipped cream and fresh strawberry.',
    },
  },
  {
    id: 'gal-crepe-pistachio',
    category: 'creations',
    span: 'standard',
    image: '/assets/aistudio/image_2f4a6c7b.png',
    title: {
      ar: 'كريب الفستق وجوز الهند',
      fr: 'Crêpe Pistache & Coco',
      en: 'Pistachio & Coconut Crêpe',
    },
    caption: {
      ar: 'شرائح كريب بالشوكولاتة والفستق وكرات جوز الهند.',
      fr: 'Tranches de crêpe au chocolat, pistache et noix de coco.',
      en: 'Chocolate crêpe slices finished with pistachio and coconut.',
    },
  },
];
