import { createFileRoute } from '@tanstack/react-router';
import { AdminView } from '@/views/admin-view';
import { pageMeta } from '@/services/metadata';
export const Route=createFileRoute('/admin')({head:()=>{const meta=pageMeta('إدارة تجريبية | Demo administration','Unprotected local sample dashboard. Not suitable for real store management.');return {meta:[...meta.meta,{name:'robots',content:'noindex,nofollow'}]};},component:AdminView});
