import type { SVGProps } from 'react';
import { CX, CY, RING_FLATTEN, RING_RX } from './geometry';

export const OrbitalSystem = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
        <g fill="none" stroke="var(--hero-orbit-stroke)" strokeWidth="1">
            <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity="0.85" />
            <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity="0.7" />
        </g>
    </svg>
);
