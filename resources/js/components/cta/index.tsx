import {
    useEffect,
    useRef,
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
    type SVGProps,
} from 'react';
import { ArrowRight, Clock, Mail, MessageSquare, Plus } from 'lucide-react';
import { MagneticButton } from '@/components/hero/core-hero/magnetic-button';
import type { BrandConfig } from '@/types';
import { CTA_COPY } from './cta-data';

export type CtaSectionProps = {
    brand: BrandConfig;
    contactUrl: string;
};

const IsometricGridBackdrop = (props: SVGProps<SVGSVGElement>) => (
    <svg
        aria-hidden
        width="100%"
        height="100%"
        className="gunova-cta-grid-bg pointer-events-none absolute inset-0 -z-10"
        {...props}
    >
        <defs>
            <pattern
                id="gunova-cta-iso-grid"
                width="84"
                height="48"
                patternUnits="userSpaceOnUse"
            >
                <path
                    d="M0 24L42 0L84 24M0 24L42 48L84 24"
                    fill="none"
                    stroke="var(--hero-grid-stroke, var(--color-border-hairline))"
                    strokeWidth="0.85"
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gunova-cta-iso-grid)" />
    </svg>
);

export const CtaSection = ({ brand, contactUrl }: CtaSectionProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const finePointerRef = useRef(false);
    const frameRef = useRef<number>(0);

    const consultationHref = `${contactUrl}?topik=konsultasi-bisnis#konsultasi`;
    const cleanWhatsapp = brand.contact.whatsapp_number.replace(/\D/g, '');
    const whatsappHref = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        CTA_COPY.whatsappPrefill
    )}`;

    useEffect(() => {
        const media = window.matchMedia('(hover: hover) and (pointer: fine)');
        const sync = () => {
            finePointerRef.current = media.matches;
        };
        sync();
        media.addEventListener('change', sync);
        return () => media.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        return () => {
            if (frameRef.current) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) {
            return;
        }

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || !('IntersectionObserver' in window)) {
            return;
        }

        const items = Array.from(
            section.querySelectorAll<HTMLElement>('.gunova-cta-reveal')
        );
        const rect = section.getBoundingClientRect();

        if (rect.top <= window.innerHeight * 0.92) {
            return;
        }

        items.forEach((el) => {
            el.setAttribute('data-reveal', 'hidden');
        });

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    items.forEach((el) => {
                        el.setAttribute('data-reveal', 'shown');
                    });
                    observer.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    const handleCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!finePointerRef.current || e.pointerType !== 'mouse') {
            return;
        }

        const card = e.currentTarget;
        const clientX = e.clientX;
        const clientY = e.clientY;

        if (frameRef.current) {
            cancelAnimationFrame(frameRef.current);
        }

        frameRef.current = requestAnimationFrame(() => {
            const box = card.getBoundingClientRect();
            card.style.setProperty('--spot-x', `${clientX - box.left}px`);
            card.style.setProperty('--spot-y', `${clientY - box.top}px`);
            card.dataset.spot = 'active';
        });
    };

    const handleCardPointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (frameRef.current) {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = 0;
        }
        delete e.currentTarget.dataset.spot;
    };

    return (
        <section
            ref={sectionRef}
            id="kontak"
            aria-labelledby="cta-heading"
            className="gunova-cta-section relative isolate scroll-mt-24 overflow-x-clip py-20 sm:py-24"
        >
            <div
                aria-hidden
                className="gunova-cta-ambient pointer-events-none absolute inset-0 -z-10"
            />
            <IsometricGridBackdrop />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div
                    className="gunova-cta-reveal mx-auto max-w-5xl"
                    style={{ '--reveal-delay': '0ms' } as CSSProperties}
                >
                    {/* Main Architectural CTA Frame (CTA 3 Crosshair + Horizon Glow + GUNOVA Ceramic Surface) */}
                    <div
                        onPointerMove={handleCardPointerMove}
                        onPointerLeave={handleCardPointerLeave}
                        className="gunova-cta-card group relative overflow-hidden rounded-2xl px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-16 lg:py-18"
                    >
                        {/* Cursor-tracked radial spotlight & electric-blue rim glow */}
                        <span
                            aria-hidden
                            className="gunova-cta-spotlight pointer-events-none absolute inset-0 rounded-2xl"
                        />
                        <span
                            aria-hidden
                            className="gunova-cta-border-glow pointer-events-none absolute inset-0 rounded-2xl"
                        />

                        {/* Reactive bottom electric-blue horizon glow */}
                        <div
                            aria-hidden
                            className="gunova-cta-horizon pointer-events-none absolute inset-x-0 bottom-0 h-44"
                        >
                            <div className="gunova-cta-horizon-beam" />
                            <div className="gunova-cta-horizon-core" />
                        </div>

                        {/* Precision Architectural Corner Crosshairs */}
                        <Plus
                            aria-hidden
                            className="pointer-events-none absolute top-4 left-4 size-4 text-[color:var(--hero-grey,var(--color-slate))]/45 transition-colors duration-300 group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))]"
                        />
                        <Plus
                            aria-hidden
                            className="pointer-events-none absolute top-4 right-4 size-4 text-[color:var(--hero-grey,var(--color-slate))]/45 transition-colors duration-300 group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))]"
                        />
                        <Plus
                            aria-hidden
                            className="pointer-events-none absolute bottom-4 left-4 size-4 text-[color:var(--hero-grey,var(--color-slate))]/45 transition-colors duration-300 group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))]"
                        />
                        <Plus
                            aria-hidden
                            className="pointer-events-none absolute right-4 bottom-4 size-4 text-[color:var(--hero-grey,var(--color-slate))]/45 transition-colors duration-300 group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))]"
                        />

                        {/* Content */}
                        <div className="relative z-10 mx-auto max-w-2xl">
                            <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-ink,var(--color-navy))]">
                                <span
                                    aria-hidden
                                    className="core-dot size-2 bg-[color:var(--hero-accent,var(--color-blue-electric))]"
                                />
                                <span>{CTA_COPY.eyebrow}</span>
                            </p>

                            <h2
                                id="cta-heading"
                                className="font-display mt-5 text-2xl leading-[1.14] font-bold tracking-[-0.025em] text-[color:var(--hero-ink,var(--color-navy))] sm:text-4xl"
                            >
                                {CTA_COPY.headlineLead}{' '}
                                <span className="text-[color:var(--hero-accent,var(--color-blue-electric))]">
                                    {CTA_COPY.headlineAccent}
                                </span>
                            </h2>

                            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate-dark))] sm:text-base">
                                {CTA_COPY.description}
                            </p>

                            {/* Dual Magnetic Action Buttons */}
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                                <MagneticButton
                                    label={CTA_COPY.primaryButtonLabel}
                                    variant="primary"
                                    href={consultationHref}
                                    icon={<ArrowRight aria-hidden className="size-4" />}
                                />

                                <MagneticButton
                                    label={CTA_COPY.secondaryButtonLabel}
                                    variant="secondary"
                                    href={whatsappHref}
                                    icon={<MessageSquare aria-hidden className="size-4" />}
                                />
                            </div>

                            {/* Verified Official Contact & SLA Facts Strip */}
                            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-t border-[color:var(--hero-line,var(--color-border-hairline))] pt-6 text-xs text-[color:var(--hero-grey,var(--color-slate-dark))]">
                                <a
                                    href={`mailto:${brand.contact.email}`}
                                    className="inline-flex items-center gap-1.5 font-medium text-[color:var(--hero-ink,var(--color-navy))] hover:text-[color:var(--hero-accent,var(--color-blue-electric))]"
                                >
                                    <Mail
                                        aria-hidden
                                        className="size-3.5 text-[color:var(--hero-accent,var(--color-blue-electric))]"
                                    />
                                    <span>{brand.contact.email}</span>
                                </a>

                                <span
                                    aria-hidden
                                    className="hidden h-3 w-px bg-[color:var(--hero-line,var(--color-border-hairline))] sm:inline-block"
                                />

                                <span className="inline-flex items-center gap-1.5">
                                    <Clock
                                        aria-hidden
                                        className="size-3.5 text-[color:var(--hero-accent-deep,var(--color-blue-deep))]"
                                    />
                                    <span>{brand.contact.hours}</span>
                                </span>

                                <span
                                    aria-hidden
                                    className="hidden h-3 w-px bg-[color:var(--hero-line,var(--color-border-hairline))] sm:inline-block"
                                />

                                <span>{brand.contact.response_sla}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
