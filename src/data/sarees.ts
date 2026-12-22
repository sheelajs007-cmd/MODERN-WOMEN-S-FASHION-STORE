import { Product } from '../types';
import { SAREE_FREE_SIZE } from '../utils/format';

export type SareeFilterSlug =
  | 'all'
  | 'banarasi-silk'
  | 'wedding-bridal'
  | 'stonework-party'
  | 'kanjivaram'
  | 'organza-georgette';

export type SareeSlotKey = 'front' | 'back' | 'paired';

export interface SareeImageSlot {
  key: SareeSlotKey;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
  scale?: number;
}

export interface SareeFilterOption {
  slug: SareeFilterSlug;
  label: string;
}

export const SAREE_FILTERS: SareeFilterOption[] = [
  { slug: 'all', label: 'All Sarees' },
  { slug: 'banarasi-silk', label: 'Banarasi Silk' },
  { slug: 'wedding-bridal', label: 'Wedding & Bridal' },
  { slug: 'stonework-party', label: 'Stonework & Party' },
  { slug: 'kanjivaram', label: 'Kanjivaram Silk' },
  { slug: 'organza-georgette', label: 'Organza & Georgette' },
];

export interface CuratedSareeModel {
  id: string;
  sku: string;
  filter: Exclude<SareeFilterSlug, 'all'>;
  number: string;
  styleLabel: string;
  subcategoryHeading: string; // e.g. "Banarasi Silk Saree"
  badge: string; // e.g. "01 / BANARASI SILK"
  designModel: string; // e.g. "Design Model #01"
  title: string; // e.g. "Classic Crimson Gold Zari"
  editionNote: string;
  price: number;
  originalPrice?: number;
  /** Real verified asset paths inside src/assets/images/ */
  image: string;
  alt: string;
  objectPosition: string;
  /** 3-slot editorial structure: Main / Front, Back, and Paired Dress */
  slots: [SareeImageSlot, SareeImageSlot, SareeImageSlot];
  fabric: string;
  craft: string;
  fit: string;
  origin: string;
  care: string;
  description: string;
  /** Strictly 1 unique piece (or max 2 distinct colors) per model */
  colors: { name: string; hex: string }[];
  searchKeywords: string[];
}

