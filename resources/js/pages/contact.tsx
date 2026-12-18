import { useState, type FormEvent } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Footer } from '@/components/site/footer';
import { Navbar } from '@/components/site/navbar';
import type { SharedPageProps } from '@/types';

type ContactPageProps = SharedPageProps & {
    selectedTopic: string;
    selectedService: string;
    selectedProduct: string;
    selectedProjectTitle: string;
    sourceContext: string;
    errors?: Record<string, string>;
    flash: {
        status?: string | null;
        contact_success?: string | null;
    };
};

export default function ContactPage() {
    const { props } = usePage<ContactPageProps>();
    const {
        brandName,
        brand,
        categories,
        routes,
        selectedTopic,
        selectedService,
        selectedProduct,
        selectedProjectTitle,
        sourceContext,
        flash,
    } = props;

    const [copied, setCopied] = useState(false);

    const form = useForm({
        website_confirm: '',
        topic: selectedTopic || 'konsultasi-bisnis',
        source_context: sourceContext || '',
        name: '',
        email: '',
        whatsapp: '',
        service_type: selectedService || 'belum-menentukan',
        product_interest: selectedProduct || '',
        project_title: selectedProjectTitle || '',
        message: '',
    });

    const cleanWhatsapp = (brand.contact.whatsapp_number || '').replace(/\D+/g, '');
    const whatsappConsultUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        'Halo tim GUNOVA DIGITAL, saya ingin berdiskusi mengenai kebutuhan solusi digital untuk usaha kami.',
    )}`;

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(brand.contact.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        form.post('/kontak', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset('name', 'email', 'whatsapp', 'message');
            },
        });
    };

    const errorList = Object.values(form.errors).filter(Boolean);

    return (
        <div className="core-root flex min-h-screen flex-col bg-surface text-navy antialiased">
            <Head title={`Kontak & Konsultasi — ${brandName}`} />

            <Navbar brandName={brandName} brand={brand} routes={routes} />

            <main id="main-content" className="flex flex-1 flex-col">
                <section
                    id="konsultasi"
                    aria-labelledby="contact-heading"
                    className="gunova-contact-section relative isolate flex flex-1 items-center overflow-x-clip py-16 sm:py-24"
                >
                    <div aria-hidden="true" className="gunova-contact-ambient pointer-events-none absolute inset-0 -z-10" />

                    <svg
                        aria-hidden="true"
                        width="100%"
                        height="100%"
                        className="gunova-contact-grid-bg pointer-events-none absolute inset-0 -z-10"
                    >
                        <defs>
                            <pattern id="gunova-contact-iso-grid" width="84" height="48" patternUnits="userSpaceOnUse">
                                <path
                                    d="M0 24L42 0L84 24M0 24L42 48L84 24"
                                    fill="none"
                                    stroke="var(--hero-grid-stroke, var(--color-border-hairline))"
                                    strokeWidth="0.85"
                                />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#gunova-contact-iso-grid)" />
                    </svg>

                    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                        {/* Left Column */}
                        <div className="max-w-lg lg:col-span-5 lg:pt-3">
                            <p className="inline-flex w-fit items-center gap-2.5 rounded-xs border border-border-hairline bg-white px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-navy">
                                <span aria-hidden="true" className="core-dot size-2 bg-blue-electric" />
                                <span>Kontak &amp; Konsultasi</span>
                            </p>

                            <h1
                                id="contact-heading"
                                className="font-display mt-5 text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-navy sm:text-4xl lg:text-[2.65rem]"
                            >
                                Mari wujudkan <span className="text-blue-electric">ide digital</span> Anda.
                            </h1>

                            <p className="mt-4 text-sm leading-relaxed text-slate-dark sm:text-base">
                                Ada pertanyaan mengenai produk digital atau berencana membangun sistem khusus? Kirimkan ringkasan kebutuhan Anda dan tim kami akan merespons pada hari kerja.
                            </p>

                            <ul className="mt-8 space-y-4 text-sm text-slate-dark">
                                <li className="flex items-center gap-3.5">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4 shrink-0 text-blue-electric">
                                        <rect width="20" height="16" x="2" y="4" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                    <a
                                        href={`mailto:${brand.contact.email}`}
                                        className="font-medium text-navy underline-offset-4 hover:text-blue-electric hover:underline"
                                    >
                                        {brand.contact.email}
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleCopyEmail}
                                        className="cursor-pointer rounded-xs border border-border-hairline bg-white px-2 py-0.5 text-[11px] font-semibold text-blue-deep transition-colors hover:border-blue-electric hover:text-blue-electric"
                                    >
                                        <span>{copied ? 'Tersalin' : 'Salin'}</span>
                                    </button>
                                </li>

                                <li className="flex items-center gap-3.5">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4 shrink-0 text-blue-electric">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    <a
                                        href={whatsappConsultUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-medium text-navy underline-offset-4 hover:text-blue-electric hover:underline"
                                    >
                                        {brand.contact.whatsapp_display}
                                    </a>
                                </li>

                                <li className="flex items-center gap-3.5">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4 shrink-0 text-blue-electric">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M12 6v6l4 2" />
                                    </svg>
                                    <span>
                                        {brand.contact.hours} &middot; {brand.contact.response_sla}
                                    </span>
                                </li>
                            </ul>

                            {brand.social && brand.social.length > 0 && (
                                <div className="mt-8 flex items-center gap-3 border-t border-border-hairline pt-6">
                                    {brand.social.map((social) => {
                                        const socialName = social.name.toLowerCase();
                                        return (
                                            <a
                                                key={social.name}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.name}
                                                title={social.name}
                                                className="inline-flex size-9 items-center justify-center rounded-full border border-border-hairline bg-white text-slate-dark transition-colors hover:border-blue-electric hover:text-blue-electric"
                                            >
                                                {socialName.includes('instagram') ? (
                                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                                                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                                                    </svg>
                                                ) : socialName.includes('facebook') ? (
                                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                                                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                                    </svg>
                                                ) : socialName.includes('tiktok') ? (
                                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                                                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                                                    </svg>
                                                ) : (
                                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                                                        <circle cx="12" cy="12" r="10" />
                                                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                                                        <path d="M2 12h20" />
                                                    </svg>
                                                )}
                                            </a>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* Right Column */}
                        <div className="lg:col-span-7">
                            <div className="gunova-contact-card rounded-2xl p-6 sm:p-8 lg:p-9">
                                {flash?.contact_success && (
                                    <div role="alert" className="mb-6 rounded-xl border border-blue-electric/40 bg-blue-electric/5 p-4 text-sm">
                                        <p className="font-display font-bold text-navy">Permintaan Konsultasi Diterima</p>
                                        <p className="mt-1 text-xs leading-relaxed text-slate-dark">{flash.contact_success}</p>
                                    </div>
                                )}

                                {errorList.length > 0 && (
                                    <div role="alert" className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-xs text-red-950">
                                        <p className="font-semibold">Mohon periksa kembali isian formulir:</p>
                                        <ul className="mt-1.5 list-inside list-disc space-y-0.5">
                                            {errorList.map((err, idx) => (
                                                <li key={idx}>{err}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Honeypot */}
                                    <div className="hidden" aria-hidden="true">
                                        <label htmlFor="website-confirm">Biarkan kosong</label>
                                        <input
                                            id="website-confirm"
                                            type="text"
                                            name="website_confirm"
                                            tabIndex={-1}
                                            autoComplete="off"
                                            value={form.data.website_confirm}
                                            onChange={(e) => form.setData('website_confirm', e.target.value)}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-navy">
                                                Nama Lengkap <span className="text-blue-electric">*</span>
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                name="name"
                                                required
                                                minLength={2}
                                                maxLength={120}
                                                autoComplete="name"
                                                value={form.data.name}
                                                onChange={(e) => form.setData('name', e.target.value)}
                                                aria-invalid={Boolean(form.errors.name)}
                                                placeholder="Nama Anda"
                                                className="gunova-field-input"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-navy">
                                                Email <span className="text-blue-electric">*</span>
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                name="email"
                                                required
                                                maxLength={160}
                                                autoComplete="email"
                                                value={form.data.email}
                                                onChange={(e) => form.setData('email', e.target.value)}
                                                aria-invalid={Boolean(form.errors.email)}
                                                placeholder="nama@email.com"
                                                className="gunova-field-input"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="contact-whatsapp" className="mb-1.5 block text-xs font-semibold text-navy">
                                                Nomor WhatsApp
                                            </label>
                                            <input
                                                id="contact-whatsapp"
                                                type="tel"
                                                name="whatsapp"
                                                maxLength={40}
                                                autoComplete="tel"
                                                value={form.data.whatsapp}
                                                onChange={(e) => form.setData('whatsapp', e.target.value)}
                                                aria-invalid={Boolean(form.errors.whatsapp)}
                                                placeholder="08xxxxxxxxxx"
                                                className="gunova-field-input"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="contact-service" className="mb-1.5 block text-xs font-semibold text-navy">
                                                Pendekatan Layanan
                                            </label>
                                            <select
                                                id="contact-service"
                                                name="service_type"
                                                value={form.data.service_type}
                                                onChange={(e) => form.setData('service_type', e.target.value)}
                                                className="gunova-field-input"
                                            >
                                                <option value="belum-menentukan">Belum Menentukan</option>
                                                <option value="ready-to-use">Ready-to-Use Solution</option>
                                                <option value="custom-development">Custom Development</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="contact-product" className="mb-1.5 block text-xs font-semibold text-navy">
                                            Kategori Solusi
                                        </label>
                                        <select
                                            id="contact-product"
                                            name="product_interest"
                                            value={form.data.product_interest}
                                            onChange={(e) => form.setData('product_interest', e.target.value)}
                                            className="gunova-field-input"
                                        >
                                            <option value="">Lainnya / Konsultasikan terlebih dahulu</option>
                                            {categories.map((cat) => (
                                                <option key={cat.slug} value={cat.name}>
                                                    {cat.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {selectedProjectTitle !== '' && (
                                        <div>
                                            <label htmlFor="contact-project-title" className="mb-1.5 block text-xs font-semibold text-navy">
                                                Referensi Proyek
                                            </label>
                                            <input
                                                id="contact-project-title"
                                                type="text"
                                                name="project_title"
                                                maxLength={160}
                                                value={form.data.project_title}
                                                onChange={(e) => form.setData('project_title', e.target.value)}
                                                className="gunova-field-input"
                                            />
                                        </div>
                                    )}

                                    <div>
                                        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-navy">
                                            Deskripsi Kebutuhan / Pesan <span className="text-blue-electric">*</span>
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            rows={4}
                                            required
                                            minLength={10}
                                            maxLength={2000}
                                            value={form.data.message}
                                            onChange={(e) => form.setData('message', e.target.value)}
                                            aria-invalid={Boolean(form.errors.message)}
                                            placeholder="Ceritakan singkat kebutuhan atau pertanyaan Anda..."
                                            className="gunova-field-input"
                                        />
                                    </div>

                                    <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                                        <p className="text-[11px] leading-relaxed text-slate">
                                            Sesuai{' '}
                                            <Link href={routes.legalPrivacy} className="font-semibold text-blue-deep hover:text-blue-electric">
                                                Kebijakan Privasi
                                            </Link>{' '}
                                            kami.
                                        </p>

                                        <button
                                            type="submit"
                                            disabled={form.processing}
                                            className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-navy px-7 text-sm font-semibold text-white transition-colors hover:bg-blue-electric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-electric disabled:opacity-70"
                                        >
                                            {form.processing && (
                                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4 animate-spin">
                                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
                                                    <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                                </svg>
                                            )}
                                            <span>{form.processing ? 'Mengirim...' : 'Kirim Pesan'}</span>
                                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                                            </svg>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer brandName={brandName} brand={brand} categories={categories} routes={routes} />
        </div>
    );
}
