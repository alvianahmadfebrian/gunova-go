import type { SVGProps } from 'react';
import { COPY } from './config';
import {
    BASE,
    CAP,
    CX,
    CY,
    FACE_MATRIX,
    MID,
    SEAM_GAP,
    bodyPath,
    facePoint,
    project,
    round,
    topPath,
    type SlabType,
} from './geometry';

/**
 * Geometric "G" monogram inspired by the official GUNOVA DIGITAL mark:
 * beveled outer C-frame with diagonal chamfered ends + inner forward-pointing chevron hook.
 */
const GUNOVA_G_OUTER =
    'M22 -21 H-6 L-24 -3 V11 L-10 23 H6 L14 14 H-5 L-13 7 V-1 L-1 -12 H15 Z';
const GUNOVA_G_INNER =
    'M-4 -2 H20 L10 9 H-1 L5 3 H-8 Z';

const GunovaMonogramShapes = ({
    fill,
    stroke,
}: {
    fill: string;
    stroke?: string;
}) => (
    <>
        <path
            d={GUNOVA_G_OUTER}
            fill={fill}
            stroke={stroke}
            strokeWidth={stroke ? 0.65 : undefined}
            strokeLinejoin="round"
        />
        <path
            d={GUNOVA_G_INNER}
            fill={fill}
            stroke={stroke}
            strokeWidth={stroke ? 0.65 : undefined}
            strokeLinejoin="round"
        />
    </>
);

const EXTRUDE_VARS = [
    'var(--hero-extrude-0)',
    'var(--hero-extrude-1)',
    'var(--hero-extrude-2)',
    'var(--hero-extrude-3)',
    'var(--hero-extrude-4)',
    'var(--hero-extrude-5)',
] as const;

const LOGO_SCALE = 1.42;

export const CoreLogo = ({
    x,
    y,
    prefix,
}: {
    x: number;
    y: number;
    prefix: string;
}) => {
    const plane = (lift: number) =>
        `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`;
    const topLift = EXTRUDE_VARS.length;

    return (
        <g>
            <g
                transform={`${plane(0)} translate(2.4 2.4)`}
                opacity="0.22"
                filter={`url(#${prefix}-blur-sm)`}
            >
                <GunovaMonogramShapes fill="var(--hero-shadow)" />
            </g>
            {EXTRUDE_VARS.map((fill, k) => (
                <g key={k} transform={plane(k)}>
                    <GunovaMonogramShapes fill={fill} />
                </g>
            ))}
            <g transform={plane(topLift)}>
                <rect
                    x="-28"
                    y="-28"
                    width="56"
                    height="56"
                    fill={`url(#${prefix}-logo-top)`}
                    clipPath={`url(#${prefix}-mark-clip)`}
                />
                <GunovaMonogramShapes fill="none" stroke="var(--hero-accent-rim)" />
            </g>
        </g>
    );
};

export const FaceMark = ({
    slab,
    side,
    u,
    v,
    w,
    h,
    fill,
    glow,
    prefix,
}: {
    slab: SlabType;
    side: 'left' | 'right';
    u: number;
    v: number;
    w: number;
    h: number;
    fill: string;
    glow?: boolean;
    prefix?: string;
}) => {
    const [x, y] = facePoint(slab, side, u, v);

    return (
        <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
            {glow && prefix && (
                <rect
                    x={-w / 2 - 2}
                    y={-h / 2 - 3}
                    width={w + 4}
                    height={h + 6}
                    rx={h}
                    fill={fill}
                    filter={`url(#${prefix}-blur-sm)`}
                    opacity="0.75"
                />
            )}
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
        </g>
    );
};

export const PanelLine = ({
    slab,
    side,
    v,
    from = 0.14,
    to = 0.86,
}: {
    slab: SlabType;
    side: 'left' | 'right';
    v: number;
    from?: number;
    to?: number;
}) => {
    const [x1, y1] = facePoint(slab, side, from, v);
    const [x2, y2] = facePoint(slab, side, to, v);

    return (
        <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--hero-panel-line)"
            strokeWidth="0.9"
            opacity="0.65"
        />
    );
};

export const Fastener = ({
    slab,
    x,
    y,
    prefix,
}: {
    slab: SlabType;
    x: number;
    y: number;
    prefix: string;
}) => {
    const [px, py] = project(x, y, CX, slab.top);

    return (
        <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
            <circle
                r="6.5"
                fill={`url(#${prefix}-hole)`}
                stroke="var(--hero-hole-stroke)"
                strokeWidth="1"
            />
        </g>
    );
};

export const SlabBody = ({ slab, prefix }: { slab: SlabType; prefix: string }) => (
    <g>
        <path d={bodyPath(slab)} fill={`url(#${prefix}-side)`} />
        <path d={bodyPath(slab)} fill={`url(#${prefix}-side-shade)`} />
        <path
            d={bodyPath(slab)}
            fill="none"
            stroke="var(--hero-slab-stroke)"
            strokeWidth="1"
            opacity="0.9"
        />
    </g>
);

