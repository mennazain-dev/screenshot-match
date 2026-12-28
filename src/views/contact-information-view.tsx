import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Clock3, Copy, Facebook, Instagram, Mail, MessageCircle, Phone, WalletCards } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useShop } from '@/store/shop';
import { useShopController } from '@/controllers/use-shop-controller';
import { normalizePhone, validSocialUrl, validWhatsapp } from '@/services/shop';
import { toast } from 'sonner';

export function ContactInformationView() {
  const { t } = useShopController();
  const settings = useShop((state) => state.settings);
  const [copied, setCopied] = useState(false);
  const phone = normalizePhone(settings.customerService);
  const vodafoneCash = normalizePhone(settings.vodafoneCash);
  const whatsapp = validWhatsapp(settings.whatsapp) ? normalizePhone(settings.whatsapp) : null;
  const facebook = validSocialUrl(settings.facebook, 'facebook') ? settings.facebook : '';
  const instagram = validSocialUrl(settings.instagram, 'instagram') ? settings.instagram : '';
  const instapay = settings.instapay.trim();
  const unset = t('غير مُعدّ بعد', 'Not configured yet');

  const copyVodafoneCash = async () => {
    if (!vodafoneCash) return;
    try {
      await navigator.clipboard.writeText(vodafoneCash);
      setCopied(true);
      toast.success(t('تم نسخ رقم Vodafone Cash', 'Vodafone Cash number copied'));
    } catch {
      setCopied(false);
      toast.error(t('تعذر نسخ الرقم. يمكنك تحديده ونسخه يدويًا.', 'Could not copy the number. Select and copy it manually.'));
    }
  };

  return (
    <main className="container-store py-10">
      <span className="eyebrow">{t('نحن هنا لمساعدتك', 'We are here to help')}</span>
      <h1 className="page-title mb-3 mt-2">{t('معلومات التواصل', 'Contact Information')}</h1>
      <p className="mb-8 max-w-2xl text-sm leading-7 text-muted-foreground">
        {t('قنوات خدمة العملاء والدفع. لا نعرض أرقامًا أو روابط اجتماعية غير مقدمة.', 'Customer service and payment details. Unprovided phone numbers and social links are not displayed.')}
      </p>

      <section aria-labelledby="service-heading" className="mb-8">
        <h2 id="service-heading" className="section-title mb-5">{t('خدمة العملاء والشكاوى', 'Customer Service & Complaints')}</h2>
        <div className="rounded-lg border border-border p-6 md:p-8">
          <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="flex min-w-0 items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary"><Phone /></span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{t('خدمة العملاء', 'Customer service')}</p>
                {phone ? <a href={`tel:${phone}`} className="mt-2 inline-flex text-lg font-semibold text-primary underline-offset-4 hover:underline" dir="ltr">{phone}</a> : <p className="mt-2 text-sm text-muted-foreground">{unset}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm"><Clock3 className="size-5 shrink-0 text-primary"/><span>{t('متاحون على مدار الساعة طوال أيام الأسبوع', 'Available 24/7')}</span></div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
            {whatsapp ? <a href={`https://wa.me/${whatsapp.replace(/^\+/, '')}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm hover:bg-accent"><MessageCircle className="size-4"/>{t('واتساب', 'WhatsApp')}<ArrowUpRight className="size-3"/></a> : <span className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-muted-foreground"><MessageCircle className="size-4"/>{t('واتساب', 'WhatsApp')}: {unset}</span>}
            {facebook ? <a href={facebook} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm hover:bg-accent"><Facebook className="size-4"/>Facebook<ArrowUpRight className="size-3"/></a> : <span className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-muted-foreground"><Facebook className="size-4"/>Facebook: {unset}</span>}
            {instagram ? <a href={instagram} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm hover:bg-accent"><Instagram className="size-4"/>Instagram<ArrowUpRight className="size-3"/></a> : <span className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-muted-foreground"><Instagram className="size-4"/>Instagram: {unset}</span>}
          </div>
        </div>
      </section>

      <section aria-labelledby="payment-heading" className="mb-8">
        <h2 id="payment-heading" className="section-title mb-5">{t('طرق الدفع', 'Payment Methods')}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-border p-6 md:p-8">
            <WalletCards className="mb-4 size-6 text-primary"/>
            <h3 className="mb-3 text-lg font-semibold">Vodafone Cash</h3>
            {vodafoneCash ? <div className="flex flex-wrap items-center justify-between gap-3"><span className="text-lg font-semibold tabular-nums" dir="ltr">{vodafoneCash}</span><Button type="button" variant="outline" onClick={copyVodafoneCash} aria-label={t('نسخ رقم Vodafone Cash', 'Copy Vodafone Cash number')}>{copied ? <Check /> : <Copy />}{copied ? t('تم النسخ', 'Copied') : t('نسخ الرقم', 'Copy number')}</Button></div> : <p className="text-sm text-muted-foreground">{unset}</p>}
          </article>
          <article className="rounded-lg border border-border p-6 md:p-8">
            <WalletCards className="mb-4 size-6 text-primary"/>
            <h3 className="mb-3 text-lg font-semibold">InstaPay</h3>
            {instapay ? <p className="break-all text-sm font-medium">{instapay}</p> : <p className="text-sm text-muted-foreground">{t('سيتم إضافة التفاصيل لاحقًا.', 'Details will be added later.')} — {unset}</p>}
          </article>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-lg bg-secondary p-6 md:p-8">
          <Mail className="mb-4 size-6 text-primary"/>
          <h2 className="mb-2 text-lg font-semibold">{t('أرسل لنا رسالة', 'Send us a message')}</h2>
          <p className="mb-5 text-sm leading-7 text-muted-foreground">{t('شارك استفسارك أو شكواك مع إمكانية إرفاق صور للمعاينة.', 'Share a question or concern, with optional image previews.')}</p>
          <Button asChild><Link to="/contact">{t('تواصل معنا', 'Contact Us')}</Link></Button>
        </div>
        <div className="demo-note self-start">{t('نموذج الرسائل لا يرسل البيانات حاليًا. يلزم توصيل خدمة استقبال قبل تلقي الاستفسارات الحقيقية.', 'The message form does not send data yet. A receiving service must be connected before real inquiries can be received.')}</div>
      </section>
    </main>
  );
}
