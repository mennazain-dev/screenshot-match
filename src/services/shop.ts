import type { CartItem, Product } from '@/models/shop';
import { z } from 'zod';

export function cartTotal(cart: CartItem[], products: Product[]) {
  return cart.reduce((sum, item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

export function safeQuantity(quantity: number, stock: number) {
  return Math.max(0, Math.min(Math.floor(Number.isFinite(quantity) ? quantity : 0), Math.max(0, stock)));
}

export function normalizePhone(value: string) {
  const phone = value.trim().replace(/[\s()-]/g, '');
  return /^(?:\+?[1-9]\d{6,14}|01[0125]\d{8})$/.test(phone) ? phone : null;
}

export function validPhone(value: string) {
  return normalizePhone(value) !== null;
}

export function validWhatsapp(number: string) {
  const phone = normalizePhone(number);
  return phone !== null && /^\+?[1-9]\d{6,14}$/.test(phone);
}

export function validSocialUrl(value: string, network: 'facebook' | 'instagram') {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const allowed = network === 'facebook'
      ? ['facebook.com', 'www.facebook.com', 'm.facebook.com', 'fb.me']
      : ['instagram.com', 'www.instagram.com'];
    return url.protocol === 'https:' && !url.username && !url.password && allowed.includes(host);
  } catch {
    return false;
  }
}

export const storeSettingsSchema = z.object({
  customerService: z.string().trim().max(24).refine((value) => !value || validPhone(value)),
  vodafoneCash: z.string().trim().max(24).refine((value) => !value || validPhone(value)),
  instapay: z.string().trim().max(80),
  whatsapp: z.string().trim().max(24).refine((value) => !value || validWhatsapp(value)),
  facebook: z.string().trim().max(2048).refine((value) => !value || validSocialUrl(value, 'facebook')),
  instagram: z.string().trim().max(2048).refine((value) => !value || validSocialUrl(value, 'instagram')),
  deliveryDays: z.string().trim().min(1).max(40),
});

export function isValidContactAttachment(file: Pick<File, 'type' | 'size'>) {
  return ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) && file.size <= 5_000_000;
}

export const checkoutSchema = z.object({
  name: z.string().trim().min(3),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{8,18}$/),
  address: z.string().trim().min(10),
  notes: z.string().max(500),
  demoConsent: z.literal(true),
});
export type CheckoutValues = z.input<typeof checkoutSchema>;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(8).max(18).refine(validPhone),
  address: z.string().trim().max(240),
  message: z.string().trim().min(10).max(2000),
});
export type ContactValues = z.input<typeof contactSchema>;

export function orderMessage(order: { id: string; total: number; items: { name: { ar: string; en: string }; quantity: number }[] }, lang: 'ar' | 'en') {
  return `${lang === 'ar' ? 'طلب تجريبي' : 'Demo order'} ${order.id}\n${order.items.map((item) => `${item.name[lang]} × ${item.quantity}`).join('\n')}\n${lang === 'ar' ? 'الإجمالي' : 'Total'}: ${order.total}`;
}
