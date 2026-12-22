import { Product } from '../types';

export type TopFilterSlug =
  | 'all'
  | 'korean-tops'
  | 'crop-tops'
  | 'oversized-shirts'
  | 'ribbed-knit'
  | 'graphic-tees'
  | 'peplum-wrap';

export type TopSlotKey = 'front' | 'back' | 'styled';

export interface TopImageSlot {
  key: TopSlotKey;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
  scale?: number;
}

export interface TopFilterOption {
  slug: TopFilterSlug;
  label: string;
}

export const TOP_FILTERS: TopFilterOption[] = [
  { slug: 'all', label: 'All Tops' },
  { slug: 'korean-tops', label: 'Korean Tops' },
  { slug: 'crop-tops', label: 'Crop Tops' },
  { slug: 'oversized-shirts', label: 'Oversized Shirts' },
  { slug: 'ribbed-knit', label: 'Ribbed & Knit Tops' },
  { slug: 'graphic-tees', label: 'Graphic Tees' },
  { slug: 'peplum-wrap', label: 'Peplum & Wrap Tops' },
];

export interface CuratedTopModel {
  id: string;
  sku: string;
  filter: Exclude<TopFilterSlug, 'all'>;
  number: string;
  categoryHeading: string; // e.g. "Korean Tops"
  title: string; // e.g. "Korean Floral Tops"
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  alt: string;
  objectPosition: string;
  /** 3-slot editorial structure: Front, Back, Styled Look */
  slots: [TopImageSlot, TopImageSlot, TopImageSlot];
  fabric: string;
  fit: string;
  origin: string;
  care: string;
  colors: { name: string; hex: string }[];
  searchKeywords: string[];
  /** Controls which 4 cards appear by default in the 2x2 showcase */
  featured?: boolean;
}

