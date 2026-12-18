import { useEffect } from 'react';
import { animate, m, useMotionValue, useTransform, type MotionValue } from 'motion/react';
import { ARTBOARD, STAGE_CARDS, STAGES, isMainStage } from './config';
import { cornerY, tipX } from './geometry';

const lineEnds = (plate: number, card: number, side: 'left' | 'right') => {
    const dir = side === 'right' ? 1 : -1;
    return { plateX: plate + dir * 7, nodeX: card - dir * 10 };
};

const StageConnector = ({
    plate,
    card,
    y,
    side,
    index,
    main,
    lit,
    active,
    progress,
    className,
}: {
    plate: number;
    card: number;
    y: number;
    side: 'left' | 'right';
    index: number;
    main: boolean;
    lit: boolean;
    active: boolean;
    progress: MotionValue<number>;
    className?: string;
}) => {
    const show = useTransform(progress, [0.55, 0.9], [0, 1]);
    const t = useMotionValue(0);

    const beadX = useTransform(t, (k) => {
        const ends = lineEnds(plate, card, side);
        return ends.nodeX + (ends.plateX - ends.nodeX) * k;
    });

    const beadOpacity = useTransform([t, show], (vals: number[]) => {
        const [k, s] = vals;
        return s * Math.sin(Math.PI * k);
    });

    const { plateX, nodeX } = lineEnds(plate, card, side);

    useEffect(() => {
        if (!active) {
            return;
        }

        const controls = animate(t, [0, 1], {
            duration: STAGE_CARDS.beadSeconds,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 1.4,
            delay: 0.5 + index * 0.25,
        });

        return () => {
            controls.stop();
            t.set(0);
        };
    }, [active, index, t]);

    return (
        <m.svg
            aria-hidden
            viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`}
            style={{ opacity: show }}
            className={className}
        >
            <line
                x1={plateX}
                x2={nodeX}
                y1={y}
                y2={y}
                stroke="var(--hero-connector-line)"
                strokeWidth="1"
            />
            <m.line
                x1={plateX}
                x2={nodeX}
                y1={y}
                y2={y}
                stroke="var(--hero-accent)"
                strokeWidth="1.2"
                initial={false}
                animate={{ opacity: lit ? 0.9 : 0 }}
                transition={{ duration: 0.25 }}
            />
            <circle cx={plateX} cy={y} r="2.6" fill="var(--hero-connector-dot)" />
            <m.circle
                cx={nodeX}
                cy={y}
                r={main ? 10 : 8}
                fill="var(--hero-accent)"
                initial={false}
                animate={{ opacity: lit || main ? 0.22 : 0.12 }}
                transition={{ duration: 0.25 }}
            />
            <circle cx={nodeX} cy={y} r="3.6" fill="var(--hero-accent)" />
            <m.circle cx={beadX} cy={y} r="2.6" fill="var(--hero-accent)" style={{ opacity: beadOpacity }} />
        </m.svg>
    );
};

export const StageConnectors = ({
    progress,
    active,
    hovered,
}: {
    progress: MotionValue<number>;
    active: boolean;
    hovered: number | null;
}) => (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
        {STAGES.map((stage, i) => {
            const { edge, width } = STAGE_CARDS[stage.side];
            const cardEdge = stage.side === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10;

            return (
                <StageConnector
                    key={stage.title}
                    plate={tipX(i, stage.side)}
                    card={cardEdge}
                    y={cornerY(i)}
                    side={stage.side}
                    index={i}
                    main={isMainStage(stage)}
                    lit={hovered === i}
                    active={active}
                    progress={progress}
                    className="pointer-events-none absolute inset-0 size-full overflow-visible"
                />
            );
        })}
    </div>
);
