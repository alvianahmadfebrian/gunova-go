import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
    type SVGProps,
} from 'react';
import { cn } from '@/lib/utils';
import { WHY_CHOOSE_CARDS, WHY_CHOOSE_COPY } from './why-choose-data';
import { WhyChooseBentoVisual } from './why-choose-panel-visuals';

const IsometricGridBackdrop = (props: SVGProps<SVGSVGElement>) => (
    <svg
        aria-hidden
        width="100%"
        height="100%"
        className="gunova-why-grid-bg pointer-events-none absolute inset-0 -z-10"
        {...props}
    >
        <defs>
            <pattern id="gunova-why-iso-grid" width="84" height="48" patternUnits="userSpaceOnUse">
                <path
                    d="M0 24L42 0L84 24M0 24L42 48L84 24"
                    fill="none"
                    stroke="var(--hero-grid-stroke, var(--color-border-hairline))"
                    strokeWidth="0.85"
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gunova-why-iso-grid)" />
    </svg>
);

export const WhyChooseSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const finePointerRef = useRef(false);
    const frameRef = useRef<number>(0);
    const [inView, setInView] = useState(false);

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
            setInView(true);
            return;
        }

        const items = Array.from(section.querySelectorAll<HTMLElement>('.gunova-why-reveal'));
        const rect = section.getBoundingClientRect();

        if (rect.top <= window.innerHeight * 0.92) {
            setInView(true);
            return;
        }

        items.forEach((el) => {
            el.setAttribute('data-reveal', 'hidden');
        });

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setInView(true);
                    items.forEach((el) => {
                        el.setAttribute('data-reveal', 'shown');
                    });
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
            id="keunggulan"
            data-inview={inView ? 'true' : 'false'}
            aria-labelledby="keunggulan-heading"
            className="gunova-why-section relative isolate overflow-x-clip py-20 sm:py-24"
        >
            <div aria-hidden className="gunova-why-ambient pointer-events-none absolute inset-0 -z-10" />
            <IsometricGridBackdrop />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Centered Header */}
                <div
                    className="gunova-why-reveal mx-auto mb-12 max-w-2xl text-center lg:mb-14"
                    style={{ '--reveal-delay': '0ms' } as CSSProperties}
                >
                    <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-ink,var(--color-navy))]">
                        <span
                            aria-hidden
                            className="core-dot size-2 bg-[color:var(--hero-accent,var(--color-blue-electric))]"
                        />
                        <span>{WHY_CHOOSE_COPY.eyebrow}</span>
                    </p>

                    <h2
                        id="keunggulan-heading"
                        className="font-display mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[color:var(--hero-ink,var(--color-navy))] sm:text-3xl lg:text-[2.15rem]"
                    >
                        {WHY_CHOOSE_COPY.headlineLead}
                        <span className="text-[color:var(--hero-accent,var(--color-blue-electric))]">
                            {WHY_CHOOSE_COPY.headlineAccent}
                        </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate))] sm:text-base">
                        {WHY_CHOOSE_COPY.description}
                    </p>
                </div>

                {/* Clean 5-Card Bento Grid (no nested box-in-box clutter) */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
                    {WHY_CHOOSE_CARDS.map((card, index) => (
                        <div
                            key={card.id}
                            style={{ '--reveal-delay': `${45 + index * 55}ms` } as CSSProperties}
                            className={cn('gunova-why-reveal h-full', card.colSpan)}
                        >
                            <article
                                onPointerMove={handleCardPointerMove}
                                onPointerLeave={handleCardPointerLeave}
                                className="gunova-why-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7"
                            >
                                <span
                                    aria-hidden
                                    className="gunova-why-spotlight pointer-events-none absolute inset-0 rounded-2xl"
                                />
                                <span
                                    aria-hidden
                                    className="gunova-why-border-glow pointer-events-none absolute inset-0 rounded-2xl"
                                />

                                <div className="relative z-10 mb-4">
                                    <WhyChooseBentoVisual visual={card.visual} />
                                </div>

                                <div className="relative z-10 mt-auto">
                                    <h3 className="font-display text-lg leading-snug font-bold text-[color:var(--hero-ink)] transition-colors duration-250 group-hover:text-[color:var(--hero-accent)]">
                                        {card.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--hero-grey)]">
                                        {card.description}
                                    </p>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseSection;
