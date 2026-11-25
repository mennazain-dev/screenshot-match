import { beforeEach, describe, expect, it } from 'vitest';
import { useShop } from '@/store/shop';
import { initialProducts } from '@/services/catalog';
import { cartTotal, checkoutSchema, safeQuantity, validWhatsapp } from '@/services/shop';
beforeEach(()=>useShop.setState({products:structuredClone(initialProducts),cart:[],orders:[]}));
describe('requested demo business rules',()=>{
 it('does not allow quantities above stock',()=>{const p=initialProducts[0];if(!p)throw new Error('Missing fixture');useShop.setState({products:[{...p,stock:2}]});expect(useShop.getState().add(p.id)).toBe(true);expect(useShop.getState().add(p.id)).toBe(true);expect(useShop.getState().add(p.id)).toBe(false);expect(useShop.getState().cart[0]?.quantity).toBe(2);});
 it('clamps edited quantities to stock',()=>{expect(safeQuantity(5,2)).toBe(2);expect(safeQuantity(-1,2)).toBe(0);});
 it('automatically computes item quantities and discounted prices',()=>{expect(cartTotal([{productId:'daily-protein',quantity:2},{productId:'daily-fiber',quantity:1}],initialProducts)).toBe(1180);});
 it('prevents adding out-of-stock products',()=>{expect(useShop.getState().add('daily-multi')).toBe(false);});
 it('blocks unconfigured or invalid WhatsApp numbers',()=>{expect(validWhatsapp('')).toBe(false);expect(validWhatsapp('not configured')).toBe(false);expect(validWhatsapp('0000000000')).toBe(false);});
 it('requires valid checkout data and fictional-data consent',()=>{expect(checkoutSchema.safeParse({name:'A',phone:'bad',address:'short',notes:'',demoConsent:true}).success).toBe(false);expect(checkoutSchema.safeParse({name:'Demo Customer',phone:'0000000000',address:'1 Sample Street, Demo City',notes:'',demoConsent:false}).success).toBe(false);expect(checkoutSchema.safeParse({name:'Demo Customer',phone:'0000000000',address:'1 Sample Street, Demo City',notes:'',demoConsent:true}).success).toBe(true);});
 it('creates a local demo order and clears the cart',()=>{useShop.getState().add('daily-fiber');const o=useShop.getState().checkout({name:'Demo Customer',phone:'0000000000',address:'Demo Street 1',notes:''});expect(o?.id).toMatch(/^DEMO-/);expect(o?.total).toBe(280);expect(useShop.getState().orders).toHaveLength(1);expect(useShop.getState().cart).toHaveLength(0);});
 it('reconciles cart when admin reduces stock',()=>{const p=initialProducts[0];if(!p)throw new Error('Missing fixture');useShop.getState().add(p.id);useShop.getState().add(p.id);useShop.getState().saveProduct({...p,stock:1});expect(useShop.getState().cart[0]?.quantity).toBe(1);});
 it('removes deleted products from the cart',()=>{useShop.getState().add('daily-fiber');useShop.getState().deleteProduct('daily-fiber');expect(useShop.getState().cart).toHaveLength(0);});
 it('updates local order status',()=>{useShop.getState().add('daily-fiber');const o=useShop.getState().checkout({name:'Demo',phone:'0000000000',address:'Demo Street 1',notes:''});if(!o)throw new Error('Missing order');useShop.getState().setStatus(o.id,'completed');expect(useShop.getState().orders[0]?.status).toBe('completed');});
});