export const SlabTop = ({
    slab,
    groove,
    prefix,
}: {
    slab: SlabType;
    groove?: number;
    prefix: string;
}) => (
    <g>
        <path
            d={topPath(slab)}
            fill={`url(#${prefix}-bevel)`}
            stroke="var(--hero-slab-stroke)"
            strokeWidth="1"
        />
        <path
            d={topPath(slab, 4.5)}
            fill={`url(#${prefix}-top)`}
            stroke="var(--hero-page)"
            strokeWidth="1"
            opacity="1"
        />
        {groove !== undefined && (
            <path
                d={topPath(slab, groove)}
                fill="none"
                stroke="var(--hero-slab-groove)"
                strokeWidth="1.2"
            />
        )}
    </g>
);

export const CoreDefs = ({ prefix }: { prefix: string }) => (
    <defs>
        <linearGradient id={`${prefix}-side`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--hero-slab-side-a)' }} />
            <stop offset="0.46" style={{ stopColor: 'var(--hero-slab-side-b)' }} />
            <stop offset="0.5" style={{ stopColor: 'var(--hero-slab-side-c)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-slab-side-d)' }} />
        </linearGradient>
        <linearGradient id={`${prefix}-side-shade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.45" style={{ stopColor: 'var(--hero-slab-shade)', stopOpacity: 0 }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-slab-shade)', stopOpacity: 0.48 }} />
        </linearGradient>
        <linearGradient id={`${prefix}-bevel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--hero-slab-bevel-a)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-slab-bevel-b)' }} />
        </linearGradient>
        <linearGradient id={`${prefix}-top`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--hero-slab-top-a)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-slab-top-b)' }} />
        </linearGradient>
        <linearGradient id={`${prefix}-inlay`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--hero-slab-inlay-a)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-slab-inlay-b)' }} />
        </linearGradient>
        <linearGradient id={`${prefix}-seam`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--hero-accent-light)' }} />
            <stop offset="0.5" style={{ stopColor: 'var(--hero-accent)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-accent-mid)' }} />
        </linearGradient>
        <linearGradient id={`${prefix}-slot`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--hero-slot-top)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-slot-bot)' }} />
        </linearGradient>
        <linearGradient id={`${prefix}-logo-top`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--hero-accent-light)' }} />
            <stop offset="0.55" style={{ stopColor: 'var(--hero-accent)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-accent-deep)' }} />
        </linearGradient>
        <clipPath id={`${prefix}-mark-clip`}>
            <GunovaMonogramShapes fill="black" />
        </clipPath>
        <radialGradient id={`${prefix}-hole`} cx="0.5" cy="0.4" r="0.7">
            <stop offset="0" style={{ stopColor: 'var(--hero-hole-inner)' }} />
            <stop offset="1" style={{ stopColor: 'var(--hero-hole-outer)' }} />
        </radialGradient>
        <filter id={`${prefix}-blur-sm`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id={`${prefix}-blur-glow`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${prefix}-blur-spill`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="18" />
        </filter>
    </defs>
);

export const CoreObject = (props: SVGProps<SVGSVGElement>) => {
    const prefix = 'core-rest';
    const seam: SlabType = {
        half: MID.half - 2,
        radius: MID.radius - 2,
        top: MID.top + MID.depth - 1,
        depth: SEAM_GAP + 1,
    };

    const spillDy = BASE.top - MID.top;
    const [logoX, logoY] = [CX, CAP.top];

    return (
        <svg viewBox="0 0 1000 1000" role="img" aria-label={COPY.coreAriaLabel} {...props}>
            <CoreDefs prefix={prefix} />

            {/* Base slab */}
            <SlabBody slab={BASE} prefix={prefix} />
            <SlabTop slab={BASE} groove={10} prefix={prefix} />
            <PanelLine slab={BASE} side="left" v={0.3} />
            <PanelLine slab={BASE} side="right" v={0.3} />
            <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />

            {/* Glowing accent seam */}
            <g className="core-seam-pulse">
                <path
                    d={topPath(MID, 4, CX, spillDy)}
                    fill="var(--hero-accent)"
                    opacity="0.22"
                    filter={`url(#${prefix}-blur-spill)`}
                />
                <path
                    d={bodyPath(seam)}
                    fill="var(--hero-accent)"
                    opacity="0.58"
                    filter={`url(#${prefix}-blur-glow)`}
                />
            </g>
            <path d={bodyPath(seam)} fill={`url(#${prefix}-seam)`} />

            {/* Mid slab */}
            <SlabBody slab={MID} prefix={prefix} />
            <SlabTop slab={MID} groove={11} prefix={prefix} />
            <PanelLine slab={MID} side="left" v={0.78} />
            <PanelLine slab={MID} side="right" v={0.78} />
            <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} />
            <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill={`url(#${prefix}-slot)`} />
            <g className="core-seam-pulse">
                <FaceMark
                    slab={MID}
                    side="left"
                    u={0.2}
                    v={0.42}
                    w={7}
                    h={2.6}
                    fill="var(--hero-accent)"
                    glow
                    prefix={prefix}
                />
            </g>

            <Fastener slab={MID} x={0} y={-MID.half + 28} prefix={prefix} />
            <Fastener slab={MID} x={-MID.half + 28} y={0} prefix={prefix} />
            <Fastener slab={MID} x={MID.half - 28} y={0} prefix={prefix} />
            <Fastener slab={MID} x={0} y={MID.half - 28} prefix={prefix} />

            {/* Cap slab & extruded GUNOVA G monogram */}
            <SlabBody slab={CAP} prefix={prefix} />
            <SlabTop slab={CAP} prefix={prefix} />
            <path
                d={topPath(CAP, 19)}
                fill={`url(#${prefix}-inlay)`}
                stroke="var(--hero-slab-stroke)"
                strokeWidth="1.2"
            />
            <path
                d={topPath(CAP, 20.5)}
                fill="none"
                stroke="var(--hero-page)"
                strokeWidth="1"
                opacity="0.9"
            />

            <CoreLogo x={logoX} y={logoY} prefix={prefix} />
        </svg>
    );
};

