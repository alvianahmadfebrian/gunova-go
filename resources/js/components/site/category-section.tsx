import {
    useEffect,
    useRef,
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
} from 'react';
import {
    BrainCircuit,
    Building2,
    CalendarDays,
    Cloud,
    Globe,
    GraduationCap,
    LayoutTemplate,
    Smartphone,
    Store,
    Workflow,
} from 'lucide-react';
import type { CategoryItem } from '@/types';

const CATEGORY_ICONS = {
    Building2,
    GraduationCap,
    Store,
    CalendarDays,
    Globe,
    Smartphone,
    Workflow,
    LayoutTemplate,
    BrainCircuit,
    Cloud,
} as const;

type CategoryIconKey = keyof typeof CATEGORY_ICONS;

const getCategoryIcon = (iconName?: string) => {
    if (iconName && iconName in CATEGORY_ICONS) {
        return CATEGORY_ICONS[iconName as CategoryIconKey];
    }
    return Globe;
};

const IsometricGridBackdrop = () => (
    <svg
        aria-hidden
        width="100%"
        height="100%"
        className="gunova-categories-grid-bg pointer-events-none absolute inset-0 -z-10"
    >
        <defs>
            <pattern id="gunova-categories-iso-grid" width="84" height="48" patternUnits="userSpaceOnUse">
                <path
                    d="M0 24L42 0L84 24M0 24L42 48L84 24"
                    fill="none"
                    stroke="var(--hero-grid-stroke, var(--color-border-hairline))"
                    strokeWidth="0.85"
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gunova-categories-iso-grid)" />
    </svg>
);

const LayeredPlateGraphic = ({ slug }: { slug: string }) => {
    const seamGradId = `gunova-cat-seam-${slug}`;

    return (
        <svg
            aria-hidden
            viewBox="0 0 180 100"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full"
        >
            <defs>
                <linearGradient id={seamGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: 'var(--hero-accent-light, var(--color-blue-electric))' }} />
                    <stop offset="50%" style={{ stopColor: 'var(--hero-accent, var(--color-blue-electric))' }} />
                    <stop offset="100%" style={{ stopColor: 'var(--hero-accent-deep, var(--color-blue-deep))' }} />
                </linearGradient>
            </defs>

            {/* Soft lower drop shadow */}
            <polygon
                points="90,52 148,74 90,96 32,74"
                style={{ fill: 'var(--hero-shadow-soft, color-mix(in oklab, var(--color-navy) 14%, transparent))' }}
            />

            {/* Lower ceramic isometric slab */}
            <polygon
                points="34,60 90,82 90,92 34,70"
                style={{
                    fill: 'var(--hero-slab-side-a, var(--color-surface-soft))',
                    stroke: 'var(--hero-slab-stroke, var(--color-border-hairline))',
                }}
                strokeWidth="0.75"
                strokeLinejoin="round"
            />
            <polygon
                points="146,60 90,82 90,92 146,70"
                style={{
                    fill: 'var(--hero-slab-side-c, var(--color-border-hairline))',
                    stroke: 'var(--hero-slab-stroke, var(--color-border-hairline))',
                }}
                strokeWidth="0.75"
                strokeLinejoin="round"
            />
            <polygon
                points="90,38 146,60 90,82 34,60"
                style={{
                    fill: 'var(--hero-slab-top-b, var(--color-surface))',
                    stroke: 'var(--hero-slab-stroke, var(--color-border-hairline))',
                }}
                strokeWidth="0.85"
                strokeLinejoin="round"
            />

            {/* Electric-blue glowing seam ring on base plate */}
            <polygon
                points="90,43.5 132,60 90,76.5 48,60"
                fill="none"
                stroke={`url(#${seamGradId})`}
                strokeWidth="1.6"
                strokeLinejoin="round"
                className="gunova-cat-slab-seam"
            />

            {/* Elevated upper ceramic plate directly underneath icon */}
            <g className="gunova-cat-slab-top">
                <polygon
                    points="54,48 90,62 90,68 54,54"
                    style={{
                        fill: 'var(--hero-slab-bevel-b, var(--color-surface-soft))',
                        stroke: 'var(--hero-slab-stroke, var(--color-border-hairline))',
                    }}
                    strokeWidth="0.75"
                    strokeLinejoin="round"
                />
                <polygon
                    points="126,48 90,62 90,68 126,54"
                    style={{
                        fill: 'var(--hero-slab-side-d, var(--color-border-hairline))',
                        stroke: 'var(--hero-slab-stroke, var(--color-border-hairline))',
                    }}
                    strokeWidth="0.75"
                    strokeLinejoin="round"
                />
                <polygon
                    points="90,34 126,48 90,62 54,48"
                    style={{
                        fill: 'var(--hero-slab-top-a, var(--color-surface))',
                        stroke: 'var(--hero-accent-rim, var(--color-border-strong))',
                    }}
                    strokeWidth="0.95"
                    strokeLinejoin="round"
                />
            </g>
        </svg>
    );
};

export type CategorySectionProps = {
    categories: CategoryItem[];
    contactUrl: string;
};

