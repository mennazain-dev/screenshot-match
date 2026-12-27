import { createFileRoute } from '@tanstack/react-router';
import { ContactInformationView } from '@/views/contact-information-view';
import { pageMeta } from '@/services/metadata';

export const Route = createFileRoute('/contact-information')({
  head: () => pageMeta('معلومات التواصل | Contact Information', 'Find SLimming Pharmacy customer service, complaint and social media contact details when configured.'),
  component: ContactInformationView,
});