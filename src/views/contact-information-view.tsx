import { Link } from '@tanstack/react-router';
import { Clock3, Facebook, Instagram, Mail, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useShop } from '@/store/shop';
import { useShopController } from '@/controllers/use-shop-controller';
import { normalizePhone, validSocialUrl } from '@/services/shop';

export function ContactInformationView() {
  const { t } = useShopController();
  const settings = useShop((state) => state.settings);
  const phone = normalizePhone(settings.customerService);
  const whatsapp = normalizePhone(settings.whatsapp);
  const facebook = validSocialUrl(settings.facebook, 'facebook') ? settings.facebook : '';
  const instagram = validSocialUrl(settings.instagram, 'instagram') ? settings.instagram : '';
  const unset = t('غير مُعدّ بعد', 'Not configured yet');

  return (
    <main className="container-store py-10">
      <span className="eyebrow">{t('نحن هنا لمساعدتك', 'We are here to help')}</span>
      <h1 className="page-title mb-3 mt-2">{t('معلومات التواصل', 'Contact Information')}</h1>
      <p className="mb-8 max-w-2xl text-sm leading-7 text-muted-foreground">{t('قنوات خدمة العملاء والشكاوى. تفاصيل الاتصال تظهر بعد إعدادها، ولا نستخدم أرقامًا أو روابط تخمينية.', 'Customer service and complaints channels. Contact details appear once configured; no numbers or links are guessed.')}</p>

      <section aria-labelledby="service-heading" className="mb-10">
        <h2 id="service-heading" className="section-title mb-5">{t('خدمة العملاء والشكاوى', 'Customer Service & Complaints')}</h2>
        <div className="rounded-lg border border-border p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary"><Phone/></span>
              <div><p className="text-sm font-semibold">{t('خدمة العملاء', 'Customer service')}</p>{phone ? <a href={`tel:${phone}`} className="mt-2 inline-flex text-lg font-semibold text-primary underline-offset-4 hover:underline" dir="ltr">{phone}</a> : <p className="mt-2 text-sm text-muted-foreground">{unset}</p>}</div>
            </div>
            <div className="flex items-center gap-2 text-sm"><Clock3 className="size-5 text-primary"/><span>Available 24/7</span></div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
            {whatsapp ? <a href={`https://wa.me/${whatsapp.replace(/^\+/, '')}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm hover:bg-accent"><MessageCircle className="size-4"/>{t('واتساب', 'WhatsApp')}<ArrowUpRight className="size-3"/></a> : <span className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-muted-foreground"><MessageCircle className="size-4"/>{t('واتساب', 'WhatsApp')}: {unset}</span>}
            {facebook ? <a href={facebook} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm hover:bg-accent"><Facebook className="size-4"/>Facebook<ArrowUpRight className="size-3"/></a> : <span className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-muted-foreground"><Facebook className="size-4"/>Facebook: {unset}</span>}
            {instagram ? <a href={instagram} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm hover:bg-accent"><Instagram className="size-4"/>Instagram<ArrowUpRight className="size-3"/></a> : <span className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-muted-foreground"><Instagram className="size-4"/>Instagram: {unset}</span>}
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-lg bg-secondary p-6 md:p-8">
          <Mail className="mb-4 size-6 text-primary"/>
          <h2 className="mb-2 text-lg font-semibold">{t('أرسل لنا رسالة', 'Send us a message')}</h2>
          <p className="mb-5 text-sm leading-7 text-muted-foreground">{t('شارك استفسارك أو شكواك مع إمكانية إرفاق صور للمعاينة.', 'Share a question or concern, with optional image previews.')}</p>
          <Button asChild><Link to="/contact">{t('تواصل معنا', 'Contact Us')}</Link></Button>
        </div>
        <div className="demo-note self-start">{t('لا تُرسل الرسائل أو الصور إلى جهة خارجية في النسخة الحالية. النموذج محلي للاختبار فقط.', 'Messages and images are not sent anywhere in this version. The form is for local testing only.')}</div>
      </section>
    </main>
  );
}