import { createFileRoute } from '@tanstack/react-router';
import { CartView } from '@/views/cart-view';
import { pageMeta } from '@/services/metadata';
export const Route=createFileRoute('/cart')({head:()=>pageMeta('سلة المشتريات | Shopping bag','Review your sample wellness products and quantities. Local demo only.'),component:CartView});
