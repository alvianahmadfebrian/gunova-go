import type { CSSProperties } from 'react';
import {
    BookOpenCheck,
    Check,
    Code2,
    Layers,
    MonitorSmartphone,
    MousePointer,
    ShieldCheck,
    Workflow,
} from 'lucide-react';
import type { WhyChooseVisualKey } from './why-choose-data';

const BusinessFlowBentoVisual = () => (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden">
        <div
            data-bf-anim="true"
            className="gunova-bento-halo pointer-events-none absolute size-36 rounded-full"
            aria-hidden
        />

        <div className="relative flex items-center gap-3">
            <div className="gunova-bento-side-tile flex size-13 items-center justify-center rounded-xl border border-[color:var(--hero-line)] bg-white text-[color:var(--hero-grey)] shadow-xs">
                <Layers className="size-5" strokeWidth={1.6} aria-hidden />
            </div>

            <div className="gunova-bento-core-tile relative flex size-20 items-center justify-center rounded-2xl border border-[color:var(--hero-accent)]/30 bg-[color:var(--hero-accent)] text-white shadow-lg shadow-[color:var(--hero-accent)]/20">
                <span
                    aria-hidden
                    className="pointer-events-none absolute inset-1.5 rounded-xl border border-white/25"
                />
                <Workflow className="gunova-bento-icon size-8" strokeWidth={1.7} aria-hidden />
            </div>

            <div className="gunova-bento-side-tile flex size-13 items-center justify-center rounded-xl border border-[color:var(--hero-line)] bg-white text-[color:var(--hero-grey)] shadow-xs">
                <Check className="size-5" strokeWidth={1.75} aria-hidden />
            </div>
        </div>
    </div>
);

const QualityGaugeBentoVisual = () => (
    <div className="relative flex h-44 w-full items-end justify-center overflow-hidden pb-3">
        <svg viewBox="0 0 220 120" className="w-52 overflow-visible" aria-hidden>
            <path
                d="M 24 106 A 86 86 0 0 1 62 36"
                fill="none"
                stroke="color-mix(in oklab, var(--hero-accent) 36%, var(--hero-page))"
                strokeWidth="15"
            />
            <path
                d="M 67 33 A 86 86 0 0 1 110 20"
                fill="none"
                stroke="color-mix(in oklab, var(--hero-accent) 68%, var(--hero-page))"
                strokeWidth="15"
            />
            <path
                d="M 115 20 A 86 86 0 0 1 156 35"
                fill="none"
                stroke="var(--hero-accent)"
                strokeWidth="15"
            />
            <path
                d="M 161 38 A 86 86 0 0 1 196 106"
                fill="none"
                stroke="var(--hero-line)"
                strokeWidth="15"
            />

            <circle
                cx="110"
                cy="106"
                r="58"
                fill="var(--hero-page)"
                stroke="var(--hero-line)"
                strokeWidth="1"
            />
            <g className="gunova-bento-needle" style={{ transformOrigin: '110px 106px' }}>
                <line
                    x1="110"
                    y1="106"
                    x2="132"
                    y2="52"
                    stroke="var(--hero-ink)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                />
            </g>
            <circle cx="110" cy="106" r="5" fill="var(--hero-accent)" />
        </svg>

        <span
            aria-hidden
            className="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-lg bg-[color:var(--hero-accent)]/10 text-[color:var(--hero-accent)]"
        >
            <ShieldCheck className="gunova-bento-icon size-4" strokeWidth={1.75} />
        </span>
    </div>
);

const DocsActionBentoVisual = () => (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden">
        <div
            aria-hidden
            className="gunova-why-card-grid pointer-events-none absolute inset-0 opacity-60"
        />

        <div className="relative flex items-center justify-center">
            <span
                data-bf-anim="true"
                aria-hidden
                className="gunova-bento-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-[color:var(--hero-accent)]"
            />

            <div
                data-bf-anim="true"
                className="gunova-bento-press relative inline-flex items-center gap-2 rounded-full bg-[color:var(--hero-accent)] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[color:var(--hero-accent)]/20"
            >
                <BookOpenCheck className="gunova-bento-icon size-4" strokeWidth={1.8} aria-hidden />
                <span>Panduan &amp; Dukungan</span>
            </div>

            <span
                data-bf-anim="true"
                aria-hidden
                className="gunova-bento-cursor pointer-events-none absolute top-0 left-0 drop-shadow-sm"
            >
                <MousePointer
                    className="size-5 fill-[color:var(--hero-ink)] text-white"
                    strokeWidth={1.75}
                />
            </span>
        </div>
    </div>
);

