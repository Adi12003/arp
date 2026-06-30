export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  quantityUnit: string;
  image: string;
  rating: number;
  reviewsCount: number;
  isBestSeller: boolean;
  isDailyEssential: boolean;
  description: string;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Used to dynamically load Lucide icons
  description: string;
  colorClass: string; // Gradient color styles
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LocationInfo {
  name: string;
  address: string;
}

export type OrderStatus = 'placed' | 'packed' | 'out_for_delivery' | 'delivered';

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  deliveryAddress: string;
  paymentMethod: string;
  status: OrderStatus;
  createdAt: string;
  eta: number; // in minutes
  courierName: string;
  courierPhone: string;
}
