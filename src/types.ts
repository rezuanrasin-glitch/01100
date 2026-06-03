import { JewelryProduct } from "./data";

export interface CartItem {
  cartId: string; // Composite unique identifier for specific configurations
  product: JewelryProduct;
  selectedMaterial: string;
  selectedSize: string;
  customEngraving: string;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  loading?: boolean;
  recommendedIds?: string[]; // Recommended jewelry item IDs retrieved from Gemini responses
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  packagingType: 'signature' | 'velvet' | 'minimalist';
  giftMessage: string;
}