export const CURATED_SAREE_MODELS: CuratedSareeModel[] = [
  {
    id: 'elr-sr-001',
    sku: 'ELR-SR-01',
    filter: 'banarasi-silk',
    number: '01',
    styleLabel: 'BANARASI SILK',
    subcategoryHeading: 'Banarasi Silk Saree',
    badge: '01 / BANARASI SILK',
    designModel: 'Design Model #01',
    title: 'Classic Crimson Gold Zari',
    editionNote: '1-of-1 Heritage Weave • Single Edition',
    price: 18990,
    originalPrice: 22500,
    image: '/src/assets/images/elora_saree_01_banarasi.jpg',
    alt: 'Model wearing Classic Crimson Gold Zari Banarasi Katan Silk Saree',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Main / Front',
        src: '/src/assets/images/elora_saree_01_banarasi.jpg',
        alt: 'Classic Crimson Gold Zari Banarasi Silk Saree — Main front view',
        objectPosition: 'center 14%',
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_saree_01_banarasi.jpg',
        alt: 'Classic Crimson Gold Zari Banarasi Silk Saree — Back drape & zari pallu detail',
        objectPosition: '52% 48%',
        scale: 1.45,
      },
      {
        key: 'paired',
        label: 'Paired Dress',
        src: '/src/assets/images/elora_cat_ethnic_1797691514373.jpg',
        alt: 'Banarasi Silk Saree paired heritage blouse & ethnic styling',
        objectPosition: 'center 18%',
      },
    ],
    fabric: '100% Pure Katan Banarasi Silk with Tested Gold Zari',
    craft: 'Traditional pit-loom floral jaal brocade woven over 190 hours',
    fit: '5.5m Saree drape + 0.9m matching crimson unstitched silk blouse piece',
    origin: 'Handwoven in Varanasi, India',
    care: 'Dry clean only. Refold along alternate creases in unbleached muslin.',
    description:
      'A singular heirloom Banarasi Katan silk saree woven in deep crimson with antique gold zari floral jaal motifs and a grand ceremonial pallu. Crafted exclusively as Design Model #01.',
    colors: [{ name: 'Crimson Gold', hex: '#7F1D24' }],
    searchKeywords: ['s', 'sa', 'sar', 'saree', 'sarees', 'banarasi', 'silk', 'crimson', 'zari'],
  },
  {
    id: 'elr-sr-002',
    sku: 'ELR-SR-02',
    filter: 'wedding-bridal',
    number: '02',
    styleLabel: 'WEDDING & BRIDAL',
    subcategoryHeading: 'Wedding & Bridal Saree',
    badge: '02 / WEDDING & BRIDAL',
    designModel: 'Design Model #02',
    title: 'Royal Maroon Zardozi',
    editionNote: '1-of-1 Bridal Couture • Single Edition',
    price: 34500,
    originalPrice: 39900,
    image: '/src/assets/images/elora_saree_02_bridal.jpg',
    alt: 'Model wearing Royal Maroon Bridal Zardozi Silk Saree',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Main / Front',
        src: '/src/assets/images/elora_saree_02_bridal.jpg',
        alt: 'Royal Maroon Zardozi Bridal Saree — Main front view',
        objectPosition: 'center 14%',
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_saree_02_bridal.jpg',
        alt: 'Royal Maroon Zardozi Bridal Saree — Back border & embroidered pallu detail',
        objectPosition: '50% 42%',
        scale: 1.48,
      },
      {
        key: 'paired',
        label: 'Paired Dress',
        src: '/src/assets/images/elora_hero_stonework_saree.jpg',
        alt: 'Wedding & Bridal heritage stonework saree paired ensemble look',
        objectPosition: 'center 16%',
      },
    ],
    fabric: 'Pure Mulberry Silk with Scalloped Velvet & Dabka Border',
    craft: 'Hand-embroidered Zardozi gold threadwork and antique kora detailing',
    fit: '5.5m Saree drape + 1.0m embroidered royal maroon silk blouse piece',
    origin: 'Handcrafted by Master Karigars in Lucknow & Mumbai',
    care: 'Specialist dry clean only. Store flat in breathable archival muslin.',
    description:
      'Conceived for wedding vows and grand receptions, Design Model #02 unites luminous royal maroon silk with dense hand-couched Zardozi dabka embroidery and a scalloped velvet border.',
    colors: [{ name: 'Royal Maroon', hex: '#541522' }],
    searchKeywords: ['s', 'sa', 'sar', 'saree', 'sarees', 'wedding', 'bridal', 'maroon', 'zardozi'],
  },
  {
    id: 'elr-sr-003',
    sku: 'ELR-SR-03',
    filter: 'stonework-party',
    number: '03',
    styleLabel: 'STONEWORK & PARTY',
    subcategoryHeading: 'Stonework & Party Saree',
    badge: '03 / STONEWORK & PARTY',
    designModel: 'Design Model #03',
    title: 'Emerald Hand Cut Stone',
    editionNote: 'Limited Evening Piece • Single Edition',
    price: 21990,
    originalPrice: 25900,
    image: '/src/assets/images/elora_saree_03_emerald.jpg',
    alt: 'Model wearing Emerald Green Hand Cut Stone Party Saree',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Main / Front',
        src: '/src/assets/images/elora_saree_03_emerald.jpg',
        alt: 'Emerald Hand Cut Stone Party Saree — Main front view',
        objectPosition: 'center 14%',
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_saree_03_emerald.jpg',
        alt: 'Emerald Hand Cut Stone Party Saree — Back crystal scalloped border detail',
        objectPosition: '50% 45%',
        scale: 1.46,
      },
      {
        key: 'paired',
        label: 'Paired Dress',
        src: '/src/assets/images/elora_cat_occasion_1797691513854.jpg',
        alt: 'Stonework & Party paired evening reception silhouette',
        objectPosition: 'center 16%',
      },
    ],
    fabric: 'Fluid Pure Silk Georgette with Hand-Set Crystal Stonework',
    craft: 'Individual hand-cut crystal and antique gold stone placements along scalloped pallu',
    fit: '5.5m Saree drape + 0.9m tailored emerald silk blouse fabric',
    origin: 'Hand-embellished in Mumbai Atelier',
    care: 'Dry clean only. Steam gently from reverse.',
    description:
      'Designed to catch candlelit shimmer without excess weight, Design Model #03 layers liquid emerald silk georgette with individually hand-cut crystal and antique-gold stonework.',
    colors: [{ name: 'Emerald Green', hex: '#0F4C3A' }],
    searchKeywords: ['s', 'sa', 'sar', 'saree', 'sarees', 'stonework', 'stone', 'party', 'emerald'],
  },
  {
    id: 'elr-sr-004',
    sku: 'ELR-SR-04',
    filter: 'kanjivaram',
    number: '04',
    styleLabel: 'KANJIVARAM SILK',
    subcategoryHeading: 'Kanjivaram Silk Saree',
    badge: '04 / KANJIVARAM SILK',
    designModel: 'Design Model #04',
    title: 'Mustard & Peacock Blue',
    editionNote: '1-of-1 Korvai Weave • Dual Contrast Tone',
    price: 26500,
    originalPrice: 31000,
    image: '/src/assets/images/elora_saree_04_kanjivaram.jpg',
    alt: 'Model wearing Mustard Gold and Peacock Blue Kanjivaram Silk Saree',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Main / Front',
        src: '/src/assets/images/elora_saree_04_kanjivaram.jpg',
        alt: 'Mustard & Peacock Blue Kanjivaram Silk Saree — Main front view',
        objectPosition: 'center 14%',
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_saree_04_kanjivaram.jpg',
        alt: 'Mustard & Peacock Blue Kanjivaram Silk Saree — Back Korvai temple border detail',
        objectPosition: '54% 52%',
        scale: 1.45,
      },
      {
        key: 'paired',
        label: 'Paired Dress',
        src: '/src/assets/images/elora_hero_stonework_saree.jpg',
        alt: 'Kanjivaram Silk Saree paired temple silk styling',
        objectPosition: 'center 18%',
      },
    ],
    fabric: 'Heavyweight Pure Mulberry Kanjivaram Silk (3-ply twisted)',
    craft: 'Hand-interlocked Korvai temple border with pure gold zari checks',
    fit: '5.5m Saree drape + 0.9m contrast peacock-blue silk blouse piece',
    origin: 'Handwoven in Kanchipuram, Tamil Nadu',
    care: 'Dry clean only. Air gently after wear before folding.',
    description:
      'An architectural Kanchipuram Korvai weave pairing sunlit mustard gold checks with a rich peacock-blue temple border and pallu — crafted as a one-of-a-kind Design Model #04.',
    colors: [
      { name: 'Mustard Gold', hex: '#B8892B' },
      { name: 'Peacock Blue', hex: '#144B5C' },
    ],
    searchKeywords: ['s', 'sa', 'sar', 'saree', 'sarees', 'kanjivaram', 'silk', 'mustard', 'peacock'],
  },
  {
    id: 'elr-sr-005',
    sku: 'ELR-SR-05',
    filter: 'organza-georgette',
    number: '05',
    styleLabel: 'ORGANZA & GEORGETTE',
    subcategoryHeading: 'Organza & Georgette Saree',
    badge: '05 / ORGANZA & GEORGETTE',
    designModel: 'Design Model #05',
    title: 'Pastel Rose Floral',
    editionNote: 'Artisan Hand-Painted • Single Edition',
    price: 14990,
    originalPrice: 17990,
    image: '/src/assets/images/elora_saree_05_organza.jpg',
    alt: 'Model wearing Pastel Rose Floral Hand-Painted Organza Saree',
    objectPosition: 'center 14%',
    slots: [
      {
        key: 'front',
        label: 'Main / Front',
        src: '/src/assets/images/elora_saree_05_organza.jpg',
        alt: 'Pastel Rose Floral Organza Saree — Main front view',
        objectPosition: 'center 14%',
      },
      {
        key: 'back',
        label: 'Back',
        src: '/src/assets/images/elora_saree_05_organza.jpg',
        alt: 'Pastel Rose Floral Organza Saree — Back hand-painted pallu detail',
        objectPosition: '50% 42%',
        scale: 1.45,
      },
      {
        key: 'paired',
        label: 'Paired Dress',
        src: '/src/assets/images/elora_cat_dresses_1797691513077.jpg',
        alt: 'Organza & Georgette paired pastel silhouette look',
        objectPosition: 'center 16%',
      },
    ],
    fabric: 'Featherlight Pure Kora Silk Organza',
    craft: 'Hand-painted botanical rose and champagne-gold leaf pallu with fine zari edge',
    fit: '5.5m Saree drape + 0.9m pastel rose raw silk blouse piece',
    origin: 'Artisan-painted in Jaipur & Udaipur Studio',
    care: 'Dry clean only. Low-heat indirect steam only.',
    description:
      'Airy daytime grace defined in translucent pastel rose kora organza, delicately hand-painted with botanical florals and champagne-gold leaf trails for Design Model #05.',
    colors: [{ name: 'Pastel Rose', hex: '#DFB6BA' }],
    searchKeywords: ['organza', 'georgette', 'floral', 'pastel', 'rose', 'saree', 'sarees'],
  },
];

