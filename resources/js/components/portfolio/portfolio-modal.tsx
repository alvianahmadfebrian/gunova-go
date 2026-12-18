import { useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, MessageSquare, X } from 'lucide-react';
import type { PortfolioProjectItem } from '@/types';
import { PORTFOLIO_COPY } from './motion-config';
import { ProjectThumbnail } from './project-thumbnail';

type PortfolioModalProps = {
    project: PortfolioProjectItem | null;
    onClose: () => void;
    contactUrl: string;
    whatsappNumber: string;
};

export const PortfolioModal = ({
    project,
    onClose,
    contactUrl,
    whatsappNumber,
}: PortfolioModalProps) => {
    const closeBtnRef = useRef<HTMLButtonElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);
    const reduce = useReducedMotion() ?? false;

    useEffect(() => {
        if (!project) {
            return;
        }

        previousFocusRef.current = document.activeElement as HTMLElement | null;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const frame = requestAnimationFrame(() => {
            closeBtnRef.current?.focus();
        });

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = prevOverflow;
            previousFocusRef.current?.focus();
        };
    }, [onClose, project]);

    const waText = project
        ? `Halo GUNOVA DIGITAL, saya tertarik dengan proyek ${project.title} dan ingin berdiskusi mengenai fitur, estimasi biaya, serta pengembangan solusi serupa.`
        : '';

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;
    const consultationHref = project
        ? `${contactUrl}?topik=konsultasi-bisnis&proyek=${encodeURIComponent(project.title)}&category=${encodeURIComponent(project.category_slug)}#konsultasi`
        : `${contactUrl}#konsultasi`;

    return (
        <AnimatePresence>
            {project && (
                <m.div
                    initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: reduce ? 0.01 : 0.2 }}
                    onClick={onClose}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[color:var(--hero-ink)]/65 p-4 backdrop-blur-xs sm:p-6"
                >
                    <m.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="portfolio-modal-title"
                        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
                        transition={{ duration: reduce ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[color:var(--hero-line)] bg-[color:var(--hero-page)] shadow-2xl"
                    >
                        <button
                            ref={closeBtnRef}
                            type="button"
                            onClick={onClose}
                            aria-label="Tutup detail proyek"
                            className="absolute top-4 right-4 z-30 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[color:var(--hero-line)] bg-[color:var(--hero-page)]/95 text-[color:var(--hero-ink)] shadow-sm transition-colors hover:border-[color:var(--hero-accent)] hover:text-[color:var(--hero-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--hero-accent)]"
                        >
                            <X className="size-4" strokeWidth={2} aria-hidden />
                        </button>

                        <div className="overflow-y-auto">
                            {/* Header Visual */}
                            <ProjectThumbnail
                                project={project}
                                onOpenDetail={() => undefined}
                                interactive={false}
                            />

                            <div className="space-y-6 p-6 sm:p-8">
                                <div className="space-y-2 border-b border-[color:var(--hero-line)] pb-5">
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span className="text-xs font-semibold tracking-wider uppercase text-[color:var(--hero-accent)]">
                                            {project.type}
                                        </span>
                                        <span className="rounded-full border border-[color:var(--hero-line)] bg-[color:var(--hero-page)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--hero-ink)]">
                                            Status: {project.status}
                                        </span>
                                    </div>
                                    <h3
                                        id="portfolio-modal-title"
                                        className="font-display text-2xl font-bold text-[color:var(--hero-ink)] sm:text-3xl"
                                    >
                                        {project.title}
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                                    <div className="space-y-5 md:col-span-7">
                                        <div>
                                            <h4 className="font-display text-sm font-bold tracking-wider uppercase text-[color:var(--hero-ink)]">
                                                Ringkasan Proyek
                                            </h4>
                                            <p className="mt-2 text-sm leading-relaxed text-[color:var(--hero-grey)]">
                                                {project.short_description}
                                            </p>
                                        </div>

                                        <div>
                                            <h4 className="font-display text-sm font-bold tracking-wider uppercase text-[color:var(--hero-ink)]">
                                                Tujuan Pengembangan
                                            </h4>
                                            <p className="mt-2 text-sm leading-relaxed text-[color:var(--hero-grey)]">
                                                {project.objective}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 rounded-xl border border-[color:var(--hero-line)] bg-[color:var(--hero-accent)]/[0.03] p-5 md:col-span-5">
                                        <div>
                                            <h4 className="font-display text-xs font-bold tracking-wider uppercase text-[color:var(--hero-ink)]">
                                                Fitur &amp; Kemampuan Utama
                                            </h4>
                                            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[color:var(--hero-ink)]">
                                                {project.confirmed_features.map((feat) => (
                                                    <li key={feat} className="flex items-start gap-2">
                                                        <Check
                                                            className="mt-0.5 size-3.5 shrink-0 text-[color:var(--hero-accent)]"
                                                            strokeWidth={2.2}
                                                            aria-hidden
                                                        />
                                                        <span>{feat}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {project.tech_stack.length > 0 && (
                                            <div className="border-t border-[color:var(--hero-line)] pt-4">
                                                <h4 className="font-display text-xs font-bold tracking-wider uppercase text-[color:var(--hero-ink)]">
                                                    Teknologi
                                                </h4>
                                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                                    {project.tech_stack.map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="rounded-md border border-[color:var(--hero-line)] bg-[color:var(--hero-page)] px-2.5 py-1 text-xs font-medium text-[color:var(--hero-ink)]"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--hero-line)] pt-5">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <a
                                            href={consultationHref}
                                            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--hero-accent)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[color:var(--hero-ink)]"
                                        >
                                            <MessageSquare className="size-4" strokeWidth={1.85} aria-hidden />
                                            <span>Konsultasikan Proyek Serupa</span>
                                        </a>

                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--hero-line)] bg-[color:var(--hero-page)] px-5 py-2.5 text-sm font-semibold text-[color:var(--hero-ink)] transition-colors hover:border-[color:var(--hero-accent)] hover:text-[color:var(--hero-accent)]"
                                        >
                                            <span>Tanya via WhatsApp</span>
                                        </a>
                                    </div>

                                    {project.external_url && (
                                        <a
                                            href={project.external_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--hero-accent)] hover:text-[color:var(--hero-ink)]"
                                        >
                                            <span>{PORTFOLIO_COPY.visitSiteLabel}</span>
                                            <ArrowUpRight className="size-4" strokeWidth={1.85} aria-hidden />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </m.div>
                </m.div>
            )}
        </AnimatePresence>
    );
};
