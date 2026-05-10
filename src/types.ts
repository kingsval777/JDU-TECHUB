
export interface Product {
  id: string;
  name: string;
  description: string;
  price_usd: number;
  image: string;
  category: "Phones" | "Laptops" | "Accessories" | "Audio" | "Gaming" | "Wearables";
  rating: number;
  reviews: number;
  stock: "In Stock" | "Low Stock" | "Out of Stock";
  specs: Record<string, string>;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserProfile {
  uid: string;
  username: string;
  accessToken?: string;
}

export type OrderStatus = "Pending" | "Paid" | "Shipped" | "Delivered" | "Cancelled";

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalPi: number;
  totalUsd: number;
  status: OrderStatus;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}
