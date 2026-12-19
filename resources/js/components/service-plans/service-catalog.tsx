import { useState } from 'react';
import {
    ArrowRight,
    ArrowUpRight,
    Building2,
    Globe,
    Smartphone,
    Workflow,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    SERVICE_CATALOG_COPY,
    SERVICE_CATALOG_GROUPS,
    type ServiceCatalogIconKey,
    type ServiceCatalogTabId,
} from './service-catalog-data';

const GROUP_ICONS: Record<ServiceCatalogIconKey, typeof Globe> = {
    Globe,
    Workflow,
    Building2,
    Smartphone,
};

type ServiceCatalogProps = {
    contactUrl: string;
};

export const ServiceCatalog = ({ contactUrl }: ServiceCatalogProps) => {
    const [activeTab, setActiveTab] = useState<ServiceCatalogTabId>('web-sistem');

    const activeGroup =
        SERVICE_CATALOG_GROUPS.find((group) => group.id === activeTab) ??
        SERVICE_CATALOG_GROUPS[0];

    const ActiveGroupIcon = GROUP_ICONS[activeGroup.icon];
    const groupContactHref = `${contactUrl}?service=custom-development&topik=konsultasi-bisnis&category=${encodeURIComponent(
        activeGroup.categorySlug
    )}&proyek=${encodeURIComponent(activeGroup.label)}#konsultasi`;

    return (
        <div
            id="daftar-jasa"
            className="mt-16 scroll-mt-24 border-t border-[color:var(--hero-line,var(--color-border-hairline))] pt-16 lg:mt-20 lg:pt-20"
        >
            {/* Section Heading */}
            <div className="mx-auto max-w-2xl text-center">
                <p className="mx-auto inline-flex w-fit items-center gap-2.5 rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-ink,var(--color-navy))]">
                    <span
                        aria-hidden
                        className="core-dot size-2 bg-[color:var(--hero-accent,var(--color-blue-electric))]"
                    />
                    <span>{SERVICE_CATALOG_COPY.eyebrow}</span>
                </p>

                <h3 className="font-display mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[color:var(--hero-ink,var(--color-navy))] sm:text-3xl">
                    {SERVICE_CATALOG_COPY.headlineLead}
                    <span className="text-[color:var(--hero-accent,var(--color-blue-electric))]">
                        {SERVICE_CATALOG_COPY.headlineAccent}
                    </span>
                </h3>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--hero-grey,var(--color-slate))] sm:text-base">
                    {SERVICE_CATALOG_COPY.description}
                </p>
            </div>

            {/* Interactive 4-Group Tab Bar */}
            <div
                role="tablist"
                aria-label="Kategori jasa pengembangan"
                className="mx-auto mt-10 flex w-full max-w-4xl flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
                {SERVICE_CATALOG_GROUPS.map((group) => {
                    const Icon = GROUP_ICONS[group.icon];
                    const isActive = group.id === activeTab;

                    return (
                        <button
                            key={group.id}
                            id={`tab-${group.id}`}
                            role="tab"
                            type="button"
                            aria-selected={isActive}
                            aria-controls={`panel-${group.id}`}
                            onClick={() => setActiveTab(group.id)}
                            className={cn(
                                'inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--hero-accent,var(--color-blue-electric))] sm:px-5 sm:text-sm',
                                isActive
                                    ? 'border-[color:var(--hero-ink,var(--color-navy))] bg-[color:var(--hero-ink,var(--color-navy))] text-white shadow-[0_8px_20px_-10px_rgba(6,17,45,0.45)]'
                                    : 'border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] text-[color:var(--hero-ink,var(--color-navy))] hover:border-[color:var(--hero-accent,var(--color-blue-electric))]/45 hover:text-[color:var(--hero-accent,var(--color-blue-electric))]'
                            )}
                        >
                            <Icon className="size-4 shrink-0" strokeWidth={1.85} aria-hidden />
                            <span className="hidden sm:inline">{group.label}</span>
                            <span className="sm:hidden">{group.shortLabel}</span>
                            <span
                                className={cn(
                                    'inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none font-semibold',
                                    isActive
                                        ? 'bg-[color:var(--hero-accent,var(--color-blue-electric))] text-white'
                                        : 'bg-[color:var(--color-surface-soft)] text-[color:var(--hero-grey,var(--color-slate-dark))]'
                                )}
                            >
                                {group.items.length}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Active Tab Panel */}
            <div
                id={`panel-${activeGroup.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeGroup.id}`}
                className="mt-8"
            >
                {/* Group Intro Strip */}
                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--color-surface-soft)]/75 p-5 sm:flex-row sm:items-center sm:p-6">
                    <div className="flex items-start gap-3.5">
                        <span
                            aria-hidden
                            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-[color:var(--hero-accent,var(--color-blue-electric))]/25 bg-white text-[color:var(--hero-accent,var(--color-blue-electric))] shadow-xs"
                        >
                            <ActiveGroupIcon className="size-5" strokeWidth={1.8} />
                        </span>
                        <div>
                            <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[color:var(--hero-accent-deep,var(--color-blue-deep))]">
                                {activeGroup.badge}
                            </p>
                            <h4 className="font-display mt-0.5 text-base font-bold text-[color:var(--hero-ink,var(--color-navy))] sm:text-lg">
                                {activeGroup.heading}
                            </h4>
                            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[color:var(--hero-grey,var(--color-slate-dark))] sm:text-sm">
                                {activeGroup.description}
                            </p>
                        </div>
                    </div>

                    <a
                        href={groupContactHref}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[color:var(--hero-line,var(--color-border-hairline))] bg-white px-4 py-2 text-xs font-semibold text-[color:var(--hero-ink,var(--color-navy))] transition-colors hover:border-[color:var(--hero-accent,var(--color-blue-electric))] hover:text-[color:var(--hero-accent,var(--color-blue-electric))] sm:text-[13px]"
                    >
                        <span>{SERVICE_CATALOG_COPY.groupCtaLabel}</span>
                        <ArrowRight className="size-3.5" aria-hidden />
                    </a>
                </div>

                {/* Responsive Service Grid */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {activeGroup.items.map((item, idx) => {
                        const indexLabel = String(idx + 1).padStart(2, '0');
                        const itemHref = `${contactUrl}?service=custom-development&topik=konsultasi-bisnis&category=${encodeURIComponent(
                            item.categorySlug
                        )}&proyek=${encodeURIComponent(item.title)}#konsultasi`;

                        return (
                            <a
                                key={item.id}
                                href={itemHref}
                                className="group flex h-full flex-col justify-between rounded-2xl border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--hero-page,var(--color-surface))] p-5 transition-all duration-250 hover:-translate-y-1 hover:border-[color:var(--hero-accent,var(--color-blue-electric))]/40 hover:shadow-[0_14px_28px_-16px_rgba(6,17,45,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--hero-accent,var(--color-blue-electric))]"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-mono text-xs font-semibold tracking-wider text-[color:var(--hero-accent,var(--color-blue-electric))]">
                                            {indexLabel}
                                        </span>
                                        <span className="rounded-xs border border-[color:var(--hero-line,var(--color-border-hairline))] bg-[color:var(--color-surface-soft)] px-2 py-0.5 text-[11px] font-medium text-[color:var(--hero-grey,var(--color-slate-dark))]">
                                            {item.tag}
                                        </span>
                                    </div>

                                    <h5 className="font-display mt-3 text-[15.5px] leading-snug font-bold text-[color:var(--hero-ink,var(--color-navy))] transition-colors duration-200 group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))]">
                                        {item.title}
                                    </h5>

                                    <p className="mt-2 text-[13px] leading-relaxed text-[color:var(--hero-grey,var(--color-slate-dark))]">
                                        {item.summary}
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center justify-between border-t border-[color:var(--hero-line,var(--color-border-hairline))]/80 pt-3 text-xs font-semibold text-[color:var(--hero-accent-deep,var(--color-blue-deep))] transition-colors group-hover:text-[color:var(--hero-accent,var(--color-blue-electric))]">
                                    <span>{SERVICE_CATALOG_COPY.itemCtaLabel}</span>
                                    <ArrowUpRight
                                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden
                                    />
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