export const CategorySection = ({ categories, contactUrl }: CategorySectionProps) => {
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

        const items = Array.from(section.querySelectorAll<HTMLElement>('.gunova-cat-reveal'));
        if (items.length === 0) {
            return;
        }

        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.92) {
            return;
        }

        items.forEach((el) => {
            el.setAttribute('data-reveal', 'hidden');
        });

        const revealAll = () => {
            items.forEach((el) => {
                el.setAttribute('data-reveal', 'shown');
            });
        };

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    revealAll();
                    observer.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(section);

        return () => {
            observer.disconnect();
        };
    }, []);

    const handleCardPointerMove = (e: ReactPointerEvent<HTMLAnchorElement>) => {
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
            const x = clientX - box.left;
            const y = clientY - box.top;
            card.style.setProperty('--spot-x', `${x}px`);
            card.style.setProperty('--spot-y', `${y}px`);
            card.dataset.spot = 'active';
        });
    };

    const handleCardPointerLeave = (e: ReactPointerEvent<HTMLAnchorElement>) => {
        if (frameRef.current) {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = 0;
        }
        delete e.currentTarget.dataset.spot;
    };

    return (
        <section
            ref={sectionRef}
            id="kategori-produk"
            aria-labelledby="kategori-heading"
            className="gunova-categories-section relative isolate overflow-x-clip py-16 sm:py-20"
        >
            <div aria-hidden className="gunova-categories-ambient pointer-events-none absolute inset-0 -z-10" />
            <IsometricGridBackdrop />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Centered Header matching reference screenshot & Hero typography */}
                <div
                    className="gunova-cat-reveal mx-auto mb-12 max-w-2xl text-center lg:mb-14"
                    style={{ '--reveal-delay': '0ms' } as CSSProperties}
                >
                    <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-ink,var(--color-navy))]">
                        <span aria-hidden className="core-dot size-2 bg-[color:var(--hero-accent,var(--color-blue-electric))]" />
                        <span>EKSPLORASI SOLUSI</span>
                    </p>

                    <h2
                        id="kategori-heading"
                        className="font-display mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[color:var(--hero-ink,var(--color-navy))] sm:text-3xl lg:text-[2.15rem]"
                    >
                        Temukan{' '}
                        <span className="text-[color:var(--hero-accent,var(--color-blue-electric))]">
                            solusi digital
                        </span>{' '}
                        untuk kebutuhan Anda.
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate))] sm:text-base">
                        Berbagai kategori produk yang dirancang untuk mendukung aktivitas bisnis dan
                        pengembangan teknologi.
                    </p>
                </div>

                {/* 10-Category Centered Grid-Halo Cards (5 cols x 2 rows on xl desktop) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {categories.map((category, index) => {
                        const Icon = getCategoryIcon(category.icon);
                        const categoryHref =
                            category.url ??
                            `${contactUrl}?topik=konsultasi-bisnis&produk=${encodeURIComponent(category.name)}`;

                        return (
                            <div
                                key={category.slug}
                                style={{ '--reveal-delay': `${40 + index * 35}ms` } as CSSProperties}
                                className="gunova-cat-reveal h-full"
                            >
                                <a
                                    href={categoryHref}
                                    onPointerMove={handleCardPointerMove}
                                    onPointerLeave={handleCardPointerLeave}
                                    onBlur={(e) => {
                                        delete e.currentTarget.dataset.spot;
                                    }}
                                    className="gunova-cat-card group flex h-full flex-col items-center overflow-hidden rounded-2xl px-5 py-7 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--hero-accent,var(--color-blue-electric))] sm:px-6 sm:py-8"
                                >
                                    <span aria-hidden className="gunova-cat-spotlight pointer-events-none absolute inset-0 rounded-2xl" />
                                    <span aria-hidden className="gunova-cat-border-glow pointer-events-none absolute inset-0 rounded-2xl" />

                                    {/* Icon Stage: Radial square grid + layered isometric plates + floating icon box */}
                                    <div className="relative z-10 flex h-34 w-40 items-center justify-center">
                                        <span
                                            aria-hidden
                                            className="gunova-cat-icon-grid pointer-events-none absolute inset-0"
                                        />
                                        <LayeredPlateGraphic slug={category.slug} />
                                        <span className="gunova-cat-icon-box relative -translate-y-4 inline-flex size-11 items-center justify-center rounded-lg">
                                            <Icon className="gunova-cat-icon size-5" strokeWidth={1.75} aria-hidden />
                                        </span>
                                    </div>

                                    {/* Centered Title & Description */}
                                    <div className="relative z-10 mt-2 flex flex-1 flex-col items-center">
                                        <h3 className="font-display text-[15.5px] leading-[1.35] font-bold text-[color:var(--hero-ink,var(--color-navy))] transition-colors duration-250 group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))]">
                                            {category.name}
                                        </h3>

                                        <p className="mt-2 text-[13px] leading-relaxed text-[color:var(--hero-grey,var(--color-slate))]">
                                            {category.summary}
                                        </p>
                                    </div>
                                </a>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CategorySection;