const ModularStackBentoVisual = () => {
    const badges = [
        { label: 'Laravel', left: '13%', top: '34%', rot: '-7deg', delay: '0s', icon: Code2 },
        { label: 'React', left: '33%', top: '14%', rot: '-2deg', delay: '0.4s', icon: Layers },
        { label: 'TypeScript', left: '53%', top: '10%', rot: '4deg', delay: '0.8s', icon: Code2 },
        { label: 'Responsif', left: '72%', top: '30%', rot: '7deg', delay: '1.2s', icon: MonitorSmartphone },
    ];

    return (
        <div className="relative flex h-44 w-full items-end justify-center overflow-hidden">
            <div
                aria-hidden
                className="pointer-events-none absolute bottom-3 left-1/2 size-60 -translate-x-1/2 rounded-full border border-[color:var(--hero-accent)]/12 bg-[radial-gradient(circle,color-mix(in_oklab,var(--hero-accent)_6%,transparent)_0%,transparent_72%)]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute bottom-1 left-1/2 size-40 -translate-x-1/2 rounded-full border border-[color:var(--hero-accent)]/16"
            />

            {badges.map((badge) => {
                const Icon = badge.icon;
                return (
                    <div
                        key={badge.label}
                        data-bf-anim="true"
                        style={
                            {
                                left: badge.left,
                                top: badge.top,
                                '--bf-r': badge.rot,
                                animationDelay: badge.delay,
                            } as CSSProperties
                        }
                        className="gunova-bento-float absolute z-10 inline-flex items-center gap-1.5 rounded-full border border-[color:var(--hero-line)] bg-white px-3 py-1.5 text-xs font-medium text-[color:var(--hero-ink)] shadow-xs"
                    >
                        <Icon className="size-3.5 text-[color:var(--hero-accent)]" aria-hidden />
                        <span>{badge.label}</span>
                    </div>
                );
            })}

            <svg viewBox="0 0 220 84" className="relative z-10 h-20 w-52" aria-hidden>
                <polygon
                    points="46,28 174,28 190,42 30,42"
                    fill="color-mix(in oklab, var(--hero-accent) 7%, var(--hero-page))"
                    stroke="var(--hero-line)"
                    strokeWidth="1.1"
                />
                <polygon
                    points="46,28 174,28 174,78 46,78"
                    fill="var(--hero-page)"
                    stroke="var(--hero-line)"
                    strokeWidth="1.1"
                />
                <line
                    x1="68"
                    y1="48"
                    x2="152"
                    y2="48"
                    stroke="var(--hero-accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <line
                    x1="84"
                    y1="60"
                    x2="136"
                    y2="60"
                    stroke="var(--hero-line)"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
};

const ProcessFlowBentoVisual = () => (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden px-2">
        <svg viewBox="0 0 420 176" className="h-full w-full max-w-[420px]" aria-hidden>
            <path d="M 88 44 C 145 44, 150 88, 210 88" fill="none" stroke="var(--hero-line)" strokeWidth="1.35" />
            <path
                data-bf-anim="true"
                d="M 88 44 C 145 44, 150 88, 210 88"
                fill="none"
                stroke="var(--hero-accent)"
                strokeWidth="1.6"
                className="gunova-bento-dash"
            />

            <path d="M 88 132 C 145 132, 150 88, 210 88" fill="none" stroke="var(--hero-line)" strokeWidth="1.35" />
            <path
                data-bf-anim="true"
                d="M 88 132 C 145 132, 150 88, 210 88"
                fill="none"
                stroke="var(--hero-accent)"
                strokeWidth="1.6"
                className="gunova-bento-dash"
                style={{ animationDelay: '0.35s' }}
            />

            <path d="M 210 88 C 270 88, 275 44, 332 44" fill="none" stroke="var(--hero-line)" strokeWidth="1.35" />
            <path
                data-bf-anim="true"
                d="M 210 88 C 270 88, 275 44, 332 44"
                fill="none"
                stroke="var(--hero-accent)"
                strokeWidth="1.6"
                className="gunova-bento-dash"
                style={{ animationDelay: '0.7s' }}
            />

            <path d="M 210 88 C 270 88, 275 132, 332 132" fill="none" stroke="var(--hero-line)" strokeWidth="1.35" />
            <path
                data-bf-anim="true"
                d="M 210 88 C 270 88, 275 132, 332 132"
                fill="none"
                stroke="var(--hero-accent)"
                strokeWidth="1.6"
                className="gunova-bento-dash"
                style={{ animationDelay: '1.05s' }}
            />
        </svg>

        <span className="absolute top-6 left-2 rounded-full border border-[color:var(--hero-line)] bg-white px-3 py-1 text-xs font-medium text-[color:var(--hero-ink)] shadow-xs sm:left-4">
            Diskusi
        </span>
        <span className="absolute bottom-6 left-2 rounded-full border border-[color:var(--hero-line)] bg-white px-3 py-1 text-xs font-medium text-[color:var(--hero-ink)] shadow-xs sm:left-4">
            Perancangan
        </span>

        <div
            data-bf-anim="true"
            className="gunova-bento-breathe absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-[color:var(--hero-accent)]/35 bg-[color:var(--hero-ink)] text-white shadow-md"
        >
            <Layers className="gunova-bento-icon size-5 text-white" strokeWidth={1.75} aria-hidden />
        </div>

        <span className="absolute top-6 right-2 rounded-full border border-[color:var(--hero-line)] bg-white px-3 py-1 text-xs font-medium text-[color:var(--hero-ink)] shadow-xs sm:right-4">
            Implementasi
        </span>
        <span className="absolute right-2 bottom-6 rounded-full border border-[color:var(--hero-accent)]/35 bg-[color:var(--hero-accent)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--hero-accent)] shadow-xs sm:right-4">
            Serah Terima
        </span>
    </div>
);

export const WhyChooseBentoVisual = ({ visual }: { visual: WhyChooseVisualKey }) => {
    switch (visual) {
        case 'business-flow':
            return <BusinessFlowBentoVisual />;
        case 'quality-gauge':
            return <QualityGaugeBentoVisual />;
        case 'docs-action':
            return <DocsActionBentoVisual />;
        case 'modular-stack':
            return <ModularStackBentoVisual />;
        case 'process-flow':
            return <ProcessFlowBentoVisual />;
    }
};
