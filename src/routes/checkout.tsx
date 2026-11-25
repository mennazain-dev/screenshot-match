import { createFileRoute } from '@tanstack/react-router';
import { CheckoutView } from '@/views/checkout-view';
import { pageMeta } from '@/services/metadata';
export const Route=createFileRoute('/checkout')({head:()=>pageMeta('طلب تجريبي | Demo checkout','Create a local sample order using fictional information. No real purchase or payment.'),component:CheckoutView});
