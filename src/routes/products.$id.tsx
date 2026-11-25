import { createFileRoute } from '@tanstack/react-router';
import { ProductView } from '@/views/product-view';
import { initialProducts } from '@/services/catalog';
import { pageMeta } from '@/services/metadata';
export const Route=createFileRoute('/products/$id')({head:({params})=>{const p=initialProducts.find(p=>p.id===params.id);return pageMeta(p?`${p.name.ar} | ${p.name.en}`:'منتج تجريبي | Sample product',p?.description.en??'SLimming Pharmacy sample product details.');},component:ProductPage});
function ProductPage(){const {id}=Route.useParams();return <ProductView id={id}/>;}
