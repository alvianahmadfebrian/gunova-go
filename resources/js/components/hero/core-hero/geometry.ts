import { EXPLODE } from './config';

export const ISO_X = 0.866;
export const ISO_Y = 0.5;
export const CX = 500;
export const CY = 500;
export const RING_FLATTEN = 0.57;
export const RING_RX = [400, 530] as const;

export type SlabType = {
    half: number;
    radius: number;
    top: number;
    depth: number;
};

export type Point = [number, number];

export const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 };
export const SEAM_GAP = 9;
export const MID: SlabType = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
export const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

export const round = (n: number): number => Math.round(n * 100) / 100;

export const project = (x: number, y: number, cx = CX, cy = CY): Point => {
    return [round(cx + (x - y) * ISO_X), round(cy + (x + y) * ISO_Y)];
};

export const footprint = (half: number, radius: number, steps = 14): Point[] => {
    const r = Math.min(radius, half);
    const c = half - r;

    const corners: [number, number, number][] = [
        [c, c, 0],
        [-c, c, 90],
        [-c, -c, 180],
        [c, -c, 270],
    ];

    const pts: Point[] = [];
    for (const [ox, oy, start] of corners) {
        for (let i = 0; i <= steps; i += 1) {
            const a = ((start + (90 * i) / steps) * Math.PI) / 180;
            pts.push([round(ox + r * Math.cos(a)), round(oy + r * Math.sin(a))]);
        }
    }

    return pts;
};

const toPath = (pts: Point[]): string => {
    return `M${pts.map(([x, y]) => `${round(x).toFixed(2)} ${round(y).toFixed(2)}`).join('L')}Z`;
};

export const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0): string => {
    const half = slab.half - inset;
    const radius = Math.max(slab.radius - inset, 1);

    return toPath(footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)));
};

export const hull = (points: Point[]): Point[] => {
    const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o: Point, a: Point, b: Point): number => {
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    };

    const build = (list: Point[]): Point[] => {
        const out: Point[] = [];
        for (const p of list) {
            while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) {
                out.pop();
            }
            out.push(p);
        }
        out.pop();
        return out;
    };

    return [...build(pts), ...build([...pts].reverse())];
};

export const bodyPath = (slab: SlabType, inset = 0): string => {
    const half = slab.half - inset;
    const radius = Math.max(slab.radius - inset, 1);
    const outline = footprint(half, radius);
    const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
    const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth));

    return toPath(hull([...upper, ...lower]));
};

export const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
    const { half, top, depth } = slab;

    if (side === 'left') {
        const [x, y] = project(-half + 2 * half * u, half, CX, top);
        return [round(x), round(y + depth * v)];
    }

    const [x, y] = project(half, half - 2 * half * u, CX, top);
    return [round(x), round(y + depth * v)];
};

export const FACE_MATRIX = {
    left: `${ISO_X} ${ISO_Y} 0 1`,
    right: `${ISO_X} ${-ISO_Y} 0 1`,
    top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
} as const;

export const ringPoint = (rx: number, angleDeg: number): Point => {
    const a = (angleDeg * Math.PI) / 180;
    return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))];
};

export const ringPath = (rx: number): string => {
    const ry = round(rx * RING_FLATTEN);
    return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

/**
 * 5 exploded plates derived directly from the 3 stacked resting slabs.
 */
export const PLATE_SLABS: SlabType[] = [
    { ...BASE, top: BASE.top + 17, depth: 17 },
    { ...BASE, top: BASE.top, depth: 17 },
    MID,
    { ...CAP, top: CAP.top + 7, depth: 7 },
    { ...CAP, top: CAP.top, depth: 7 },
];

export const MAIN_PLATE_INDEX = 2;

export const TARGET_TOPS = PLATE_SLABS.map(
    (_, i) => EXPLODE.topPlateY + (PLATE_SLABS.length - 1 - i) * EXPLODE.gap - (i === MAIN_PLATE_INDEX ? EXPLODE.mainLift : 0)
);

export const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);

export const clamp = (v: number): number => Math.min(1, Math.max(0, v));

export const plateProgress = (i: number, p: number): number => {
    const delay = Math.abs(i - MAIN_PLATE_INDEX) * EXPLODE.stagger;
    return clamp((p - delay) / (1 - delay));
};

export const plateY = (i: number, p: number): number => round(TRAVEL[i] * plateProgress(i, p));
export const plateScale = (i: number, p: number): number => 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);

export const tipOffset = (i: number): number => {
    const { half, radius } = PLATE_SLABS[i];
    return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
};

export const tipX = (i: number, side: 'left' | 'right'): number => {
    return round(CX + (side === 'right' ? 1 : -1) * tipOffset(i));
};

export const cornerY = (i: number): number => {
    return round(TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2);
};
