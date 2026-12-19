import {
    useEffect,
    useRef,
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
    type SVGProps,
} from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MagneticButton } from '@/components/hero/core-hero/magnetic-button';
import {
    SERVICE_PLANS_COPY,
    SERVICE_PLAN_OPTIONS,
    type ServicePlanAction,
} from './service-plans-data';
import { ServiceCatalog } from './service-catalog';

type ServicePlansSectionProps = {
    contactUrl: string;
};

const IsometricGridBackdrop = (props: SVGProps<SVGSVGElement>) => (
    <svg
        aria-hidden
        width="100%"
        height="100%"
        className="gunova-services-grid-bg pointer-events-none absolute inset-0 -z-10"
        {...props}
    >
        <defs>
            <pattern
                id="gunova-services-iso-grid"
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
        <rect width="100%" height="100%" fill="url(#gunova-services-iso-grid)" />
    </svg>
);

const resolveActionHref = (
    hrefKey: ServicePlanAction['hrefKey'],
    contactUrl: string
): string => {
    switch (hrefKey) {
        case 'categories':
            return '#kategori-produk';
        case 'portfolio':
            return '#portofolio-proyek';
        case 'contactProduct':
            return `${contactUrl}?service=ready-to-use&topik=pertanyaan-produk#konsultasi`;
        case 'contactCustom':
            return `${contactUrl}?service=custom-development&topik=konsultasi-bisnis#konsultasi`;
    }
};

export const ServicePlansSection = ({ contactUrl }: ServicePlansSectionProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const finePointerRef = useRef(false);
    const frameRef = useRef<number>(0);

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
            section.querySelectorAll<HTMLElement>('.gunova-services-reveal')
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
            { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    const handleCardPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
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

    const handleCardPointerLeave = (e: ReactPointerEvent<HTMLElement>) => {
        if (frameRef.current) {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = 0;
        }
        delete e.currentTarget.dataset.spot;
    };

    return (
        <section
            ref={sectionRef}
            id="pilihan-layanan"
            aria-labelledby="pilihan-layanan-heading"
            className="gunova-services-section relative isolate overflow-x-clip py-20 sm:py-24"
        >
            <div
                aria-hidden
                className="gunova-services-ambient pointer-events-none absolute inset-0 -z-10"
            />
            <IsometricGridBackdrop />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Centered Studio Header (consistent with Category, Why Choose, Process, Tech Stack) */}
                <div
                    className="gunova-services-reveal mx-auto mb-12 max-w-2xl text-center lg:mb-14"
                    style={{ '--reveal-delay': '0ms' } as CSSProperties}
                >
                    <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-ink,var(--color-navy))]">
                        <span
                            aria-hidden
                            className="core-dot size-2 bg-[color:var(--hero-accent,var(--color-blue-electric))]"
                        />
                        <span>{SERVICE_PLANS_COPY.eyebrow}</span>
                    </p>

                    <h2
                        id="pilihan-layanan-heading"
                        className="font-display mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[color:var(--hero-ink,var(--color-navy))] sm:text-3xl lg:text-[2.15rem]"
                    >
                        {SERVICE_PLANS_COPY.headlineLead}{' '}
                        <span className="text-[color:var(--hero-accent,var(--color-blue-electric))]">
                            {SERVICE_PLANS_COPY.headlineAccent}
                        </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate))] sm:text-base">
                        {SERVICE_PLANS_COPY.description}
                    </p>
                </div>

                {/* Two Equal-Dignity Sculpted Ceramic Service Cards */}
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                    {SERVICE_PLAN_OPTIONS.map((plan, index) => {
                        const primaryHref = resolveActionHref(
                            plan.primaryAction.hrefKey,
                            contactUrl
                        );
                        const secondaryHref = resolveActionHref(
                            plan.secondaryAction.hrefKey,
                            contactUrl
                        );

                        return (
                            <div
                                key={plan.id}
                                style={
                                    {
                                        '--reveal-delay': `${60 + index * 70}ms`,
                                    } as CSSProperties
                                }
                                className="gunova-services-reveal h-full"
                            >
                                <article
                                    onPointerMove={handleCardPointerMove}
                                    onPointerLeave={handleCardPointerLeave}
                                    className="gunova-services-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8"
                                >
                                    <span
                                        aria-hidden
                                        className="gunova-services-spotlight pointer-events-none absolute inset-0 rounded-2xl"
                                    />
                                    <span
                                        aria-hidden
                                        className="gunova-services-border-glow pointer-events-none absolute inset-0 rounded-2xl"
                                    />

                                    <div className="relative z-10">
                                        {/* Index & Non-Nominal Offering Pill */}
                                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                                            <span className="font-mono text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-accent-deep,var(--color-blue-deep))]">
                                                {plan.indexLabel}
                                            </span>
                                            <span className="rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--color-surface-soft)] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[color:var(--hero-grey,var(--color-slate-dark))]">
                                                {plan.offeringTag}
                                            </span>
                                        </div>

                                        {/* Service Name & Description */}
                                        <h3 className="font-display mt-3.5 text-xl font-bold tracking-tight text-[color:var(--hero-ink,var(--color-navy))] transition-colors duration-250 group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))] sm:text-2xl">
                                            {plan.name}
                                        </h3>

                                        <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate-dark))] sm:text-[15px]">
                                            {plan.summary}
                                        </p>

                                        <p className="mt-3 text-xs leading-relaxed font-medium text-[color:var(--hero-ink,var(--color-navy))] sm:text-[13px]">
                                            {plan.idealFor}
                                        </p>

                                        {/* Clean Horizontal Hairline + Scope Checklist */}
                                        <div className="mt-6 border-t border-[color:var(--hero-line,var(--color-border-hairline))] pt-6">
                                            <p className="text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-grey,var(--color-slate))]">
                                                {plan.scopeHeading}
                                            </p>

                                            <ul className="mt-4 space-y-3">
                                                {plan.deliverables.map((item) => (
                                                    <li
                                                        key={item}
                                                        className="flex items-start gap-3 text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate-dark))]"
                                                    >
                                                        <span
                                                            aria-hidden
                                                            className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-[color:var(--hero-accent,var(--color-blue-electric))]/25 bg-[color:var(--hero-accent,var(--color-blue-electric))]/8 text-[color:var(--hero-accent,var(--color-blue-electric))]"
                                                        >
                                                            <Check className="size-3 stroke-[2.5]" />
                                                        </span>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Balanced Card Footer CTA Zone */}
                                    <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--hero-line,var(--color-border-hairline))] pt-6">
                                        <MagneticButton
                                            label={plan.primaryAction.label}
                                            variant="primary"
                                            href={primaryHref}
                                            icon={
                                                <ArrowRight
                                                    aria-hidden
                                                    className="size-4"
                                                />
                                            }
                                            className="h-11 px-6 text-sm"
                                        />

                                        <a
                                            href={secondaryHref}
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--hero-accent-deep,var(--color-blue-deep))] hover:text-[color:var(--hero-accent,var(--color-blue-electric))]"
                                        >
                                            <span>
                                                {plan.secondaryAction.label}
                                            </span>
                                            <ArrowRight
                                                aria-hidden
                                                className="size-3.5"
                                            />
                                        </a>
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>

                {/* Price-Free Interactive Service Catalog */}
                <ServiceCatalog contactUrl={contactUrl} />
            </div>
        </section>
    );
};
