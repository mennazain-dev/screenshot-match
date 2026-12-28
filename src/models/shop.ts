export type Language = 'ar' | 'en';
export type LocalText = { ar: string; en: string };
export type Category = 'all' | 'nutrition' | 'supplements' | 'accessories';
export interface Review { id: string; name: string; rating: number; text: string; }
export interface Product { id: string; name: LocalText; description: LocalText; category: Exclude<Category, 'all'>; price: number; originalPrice: number; stock: number; active: boolean; images: string[]; rating: number; reviews: Review[]; }
export interface CartItem { productId: string; quantity: number; }
export type OrderStatus = 'new' | 'processing' | 'completed' | 'cancelled';
export interface Order { id: string; createdAt: string; items: { name: LocalText; quantity: number; price: number }[]; total: number; customer: { name: string; phone: string; address: string; notes: string }; status: OrderStatus; }
export interface Settings { customerService: string; vodafoneCash: string; instapay: string; whatsapp: string; facebook: string; instagram: string; deliveryDays: string; }
