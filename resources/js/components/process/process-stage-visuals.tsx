import type { ProcessVisualKey } from './process-data';

const DiscoveryVisual = () => (
    <svg viewBox="0 0 360 176" className="h-44 w-full" aria-hidden>
        <path
            d="M 74 88 C 120 88, 125 56, 180 56 C 235 56, 240 88, 286 88"
            fill="none"
            stroke="var(--hero-line)"
            strokeWidth="1.5"
        />
        <path
            d="M 74 88 C 120 88, 125 120, 180 120 C 235 120, 240 88, 286 88"
            fill="none"
            stroke="var(--hero-accent)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
        />

        {/* Node 1 */}
        <rect x="26" y="64" width="64" height="48" rx="12" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.2" />
        <line x1="42" y1="82" x2="74" y2="82" stroke="var(--hero-ink)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="42" y1="93" x2="66" y2="93" stroke="var(--hero-line)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Center Highlight */}
        <circle cx="180" cy="56" r="14" fill="var(--hero-accent)" />
        <circle cx="180" cy="56" r="22" fill="none" stroke="var(--hero-accent)" strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx="180" cy="120" r="10" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.4" />

        {/* Node 3 */}
        <rect x="270" y="64" width="64" height="48" rx="12" fill="var(--hero-ink)" />
        <line x1="286" y1="82" x2="318" y2="82" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="286" y1="93" x2="308" y2="93" stroke="#4FA3FF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