/**
 * Primary 4 suggestions returned instantly when typing "s", "sa", "sar", "saree"
 * (and additional matching styles when searching specific words like "organza").
 */
export const INSTANT_SAREE_SUGGESTIONS = CURATED_SAREE_MODELS.map((s) => ({
  slug: s.filter,
  label: s.subcategoryHeading,
  designModel: s.designModel,
  thumbnail: s.image,
  to: `/collections/sarees?style=${s.filter}`,
  keywords: s.searchKeywords,
}));

export function curatedSareeToProduct(saree: CuratedSareeModel): Product {
  const discountPercent =
    saree.originalPrice && saree.originalPrice > saree.price
      ? Math.round(((saree.originalPrice - saree.price) / saree.originalPrice) * 100)
      : undefined;

  return {
    id: saree.id,
    sku: saree.sku,
    name: `${saree.title} (${saree.designModel})`,
    category: 'ethnic-wear',
    categoryLabel: 'Ethnic Wear',
    subcategory: `Sarees · ${saree.styleLabel}`,
    price: saree.price,
    originalPrice: saree.originalPrice,
    discountPercent,
    rating: 4.9,
    reviewCount: 18,
    description: saree.description,
    fabric: `${saree.fabric}. ${saree.craft}.`,
    care: saree.care,
    fit: saree.fit,
    origin: saree.origin,
    sizes: [SAREE_FREE_SIZE],
    colors: saree.colors,
    images: saree.slots.slice(0, 2).map((slot) => ({
      src: slot.src,
      alt: slot.alt,
      objectPosition: slot.objectPosition,
      scale: slot.scale,
      backdrop: '#1E242C',
    })),
    isNew: true,
    dateAdded: '2026-12-20',
  };
}

export function getCuratedSareeById(id: string): CuratedSareeModel | undefined {
  return CURATED_SAREE_MODELS.find((s) => s.id === id);
}
