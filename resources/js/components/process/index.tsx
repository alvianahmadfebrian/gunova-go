import {
    useEffect,
    useRef,
    type PointerEvent as ReactPointerEvent,
    type SVGProps,
} from 'react';
import {
    LazyMotion,
    domAnimation,
    m,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'motion/react';
import { cn } from '@/lib/utils';
import { PROCESS_COPY, PROCESS_STEPS } from './process-data';
import { ProcessStageVisual } from './process-stage-visuals';

const IsometricGridBackdrop = (props: SVGProps<SVGSVGElement>) => (
    <svg
        aria-hidden
        width="100%"
        height="100%"
        className="gunova-process-grid-bg pointer-events-none absolute inset-0 -z-10"
        {...props}
    >
        <defs>
            <pattern id="gunova-process-iso-grid" width="84" height="48" patternUnits="userSpaceOnUse">
                <path
                    d="M0 24L42 0L84 24M0 24L42 48L84 24"
                    fill="none"
                    stroke="var(--hero-grid-stroke, var(--color-border-hairline))"
                    strokeWidth="0.85"
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gunova-process-iso-grid)" />
    </svg>
);

export const ProcessSection = () => {
    const railRef = useRef<HTMLDivElement>(null);
    const finePointerRef = useRef(false);
    const frameRef = useRef<number>(0);
    const reduce = useReducedMotion() ?? false;

    const { scrollYProgress } = useScroll({
        target: railRef,
        offset: ['start 72%', 'end 68%'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 30,
        restDelta: 0.001,
    });

    const trackerTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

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
        <LazyMotion features={domAnimation}>
            <section
                id="proses-pengembangan"
                aria-labelledby="proses-heading"
                className="gunova-process-section relative isolate overflow-x-clip py-20 sm:py-24"
            >
                <div aria-hidden className="gunova-process-ambient pointer-events-none absolute inset-0 -z-10" />
                <IsometricGridBackdrop />

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Centered Header */}
                    <m.div
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="mx-auto mb-14 max-w-2xl text-center lg:mb-16"
                    >
                        <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-ink,var(--color-navy))]">
                            <span
                                aria-hidden
                                className="core-dot size-2 bg-[color:var(--hero-accent,var(--color-blue-electric))]"
                            />
                            <span>{PROCESS_COPY.eyebrow}</span>
                        </p>

                        <h2
                            id="proses-heading"
                            className="font-display mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[color:var(--hero-ink,var(--color-navy))] sm:text-3xl lg:text-[2.15rem]"
                        >
                            {PROCESS_COPY.headlineLead}
                            <span className="text-[color:var(--hero-accent,var(--color-blue-electric))]">
                                {PROCESS_COPY.headlineAccent}
                            </span>
                        </h2>

                        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate))] sm:text-base">
                            {PROCESS_COPY.description}
                        </p>
                    </m.div>

                    {/* Scroll-Driven Vertical Timeline */}
                    <div ref={railRef} className="relative">
                        {/* Base Hairline Rail */}
                        <div
                            aria-hidden
                            className="absolute top-2 bottom-2 left-4 w-px -translate-x-1/2 bg-[color:var(--hero-line)] md:left-1/2"
                        />

                        {/* Animated Scroll-Filled Progress Beam */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute top-2 bottom-2 left-4 w-0.5 -translate-x-1/2 md:left-1/2"
                        >
                            <m.div
                                style={reduce ? { scaleY: 1 } : { scaleY: smoothProgress, originY: 0 }}
                                className="h-full w-full rounded-full bg-[color:var(--hero-accent)]"
                            />
                            {!reduce && (
                                <m.div
                                    style={{ top: trackerTop }}
                                    className="absolute left-1/2 z-20 hidden size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-[color:var(--hero-accent)] shadow-md ring-4 ring-[color:var(--hero-accent)]/20 md:block"
                                >
                                    <span className="absolute inset-0 animate-ping rounded-full bg-[color:var(--hero-accent)]/55" />
                                </m.div>
                            )}
                        </div>

                        {/* Alternating Editorial Timeline Rows */}
                        <div className="space-y-12 md:space-y-16">
                            {PROCESS_STEPS.map((item, index) => {
                                const isEven = index % 2 === 0;

                                return (
                                    <div
                                        key={item.step}
                                        className="gunova-process-row relative grid grid-cols-1 items-center gap-6 pl-10 md:grid-cols-2 md:gap-0 md:pl-0"
                                    >
                                        {/* Stationary Stage Milestone Node on the Rail */}
                                        <span
                                            aria-hidden
                                            className="absolute top-7 left-4 z-10 flex size-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[color:var(--hero-accent)] bg-white md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                                        />

                                        {/* Clean Editorial Narrative Column (no font-mono, no redundant badges) */}
                                        <m.div
                                            initial={reduce ? false : { opacity: 0, y: 18 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, amount: 0.25 }}
                                            transition={{
                                                duration: reduce ? 0.01 : 0.45,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className={cn(
                                                'flex flex-col justify-center',
                                                isEven
                                                    ? 'md:items-end md:pr-14 md:text-right'
                                                    : 'md:order-2 md:items-start md:pl-14 md:text-left'
                                            )}
                                        >
                                            <span className="font-display text-sm font-semibold tabular-nums text-[color:var(--hero-accent)]">
                                                {item.phase}
                                            </span>
                                            <h3 className="font-display mt-1.5 text-xl leading-snug font-bold text-[color:var(--hero-ink)] sm:text-2xl">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[color:var(--hero-grey)] sm:text-[15px]">
                                                {item.description}
                                            </p>
                                        </m.div>

                                        {/* Single Clean Architectural Diagram Card (no box-inside-box) */}
                                        <m.div
                                            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 14 }}
                                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                            viewport={{ once: true, amount: 0.25 }}
                                            transition={{
                                                duration: reduce ? 0.01 : 0.45,
                                                delay: reduce ? 0 : 0.06,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className={cn(
                                                isEven ? 'md:order-2 md:pl-14' : 'md:pr-14'
                                            )}
                                        >
                                            <article
                                                onPointerMove={handleCardPointerMove}
                                                onPointerLeave={handleCardPointerLeave}
                                                className="gunova-process-card relative overflow-hidden rounded-2xl p-6"
                                            >
                                                <span
                                                    aria-hidden
                                                    className="gunova-process-spotlight pointer-events-none absolute inset-0 rounded-2xl"
                                                />
                                                <span
                                                    aria-hidden
                                                    className="gunova-process-border-glow pointer-events-none absolute inset-0 rounded-2xl"
                                                />
                                                <div
                                                    aria-hidden
                                                    className="gunova-process-visual-grid pointer-events-none absolute inset-0 opacity-75"
                                                />

                                                <div className="relative z-10 flex items-center justify-center">
                                                    <ProcessStageVisual visual={item.visual} />
                                                </div>
                                            </article>
                                        </m.div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </LazyMotion>
    );
};

export default ProcessSection;
