import { Head, Link, usePage } from '@inertiajs/react';
import { Footer } from '@/components/site/footer';
import { Navbar } from '@/components/site/navbar';
import type { SharedPageProps } from '@/types';

export default function NotFoundPage() {
    const { props } = usePage<SharedPageProps>();
    const { brandName, brand, categories, routes } = props;

    return (
        <div className="core-root flex min-h-screen flex-col bg-surface text-navy antialiased">
            <Head title={`Halaman Tidak Ditemukan — ${brandName}`} />

            <Navbar brandName={brandName} brand={brand} routes={routes} />

            <main id="main-content" className="flex-1">
                <section className="bg-white py-20 sm:py-28">
                    <div className="mx-auto max-w-xl space-y-5 px-4 text-center sm:px-6">
                        <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-blue-electric">
                            Kesalahan 404
                        </span>
                        <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">Halaman Tidak Ditemukan</h1>
                        <p className="text-sm leading-relaxed text-slate-dark sm:text-base">
                            Tautan yang Anda buka mungkin telah berpindah atau tidak lagi tersedia. Silakan kembali ke beranda atau lihat portofolio kami.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3 pt-3">
                            <Link href={routes.home} className="rounded-xs bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-deep">
                                Kembali ke Beranda
                            </Link>
                            <a
                                href={`${routes.home}#portofolio-proyek`}
                                className="rounded-xs border border-border-strong px-5 py-2.5 text-sm font-semibold text-navy hover:border-navy"
                            >
                                Lihat Portofolio
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer brandName={brandName} brand={brand} categories={categories} routes={routes} />
        </div>
    );
}
