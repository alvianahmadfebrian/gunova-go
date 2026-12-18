import { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { CoreHero } from '@/components/hero/core-hero';
import { CtaSection } from '@/components/cta';
import { PortfolioSection } from '@/components/portfolio';
import { CategorySection } from '@/components/site/category-section';
import { Footer } from '@/components/site/footer';
import { Navbar } from '@/components/site/navbar';
import { ProcessSection } from '@/components/process';
import { ServicePlansSection } from '@/components/service-plans';
import { TechStackSection } from '@/components/tech-stack';
import { WhyChooseSection } from '@/components/why-choose';
import type { PortfolioProjectItem, SharedPageProps } from '@/types';

type HomePageProps = SharedPageProps & {
    portfolioProjects: PortfolioProjectItem[];
};

export default function HomePage() {
    const { props } = usePage<HomePageProps>();
    const {
        brandName,
        brand,
        categories,
        portfolioProjects,
        flash,
        routes,
    } = props;

    const [flashDismissed, setFlashDismissed] = useState(false);

    return (
        <div className="core-root flex min-h-screen flex-col bg-surface text-navy antialiased">
            <Head title={`${brandName} — Produk Digital untuk Kebutuhan Bisnis Anda`} />

            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
            >
                Langsung ke konten utama
            </a>

            <Navbar brandName={brandName} brand={brand} routes={routes} />

            {flash?.status && !flashDismissed && (
                <div role="status" className="border-b border-blue-electric/25 bg-blue-electric/5 text-navy">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 text-sm sm:px-6 lg:px-8">
                        <div className="flex items-center gap-2.5">
                            <span className="inline-block h-2 w-2 shrink-0 bg-blue-electric" />
                            <span className="font-medium">{flash.status}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-4">
                            <button
                                type="button"
                                onClick={() => setFlashDismissed(true)}
                                className="cursor-pointer text-xs font-medium text-slate hover:text-navy"
                                aria-label="Tutup notifikasi"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <main id="main-content" className="flex-1">
                {/* 1. HERO SECTION — Isometric Core */}
                <CoreHero brandName={brandName} productsUrl="#kategori-produk" portfolioUrl="#portofolio-proyek" />

                {/* 2. KATEGORI PRODUK */}
                <CategorySection
                    categories={categories}
                    contactUrl={routes.contactIndex}
                />

                {/* 3. PORTOFOLIO PROYEK */}
                <PortfolioSection
                    projects={portfolioProjects}
                    contactUrl={routes.contactIndex}
                    whatsappNumber={brand.contact.whatsapp_number}
                />

                {/* 4. WHY CHOOSE US — Asymmetric Animated Bento Grid */}
                <WhyChooseSection />

                {/* 5. DEVELOPMENT PROCESS — Scroll-Driven Timeline */}
                <ProcessSection />

                {/* 6. TECHNOLOGY STACK — Ruixen IntegrationHero */}
                <TechStackSection />

                {/* 7. SERVICE PLANS / PILIHAN LAYANAN */}
                <ServicePlansSection contactUrl={routes.contactIndex} />

                {/* 9. CALL TO ACTION — Architectural Crosshair + Horizon Glow */}
                <CtaSection brand={brand} contactUrl={routes.contactIndex} />
            </main>

            <Footer brandName={brandName} brand={brand} categories={categories} routes={routes} />
        </div>
    );
}
