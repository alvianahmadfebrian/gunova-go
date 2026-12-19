import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SharedPageProps } from '@/types';

const EASE = [0.22, 1, 0.36, 1] as const;

const FlipLabel = ({ children, className }: { children: ReactNode; className?: string }) => (
    <span className="gunova-flip-box">
        <span className={cn('gunova-flip-face', className)}>{children}</span>
        <span aria-hidden className={cn('gunova-flip-face gunova-flip-back', className)}>
            {children}
        </span>
    </span>
);

export const Navbar = ({
    brandName,
    brand,
    routes,
}: Pick<SharedPageProps, 'brandName' | 'brand' | 'routes'>) => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('#hero-section');
    const wrapRef = useRef<HTMLElement>(null);
    const reduce = useReducedMotion() ?? false;

    const navItems = [
        { label: 'Beranda', href: '#hero-section', active: activeSection === '#hero-section' },
        { label: 'Solusi', href: '#kategori-produk', active: activeSection === '#kategori-produk' },
        { label: 'Layanan', href: '#pilihan-layanan', active: activeSection === '#pilihan-layanan' },
        { label: 'Portofolio', href: '#portofolio-proyek', active: activeSection === '#portofolio-proyek' },
        { label: 'Tentang Kami', href: '#tentang-kami', active: activeSection === '#tentang-kami' },
        { label: 'Kontak', href: routes.contactIndex, active: activeSection === '#kontak' },
    ];

    const consultationHref = `${routes.contactIndex}?topik=konsultasi-bisnis#konsultasi`;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 12);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sectionIds = ['hero-section', 'kategori-produk', 'pilihan-layanan', 'portofolio-proyek', 'tentang-kami', 'kontak'];
        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

                if (visible?.target.id) {
                    setActiveSection(`#${visible.target.id}`);
                }
            },
            {
                rootMargin: '-28% 0px -52% 0px',
                threshold: [0.1, 0.25, 0.5],
            },
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const el = wrapRef.current;
        const root = el?.closest<HTMLElement>('.core-root');
        if (!el || !root) {
            return;
        }

        const measure = () => {
            root.style.setProperty('--core-nav-space', `${el.getBoundingClientRect().height}px`);
        };
        const observer = new ResizeObserver(measure);
        measure();
        observer.observe(el);
        document.fonts?.ready.then(measure);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!open) {
            return;
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open]);

    return (
        <LazyMotion features={domAnimation}>
            <header ref={wrapRef} data-splash-reveal className="sticky top-0 z-40">
                <div className={cn('gunova-nav-bar', (scrolled || open) && 'gunova-nav-bar-scrolled')}>
                    <nav
                        aria-label="Navigasi utama"
                        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-22 lg:px-8"
                    >
                        {/* Left: Official Logo */}
                        <a
                            href={routes.home}
                            aria-label={`Beranda ${brandName}`}
                            className="inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-electric"
                        >
                            <img
                                src={brand.brand.logo}
                                alt={brandName}
                                width={950}
                                height={184}
                                className="h-7 w-auto select-none object-contain sm:h-8"
                            />
                        </a>

                        {/* Center: Navigation Links */}
                        <ul className="hidden items-center gap-7 lg:flex">
                            {navItems.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        data-nav-active={item.active ? 'true' : 'false'}
                                        className={cn(
                                            'inline-flex items-center py-2 text-[15.5px] transition-colors duration-200 focus-visible:text-blue-electric focus-visible:outline-none',
                                            item.active
                                                ? 'font-semibold text-blue-electric'
                                                : 'font-medium text-navy hover:text-blue-electric'
                                        )}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        {/* Right: Konsultasi CTA (Syntra pill button) */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            <a
                                href={consultationHref}
                                className="gunova-flip inline-flex h-11 items-center rounded-full bg-navy px-5 text-[14.5px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-electric sm:h-12 sm:px-6 sm:text-[15.5px]"
                            >
                                <FlipLabel className="gap-2">
                                    <span>Konsultasi</span>
                                    <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
                                </FlipLabel>
                            </a>

                            <button
                                type="button"
                                aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                                aria-expanded={open}
                                aria-controls="gunova-mobile-menu"
                                onClick={() => setOpen((v) => !v)}
                                className="grid size-11 cursor-pointer place-items-center rounded-full text-navy lg:hidden"
                            >
                                {open ? (
                                    <X className="size-5" strokeWidth={1.6} aria-hidden />
                                ) : (
                                    <Menu className="size-5" strokeWidth={1.6} aria-hidden />
                                )}
                            </button>
                        </div>
                    </nav>

                    <AnimatePresence initial={false}>
                        {open && (
                            <m.div
                                id="gunova-mobile-menu"
                                initial={reduce ? false : { opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                                transition={{ duration: 0.22, ease: EASE }}
                                className="mx-auto max-w-7xl px-4 pb-5 sm:px-6 lg:hidden"
                            >
                                <ul className="flex flex-col border-t border-navy/10 pt-2">
                                    {navItems.map((item) => (
                                        <li key={item.label}>
                                            <a
                                                href={item.href}
                                                onClick={() => setOpen(false)}
                                                className={cn(
                                                    'flex h-12 items-center text-[16px]',
                                                    item.active
                                                        ? 'font-semibold text-blue-electric'
                                                        : 'text-navy hover:text-blue-electric'
                                                )}
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </m.div>
                        )}
                    </AnimatePresence>
                </div>
            </header>
        </LazyMotion>
    );
};
