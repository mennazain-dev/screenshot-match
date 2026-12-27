import { createFileRoute } from '@tanstack/react-router';
import { ContactView } from '@/views/contact-view';
import { pageMeta } from '@/services/metadata';

export const Route = createFileRoute('/contact')({
  head: () => pageMeta('تواصل معنا | Contact Us', 'Contact SLimming Pharmacy with a question or concern. Local demo form with image previews; no messages are sent.'),
  component: ContactView,
});