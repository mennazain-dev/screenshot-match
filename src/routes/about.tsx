import { createFileRoute } from '@tanstack/react-router';
import { AboutView } from '@/views/about-view';
import { pageMeta } from '@/services/metadata';
export const Route=createFileRoute('/about')({head:()=>pageMeta('من نحن | Our story','Discover SLimming Pharmacy: thoughtful everyday wellness, balanced choices and clear sample product information.'),component:AboutView});
