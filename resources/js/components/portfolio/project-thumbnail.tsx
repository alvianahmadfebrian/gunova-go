import { Eye } from 'lucide-react';
import type { PortfolioPlaceholderVariant, PortfolioProjectItem } from '@/types';
import { PORTFOLIO_COPY } from './motion-config';

const ConceptualIllustration = ({
    variant,
    slug,
}: {
    variant: PortfolioPlaceholderVariant;
    slug: string;
}) => {
    const gradId = `portfolio-ill-${slug}`;
    const gridId = `portfolio-grid-${slug}`;

    return (
        <svg
            aria-hidden
            viewBox="0 0 480 300"
            className="gunova-portfolio-thumb-media block size-full"
            preserveAspectRatio="xMidYMid slice"
        >
            <defs>
                <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop
                        offset="0%"
                        style={{
                            stopColor: 'color-mix(in oklab, var(--pf-thumb-accent, var(--hero-accent)) 9%, var(--pf-thumb-bg, var(--hero-page)))',
                        }}
                    />
                    <stop offset="55%" style={{ stopColor: 'var(--pf-thumb-bg, var(--hero-page))' }} />
                    <stop
                        offset="100%"
                        style={{
                            stopColor: 'color-mix(in oklab, var(--pf-thumb-accent, var(--hero-accent)) 13%, var(--pf-thumb-bg, var(--hero-page)))',
                        }}
                    />
                </linearGradient>
                <pattern id={gridId} width="32" height="32" patternUnits="userSpaceOnUse">
                    <path
                        d="M32 0H0V32"
                        fill="none"
                        style={{ stroke: 'var(--pf-thumb-grid, var(--hero-grid-stroke))' }}
                        strokeWidth="0.75"
                    />
                </pattern>
            </defs>

            <rect width="480" height="300" fill={`url(#${gradId})`} />
            <rect width="480" height="300" fill={`url(#${gridId})`} opacity="0.7" />

            {/* Clean architectural browser/device frame inside conceptual canvas */}
            <rect
                x="44"
                y="34"
                width="392"
                height="232"
                rx="10"
                style={{
                    fill: 'var(--pf-thumb-bg, var(--hero-page))',
                    stroke: 'var(--pf-thumb-line, var(--hero-line))',
                }}
                strokeWidth="1.2"
            />
            <line
                x1="44"
                y1="66"
                x2="436"
                y2="66"
                style={{ stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                strokeWidth="1"
            />
            <circle cx="64" cy="50" r="3.5" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
            <circle cx="78" cy="50" r="3.5" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
            <circle cx="92" cy="50" r="3.5" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
            <rect
                x="150"
                y="43"
                width="180"
                height="14"
                rx="4"
                style={{ fill: 'color-mix(in oklab, var(--pf-thumb-ink, var(--hero-ink)) 8%, var(--pf-thumb-bg, var(--hero-page)))' }}
            />

            {variant === 'catalog' && (
                <>
                    <rect
                        x="64"
                        y="84"
                        width="86"
                        height="162"
                        rx="6"
                        style={{ fill: 'color-mix(in oklab, var(--pf-thumb-ink, var(--hero-ink)) 6%, var(--pf-thumb-bg, var(--hero-page)))' }}
                    />
                    <rect x="76" y="100" width="54" height="8" rx="3" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <rect x="76" y="120" width="60" height="6" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="76" y="136" width="48" height="6" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="76" y="152" width="56" height="6" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect
                        x="166"
                        y="84"
                        width="118"
                        height="74"
                        rx="6"
                        style={{
                            fill: 'color-mix(in oklab, var(--pf-thumb-accent, var(--hero-accent)) 10%, var(--pf-thumb-bg, var(--hero-page)))',
                            stroke: 'var(--pf-thumb-accent-rim, var(--hero-accent-rim))',
                        }}
                    />
                    <rect
                        x="298"
                        y="84"
                        width="118"
                        height="74"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect
                        x="166"
                        y="172"
                        width="118"
                        height="74"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect
                        x="298"
                        y="172"
                        width="118"
                        height="74"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                </>
            )}

            {variant === 'company' && (
                <>
                    <rect
                        x="64"
                        y="84"
                        width="352"
                        height="84"
                        rx="8"
                        style={{ fill: 'var(--pf-thumb-panel, var(--hero-ink))' }}
                    />
                    <rect x="86" y="106" width="144" height="12" rx="3" style={{ fill: 'var(--pf-thumb-bar, var(--hero-page))' }} />
                    <rect x="86" y="128" width="196" height="7" rx="3" style={{ fill: 'var(--pf-thumb-accent-light, var(--hero-accent-light))' }} />
                    <rect x="310" y="102" width="84" height="48" rx="6" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <rect
                        x="64"
                        y="182"
                        width="108"
                        height="64"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect
                        x="186"
                        y="182"
                        width="108"
                        height="64"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect
                        x="308"
                        y="182"
                        width="108"
                        height="64"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                </>
            )}

            {variant === 'voting' && (
                <>
                    <rect
                        x="64"
                        y="84"
                        width="164"
                        height="162"
                        rx="8"
                        style={{
                            fill: 'color-mix(in oklab, var(--pf-thumb-accent, var(--hero-accent)) 9%, var(--pf-thumb-bg, var(--hero-page)))',
                            stroke: 'var(--pf-thumb-accent-rim, var(--hero-accent-rim))',
                        }}
                    />
                    <circle cx="146" cy="134" r="24" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <path
                        d="M135 134l7 7 15-15"
                        fill="none"
                        style={{ stroke: '#ffffff' }}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <rect x="104" y="176" width="84" height="10" rx="4" style={{ fill: 'var(--pf-thumb-ink, var(--hero-ink))' }} />
                    <rect x="92" y="196" width="108" height="26" rx="13" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <rect
                        x="244"
                        y="84"
                        width="172"
                        height="162"
                        rx="8"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect x="262" y="106" width="136" height="12" rx="6" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <rect x="262" y="138" width="96" height="12" rx="6" style={{ fill: 'var(--pf-thumb-accent-light, var(--hero-accent-light))' }} />
                    <rect x="262" y="170" width="64" height="12" rx="6" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                </>
            )}

            {variant === 'pos' && (
                <>
                    <rect
                        x="64"
                        y="84"
                        width="218"
                        height="162"
                        rx="6"
                        style={{ fill: 'color-mix(in oklab, var(--pf-thumb-ink, var(--hero-ink)) 5%, var(--pf-thumb-bg, var(--hero-page)))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect x="78" y="98" width="90" height="58" rx="5" style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <rect x="178" y="98" width="90" height="58" rx="5" style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="78" y="168" width="90" height="58" rx="5" style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="178" y="168" width="90" height="58" rx="5" style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="296" y="84" width="120" height="162" rx="6" style={{ fill: 'var(--pf-thumb-panel, var(--hero-ink))' }} />
                    <rect x="312" y="104" width="88" height="8" rx="3" style={{ fill: 'var(--pf-thumb-accent-light, var(--hero-accent-light))' }} />
                    <rect x="312" y="126" width="64" height="6" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} opacity="0.6" />
                    <rect x="312" y="142" width="76" height="6" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} opacity="0.6" />
                    <rect x="312" y="204" width="88" height="24" rx="12" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                </>
            )}

            {variant === 'healthcare' && (
                <>
                    <rect
                        x="64"
                        y="84"
                        width="352"
                        height="48"
                        rx="6"
                        style={{ fill: 'color-mix(in oklab, var(--pf-thumb-accent, var(--hero-accent)) 12%, var(--pf-thumb-bg, var(--hero-page)))' }}
                    />
                    <rect x="82" y="100" width="16" height="16" rx="4" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <rect x="110" y="104" width="128" height="8" rx="3" style={{ fill: 'var(--pf-thumb-ink, var(--hero-ink))' }} />
                    <rect
                        x="64"
                        y="146"
                        width="168"
                        height="100"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect x="80" y="164" width="78" height="10" rx="3" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <rect x="80" y="186" width="126" height="6" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="80" y="202" width="110" height="6" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect
                        x="248"
                        y="146"
                        width="168"
                        height="100"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                    />
                    <rect x="266" y="166" width="132" height="14" rx="4" style={{ fill: 'color-mix(in oklab, var(--pf-thumb-ink, var(--hero-ink)) 8%, var(--pf-thumb-bg, var(--hero-page)))' }} />
                    <rect x="266" y="192" width="132" height="14" rx="4" style={{ fill: 'color-mix(in oklab, var(--pf-thumb-ink, var(--hero-ink)) 8%, var(--pf-thumb-bg, var(--hero-page)))' }} />
                </>
            )}

            {variant === 'logistics' && (
                <>
                    <rect
                        x="64"
                        y="84"
                        width="352"
                        height="60"
                        rx="6"
                        style={{ fill: 'var(--pf-thumb-panel, var(--hero-ink))' }}
                    />
                    <rect x="82" y="104" width="210" height="20" rx="10" style={{ fill: 'var(--pf-thumb-bar, var(--hero-page))' }} />
                    <rect x="304" y="104" width="94" height="20" rx="10" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <line
                        x1="98"
                        y1="192"
                        x2="382"
                        y2="192"
                        style={{ stroke: 'var(--pf-thumb-line, var(--hero-line))' }}
                        strokeWidth="2.5"
                    />
                    <line
                        x1="98"
                        y1="192"
                        x2="290"
                        y2="192"
                        style={{ stroke: 'var(--pf-thumb-accent, var(--hero-accent))' }}
                        strokeWidth="2.5"
                    />
                    <circle cx="98" cy="192" r="9" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <circle cx="194" cy="192" r="9" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <circle cx="290" cy="192" r="9" style={{ fill: 'var(--pf-thumb-accent, var(--hero-accent))' }} />
                    <circle cx="382" cy="192" r="9" style={{ fill: 'var(--pf-thumb-bg, var(--hero-page))', stroke: 'var(--pf-thumb-line, var(--hero-line))' }} strokeWidth="2.5" />
                    <rect x="72" y="214" width="52" height="8" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="168" y="214" width="52" height="8" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                    <rect x="264" y="214" width="52" height="8" rx="3" style={{ fill: 'var(--pf-thumb-accent-light, var(--hero-accent-light))' }} />
                    <rect x="356" y="214" width="52" height="8" rx="3" style={{ fill: 'var(--pf-thumb-line, var(--hero-line))' }} />
                </>
            )}
        </svg>
    );
};

type ProjectThumbnailProps = {
    project: PortfolioProjectItem;
    onOpenDetail: (project: PortfolioProjectItem) => void;
    interactive?: boolean;
};

export const ProjectThumbnail = ({
    project,
    onOpenDetail,
    interactive = true,
}: ProjectThumbnailProps) => {
    const media = project.image_path ? (
        <img
            src={project.image_path}
            alt={project.title}
            loading="lazy"
            className="gunova-portfolio-thumb-media h-full w-full object-cover object-top"
        />
    ) : (
        <ConceptualIllustration variant={project.placeholder_variant} slug={project.slug} />
    );

    if (!interactive) {
        return (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[color:var(--hero-page)]">
                {media}
                <div className="pointer-events-none absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[color:var(--hero-ink)]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                        {project.category}
                    </span>
                    {!project.image_path && (
                        <span className="rounded-full border border-[color:var(--hero-line)] bg-[color:var(--hero-page)]/90 px-2.5 py-0.5 text-[11px] font-medium text-[color:var(--hero-grey)]">
                            {PORTFOLIO_COPY.illustrationBadge}
                        </span>
                    )}
                </div>
            </div>
        );
    }

    return (
        <button
            type="button"
            onClick={() => onOpenDetail(project)}
            aria-label={`Lihat detail proyek ${project.title}`}
            className="gunova-portfolio-thumb-trigger group/thumb relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[color:var(--pf-line,var(--hero-line))] bg-[color:var(--pf-thumb-bg,var(--hero-page))] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--pf-accent,var(--hero-accent))]"
        >
            {media}

            {/* Top-left Category Badge */}
            <div className="gunova-portfolio-card-depth-sm pointer-events-none absolute top-4 left-4 z-20">
                <span className="rounded-full border border-white/15 bg-[#040C22]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                    {project.category}
                </span>
            </div>

            {/* Center Hover Overlay: Electric Blue Eye circle + Lihat Detail */}
            <div className="gunova-portfolio-overlay pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
                <span className="gunova-portfolio-card-depth-md gunova-portfolio-overlay-icon inline-flex size-12 items-center justify-center rounded-full bg-[color:var(--pf-accent-solid,var(--hero-accent))] text-white shadow-md">
                    <Eye className="size-5" strokeWidth={1.85} aria-hidden />
                </span>
                <span className="gunova-portfolio-card-depth-md gunova-portfolio-overlay-label text-sm font-semibold tracking-wide text-white">
                    {PORTFOLIO_COPY.viewDetailsLabel}
                </span>
            </div>
        </button>
    );
};