const PlanningVisual = () => (
    <svg viewBox="0 0 360 176" className="h-44 w-full" aria-hidden>
        {/* Clean milestone track */}
        <line x1="56" y1="62" x2="304" y2="62" stroke="var(--hero-line)" strokeWidth="2" strokeLinecap="round" />
        <line x1="56" y1="62" x2="220" y2="62" stroke="var(--hero-accent)" strokeWidth="2.5" strokeLinecap="round" />

        <circle cx="56" cy="62" r="8" fill="var(--hero-accent)" />
        <circle cx="180" cy="62" r="8" fill="var(--hero-accent)" />
        <circle cx="304" cy="62" r="8" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="2" />

        {/* Three clean milestone cards underneath */}
        <rect x="26" y="90" width="90" height="52" rx="10" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.2" />
        <line x1="40" y1="108" x2="86" y2="108" stroke="var(--hero-accent)" strokeWidth="3" strokeLinecap="round" />
        <line x1="40" y1="122" x2="100" y2="122" stroke="var(--hero-line)" strokeWidth="2.5" strokeLinecap="round" />

        <rect x="135" y="90" width="90" height="52" rx="10" fill="var(--hero-page)" stroke="var(--hero-accent)" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="149" y1="108" x2="195" y2="108" stroke="var(--hero-ink)" strokeWidth="3" strokeLinecap="round" />
        <line x1="149" y1="122" x2="209" y2="122" stroke="var(--hero-line)" strokeWidth="2.5" strokeLinecap="round" />

        <rect x="244" y="90" width="90" height="52" rx="10" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.2" />
        <line x1="258" y1="108" x2="304" y2="108" stroke="var(--hero-line)" strokeWidth="3" strokeLinecap="round" />
        <line x1="258" y1="122" x2="316" y2="122" stroke="var(--hero-line)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

const UiArchitectureVisual = () => (
    <svg viewBox="0 0 360 176" className="h-44 w-full" aria-hidden>
        {/* Layered UI blueprint + system nodes */}
        <rect x="44" y="28" width="188" height="120" rx="12" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.25" />
        <line x1="44" y1="54" x2="232" y2="54" stroke="var(--hero-line)" strokeWidth="1" />
        <rect x="58" y="37" width="44" height="8" rx="4" fill="var(--hero-accent)" />
        <rect x="58" y="68" width="52" height="66" rx="8" fill="color-mix(in oklab, var(--hero-ink) 4%, var(--hero-page))" />
        <rect x="122" y="68" width="96" height="28" rx="6" fill="color-mix(in oklab, var(--hero-accent) 10%, var(--hero-page))" stroke="var(--hero-accent)" strokeOpacity="0.3" />
        <rect x="122" y="106" width="96" height="28" rx="6" fill="var(--hero-page)" stroke="var(--hero-line)" />

        {/* Overlapping floating schema block */}
        <rect x="208" y="54" width="108" height="84" rx="12" fill="var(--hero-ink)" />
        <line x1="226" y1="78" x2="274" y2="78" stroke="#4FA3FF" strokeWidth="3" strokeLinecap="round" />
        <line x1="226" y1="94" x2="294" y2="94" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="226" y1="108" x2="282" y2="108" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

const EngineeringVisual = () => (
    <svg viewBox="0 0 360 176" className="h-44 w-full" aria-hidden>
        {/* Modular snapping architectural blocks */}
        <line x1="112" y1="64" x2="148" y2="64" stroke="var(--hero-accent)" strokeWidth="2" />
        <line x1="212" y1="64" x2="248" y2="64" stroke="var(--hero-accent)" strokeWidth="2" />
        <line x1="180" y1="92" x2="180" y2="112" stroke="var(--hero-line)" strokeWidth="2" />

        <rect x="44" y="38" width="68" height="52" rx="12" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.25" />
        <line x1="60" y1="58" x2="96" y2="58" stroke="var(--hero-ink)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="60" y1="70" x2="84" y2="70" stroke="var(--hero-line)" strokeWidth="2.5" strokeLinecap="round" />

        <rect x="148" y="36" width="64" height="56" rx="14" fill="var(--hero-accent)" />
        <path d="M 171 58 L 163 64 L 171 70 M 189 58 L 197 64 L 189 70 M 183 54 L 177 74" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="248" y="38" width="68" height="52" rx="12" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.25" />
        <line x1="264" y1="58" x2="300" y2="58" stroke="var(--hero-ink)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="264" y1="70" x2="288" y2="70" stroke="var(--hero-line)" strokeWidth="2.5" strokeLinecap="round" />

        <rect x="108" y="112" width="144" height="34" rx="10" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.2" />
        <circle cx="130" cy="129" r="5" fill="var(--hero-accent)" />
        <line x1="146" y1="129" x2="232" y2="129" stroke="var(--hero-line)" strokeWidth="3" strokeLinecap="round" />
    </svg>
);

const QaRefinementVisual = () => (
    <svg viewBox="0 0 360 176" className="h-44 w-full" aria-hidden>
        {/* Multi-viewport frames + verification check */}
        <rect x="48" y="34" width="174" height="110" rx="12" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.25" />
        <rect x="64" y="52" width="92" height="10" rx="4" fill="color-mix(in oklab, var(--hero-ink) 12%, var(--hero-page))" />
        <rect x="64" y="72" width="142" height="52" rx="8" fill="color-mix(in oklab, var(--hero-accent) 7%, var(--hero-page))" />

        <rect x="206" y="52" width="68" height="92" rx="12" fill="var(--hero-page)" stroke="var(--hero-accent)" strokeOpacity="0.45" strokeWidth="1.3" />
        <rect x="218" y="68" width="44" height="8" rx="4" fill="var(--hero-accent)" />
        <rect x="218" y="86" width="44" height="42" rx="6" fill="color-mix(in oklab, var(--hero-ink) 5%, var(--hero-page))" />

        {/* Verification seal */}
        <circle cx="294" cy="48" r="20" fill="var(--hero-accent)" />
        <path d="M 286 48 L 292 54 L 303 42" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const DeploymentSupportVisual = () => (
    <svg viewBox="0 0 360 176" className="h-44 w-full" aria-hidden>
        <circle cx="180" cy="88" r="64" fill="none" stroke="var(--hero-line)" strokeDasharray="4 4" strokeWidth="1.2" />
        <circle cx="180" cy="88" r="42" fill="color-mix(in oklab, var(--hero-accent) 8%, var(--hero-page))" />

        <line x1="94" y1="88" x2="146" y2="88" stroke="var(--hero-accent)" strokeWidth="1.6" />
        <line x1="214" y1="88" x2="266" y2="88" stroke="var(--hero-accent)" strokeWidth="1.6" />

        <rect x="44" y="68" width="52" height="40" rx="10" fill="var(--hero-page)" stroke="var(--hero-line)" strokeWidth="1.2" />
        <line x1="56" y1="84" x2="84" y2="84" stroke="var(--hero-ink)" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="56" y1="93" x2="76" y2="93" stroke="var(--hero-line)" strokeWidth="2.2" strokeLinecap="round" />

        <rect x="150" y="58" width="60" height="60" rx="16" fill="var(--hero-ink)" />
        <path d="M 180 74 L 180 100 M 170 84 L 180 74 L 190 84" fill="none" stroke="#4FA3FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="264" y="68" width="52" height="40" rx="10" fill="var(--hero-page)" stroke="var(--hero-accent)" strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="290" cy="88" r="8" fill="var(--hero-accent)" />
    </svg>
);

export const ProcessStageVisual = ({ visual }: { visual: ProcessVisualKey }) => {
    switch (visual) {
        case 'discovery':
            return <DiscoveryVisual />;
        case 'planning':
            return <PlanningVisual />;
        case 'ui-architecture':
            return <UiArchitectureVisual />;
        case 'engineering':
            return <EngineeringVisual />;
        case 'qa-refinement':
            return <QaRefinementVisual />;
        case 'deployment-support':
            return <DeploymentSupportVisual />;
    }
};
