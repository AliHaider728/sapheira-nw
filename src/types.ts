export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'about'
  | 'contact'
  | 'cart'
  | 'checkout';

export type ProductCategory =
  | 'all'
  | 'rings'
  | 'pendants'
  | 'earrings'
  | 'bracelets'
  | 'bridal';

export interface ProductGalleryItem {
  type: 'image' | 'sheet';
  src: string;
  alt: string;
  sheetPosition?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  price: number;
  carat: string;
  metal: string;
  origin: string;
  shortMeta: string;
  description: string;
  story: string;
  image: string;
  imageType?: 'image' | 'sheet';
  sheetPosition?: string;
  gallery: ProductGalleryItem[];
  sizes: string[];
  sizeLabel: string;
  specs: ProductSpec[];
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface CompletedOrder {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  email: string;
  shippingAddress: string;
  city: string;
  postalCode: string;
  country: string;
  deliveryMethod: string;
  paymentMethod: string;
  items: Array<{
    product: Product;
    size: string;
    quantity: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}
