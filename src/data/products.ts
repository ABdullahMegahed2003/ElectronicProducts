export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  shortDescription: string;
  category: string;
  images: string[];
  rating?: {
    value: number;
    count: number;
  };
  stock: number;
  createdAt: string;
  soldCount: number;
};

export const products: Product[] = [
  {
    id: "creator-laptop-stand",
    name: "حامل لابتوب للمحتوى",
    price: 950,
    description:
      "حامل معدني قابل للتعديل بزاوية مريحة مع فتحات تهوية، مناسب لتقليل حرارة اللابتوب أثناء المونتاج والبث.",
    shortDescription: "حامل معدني قابل للتعديل مع تهوية قوية.",
    category: "اكسسوارات اللابتوب",
    images: [
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.8, count: 210 },
    stock: 32,
    createdAt: "2026-03-05",
    soldCount: 118,
  },
  {
    id: "usb-c-dock",
    name: "محطة USB-C متعددة",
    price: 1650,
    description:
      "محطة توصيل احترافية تشمل HDMI وSD وUSB-A وLAN لتوسعة منافذ اللابتوب أثناء التصوير أو العمل المكتبي.",
    shortDescription: "محطة توصيل احترافية لتوسعة منافذ اللابتوب.",
    category: "اكسسوارات اللابتوب",
    images: [
      "https://images.unsplash.com/photo-1527443224154-9f9e33c8c9e1?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.6, count: 132 },
    stock: 21,
    createdAt: "2026-02-20",
    soldCount: 96,
  },
  {
    id: "creator-mic",
    name: "ميكروفون صانع المحتوى",
    price: 1250,
    description:
      "ميكروفون USB بفلتر هواء وذراع مرن، مناسب للبودكاست وتسجيل الدروس والمونتاج الصوتي.",
    shortDescription: "ميكروفون USB بفلتر وذراع مرن.",
    category: "معدات الصوت",
    images: [
      "https://images.unsplash.com/photo-1512446816042-444d641267e4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.7, count: 184 },
    stock: 14,
    createdAt: "2026-02-12",
    soldCount: 73,
  },
  {
    id: "ring-light-pro",
    name: "إضاءة حلقيّة احترافية",
    price: 880,
    description:
      "إضاءة حلقيّة بقياس 18 بوصة مع تحكم بدرجات الإضاءة والحرارة اللونية لتصوير فيديوهات واضحة.",
    shortDescription: "إضاءة حلقيّة 18 بوصة بدرجات حرارة مختلفة.",
    category: "معدات التصوير",
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.5, count: 96 },
    stock: 28,
    createdAt: "2026-03-01",
    soldCount: 61,
  },
  {
    id: "tripod-flex",
    name: "ترايبود مرن للتصوير",
    price: 520,
    description:
      "ترايبود صغير مرن مع رأس كروي، مناسب للتصوير من زوايا مختلفة أو تثبيت الهاتف واللابتوب.",
    shortDescription: "ترايبود مرن مع رأس كروي.",
    category: "معدات التصوير",
    images: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.4, count: 72 },
    stock: 40,
    createdAt: "2026-01-28",
    soldCount: 55,
  },
  {
    id: "camera-backpack",
    name: "شنطة معدات تصوير ولابتوب",
    price: 1350,
    description:
      "شنطة مبطنة بجيوب منظمة للكاميرا والعدسات واللابتوب حتى 16 بوصة، مقاومة للماء وخفيفة.",
    shortDescription: "شنطة مبطنة للكاميرا واللابتوب حتى 16 بوصة.",
    category: "معدات التصوير",
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    ],
    stock: 12,
    createdAt: "2026-02-08",
    soldCount: 44,
  },
  {
    id: "monitor-arm-pro",
    name: "ذراع شاشة احترافي",
    price: 1180,
    description:
      "ذراع شاشة مرن مع تثبيت قوي ودوران 360 درجة، مناسب لشاشات 27 بوصة لتنظيم مساحة العمل.",
    shortDescription: "ذراع شاشة مرن بدوران 360 درجة.",
    category: "اكسسوارات اللابتوب",
    images: [
      "https://images.unsplash.com/photo-1527443224154-9f9e33c8c9e1?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.6, count: 88 },
    stock: 18,
    createdAt: "2026-03-07",
    soldCount: 52,
  },
  {
    id: "ssd-1tb",
    name: "قرص SSD خارجي 1 تيرا",
    price: 2100,
    description:
      "قرص تخزين SSD خارجي بسرعة عالية USB-C لنقل ملفات الفيديو الكبيرة بسرعة.",
    shortDescription: "SSD خارجي سريع بسعة 1 تيرا.",
    category: "اكسسوارات اللابتوب",
    images: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1527443224154-9f9e33c8c9e1?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.7, count: 64 },
    stock: 25,
    createdAt: "2026-02-26",
    soldCount: 47,
  },
  {
    id: "camera-slider",
    name: "سلايدر كاميرا احترافي",
    price: 2650,
    description:
      "سلايدر معدني لتصوير لقطات سينمائية ناعمة مع حركة سلسة.",
    shortDescription: "سلايدر معدني للحركة السينمائية.",
    category: "معدات التصوير",
    images: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512446816042-444d641267e4?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.4, count: 39 },
    stock: 9,
    createdAt: "2026-01-18",
    soldCount: 18,
  },
  {
    id: "studio-headphones",
    name: "سماعات استوديو",
    price: 1450,
    description:
      "سماعات عزل احترافية لمراقبة الصوت أثناء التسجيل والمونتاج.",
    shortDescription: "سماعات عزل احترافية للصوت.",
    category: "معدات الصوت",
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512446816042-444d641267e4?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.6, count: 58 },
    stock: 16,
    createdAt: "2026-03-03",
    soldCount: 34,
  },
  {
    id: "desk-mat",
    name: "مفرش مكتب كبير",
    price: 420,
    description:
      "مفرش مكتب مضاد للانزلاق مقاوم للماء لتجهيز مساحة عمل نظيفة.",
    shortDescription: "مفرش مكتب مضاد للانزلاق.",
    category: "اكسسوارات اللابتوب",
    images: [
      "https://images.unsplash.com/photo-1527443224154-9f9e33c8c9e1?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    ],
    stock: 50,
    createdAt: "2026-02-01",
    soldCount: 90,
  },
  {
    id: "capture-card",
    name: "كرت التقاط فيديو",
    price: 2350,
    description:
      "كرت التقاط فيديو للبث المباشر والتسجيل بجودة عالية.",
    shortDescription: "كرت التقاط للبث بجودة عالية.",
    category: "معدات الصوت",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512446816042-444d641267e4?auto=format&fit=crop&w=1600&q=80",
    ],
    rating: { value: 4.5, count: 46 },
    stock: 11,
    createdAt: "2026-02-14",
    soldCount: 26,
  },
];
