import type { Product } from '@/models/shop';
import protein from '@/assets/protein.webp.asset.json';
import fiber from '@/assets/fiber.webp.asset.json';
import tea from '@/assets/tea.webp.asset.json';
import multi from '@/assets/multi.webp.asset.json';
import shaker from '@/assets/shaker.webp.asset.json';
import scale from '@/assets/scale.webp.asset.json';
const rows = [
 { id: 'daily-protein', name: {ar:'بروتين يومي بنكهة الفانيليا',en:'Daily Vanilla Protein'}, category:'nutrition', price:450, originalPrice:520, stock:12, image:protein.url, rating:4.8 },
 { id: 'daily-fiber', name: {ar:'ألياف غذائية يومية',en:'Daily Dietary Fiber'}, category:'nutrition', price:280, originalPrice:350, stock:18, image:fiber.url, rating:4.7 },
 { id: 'green-tea', name: {ar:'مستخلص الشاي الأخضر',en:'Green Tea Extract'}, category:'supplements', price:320, originalPrice:380, stock:8, image:tea.url, rating:4.6 },
 { id: 'daily-multi', name: {ar:'فيتامينات العناية اليومية',en:'Daily Multivitamins'}, category:'supplements', price:240, originalPrice:240, stock:0, image:multi.url, rating:4.5 },
 { id: 'daily-shaker', name: {ar:'شيكر العناية اليومية',en:'Daily Wellness Shaker'}, category:'accessories', price:180, originalPrice:220, stock:25, image:shaker.url, rating:4.9 },
 { id: 'smart-scale', name: {ar:'ميزان رقمي ذكي',en:'Smart Digital Scale'}, category:'accessories', price:650, originalPrice:750, stock:6, image:scale.url, rating:4.7 },
] satisfies { id:string; name:Product['name']; category:Product['category']; price:number; originalPrice:number; stock:number; image:string; rating:number }[];
export const initialProducts: Product[] = rows.map(p => ({ ...p, active:true, images:[p.image], description:{ar:'منتج تجريبي ضمن مجموعة العناية اليومية ونمط الحياة المتوازن. الصورة والأسعار والمواصفات لأغراض العرض فقط. راجع مكونات المنتج وإرشادات الاستخدام واستشر مختصًا قبل استخدام أي مكمل غذائي. لا يُعد بديلًا للغذاء المتوازن ولا يضمن فقدان الوزن.',en:'A sample product in our everyday wellness collection. Images, prices and specifications are for demonstration only. Check ingredients and directions, and consult a qualified professional before taking supplements. Not a substitute for a balanced diet and does not guarantee weight loss.'}, reviews:[{id:`${p.id}-sample`,name:'Demo customer',rating:5,text:'Sample review / مراجعة تجريبية'}] }));