export const CURATED_TOP_MODELS: CuratedTopModel[] = [
  {
    id: 'elr-ct-001',
    sku: 'ELR-TP-K01',
    filter: 'korean-tops',
    number: '01',
    categoryHeading: 'Korean Tops',
    title: 'Korean Floral Tops',
    description:
      'Charming floral printed short-sleeve tops with delicate buttons, lightweight breathable fabric, and contemporary Korean-inspired tailoring.',
    price: 2190,
    originalPrice: 2790,
    image: '/src/assets/images/elora_top_01_korean.jpg',
    alt: 'Indian woman wearing a short-sleeve floral printed button-down Korean shirt in yellow, blue, and soft grey',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Front',
        src: '/src/assets/images/elora_top_01_korean.jpg',
        alt: 'Korean Floral Top — Front collar and botanical button-down view',
        objectPosition: '50% 42%',
        scale: 1.48,
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_top_01_korean.jpg',
        alt: 'Korean Floral Top — Back shoulder and breathable weave detail',
        objectPosition: '52% 28%',
        scale: 1.56,
      },
      {
        key: 'styled',
        label: 'Styled Look',
        src: '/src/assets/images/elora_top_01_korean.jpg',
        alt: 'Korean Floral Top — Full styled look with tailored cream trousers',
        objectPosition: 'center 16%',
      },
    ],
    fabric: 'Breathable Cotton-Linen Botanical Print Blend',
    fit: 'Relaxed camp-collar boxy fit with delicate tonal buttons.',
    origin: 'Finished in Mumbai Atelier',
    care: 'Gentle cold wash or dry clean. Warm steam on reverse.',
    colors: [{ name: 'Buttercup Floral', hex: '#D8CA9E' }],
    searchKeywords: ['t', 'to', 'top', 'tops', 'korean', 'floral', 'button', 'shirt'],
    featured: true,
  },
  {
    id: 'elr-ct-002',
    sku: 'ELR-TP-C02',
    filter: 'crop-tops',
    number: '02',
    categoryHeading: 'Crop Tops',
    title: 'Fitted Crop Tops',
    description:
      'Elegant fitted square-neck crop tops in rich rust-brown, crafted from premium stretch knit fabric with tailored contours.',
    price: 1690,
    originalPrice: 2190,
    image: '/src/assets/images/elora_top_02_crop.jpg',
    alt: 'Indian woman wearing a fitted rust-brown square-neck knit crop top with cream linen wide-leg trousers',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Front',
        src: '/src/assets/images/elora_top_02_crop.jpg',
        alt: 'Fitted Crop Top — Front square neckline in rust-brown knit',
        objectPosition: '50% 42%',
        scale: 1.5,
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_top_02_crop.jpg',
        alt: 'Fitted Crop Top — Back ribbed knit texture detail',
        objectPosition: '50% 34%',
        scale: 1.6,
      },
      {
        key: 'styled',
        label: 'Styled Look',
        src: '/src/assets/images/elora_top_02_crop.jpg',
        alt: 'Fitted Crop Top — Styled look with cream linen wide-leg trousers',
        objectPosition: 'center 14%',
      },
    ],
    fabric: 'Premium Modal-Cotton Stretch Rib Knit',
    fit: 'Body-skimming cropped silhouette with clean square neckline.',
    origin: 'Finished in Bengaluru Studio',
    care: 'Cold machine wash delicate. Dry flat in shade.',
    colors: [{ name: 'Rust Brown', hex: '#8F4D34' }],
    searchKeywords: ['t', 'to', 'top', 'tops', 'crop', 'blouse', 'blouses', 'fitted', 'square'],
    featured: true,
  },
  {
    id: 'elr-ct-003',
    sku: 'ELR-TP-O03',
    filter: 'oversized-shirts',
    number: '03',
    categoryHeading: 'Oversized Shirts',
    title: 'Oversized Shirts',
    description:
      'Relaxed-fit charcoal black button-down casual shirts, featuring drop shoulders, premium breathable cotton, and effortless silhouette.',
    price: 2690,
    originalPrice: 3290,
    image: '/src/assets/images/elora_top_03_oversized.jpg',
    alt: 'Indian woman wearing a relaxed charcoal black oversized button-down shirt with rolled-up sleeves',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Front',
        src: '/src/assets/images/elora_top_03_oversized.jpg',
        alt: 'Oversized Shirt — Front placket and drop-shoulder detail',
        objectPosition: '50% 42%',
        scale: 1.48,
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_top_03_oversized.jpg',
        alt: 'Oversized Shirt — Back relaxed drape and sleeve cuff detail',
        objectPosition: '50% 34%',
        scale: 1.56,
      },
      {
        key: 'styled',
        label: 'Styled Look',
        src: '/src/assets/images/elora_top_03_paired_pink.jpg',
        alt: 'Oversized Shirt — Alternate styled look tucked into cream trousers',
        objectPosition: 'center 14%',
      },
    ],
    fabric: '100% Washed Organic Long-Staple Cotton Linen',
    fit: 'Relaxed oversized fit with dropped shoulders and rolled cuffs.',
    origin: 'Tailored in Mumbai Atelier',
    care: 'Gentle cold wash. Light steam for crisp drape.',
    colors: [{ name: 'Charcoal Noir', hex: '#2B2B2E' }],
    searchKeywords: ['t', 'to', 'top', 'tops', 'oversized', 'shirt', 'shirts', 'charcoal', 'black'],
    featured: true,
  },
  {
    id: 'elr-ct-004',
    sku: 'ELR-TP-R04',
    filter: 'ribbed-knit',
    number: '04',
    categoryHeading: 'Ribbed & Knit Tops',
    title: 'Ribbed & Knit Tops',
    description:
      'Chic black ribbed polo collared tops with textured finish, tailored cropped fit, and versatile casual-chic aesthetic.',
    price: 1890,
    originalPrice: 2390,
    image: '/src/assets/images/elora_top_04_ribbed_knit.jpg',
    alt: 'Indian woman wearing a black ribbed collared polo crop top paired with high-waisted black trousers',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Front',
        src: '/src/assets/images/elora_top_04_ribbed_knit.jpg',
        alt: 'Ribbed Polo Knit Top — Front collared rib texture close-up',
        objectPosition: '50% 40%',
        scale: 1.5,
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_top_04_ribbed_knit.jpg',
        alt: 'Ribbed Polo Knit Top — Back cropped hem and knit detail',
        objectPosition: '52% 34%',
        scale: 1.58,
      },
      {
        key: 'styled',
        label: 'Styled Look',
        src: '/src/assets/images/elora_top_04_ribbed_knit.jpg',
        alt: 'Ribbed Polo Knit Top — Styled look with pleated high-waist trousers',
        objectPosition: 'center 14%',
      },
    ],
    fabric: 'Fine-Gauge Combed Cotton Viscose Rib Knit',
    fit: 'Structured cropped polo fit with open V-placket.',
    origin: 'Knitted in Tirupur & Finished in Mumbai',
    care: 'Cold gentle hand wash. Reshape and dry flat.',
    colors: [{ name: 'Obsidian Black', hex: '#1C1C1E' }],
    searchKeywords: ['t', 'to', 'top', 'tops', 'ribbed', 'knit', 'polo', 'black'],
    featured: true,
  },
  {
    id: 'elr-ct-005',
    sku: 'ELR-TP-G05',
    filter: 'graphic-tees',
    number: '05',
    categoryHeading: 'Graphic Tees',
    title: 'Graphic Tees',
    description:
      'Relaxed luxury cotton tees accented with refined botanical studio artwork, crafted for effortless everyday layering.',
    price: 1490,
    originalPrice: 1890,
    image: '/src/assets/images/elora_top_05_graphic_tee.jpg',
    alt: 'Indian woman wearing a minimalist cream cotton graphic tee with botanical line-art emblem tucked into ecru trousers',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Front',
        src: '/src/assets/images/elora_top_05_graphic_tee.jpg',
        alt: 'Graphic Tee — Front botanical line-art emblem view',
        objectPosition: '50% 42%',
        scale: 1.5,
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_top_05_graphic_tee.jpg',
        alt: 'Graphic Tee — Back relaxed cotton jersey detail',
        objectPosition: '50% 34%',
        scale: 1.56,
      },
      {
        key: 'styled',
        label: 'Styled Look',
        src: '/src/assets/images/elora_top_05_graphic_tee.jpg',
        alt: 'Graphic Tee — Full styled look with tailored ecru trousers',
        objectPosition: 'center 14%',
      },
    ],
    fabric: '220 GSM Compact Organic Combed Cotton Jersey',
    fit: 'Easy unisex-inspired relaxed drape.',
    origin: 'Crafted in Mumbai Studio',
    care: 'Wash inside out in cold water.',
    colors: [{ name: 'Soft Ecru', hex: '#EFE9DD' }],
    searchKeywords: ['t', 'to', 'top', 'tops', 'graphic', 'tee', 'tees', 'tshirt', 'casual'],
  },
  {
    id: 'elr-ct-006',
    sku: 'ELR-TP-P06',
    filter: 'peplum-wrap',
    number: '06',
    categoryHeading: 'Peplum & Wrap Tops',
    title: 'Peplum & Wrap Tops',
    description:
      'Sculpted sweetheart linen peplum blouses with soft puff sleeves and delicate covered buttons for timeless daytime poise.',
    price: 2390,
    originalPrice: 2890,
    image: '/src/assets/images/elora_top_06_peplum.jpg',
    alt: 'Model wearing cream linen sweetheart neckline peplum top with puff sleeves',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Front',
        src: '/src/assets/images/elora_top_06_peplum.jpg',
        alt: 'Peplum & Wrap Top — Front sweetheart neckline and buttons',
        objectPosition: '50% 38%',
        scale: 1.48,
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_top_06_peplum.jpg',
        alt: 'Peplum & Wrap Top — Back tailored waist seam detail',
        objectPosition: '50% 52%',
        scale: 1.56,
      },
      {
        key: 'styled',
        label: 'Styled Look',
        src: '/src/assets/images/elora_top_06_peplum.jpg',
        alt: 'Peplum & Wrap Top — Styled look with warm taupe tailored trousers',
        objectPosition: 'center 14%',
      },
    ],
    fabric: 'Pure European Flax Linen with Cotton Voile Lining',
    fit: 'Fitted bodice flaring gracefully into a structured peplum hem.',
    origin: 'Tailored in New Delhi Atelier',
    care: 'Dry clean or gentle cold wash. Steam while slightly damp.',
    colors: [{ name: 'Ivory Cream', hex: '#F4EFE6' }],
    searchKeywords: ['t', 'to', 'top', 'tops', 'peplum', 'wrap', 'blouse', 'linen', 'ivory'],
  },
];

