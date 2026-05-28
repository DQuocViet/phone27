export interface Product {
  id: number;
  name: string;
  slug: string;
  brand: string;
  model: string | null;
  storage: string | null;
  color: string | null;
  condition: string;
  price: number;
  original_price: number | null;
  stock_quantity: number;
  warranty: string | null;
  description: string | null;
  status: string;
  is_featured: boolean;
  is_hot: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  images?: ProductImage[];
}

export interface ProductImage {
  id: number;
  product_id: number;
  image_url: string;
  r2_key: string | null;
  sort_order: number;
  created_at: string;
}

export interface Order {
  id: number;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_note: string | null;
  total_amount: number;
  status: string;
  internal_note: string | null;
  stock_deducted: boolean;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
  created_at: string;
}

export interface CartItem {
  productId: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export type OrderStatus = "pending" | "confirmed" | "shipping" | "completed" | "cancelled";
export type ProductCondition = "new" | "like-new" | "good" | "fair";
export type ProductStatus = "active" | "inactive";
