import type { PointerEvent as ReactPointerEvent } from 'react';
import { m, useTransform, type MotionValue } from 'motion/react';
import {
    ChartBar,
    Code2,
    Database,
    Layers,
    Server,
    ShieldCheck,
    Workflow,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ARTBOARD, EASE, STAGE_CARDS, STAGES, isMainStage, type StageConfig } from './config';
import { cornerY } from './geometry';

const STAGE_ICONS = {
    workflow: Workflow,
    layers: Layers,
    shield: ShieldCheck,
    chart: ChartBar,
} as const;

const CARD_ICONS = {
    database: Database,
    server: Server,
    code: Code2,
    chart: ChartBar,
} as const;

const pct = (n: number): string => `${(n / ARTBOARD) * 100}%`;
const cardDirection = (index: number): number => (STAGES[index].side === 'left' ? -1 : 1);

const CardToolIcons = ({
    stage,
    tiles,
    className,
}: {
    stage: StageConfig;
    tiles: boolean;
    className?: string;
}) => (
    <div
        className={cn(
            'core-stage-apps flex shrink-0 items-center',
            tiles ? 'gap-[0.45em]' : 'gap-[0.35em]',
            className
        )}
    >
        {stage.cardIcons.map((iconKey, idx) => {
            const Icon = CARD_ICONS[iconKey];

            return tiles ? (
                <span
                    key={`${iconKey}-${idx}`}
                    className="grid size-[2.1em] place-items-center rounded-[0.45em] border border-[color:var(--hero-line)] bg-[color:var(--hero-page)] text-[color:var(--hero-accent)] shadow-[0_1px_2px_color-mix(in_oklab,var(--hero-ink)_8%,transparent)]"
                >
                    <Icon className="size-[1.1em]" strokeWidth={1.75} aria-hidden />
                </span>
            ) : (
                <span
                    key={`${iconKey}-${idx}`}
                    className="grid size-[1.55em] place-items-center rounded-[0.35em] border border-[color:var(--hero-line)] bg-[color:var(--hero-page)] text-[color:var(--hero-ink)]"
                >
                    <Icon className="size-[0.95em]" strokeWidth={1.75} aria-hidden />
                </span>
            );
        })}
    </div>
);

export const StageCardBody = ({ index }: { index: number }) => {
    const stage = STAGES[index];
    const main = isMainStage(stage);
    const StageIcon = stage.stageIcon ? STAGE_ICONS[stage.stageIcon] : null;

    return (
        <div className="grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-start gap-x-[0.5em]">
            <span className="col-start-1 row-start-1 flex h-[1.64em] items-center text-[0.8em] font-medium tabular-nums text-[color:var(--hero-grey)]">
                {String(index + 1).padStart(2, '0')}
            </span>

            <div
                className={cn(
                    'col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.6em]',
                    main && 'col-span-2'
                )}
            >
                <p className="font-display text-[1.05em] leading-[1.25] font-semibold tracking-[-0.015em] text-[color:var(--hero-ink)] md:whitespace-nowrap">
                    {stage.title}
                </p>
                {main && (
                    <span className="shrink-0 text-[0.72em] font-semibold tracking-[0.12em] uppercase text-[color:var(--hero-accent)]">
                        {stage.mainTag ?? 'Tahap utama'}
                    </span>
                )}
            </div>

            {StageIcon && (
                <span className="col-start-1 row-start-2 mt-[0.4em] flex h-[1.276em] items-center">
                    <StageIcon
                        className="size-[1.2em] text-[color:var(--hero-accent)]"
                        strokeWidth={1.7}
                        aria-hidden
                    />
                </span>
            )}

            <div className={cn('col-start-2 row-start-2 mt-[0.4em]', main && 'col-span-2')}>
                <p className="text-[0.88em] leading-[1.45] text-[color:var(--hero-grey)]">
                    {stage.items.join(' · ')}
                </p>
                {main && <CardToolIcons stage={stage} tiles className="mt-[0.75em] justify-end" />}
            </div>

            {!main && (
                <CardToolIcons
                    stage={stage}
                    tiles={false}
                    className="col-start-3 row-span-2 row-start-1 self-center"
                />
            )}
        </div>
    );
};

const StageCard = ({
    index,
    progress,
    open,
    lit,
    onHover,
}: {
    index: number;
    progress: MotionValue<number>;
    open: boolean;
    lit: boolean;
    onHover: (index: number | null) => void;
}) => {
    const opacity = useTransform(progress, [0.35, 0.9], [0, 1]);
    const x = useTransform(
        progress,
        [0, 1],
        [-cardDirection(index) * STAGE_CARDS.restInset, cardDirection(index) * STAGE_CARDS.outward]
    );

    const stage = STAGES[index];
    const { edge, width } = STAGE_CARDS[stage.side];
    const left = stage.side === 'left' ? edge : 100 - edge - width;

    const handlePointerEnter = (e: ReactPointerEvent) => {
        if (e.pointerType === 'mouse') {
            onHover(index);
        }
    };

    const handlePointerLeave = () => {
        onHover(null);
    };

    return (
        <li
            style={{ top: pct(cornerY(index)), left: `${left}%`, width: `${width}%` }}
            className="absolute -translate-y-1/2"
        >
            <m.div
                style={{ opacity, x }}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                className={cn(
                    'core-stage-card px-[0.9em] py-[0.85em]',
                    open && 'pointer-events-auto',
                    lit && 'core-stage-card-lit'
                )}
            >
                <StageCardBody index={index} />
            </m.div>
        </li>
    );
};

export const StageCards = ({
    progress,
    open,
    hovered,
    onHover,
}: {
    progress: MotionValue<number>;
    open: boolean;
    hovered: number | null;
    onHover: (index: number | null) => void;
}) => (
    <ul
        aria-label="Lima tahapan pengembangan GUNOVA DIGITAL"
        aria-hidden={!open}
        className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.7cqw,15px)] md:block"
    >
        {STAGES.map((stage, i) => (
            <StageCard
                key={stage.title}
                index={i}
                progress={progress}
                open={open}
                lit={hovered === i}
                onHover={onHover}
            />
        ))}
    </ul>
);

export const StageList = ({ reduce }: { reduce: boolean }) => (
    <m.ul
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
        aria-label="Lima tahapan pengembangan GUNOVA DIGITAL"
        className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 text-[13px] sm:grid-cols-2 md:hidden"
    >
        {STAGES.map((stage, i) => (
            <li key={stage.title} className="core-stage-card px-[1.05em] py-[0.95em]">
                <StageCardBody index={i} />
            </li>
        ))}
    </m.ul>
);
