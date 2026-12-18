import { useEffect, useRef, type SVGProps } from 'react';
import { MOTION } from './config';
import { CY, RING_RX, ringPath, ringPoint } from './geometry';

type OrbitNode = {
    ring: 0 | 1;
    angle: number;
    size: number;
};

const ORBIT_NODES: readonly OrbitNode[] = [
    { ring: 0, angle: 20, size: 7 },
    { ring: 0, angle: 110, size: 5.5 },
    { ring: 0, angle: 200, size: 8 },
    { ring: 0, angle: 290, size: 6 },
    { ring: 1, angle: 60, size: 6 },
    { ring: 1, angle: 132, size: 8 },
    { ring: 1, angle: 204, size: 5.5 },
    { ring: 1, angle: 276, size: 7 },
    { ring: 1, angle: 348, size: 6.5 },
];

const Crystal = ({ size, prefix }: { size: number; prefix: string }) => (
    <g filter={`url(#${prefix}-crystal-shadow)`}>
        <circle r={size * 1.55} fill={`url(#${prefix}-crystal-halo)`} />
        <circle r={size} fill={`url(#${prefix}-crystal-body)`} />
        <circle r={size} fill={`url(#${prefix}-crystal-refract)`} />
        <circle r={size - 0.5} fill="none" stroke={`url(#${prefix}-crystal-rim)`} strokeWidth="1" />
        <ellipse
            cx={-size * 0.32}
            cy={-size * 0.4}
            rx={size * 0.36}
            ry={size * 0.2}
            transform={`rotate(-30 ${-size * 0.32} ${-size * 0.4})`}
            fill="var(--hero-page)"
            opacity="0.95"
        />
        <circle
            cx={size * 0.34}
            cy={-size * 0.5}
            r={Math.max(0.7, size * 0.07)}
            fill="var(--hero-page)"
            opacity="0.85"
        />
    </g>
);

export type ParticlesProps = SVGProps<SVGSVGElement> & {
    half: 'back' | 'front';
    animate: boolean;
    paused?: boolean;
};

export const Particles = ({ half, animate, paused = false, ...props }: ParticlesProps) => {
    const ref = useRef<SVGSVGElement>(null);
    const prefix = `core-p-${half}`;
    const clipId = `${prefix}-clip`;

    useEffect(() => {
        const svg = ref.current;
        if (!svg || typeof svg.pauseAnimations !== 'function') {
            return;
        }
        if (paused) {
            svg.pauseAnimations();
        } else {
            svg.unpauseAnimations();
        }
    }, [paused]);

    return (
        <svg ref={ref} viewBox="0 0 1000 1000" aria-hidden {...props}>
            <defs>
                <clipPath id={clipId}>
                    {half === 'back' ? (
                        <rect x="-200" y="-200" width="1400" height={CY + 200} />
                    ) : (
                        <rect x="-200" y={CY} width="1400" height="700" />
                    )}
                </clipPath>
                <linearGradient id={`${prefix}-crystal-body`} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
                    <stop offset="0" style={{ stopColor: 'var(--hero-crystal-light)', stopOpacity: 0.92 }} />
                    <stop offset="0.5" style={{ stopColor: 'var(--hero-crystal-mid)', stopOpacity: 0.9 }} />
                    <stop offset="1" style={{ stopColor: 'var(--hero-crystal-deep)', stopOpacity: 0.96 }} />
                </linearGradient>
                <radialGradient id={`${prefix}-crystal-refract`} cx="0.6" cy="0.78" r="0.45">
                    <stop offset="0" style={{ stopColor: 'var(--hero-crystal-refract)', stopOpacity: 0.85 }} />
                    <stop offset="1" style={{ stopColor: 'var(--hero-crystal-refract)', stopOpacity: 0 }} />
                </radialGradient>
                <linearGradient id={`${prefix}-crystal-rim`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: 'var(--hero-page)', stopOpacity: 0.95 }} />
                    <stop offset="1" style={{ stopColor: 'var(--hero-accent-deep)', stopOpacity: 0.55 }} />
                </linearGradient>
                <radialGradient id={`${prefix}-crystal-halo`} cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0.5" style={{ stopColor: 'var(--hero-accent)', stopOpacity: 0.14 }} />
                    <stop offset="1" style={{ stopColor: 'var(--hero-accent)', stopOpacity: 0 }} />
                </radialGradient>
                <filter id={`${prefix}-crystal-shadow`} x="-80%" y="-80%" width="260%" height="260%">
                    <feDropShadow
                        dx="0"
                        dy="2.5"
                        stdDeviation="2.5"
                        style={{ floodColor: 'var(--hero-crystal-shadow)', floodOpacity: 1 }}
                    />
                </filter>
            </defs>

            <g clipPath={`url(#${clipId})`}>
                {ORBIT_NODES.map((node, i) => {
                    const rx = RING_RX[node.ring];
                    const [x, y] = ringPoint(rx, node.angle);
                    const dur = MOTION.orbitSeconds[node.ring];
                    const reverse = node.ring === 1;
                    const start = node.angle / 360;
                    const begin = -dur * (reverse ? 1 - start : start);

                    return (
                        <g
                            key={i}
                            transform={animate ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})`}
                        >
                            <Crystal size={node.size} prefix={prefix} />
                            {animate && (
                                <animateMotion
                                    dur={`${dur}s`}
                                    begin={`${begin}s`}
                                    repeatCount="indefinite"
                                    path={ringPath(rx)}
                                    {...(reverse && {
                                        keyPoints: '1;0',
                                        keyTimes: '0;1',
                                        calcMode: 'linear',
                                    })}
                                />
                            )}
                        </g>
                    );
                })}
            </g>
        </svg>
    );
};
