import type { ReactNode, SVGProps } from 'react';
import { m, useTransform, type MotionValue } from 'motion/react';
import {
    CoreDefs,
    CoreLogo,
    FaceMark,
    Fastener,
    PanelLine,
    SlabBody,
    SlabTop,
} from './core-object';
import {
    BASE,
    CAP,
    CX,
    FACE_MATRIX,
    MAIN_PLATE_INDEX,
    MID,
    PLATE_SLABS,
    SEAM_GAP,
    bodyPath,
    clamp,
    plateProgress,
    plateScale,
    plateY,
    project,
    topPath,
    type SlabType,
} from './geometry';

const SKIRT = [0, 4, 0, 10, 10] as const;

const Plate = ({
    index,
    progress,
    prefix,
    children,
}: {
    index: number;
    progress: MotionValue<number>;
    prefix: string;
    children: ReactNode;
}) => {
    const y = useTransform(progress, (v) => plateY(index, v));
    const scale = useTransform(progress, (v) => plateScale(index, v));
    const apart = useTransform(progress, (v) => plateProgress(index, v));
    const shadow = useTransform(apart, (v) => v * 0.24);

    const slab = PLATE_SLABS[index];
    const skirt = SKIRT[index];

    return (
        <m.g style={{ y, scale }}>
            {index > 0 && (
                <m.path
                    d={topPath(slab, -6, CX, slab.depth + 34)}
                    fill="var(--hero-shadow)"
                    filter={`url(#${prefix}-blur-spill)`}
                    style={{ opacity: shadow }}
                />
            )}
            {skirt > 0 && (
                <m.g style={{ opacity: apart }}>
                    <SlabBody
                        slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }}
                        prefix={prefix}
                    />
                </m.g>
            )}
            {children}
        </m.g>
    );
};

const PlateNumber = ({
    slab,
    n,
    main = false,
}: {
    slab: SlabType;
    n: number;
    main?: boolean;
}) => {
    const k = slab.half * 0.56;
    const [x, y] = project(k, k, CX, slab.top);
    const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
    const label = String(n).padStart(2, '0');

    const textProps = {
        textAnchor: 'middle' as const,
        dominantBaseline: 'central' as const,
        fontSize: 25,
        fontWeight: 500,
        letterSpacing: 2.5,
    };

    return (
        <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
            <text {...textProps} transform={`translate(0 0.9) ${plane}`} fill="var(--hero-page)" opacity="0.95">
                {label}
            </text>
            <text
                {...textProps}
                transform={plane}
                fill={main ? 'var(--hero-plate-num-main)' : 'var(--hero-plate-num)'}
            >
                {label}
            </text>
        </g>
    );
};

const MainPlateEmphasis = ({
    progress,
    prefix,
}: {
    progress: MotionValue<number>;
    prefix: string;
}) => {
    const on = useTransform(progress, (v) => clamp((v - 0.5) / 0.4));
    const rim = useTransform(on, (v) => v * 0.9);
    const halo = useTransform(on, (v) => v * 0.55);
    const spill = useTransform(halo, (v) => v * 0.32);

    return (
        <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
            <m.circle
                r="86"
                fill="var(--hero-accent)"
                filter={`url(#${prefix}-blur-spill)`}
                style={{ opacity: spill }}
            />
            <m.circle
                r="56"
                fill="none"
                stroke="var(--hero-accent)"
                strokeWidth="1.4"
                style={{ opacity: rim }}
            />
            <m.circle
                r="38"
                fill="none"
                stroke="var(--hero-accent)"
                strokeWidth="1"
                strokeDasharray="3 6"
                style={{ opacity: halo }}
            />
            <m.circle r="9" fill="var(--hero-accent)" style={{ opacity: rim }} />
        </g>
    );
};

export type ExplodedCoreProps = SVGProps<SVGSVGElement> & {
    progress: MotionValue<number>;
};

export const ExplodedCore = ({ progress, ...props }: ExplodedCoreProps) => {
    const prefix = 'core-exp';
    const strongGlow = useTransform(progress, (v) => clamp((v - 0.4) / 0.5) * 0.55);

    const seam: SlabType = {
        half: MID.half - 2,
        radius: MID.radius - 2,
        top: MID.top + MID.depth - 1,
        depth: SEAM_GAP + 1,
    };

    const inlay = (slab: SlabType) => (
        <>
            <path
                d={topPath(slab, 19)}
                fill={`url(#${prefix}-inlay)`}
                stroke="var(--hero-slab-stroke)"
                strokeWidth="1.2"
            />
            <path
                d={topPath(slab, 20.5)}
                fill="none"
                stroke="var(--hero-page)"
                strokeWidth="1"
                opacity="0.9"
            />
        </>
    );

    return (
        <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
            <CoreDefs prefix={prefix} />

            {/* Plate 01: Kebutuhan Bisnis */}
            <Plate index={0} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[0]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[0]} groove={10} prefix={prefix} />
                <PlateNumber slab={PLATE_SLABS[0]} n={1} />
                <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
                <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
                <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
                <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
                <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} />
            </Plate>

            {/* Plate 02: Desain Sistem */}
            <Plate index={1} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[1]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[1]} groove={10} prefix={prefix} />
                <PlateNumber slab={PLATE_SLABS[1]} n={2} />
                <PanelLine slab={BASE} side="left" v={0.3} />
                <PanelLine slab={BASE} side="right" v={0.3} />
            </Plate>

            {/* Plate 03: Pengembangan (Main layer) */}
            <Plate index={MAIN_PLATE_INDEX} progress={progress} prefix={prefix}>
                <g className="core-seam-pulse">
                    <path
                        d={topPath(MID, 4, CX, BASE.top - MID.top)}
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
                <m.path
                    d={bodyPath(seam)}
                    fill="var(--hero-accent)"
                    filter={`url(#${prefix}-blur-glow)`}
                    style={{ opacity: strongGlow }}
                />
                <path d={bodyPath(seam)} fill={`url(#${prefix}-seam)`} />
                <SlabBody slab={MID} prefix={prefix} />
                <SlabTop slab={MID} groove={11} prefix={prefix} />
                <PlateNumber slab={MID} n={3} main />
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
                <MainPlateEmphasis progress={progress} prefix={prefix} />
            </Plate>

            {/* Plate 04: Pengujian & Rilis */}
            <Plate index={3} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[3]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[3]} prefix={prefix} />
                {inlay(PLATE_SLABS[3])}
                <PlateNumber slab={PLATE_SLABS[3]} n={4} />
            </Plate>

            {/* Plate 05: Hasil Operasional */}
            <Plate index={4} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[4]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[4]} prefix={prefix} />
                {inlay(CAP)}
                <PlateNumber slab={PLATE_SLABS[4]} n={5} />
                <CoreLogo x={CX} y={CAP.top} prefix={prefix} />
            </Plate>
        </svg>
    );
};
