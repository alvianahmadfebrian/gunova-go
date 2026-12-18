import { useEffect, useRef, useState, type CSSProperties, type SVGProps } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { PortfolioProjectItem } from '@/types';
import {
    PORTFOLIO_COPY,
    PORTFOLIO_FILTERS,
    type PortfolioFilterValue,
} from './motion-config';
import { PortfolioCard } from './portfolio-card';
import { PortfolioModal } from './portfolio-modal';

const IsometricGridBackdrop = (props: SVGProps<SVGSVGElement>) => (
    <svg
        aria-hidden
        width="100%"
        height="100%"
        className="gunova-portfolio-grid-bg pointer-events-none absolute inset-0 -z-10"
        {...props}
    >
        <defs>
            <pattern id="gunova-portfolio-iso-grid" width="84" height="48" patternUnits="userSpaceOnUse">
                <path
                    d="M0 24L42 0L84 24M0 24L42 48L84 24"
                    fill="none"
                    stroke="var(--pf-grid-stroke, var(--hero-grid-stroke, var(--color-border-hairline)))"
                    strokeWidth="0.85"
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gunova-portfolio-iso-grid)" />
    </svg>
);

export type PortfolioSectionProps = {
    projects: PortfolioProjectItem[];
    contactUrl: string;
    whatsappNumber: string;
};

export const PortfolioSection = ({
    projects,
    contactUrl,
    whatsappNumber,
}: PortfolioSectionProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const [activeFilter, setActiveFilter] = useState<PortfolioFilterValue>('Semua');
    const [selectedProject, setSelectedProject] = useState<PortfolioProjectItem | null>(null);
    const reduce = useReducedMotion() ?? false;

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) {
            return;
        }

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || !('IntersectionObserver' in window)) {
            return;
        }

        const items = Array.from(section.querySelectorAll<HTMLElement>('.gunova-portfolio-reveal'));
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
            { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(section);

        return () => {
            observer.disconnect();
        };
    }, []);

    const filteredProjects =
        activeFilter === 'Semua'
            ? projects
            : projects.filter((project) => project.category === activeFilter);

    return (
        <LazyMotion features={domAnimation}>
            <section
                ref={sectionRef}
                id="portofolio-proyek"
                aria-labelledby="portofolio-heading"
                className="gunova-portfolio-section relative isolate overflow-x-clip py-16 sm:py-20"
            >
                <div aria-hidden className="gunova-portfolio-ambient pointer-events-none absolute inset-0 -z-10" />
                <IsometricGridBackdrop />

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Header matching CategorySection & Hero typography on dark surface */}
                    <div
                        className="gunova-portfolio-reveal mx-auto mb-10 max-w-2xl text-center lg:mb-12"
                        style={{ '--reveal-delay': '0ms' } as CSSProperties}
                    >
                        <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--pf-line)] bg-[color:var(--pf-surface)] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--pf-ink)]">
                            <span aria-hidden className="core-dot size-2 bg-[color:var(--pf-accent-solid)]" />
                            <span>{PORTFOLIO_COPY.eyebrow}</span>
                        </p>

                        <h2
                            id="portofolio-heading"
                            className="font-display mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[color:var(--pf-ink)] sm:text-3xl lg:text-[2.15rem]"
                        >
                            {PORTFOLIO_COPY.headlineLead}
                            <span className="text-[color:var(--pf-accent)]">
                                {PORTFOLIO_COPY.headlineAccent}
                            </span>
                        </h2>

                        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--pf-muted)] sm:text-base">
                            {PORTFOLIO_COPY.description}
                        </p>
                    </div>

                    {/* Pill Filter Controls */}
                    <div
                        className="gunova-portfolio-reveal mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 lg:mb-12"
                        style={{ '--reveal-delay': '35ms' } as CSSProperties}
                        role="tablist"
                        aria-label="Filter kategori portofolio"
                    >
                        {PORTFOLIO_FILTERS.map((filterValue) => {
                            const isActive = activeFilter === filterValue;

                            return (
                                <button
                                    key={filterValue}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveFilter(filterValue)}
                                    className={cn(
                                        'relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pf-accent)]',
                                        isActive
                                            ? 'text-white'
                                            : 'border border-[color:var(--pf-line)] bg-[color:var(--pf-surface)] text-[color:var(--pf-muted)] hover:border-[color:var(--pf-accent)] hover:text-white'
                                    )}
                                >
                                    {isActive && (
                                        <m.span
                                            layoutId={reduce ? undefined : 'activePortfolioFilter'}
                                            transition={
                                                reduce
                                                    ? { duration: 0.01 }
                                                    : { type: 'spring', stiffness: 320, damping: 28 }
                                            }
                                            className="absolute inset-0 rounded-full bg-[color:var(--pf-accent-solid)]"
                                        />
                                    )}
                                    <span className="relative z-10">{filterValue}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* 3-Column Portfolio Grid with layout transition */}
                    {filteredProjects.length > 0 ? (
                        <m.div layout={!reduce} className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project, index) => (
                                    <PortfolioCard
                                        key={project.slug}
                                        project={project}
                                        index={index}
                                        onOpenDetail={setSelectedProject}
                                    />
                                ))}
                            </AnimatePresence>
                        </m.div>
                    ) : (
                        <div className="mx-auto max-w-xl rounded-2xl border border-[color:var(--pf-line)] bg-[color:var(--pf-surface)] p-10 text-center">
                            <p className="text-sm text-[color:var(--pf-muted)]">
                                {PORTFOLIO_COPY.emptyFilterText}
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Project Detail Modal (rendered outside dark section tokens) */}
            <PortfolioModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
                contactUrl={contactUrl}
                whatsappNumber={whatsappNumber}
            />
        </LazyMotion>
    );
};

export default PortfolioSection;
