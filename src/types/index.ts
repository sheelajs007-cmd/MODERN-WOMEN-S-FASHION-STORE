export type CategorySlug =
  | 'dresses'
  | 'tops'
  | 'ethnic-wear'
  | 'western-wear'
  | 'occasion-wear';

export type ClothingSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type SareeSize = 'Free Size (5.5m + Unstitched Blouse)';

export type Size = ClothingSize | SareeSize;

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ImageVariant {
  src: string;
  alt: string;
  objectPosition?: string;
  filter?: string;
  scale?: number;
  backdrop?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  description: string;
  fabric: string;
  care: string;
  fit: string;
  origin: string;
  sizes: Size[];
  colors: ColorOption[];
  images: ImageVariant[];
  isNew?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  dateAdded: string; // ISO date string for sorting by newest
}

export interface CartItem {
  key: string; // `${productId}__${size}__${color}`
  product: Product;
  size: Size;
  color: string;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  date: string;
  customerName: string;
  email: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  paymentMethod: string;
  items: {
    productId: string;
    name: string;
    size: Size;
    color: string;
    quantity: number;
    price: number;
    imageSrc: string;
  }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export interface DemoUser {
  id: string;
  fullName: string;
  email: string;
  joinedAt: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  subcategories: string[];
  image: ImageVariant;
}
