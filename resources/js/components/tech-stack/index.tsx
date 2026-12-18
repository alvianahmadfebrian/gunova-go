import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import {
    TECH_ROW_ONE,
    TECH_ROW_TWO,
    TECH_STACK_COPY,
    TECH_STACK_MOTION_CONFIG,
    type TechStackItem,
} from './tech-stack-data';
import { TechLogo } from './tech-logos';

type MarqueeRowProps = {
    items: readonly TechStackItem[];
    direction: 'left' | 'right';
    durationSec: number;
    paused: boolean;
};

const TechLogoChip = ({
    item,
    decorative = false,
}: {
    item: TechStackItem;
    decorative?: boolean;
}) => (
    <button
        type="button"
        tabIndex={decorative ? -1 : 0}
        aria-label={decorative ? undefined : `${item.name} — ${item.role}`}
        title={decorative ? undefined : item.name}
        className={cn(
            'gunova-tech-chip group relative flex size-16 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white shadow-[0_6px_22px_-6px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-[color:var(--tech-accent)] hover:shadow-[0_10px_28px_-6px_rgba(0,116,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--tech-accent)] sm:size-[68px]'
        )}
    >
        <TechLogo
            id={item.id}
            className="gunova-tech-logo size-9 object-contain transition-transform duration-300 group-hover:scale-108 sm:size-10"
        />

        {!decorative && (
            <span
                role="tooltip"
                className="gunova-tech-tooltip pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#0b1224] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
                {item.name}
            </span>
        )}
    </button>
);

const TechMarqueeRow = ({
    items,
    direction,
    durationSec,
    paused,
}: MarqueeRowProps) => {
    const trackStyle = {
        '--tech-duration': `${durationSec}s`,
    } as CSSProperties;

    return (
        <div
            className={cn(
                'gunova-tech-track flex w-max items-center',
                direction === 'left' ? 'gunova-tech-scroll-left' : 'gunova-tech-scroll-right',
                paused && 'gunova-tech-paused'
            )}
            style={trackStyle}
        >
            {/* Primary accessible sequence (seen by screen readers & keyboard Tab) */}
            <div className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
                {items.map((item) => (
                    <TechLogoChip key={`a1-${item.id}`} item={item} />
                ))}
            </div>

            {/* Extra repeats completing >2200px half-track + mirror half for seamless -50% loop */}
            {(['a2', 'a3', 'b1', 'b2', 'b3'] as const).map((groupKey) => (
                <div
                    key={groupKey}
                    aria-hidden="true"
                    className="gunova-tech-duplicate flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
                >
                    {items.map((item) => (
                        <TechLogoChip key={`${groupKey}-${item.id}`} item={item} decorative />
                    ))}
                </div>
            ))}
        </div>
    );
};

export const TechStackSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [inView, setInView] = useState(true);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || !('IntersectionObserver' in window)) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                setInView(entries.some((entry) => entry.isIntersecting));
            },
            { threshold: 0.05 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="teknologi-kami"
            aria-labelledby="teknologi-heading"
            data-inview={inView ? 'true' : 'false'}
            className="gunova-tech-section relative isolate overflow-x-clip py-20 sm:py-24"
        >
            <div aria-hidden className="gunova-tech-dot-grid pointer-events-none absolute inset-0 -z-10" />
            <div aria-hidden className="gunova-tech-ambient pointer-events-none absolute inset-0 -z-10" />

            <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                {/* Centered Section Header */}
                <div className="mx-auto max-w-2xl">
                    <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--tech-line)] bg-[color:var(--tech-surface)] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-white">
                        <span
                            aria-hidden
                            className="core-dot size-2 bg-[color:var(--tech-accent-solid)]"
                        />
                        <span>{TECH_STACK_COPY.eyebrow}</span>
                    </p>

                    <h2
                        id="teknologi-heading"
                        className="font-display mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[2.15rem]"
                    >
                        {TECH_STACK_COPY.headlineLead}
                        <span className="text-[color:var(--tech-accent)]">
                            {TECH_STACK_COPY.headlineAccent}
                        </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--tech-muted)] sm:text-base">
                        {TECH_STACK_COPY.description}
                    </p>
                </div>
            </div>

            {/* Full-Bleed Edge-to-Edge Marquee Showcase */}
            <div className="relative mt-10 w-full overflow-hidden py-10">
                <div className="space-y-6">
                    <TechMarqueeRow
                        items={TECH_ROW_ONE}
                        direction="left"
                        durationSec={TECH_STACK_MOTION_CONFIG.rowOneDurationSec}
                        paused={!inView}
                    />
                    <TechMarqueeRow
                        items={TECH_ROW_TWO}
                        direction="right"
                        durationSec={TECH_STACK_MOTION_CONFIG.rowTwoDurationSec}
                        paused={!inView}
                    />
                </div>

                {/* Smooth Left & Right Black Edge Fades at Screen Edges */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute top-0 left-0 z-10 h-full w-16 bg-gradient-to-r from-[color:var(--tech-bg)] to-transparent sm:w-28"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute top-0 right-0 z-10 h-full w-16 bg-gradient-to-l from-[color:var(--tech-bg)] to-transparent sm:w-28"
                />
            </div>
        </section>
    );
};

export default TechStackSection;