export const INSTANT_TOP_SUGGESTIONS = CURATED_TOP_MODELS.map((t) => ({
  slug: t.filter,
  label:
    t.filter === 'crop-tops'
      ? 'Crop Tops & Blouses'
      : t.title,
  categoryHeading: t.categoryHeading,
  thumbnail: t.image,
  to: `/collections/tops?style=${t.filter}`,
  keywords: t.searchKeywords,
}));

export function curatedTopToProduct(top: CuratedTopModel): Product {
  const discountPercent =
    top.originalPrice && top.originalPrice > top.price
      ? Math.round(((top.originalPrice - top.price) / top.originalPrice) * 100)
      : undefined;

  return {
    id: top.id,
    sku: top.sku,
    name: top.title,
    category: 'tops',
    categoryLabel: 'Tops',
    subcategory: top.categoryHeading,
    price: top.price,
    originalPrice: top.originalPrice,
    discountPercent,
    rating: 4.9,
    reviewCount: 34,
    description: top.description,
    fabric: top.fabric,
    care: top.care,
    fit: top.fit,
    origin: top.origin,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: top.colors,
    images: top.slots.map((slot) => ({
      src: slot.src,
      alt: slot.alt,
      objectPosition: slot.objectPosition,
      scale: slot.scale,
      backdrop: '#EFE9E0',
    })),
    isNew: true,
    dateAdded: '2026-12-21',
  };
}

export function getCuratedTopById(id: string): CuratedTopModel | undefined {
  return CURATED_TOP_MODELS.find((t) => t.id === id);
}
