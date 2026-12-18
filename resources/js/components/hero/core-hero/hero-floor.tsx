import { useEffect, useRef, type SVGProps } from 'react';

const CELL = { w: 84, h: 48 } as const;
const SPOT = 340;

const FloorGrid = ({
    id,
    stroke = 'var(--hero-grid-stroke)',
    strokeWidth = 0.85,
    ...props
}: SVGProps<SVGSVGElement> & {
    id: string;
    stroke?: string;
    strokeWidth?: number;
}) => (
    <svg aria-hidden width="100%" height="100%" {...props}>
        <defs>
            <pattern id={id} width={CELL.w} height={CELL.h} patternUnits="userSpaceOnUse">
                <path
                    d={`M0 ${CELL.h / 2}L${CELL.w / 2} 0L${CELL.w} ${CELL.h / 2}M0 ${CELL.h / 2}L${CELL.w / 2} ${CELL.h}L${CELL.w} ${CELL.h / 2}`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
);

export const HeroFloor = () => {
    const ref = useRef<HTMLDivElement>(null);
    const spotRef = useRef<HTMLDivElement>(null);
    const litRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        const spot = spotRef.current;
        const lit = litRef.current;
        const section = el?.parentElement;

        if (!el || !spot || !lit || !section) {
            return;
        }

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            return;
        }

        const resize = new ResizeObserver(([entry]) => {
            if (!entry) {
                return;
            }
            lit.style.width = `${entry.contentRect.width}px`;
            lit.style.height = `${entry.contentRect.height}px`;
        });

        resize.observe(section);

        let frame = 0;

        const handlePointerMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') {
                return;
            }

            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const box = section.getBoundingClientRect();
                const x = e.clientX - box.left - SPOT / 2;
                const y = e.clientY - box.top - SPOT / 2;

                spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
                lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
                el.dataset.spot = 'on';
            });
        };

        const handlePointerLeave = () => {
            cancelAnimationFrame(frame);
            el.dataset.spot = 'off';
        };

        section.addEventListener('pointermove', handlePointerMove, { passive: true });
        section.addEventListener('pointerleave', handlePointerLeave, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            section.removeEventListener('pointermove', handlePointerMove);
            section.removeEventListener('pointerleave', handlePointerLeave);
        };
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden
            data-spot="off"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            <FloorGrid id="core-floor-cell" className="core-floor absolute inset-0" />
            <div ref={spotRef} style={{ width: SPOT, height: SPOT }} className="core-floor-spot">
                <div ref={litRef} className="core-floor-lit">
                    <FloorGrid
                        id="core-floor-cell-lit"
                        stroke="var(--hero-accent)"
                        strokeWidth={1.05}
                        className="block size-full"
                    />
                </div>
            </div>
        </div>
    );
};
