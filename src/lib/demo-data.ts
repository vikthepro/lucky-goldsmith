// ============================================================
// LUCKY — Demo Product Data
// These are placeholder designs for demonstration purposes.
// Replace with real product data from the admin dashboard.
// ============================================================

export interface JewelleryDesign {
  id: string;
  refId: string;
  name: string;
  category: string;
  description: string;
  image: string;
  images: string[];
  style: string;
  occasion: string;
  featured: boolean;
  estimatedWeightRange?: string;
  material?: string;
  customizable: boolean;
}

// Using Unsplash placeholder images for jewellery
const IMG = (id: string, w = 800, h = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const DEMO_DESIGNS: JewelleryDesign[] = [
  {
    id: '1',
    refId: 'LK-NKL001',
    name: 'Lakshmi Temple Necklace',
    category: 'necklaces',
    description:
      'An exquisite temple-inspired necklace featuring intricate Lakshmi motifs, crafted with traditional techniques passed down through generations.',
    image: IMG('1573408301185-9146fe634ad0'),
    images: [
      IMG('1573408301185-9146fe634ad0'),
      '/images/bridal-gold-set.jpg',
      IMG('1535632066927-ab7c9ab60908'),
    ],
    style: 'Traditional',
    occasion: 'Wedding',
    featured: true,
    estimatedWeightRange: '30–45 grams',
    material: 'Gold',
    customizable: true,
  },
  {
    id: '2',
    refId: 'LK-NKL002',
    name: 'Mango Haram Set',
    category: 'necklaces',
    description:
      'A classic South Indian mango-motif long haram, designed with precision detailing and a timeless aesthetic.',
    image: IMG('1535632066927-ab7c9ab60908'),
    images: [IMG('1535632066927-ab7c9ab60908')],
    style: 'Traditional',
    occasion: 'Wedding',
    featured: true,
    customizable: true,
  },
  {
    id: '3',
    refId: 'LK-RNG001',
    name: 'Classic Solitaire Band',
    category: 'rings',
    description:
      'A minimal gold band with a clean solitaire setting, perfect for everyday elegance.',
    image: IMG('1605100804763-247f67b3557e'),
    images: [IMG('1605100804763-247f67b3557e')],
    style: 'Modern',
    occasion: 'Daily Wear',
    featured: false,
    estimatedWeightRange: '4–6 grams',
    material: 'Gold',
    customizable: true,
  },
  {
    id: '4',
    refId: 'LK-BNG001',
    name: 'Antique Kada Bangle',
    category: 'bangles',
    description:
      'A statement antique-finish kada with intricate embossed patterns, inspired by heritage goldsmithing.',
    image: IMG('1787769499046-8a94b2de1f62'),
    images: [
      IMG('1787769499046-8a94b2de1f62'),
      IMG('1787769499628-cc33a6c79ad9'),
    ],
    style: 'Antique',
    occasion: 'Festive',
    featured: true,
    estimatedWeightRange: '20–30 grams',
    customizable: true,
  },
  {
    id: '5',
    refId: 'LK-EAR001',
    name: 'Jhumka Drop Earrings',
    category: 'earrings',
    description:
      'Elegant traditional jhumka earrings with delicate filigree work and a graceful drop design.',
    image: IMG('1630019852942-f89202989a59'),
    images: [IMG('1630019852942-f89202989a59')],
    style: 'Traditional',
    occasion: 'Festive',
    featured: true,
    estimatedWeightRange: '8–12 grams',
    customizable: true,
  },
  {
    id: '6',
    refId: 'LK-CHN001',
    name: 'Bismark Gold Chain',
    category: 'chains',
    description:
      'A sophisticated Bismark-pattern gold chain with excellent drape and durability, suitable for daily use.',
    image: IMG('1599643477877-530eb83abc8e'),
    images: [IMG('1599643477877-530eb83abc8e')],
    style: 'Modern',
    occasion: 'Daily Wear',
    featured: false,
    estimatedWeightRange: '15–25 grams',
    customizable: true,
  },
  {
    id: '7',
    refId: 'LK-PND001',
    name: 'Om Pendant',
    category: 'pendants',
    description:
      'A beautifully detailed Om pendant in polished gold, a symbol of spirituality and grace.',
    image: IMG('1758995115543-983c55f98a33'),
    images: [
      IMG('1758995115543-983c55f98a33'),
      IMG('1506630448388-4e683c67ddb0'),
    ],
    style: 'Traditional',
    occasion: 'Daily Wear',
    featured: false,
    estimatedWeightRange: '3–5 grams',
    customizable: true,
  },
  {
    id: '8',
    refId: 'LK-BRC001',
    name: 'Twisted Rope Bracelet',
    category: 'bracelets',
    description:
      'A contemporary twisted rope bracelet in polished gold, combining modern aesthetics with artisan quality.',
    image: IMG('1573408301185-9146fe634ad0'),
    images: [IMG('1573408301185-9146fe634ad0')],
    style: 'Modern',
    occasion: 'Daily Wear',
    featured: false,
    estimatedWeightRange: '10–15 grams',
    customizable: true,
  },
  {
    id: '9',
    refId: 'LK-MGS001',
    name: 'Black Beads Mangalsutra',
    category: 'mangalsutras',
    description:
      'A traditional mangalsutra with black beads and an elegant gold pendant, crafted for lasting beauty.',
    image: IMG('1535632066927-ab7c9ab60908'),
    images: [IMG('1535632066927-ab7c9ab60908')],
    style: 'Traditional',
    occasion: 'Wedding',
    featured: true,
    estimatedWeightRange: '12–18 grams',
    customizable: true,
  },
  {
    id: '10',
    refId: 'LK-BRD001',
    name: 'Complete Bridal Set',
    category: 'bridal',
    description:
      'A magnificent bridal jewellery ensemble including necklace, earrings, bangles, and maang tikka. Each piece designed for the perfect bridal look.',
    image: '/images/bridal-gold-set.jpg',
    images: [
      '/images/bridal-gold-set.jpg',
      IMG('1535632066927-ab7c9ab60908'),
    ],
    style: 'Bridal',
    occasion: 'Wedding',
    featured: true,
    customizable: true,
  },
  {
    id: '11',
    refId: 'LK-TMP001',
    name: 'Kemp Stone Temple Set',
    category: 'temple',
    description:
      'A stunning temple jewellery set with traditional kemp stone work, inspired by classical South Indian designs.',
    image: IMG('1630019852942-f89202989a59'),
    images: [IMG('1630019852942-f89202989a59')],
    style: 'Temple',
    occasion: 'Festive',
    featured: false,
    customizable: true,
  },
  {
    id: '12',
    refId: 'LK-DLY001',
    name: 'Minimalist Gold Studs',
    category: 'daily-wear',
    description:
      'Simple and elegant gold stud earrings, perfect for everyday wear with a touch of luxury.',
    image: IMG('1605100804763-247f67b3557e'),
    images: [IMG('1605100804763-247f67b3557e')],
    style: 'Modern',
    occasion: 'Daily Wear',
    featured: false,
    estimatedWeightRange: '2–3 grams',
    customizable: true,
  },
];

export const DEMO_TESTIMONIALS = [
  {
    id: '1',
    text: 'Demo testimonial — replace with verified customer feedback when available.',
    author: 'Customer Name',
    isDemo: true,
  },
];

export const FAQ_DATA = [
  {
    question: 'How does Lucky work?',
    answer:
      'You bring your existing gold — such as old ornaments, unused jewellery, or gold items — choose a design you love, and our craftsmen manufacture a brand-new ornament for you. We assess your gold, discuss making charges and design details, and craft the jewellery after your approval.',
  },
  {
    question: 'Can I use my old gold to make new jewellery?',
    answer:
      'Absolutely. That is exactly what Lucky specialises in. Bring your old gold, and we will transform it into a beautiful new design of your choice.',
  },
  {
    question: 'How is the gold purity assessed?',
    answer:
      'When you bring your gold to Lucky, our experts will test its purity using professional assessment methods. The purity determines how much usable gold is available for your new ornament.',
  },
  {
    question: 'What are making charges?',
    answer:
      'Making charges cover the craftsmanship, labour, and skill required to create your ornament. They vary based on the design complexity, weight, and finishing requirements. Final charges are confirmed after design selection and gold inspection.',
  },
  {
    question: 'What if my gold is not enough for my chosen design?',
    answer:
      'If your gold is insufficient for the design you want, Lucky will discuss options with you — such as choosing a lighter design or adding extra gold. All additional requirements are communicated transparently before work begins.',
  },
  {
    question: 'How long does it take to make an ornament?',
    answer:
      'The time depends on the design complexity and current workload. Simple designs may take a few days, while intricate pieces can take longer. Your estimated completion time will be discussed when the order is confirmed.',
  },
  {
    question: 'Why might the final jewellery weight differ from my gold weight?',
    answer:
      'During the melting and crafting process, there can be a small processing loss. Additionally, design elements like clasps, joints, and finishing may affect the final weight. All such details are discussed upfront.',
  },
  {
    question: 'Can I provide my own design or reference image?',
    answer:
      'Yes. You can choose from our design catalogue, provide a reference image of a design you like, or describe a completely new design idea. Our craftsmen will work with you to bring it to life.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Payment arrangements — including making charges, any additional gold cost, and payment method — are discussed and agreed upon directly with Lucky. There is no online payment required.',
  },
  {
    question: 'Do I need to visit the workshop?',
    answer:
      'Yes, you will need to visit Lucky to hand over your gold for assessment and to collect the finished ornament. This ensures transparency and allows you to inspect the craftsmanship in person.',
  },
];

