import type { CartItem, Product } from '@/models/shop';
import { z } from 'zod';
export function cartTotal(cart: CartItem[], products: Product[]) { return cart.reduce((sum, item) => { const product = products.find(p => p.id === item.productId); return sum + (product ? product.price * item.quantity : 0); }, 0); }
export function safeQuantity(quantity: number, stock: number) { return Math.max(0, Math.min(Math.floor(Number.isFinite(quantity) ? quantity : 0), Math.max(0, stock))); }
export function validWhatsapp(number: string) { return /^\+?[1-9]\d{7,14}$/.test(number.replace(/[\s()-]/g, '')); }
export const checkoutSchema = z.object({ name: z.string().trim().min(3), phone: z.string().trim().regex(/^\+?[\d\s()-]{8,18}$/), address: z.string().trim().min(10), notes: z.string().max(500), demoConsent: z.literal(true) });
export type CheckoutValues = z.input<typeof checkoutSchema>;
export function orderMessage(order: { id: string; total: number; items: { name: { ar: string; en: string }; quantity: number }[] }, lang: 'ar' | 'en') { return `${lang === 'ar' ? 'طلب تجريبي' : 'Demo order'} ${order.id}\n${order.items.map(i => `${i.name[lang]} × ${i.quantity}`).join('\n')}\n${lang === 'ar' ? 'الإجمالي' : 'Total'}: ${order.total}`; }
