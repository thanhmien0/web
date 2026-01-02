
export enum Category {
  LAPTOP = 'Laptop',
  DESKTOP = 'Máy tính để bàn',
  CAMERA = 'Máy ảnh & Ống kính',
  ACCESSORIES = 'Phụ kiện',
  COMPONENT = 'Linh kiện PC'
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Category;
  brand: string;
  description: string;
  specs: Record<string, string>;
  images: string[];
  stock: number;
  rating: number;
  reviews: Review[];
  variants?: {
    name: string;
    options: string[];
  }[];
  isFlashSale?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: Record<string, string>;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipping' | 'Completed' | 'Cancelled';
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  paymentMethod: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  wishlist: string[];
  orders: Order[];
}