export const CoreShadow = (props: SVGProps<SVGSVGElement>) => {
    const floor = { ...BASE, top: BASE.top + BASE.depth + 30 };

    return (
        <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
            <defs>
                <filter id="core-shadow-lg" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="26" />
                </filter>
                <filter id="core-shadow-md" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="9" />
                </filter>
            </defs>
            <path
                d={topPath(floor, -14)}
                fill="var(--hero-shadow-soft)"
                opacity="0.55"
                filter="url(#core-shadow-lg)"
            />
            <path
                d={topPath(floor, 6)}
                fill="var(--hero-shadow)"
                opacity="0.65"
                filter="url(#core-shadow-md)"
            />
        </svg>
    );
};

const BACKDROP_NODES: readonly [number, number][] = [
    [118, 132],
    [318, 82],
    [690, 96],
    [884, 188],
    [936, 470],
    [70, 512],
    [150, 858],
    [850, 846],
];

export const DepthBackdrop = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
        <defs>
            <linearGradient id="core-glass-pane" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" style={{ stopColor: 'var(--hero-page)', stopOpacity: 0.75 }} />
                <stop offset="1" style={{ stopColor: 'var(--hero-page)', stopOpacity: 0.14 }} />
            </linearGradient>
        </defs>

        <g fill="url(#core-glass-pane)" stroke="var(--hero-line)" strokeWidth="1" opacity="0.45">
            <rect width="290" height="250" rx="22" transform="matrix(0.866 -0.5 0 1 232 300)" />
            <rect width="290" height="250" rx="22" transform="matrix(0.866 0.5 0 1 520 150)" />
        </g>

        <g fill="var(--hero-page)" stroke="var(--hero-slab-stroke)" strokeWidth="1">
            {BACKDROP_NODES.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} opacity="0.85" />
            ))}
        </g>
    </svg>
);

const TECH_DOTS = Array.from({ length: 26 }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180;
    const r = 160 + ((i * 53) % 340);

    return [
        round(CX + r * Math.cos(a) * 1.02),
        round(CY + r * Math.sin(a) * 0.57 * 1.6),
        round(0.8 + (i % 3) * 0.5),
    ] as const;
});

const CROSSHAIRS: readonly [number, number][] = [
    [212, 292],
    [790, 690],
    [860, 430],
    [150, 560],
];

export const TechnicalBackdrop = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
        <defs>
            <linearGradient id="core-axis-v" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: 'var(--hero-line)', stopOpacity: 0 }} />
                <stop offset="0.5" style={{ stopColor: 'var(--hero-line)', stopOpacity: 0.6 }} />
                <stop offset="1" style={{ stopColor: 'var(--hero-line)', stopOpacity: 0 }} />
            </linearGradient>
            <linearGradient id="core-axis-h" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" style={{ stopColor: 'var(--hero-line)', stopOpacity: 0 }} />
                <stop offset="0.5" style={{ stopColor: 'var(--hero-line)', stopOpacity: 0.75 }} />
                <stop offset="1" style={{ stopColor: 'var(--hero-line)', stopOpacity: 0 }} />
            </linearGradient>
        </defs>

        <rect x={CX - 0.5} y="110" width="1" height="780" fill="url(#core-axis-v)" />
        <rect x="70" y={CY - 0.5} width="860" height="1" fill="url(#core-axis-h)" />

        <g fill="var(--hero-panel-line)">
            {TECH_DOTS.map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r} opacity={0.35 + (i % 4) * 0.12} />
            ))}
        </g>

        <g stroke="var(--hero-panel-line)" strokeWidth="1" opacity="0.55">
            {CROSSHAIRS.map(([x, y]) => (
                <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />
            ))}
        </g>
    </svg>
);
