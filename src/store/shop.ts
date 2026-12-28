import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Language, Order, OrderStatus, Product, Review, Settings } from '@/models/shop';
import { initialProducts } from '@/services/catalog';
import { safeQuantity, cartTotal } from '@/services/shop';
interface ShopState { language:Language; products:Product[]; cart:CartItem[]; orders:Order[]; settings:Settings; setLanguage:(l:Language)=>void; add:(id:string)=>boolean; quantity:(id:string,n:number)=>void; remove:(id:string)=>void; saveProduct:(p:Product)=>void; deleteProduct:(id:string)=>void; review:(id:string,r:Review)=>void; saveSettings:(s:Settings)=>void; setStatus:(id:string,s:OrderStatus)=>void; checkout:(customer:Order['customer'])=>Order|null; }
type PersistedShopState = Partial<ShopState> & { settings?: Partial<Settings> };
const defaultSettings: Settings = { customerService:'01201666138', vodafoneCash:'01201666138', instapay:'', whatsapp:'', facebook:'', instagram:'', deliveryDays:'2–4' };
export const useShop = create<ShopState>()(persist((set,get)=>({
 language:'ar', products:initialProducts, cart:[], orders:[], settings:defaultSettings,
 setLanguage:language=>set({language}),
 add:id=>{ const {products,cart}=get(); const p=products.find(p=>p.id===id); if(!p || !p.active) return false; const n=(cart.find(i=>i.productId===id)?.quantity ?? 0)+1; if(n>p.stock) return false; set({cart:cart.some(i=>i.productId===id)?cart.map(i=>i.productId===id?{...i,quantity:n}:i):[...cart,{productId:id,quantity:1}]}); return true; },
 quantity:(id,n)=>set(state=>{const p=state.products.find(p=>p.id===id); const q=safeQuantity(n,p?.active?p.stock:0); return {cart:q?state.cart.map(i=>i.productId===id?{...i,quantity:q}:i):state.cart.filter(i=>i.productId!==id)};}),
 remove:id=>set(s=>({cart:s.cart.filter(i=>i.productId!==id)})),
 saveProduct:p=>set(s=>({products:s.products.some(i=>i.id===p.id)?s.products.map(i=>i.id===p.id?p:i):[...s.products,p],cart:s.cart.map(i=>i.productId===p.id?{...i,quantity:safeQuantity(i.quantity,p.active?p.stock:0)}:i).filter(i=>i.quantity>0)})),
 deleteProduct:id=>set(s=>({products:s.products.filter(p=>p.id!==id),cart:s.cart.filter(i=>i.productId!==id)})),
 review:(id,r)=>set(s=>({products:s.products.map(p=>p.id===id?{...p,reviews:[...p.reviews,r],rating:([...p.reviews,r].reduce((sum,r)=>sum+r.rating,0)/([...p.reviews,r].length))}:p)})),
 saveSettings:settings=>set({settings}), setStatus:(id,status)=>set(s=>({orders:s.orders.map(o=>o.id===id?{...o,status}:o)})),
 checkout:customer=>{const s=get(); if(!s.cart.length || s.cart.some(i=>{const p=s.products.find(p=>p.id===i.productId);return !p || !p.active || i.quantity>p.stock;}))return null; const order:Order={id:`DEMO-${crypto.randomUUID().slice(0,8).toUpperCase()}`,createdAt:new Date().toISOString(),customer,items:s.cart.flatMap(i=>{const p=s.products.find(p=>p.id===i.productId);return p?[{name:p.name,quantity:i.quantity,price:p.price}]:[];}),total:cartTotal(s.cart,s.products),status:'new'}; set({orders:[order,...s.orders],cart:[],products:s.products.map(p=>({...p,stock:p.stock-(s.cart.find(i=>i.productId===p.id)?.quantity??0)}))});return order; }
}),{
 name:'slimming-pharmacy-demo-v1',
 skipHydration:true,
 merge:(persisted,current)=>{
  const saved=persisted as PersistedShopState;
  const savedSettings=saved.settings ?? {};
  const settings={...current.settings,...savedSettings};
  if(!('vodafoneCash' in savedSettings)){
   if(!settings.customerService) settings.customerService=current.settings.customerService;
   settings.vodafoneCash=current.settings.vodafoneCash;
  }
  return {...current,...saved,settings};
 },
}));
