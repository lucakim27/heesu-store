export interface Product {
  id: string;
  code: string;
  name: string;
  category: string;
  spec: string;
  price: number;
  stock: number;
  tagline: string;
  description: string;
  highlights: ProductHighlight[];
  brand: string;
  tags: string[];
  discountPercentage?: number;
  rating?: number;
  weight?: number;
  dimensions?: ProductDimensions;
  availabilityStatus?: string;
  minimumOrderQuantity?: number;
  reviews: ProductReview[];
  meta?: ProductMeta;
  images: string[];
  thumbnail: string;
};

export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
};

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

export interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
};

export interface DummyJsonProduct {
  id: number;
  title: string;
  category: string;
  price: number;
  description?: string;
  stock?: number;
  brand?: string;
  sku?: string;
  tags?: string[];
  discountPercentage?: number;
  rating?: number;
  weight?: number;
  dimensions?: ProductDimensions;
  availabilityStatus?: string;
  minimumOrderQuantity?: number;
  reviews?: ProductReview[];
  meta?: ProductMeta;
  images?: string[];
  thumbnail?: string;
  warrantyInformation?: string;
  shippingInformation?: string;
  returnPolicy?: string;
};

export interface DummyProductsResponse {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
};

export interface Category {
  slug: string;
  name: string;
  url: string;
};

export type ProductSort = '' | 'price-asc' | 'price-desc' | 'rating-desc' | 'rating-asc';

export interface ProductsQuery {
  category?: string;
  searchText?: string;
  page?: number;
  sort?: ProductSort;
};

export interface ProductsPage {
  products: Product[];
  total: number;
};

export interface ProductHighlight {
  title: string;
  content?: string;
};
