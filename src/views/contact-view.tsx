import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '@tanstack/react-router';
import { CheckCircle2, Paperclip, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useShopController } from '@/controllers/use-shop-controller';
import { contactSchema, isValidContactAttachment, type ContactValues } from '@/services/shop';

interface AttachmentPreview {
  id: string;
  name: string;
  preview: string;
}

export function ContactView() {
  const { t } = useShopController();
  const [attachments, setAttachments] = useState<AttachmentPreview[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: '', email: '', phone: '', address: '', message: '' },
  });

  const addAttachments = (event: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(event.currentTarget.files ?? []);
    const valid = chosen.filter(isValidContactAttachment);
    if (valid.length !== chosen.length) {
      toast.error(t('تُقبل الصور بصيغة JPG أو PNG أو WebP أو GIF حتى 5 ميغابايت للصورة.', 'Use JPG, PNG, WebP or GIF images up to 5 MB each.'));
    }
    if (attachments.length + valid.length > 4) {
      toast.error(t('يمكن إرفاق أربع صور كحد أقصى.', 'Attach up to four images.'));
      event.currentTarget.value = '';
      return;
    }
    for (const file of valid) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setAttachments((current) => [...current, { id: crypto.randomUUID(), name: file.name, preview: reader.result as string }]);
        }
      };
      reader.readAsDataURL(file);
    }
    event.currentTarget.value = '';
  };

  const removeAttachment = (id: string) => setAttachments((current) => current.filter((file) => file.id !== id));

  const onSubmit = handleSubmit(() => {
    setSubmitted(true);
    setAttachments([]);
    reset();
    toast.success(t('تم تجهيز رسالتك التجريبية.', 'Your demo message is ready.'));
  });

  const fields = [
    { key: 'fullName', label: t('الاسم الكامل', 'Full Name'), type: 'text', required: true },
    { key: 'email', label: t('البريد الإلكتروني', 'Email Address'), type: 'email', required: true },
    { key: 'phone', label: t('رقم الهاتف', 'Phone Number'), type: 'tel', required: true },
    { key: 'address', label: t('العنوان (اختياري)', 'Address (optional)'), type: 'text', required: false },
  ] as const;

  return (
    <main className="container-store py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">{t('نحن هنا للمساعدة', 'We are here to help')}</span>
          <h1 className="page-title mt-2">{t('تواصل معنا', 'Contact Us')}</h1>
          <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">{t('أرسل لنا استفسارك أو ملاحظتك. أرفق صورًا عند الحاجة.', 'Share a question or concern. Attach images when helpful.')}</p>
        </div>
        <Link to="/contact-information" className="text-sm text-primary underline-offset-4 hover:underline">{t('معلومات التواصل', 'Contact information')}</Link>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(260px,.7fr)]">
        <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-lg border border-border bg-background p-5 md:p-8">
          {submitted && <div role="status" className="demo-note flex items-start gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary"/><span>{t('نجاح تجريبي: لم تُرسل الرسالة ولم تُحفظ بياناتك. أضف خدمة استلام رسائل قبل استقبال الاستفسارات الحقيقية.', 'Demo success: your message was not sent or stored. Connect a message-receiving service before accepting real inquiries.')}</span></div>}
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => {
              const error = errors[field.key];
              return <div key={field.key}>
                <label htmlFor={field.key} className="field-label">{field.label}</label>
                <input id={field.key} type={field.type} autoComplete={field.key === 'fullName' ? 'name' : field.key === 'email' ? 'email' : field.key === 'phone' ? 'tel' : 'street-address'} className="field" maxLength={field.key === 'fullName' ? 100 : field.key === 'address' ? 240 : field.key === 'email' ? 254 : 18} aria-invalid={Boolean(error)} {...register(field.key)} />
                {error && <p className="mt-1 text-xs text-destructive">{field.key === 'email' ? t('أدخل بريدًا إلكترونيًا صحيحًا.', 'Enter a valid email address.') : field.key === 'phone' ? t('أدخل رقم هاتف صحيحًا.', 'Enter a valid phone number.') : t('هذا الحقل مطلوب أو أطول من المسموح.', 'This field is required or exceeds its limit.')}</p>}
              </div>;
            })}
          </div>

          <div>
            <label htmlFor="contact-message" className="field-label">{t('رسالتك', 'Message')}</label>
            <textarea id="contact-message" className="field" rows={6} maxLength={2000} aria-invalid={Boolean(errors.message)} {...register('message')} />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              {errors.message ? <span className="text-destructive">{t('اكتب رسالة من 10 أحرف على الأقل.', 'Please enter a message of at least 10 characters.')}</span> : <span>{t('مطلوب', 'Required')}</span>}
              <span>{t('حتى 2000 حرف', 'Up to 2,000 characters')}</span>
            </div>
          </div>

          <div>
            <label htmlFor="contact-attachments" className="field-label">{t('صور مرفقة (اختياري)', 'Image attachments (optional)')}</label>
            <input ref={fileInput} id="contact-attachments" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="sr-only" onChange={addAttachments} aria-label={t('اختر صورًا لإرفاقها', 'Choose images to attach')} />
            <Button type="button" variant="outline" onClick={() => fileInput.current?.click()}><Paperclip/>{t('إضافة صور', 'Add images')}<Upload className="size-4"/></Button>
            <p className="mt-2 text-xs text-muted-foreground">{t('حتى أربع صور، 5 ميغابايت للصورة الواحدة. تظهر المعاينة هنا فقط.', 'Up to four images, 5 MB each. Previews stay in this page only.')}</p>
            {attachments.length > 0 && <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{attachments.map((file) => <figure key={file.id} className="overflow-hidden rounded-md border border-border">
              <img src={file.preview} alt={t(`معاينة ${file.name}`, `Preview of ${file.name}`)} className="aspect-square w-full object-cover"/>
              <figcaption className="flex items-center justify-between gap-2 p-2 text-[10px]"><span className="truncate">{file.name}</span><Button type="button" variant="ghost" size="icon" className="size-7 shrink-0" aria-label={t(`حذف ${file.name}`, `Remove ${file.name}`)} onClick={() => removeAttachment(file.id)}><Trash2/></Button></figcaption>
            </figure>)}</div>}
          </div>

          <Button type="submit" size="lg" className="h-12 w-full sm:w-auto">{t('إرسال الرسالة', 'Send Message')}</Button>
          <p className="text-xs leading-6 text-muted-foreground">{t('نموذج تجريبي محلي فقط؛ لا نرسل رسائل أو مرفقات ولا نخزن بيانات الاتصال.', 'Local demo form only; messages and attachments are not sent, and contact details are not stored.')}</p>
        </form>

        <aside className="space-y-4">
          <div className="rounded-lg bg-secondary p-6">
            <h2 className="mb-3 text-lg font-semibold">{t('تحتاج مساعدة؟', 'Need help?')}</h2>
            <p className="mb-5 text-sm leading-7 text-muted-foreground">{t('اطّلع على قنوات الدعم ومعلومات التواصل المتاحة.', 'View the support channels and contact details available.')}</p>
            <Button asChild variant="outline"><Link to="/contact-information">{t('عرض معلومات التواصل', 'View contact information')}</Link></Button>
          </div>
          <div className="demo-note">{t('بيانات التواصل الفعلية غير مضافة بعد. يمكن ضبطها من إعدادات المتجر التجريبية.', 'Real contact details have not been added yet. Set them in demo store settings.')}</div>
        </aside>
      </div>
    </main>
  );
}