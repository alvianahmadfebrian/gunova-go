import { cn } from '@/lib/utils';
import { ArrowRight, BookOpen, Code2, Layers, Rocket } from 'lucide-react';
import { COPY, HIGHLIGHTS } from './config';
import { MagneticButton } from './magnetic-button';

const HIGHLIGHT_ICONS = {
    rocket: Rocket,
    code: Code2,
    book: BookOpen,
} as const;

const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

export const HeroCopy = ({
    productsUrl,
    portfolioUrl,
}: {
    productsUrl: string;
    portfolioUrl: string;
}) => (
    <div className="flex flex-col justify-center">
        <p
            {...rise(0.08)}
            data-splash-reveal
            className="core-rise inline-flex w-fit items-center gap-2.5 border border-[color:var(--hero-line)] bg-[color:var(--hero-page)] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-ink)] rounded-xs"
        >
            <span aria-hidden className="core-dot size-2 bg-[color:var(--hero-accent)]" />
            <span>{COPY.eyebrow}</span>
        </p>

        <h1
            id="core-hero-title"
            {...rise(0.16)}
            data-splash-reveal
            className="core-rise core-h1 font-display mt-6 font-bold text-[color:var(--hero-ink)]"
        >
            {COPY.headline.map((line, i) => (
                <span key={line} className="block">
                    {line}
                    {i === COPY.headline.length - 1 && (
                        <span className="text-[color:var(--hero-accent)]"> {COPY.accentWord}</span>
                    )}
                </span>
            ))}
        </h1>

        <p
            {...rise(0.28)}
            data-splash-reveal
            className="core-rise mt-5 max-w-[32rem] text-base leading-relaxed text-[color:var(--hero-grey)] sm:text-[17px]"
        >
            {COPY.body}
        </p>

        <div {...rise(0.38)} data-splash-reveal className="core-rise mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
                label={COPY.primaryCta}
                variant="primary"
                href={productsUrl}
                icon={<ArrowRight className="size-[17px]" strokeWidth={1.9} />}
                iconPosition="right"
                iconClassName="core-magnetic-arrow"
            />

            <MagneticButton
                label={COPY.secondaryCta}
                variant="secondary"
                href={portfolioUrl}
                icon={<Layers className="size-4" strokeWidth={1.85} />}
                iconPosition="left"
                iconClassName="core-magnetic-play"
            />
        </div>

        <dl
            {...rise(0.52)}
            data-splash-reveal
            className="core-rise mt-12 grid grid-cols-3 sm:flex sm:items-stretch lg:mt-16"
        >
            {HIGHLIGHTS.map(({ title, subtitle, icon }, i) => {
                const Icon = HIGHLIGHT_ICONS[icon];

                return (
                    <div
                        key={title}
                        className={cn(
                            'flex flex-col items-start gap-2 pr-2.5 sm:flex-row sm:items-center sm:gap-2.5 sm:pr-4 lg:flex-col lg:items-start lg:gap-2 lg:pr-3 xl:flex-row xl:items-center xl:gap-2 xl:pr-3.5',
                            i === HIGHLIGHTS.length - 1 && 'pr-0 sm:pr-0 lg:pr-0 xl:pr-0',
                            i > 0 && 'border-l border-[color:var(--hero-line)] pl-2.5 sm:pl-4 lg:pl-3 xl:pl-3.5'
                        )}
                    >
                        <Icon
                            className="size-7 shrink-0 text-[color:var(--hero-ink)]"
                            strokeWidth={1.25}
                            aria-hidden
                        />
                        <div>
                            <dt className="font-display text-[13.5px] leading-5 font-semibold text-[color:var(--hero-ink)] sm:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
                                {title}
                            </dt>
                            <dd className="text-[12px] leading-5 text-[color:var(--hero-grey)] sm:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
                                {subtitle}
                            </dd>
                        </div>
                    </div>
                );
            })}
        </dl>
    </div>
);
