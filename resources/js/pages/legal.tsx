import { Head, usePage } from '@inertiajs/react';
import { Footer } from '@/components/site/footer';
import { Navbar } from '@/components/site/navbar';
import type { SharedPageProps } from '@/types';

type LegalSection = {
    heading: string;
    paragraphs: string[];
};

type LegalPageProps = SharedPageProps & {
    title: string;
    subtitle: string;
    updatedAt: string;
    sections: LegalSection[];
};

export default function LegalPage() {
    const { props } = usePage<LegalPageProps>();
    const { brandName, brand, categories, routes, title, subtitle, updatedAt, sections } = props;

    return (
        <div className="core-root flex min-h-screen flex-col bg-surface text-navy antialiased">
            <Head title={`${title} — ${brandName}`} />

            <Navbar brandName={brandName} brand={brand} routes={routes} />

            <main id="main-content" className="flex-1">
                <section className="bg-surface-soft border-b border-border-hairline">
                    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
                        <span className="text-xs font-semibold uppercase tracking-wider text-blue-deep">Dokumen Resmi</span>
                        <h1 className="font-display mt-1.5 text-3xl font-bold text-navy">{title}</h1>
                        <p className="mt-2 text-sm leading-relaxed text-slate-dark sm:text-base">{subtitle}</p>
                        <p className="mt-3 font-mono text-xs text-slate">Pembaruan terakhir: {updatedAt}</p>
                    </div>
                </section>

                <section className="bg-white py-12 sm:py-16">
                    <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
                        {sections.map((section) => (
                            <div key={section.heading} className="space-y-3 border-b border-border-hairline pb-6 last:border-b-0">
                                <h2 className="font-display text-lg font-bold text-navy">{section.heading}</h2>
                                {section.paragraphs.map((paragraph, idx) => (
                                    <p key={idx} className="text-sm leading-relaxed text-slate-dark sm:text-base">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer brandName={brandName} brand={brand} categories={categories} routes={routes} />
        </div>
    );
}
