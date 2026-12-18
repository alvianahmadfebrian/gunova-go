import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
} from 'react';
import {
    animate,
    m,
    useMotionValue,
    useReducedMotion,
    type AnimationPlaybackControls,
} from 'motion/react';
import { ArrowUpRight, Eye } from 'lucide-react';
import type { PortfolioProjectItem } from '@/types';
import { PORTFOLIO_COPY, PORTFOLIO_MOTION_CONFIG } from './motion-config';
import { ProjectThumbnail } from './project-thumbnail';

type PortfolioCardProps = {
    project: PortfolioProjectItem;
    index: number;
    onOpenDetail: (project: PortfolioProjectItem) => void;
};

const clamp = (value: number, min: number, max: number): number =>
    Math.min(max, Math.max(min, value));

export const PortfolioCard = ({
    project,
    index,
    onOpenDetail,
}: PortfolioCardProps) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLElement>(null);
    const boundsRef = useRef<DOMRect | null>(null);
    const hoveringRef = useRef(false);
    const animsRef = useRef<AnimationPlaybackControls[]>([]);

    const [finePointer, setFinePointer] = useState(true);
    const reduce = useReducedMotion() ?? false;
    const tiltEnabled = finePointer && !reduce;

    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);
    const translateX = useMotionValue(0);
    const translateY = useMotionValue(0);
    const scale = useMotionValue(1);

    const stopAnimations = useCallback(() => {
        animsRef.current.forEach((ctrl) => ctrl.stop());
        animsRef.current = [];
    }, []);

    const setWillChange = useCallback((active: boolean) => {
        if (cardRef.current) {
            cardRef.current.style.willChange = active ? 'transform' : 'auto';
        }
    }, []);

    const resetTiltInstant = useCallback(() => {
        stopAnimations();
        rotateX.set(0);
        rotateY.set(0);
        translateX.set(0);
        translateY.set(0);
        scale.set(1);
        setWillChange(false);
    }, [rotateX, rotateY, scale, setWillChange, stopAnimations, translateX, translateY]);

    useEffect(() => {
        const media = window.matchMedia('(hover: hover) and (pointer: fine)');
        const sync = () => setFinePointer(media.matches);
        sync();
        media.addEventListener('change', sync);
        return () => media.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        const invalidateBounds = () => {
            boundsRef.current = null;
        };
        window.addEventListener('scroll', invalidateBounds, { passive: true });
        window.addEventListener('resize', invalidateBounds, { passive: true });
        return () => {
            window.removeEventListener('scroll', invalidateBounds);
            window.removeEventListener('resize', invalidateBounds);
        };
    }, []);

    useEffect(() => {
        if (!tiltEnabled) {
            resetTiltInstant();
        }
    }, [resetTiltInstant, tiltEnabled]);

    useEffect(() => {
        return () => {
            stopAnimations();
        };
    }, [stopAnimations]);

    const getBounds = useCallback((): DOMRect | null => {
        if (!wrapperRef.current) {
            return null;
        }
        if (!boundsRef.current) {
            boundsRef.current = wrapperRef.current.getBoundingClientRect();
        }
        return boundsRef.current;
    }, []);

    const handlePointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!tiltEnabled || e.pointerType !== 'mouse') {
            return;
        }
        hoveringRef.current = true;
        boundsRef.current = wrapperRef.current?.getBoundingClientRect() ?? null;
        setWillChange(true);
    };

    const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!tiltEnabled || e.pointerType !== 'mouse') {
            return;
        }

        const rect = getBounds();
        if (!rect || rect.width === 0 || rect.height === 0) {
            return;
        }

        hoveringRef.current = true;

        const nx = clamp((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2), -1, 1);
        const ny = clamp((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2), -1, 1);

        const targetRotateX = -ny * PORTFOLIO_MOTION_CONFIG.maxRotateX;
        const targetRotateY = nx * PORTFOLIO_MOTION_CONFIG.maxRotateY;
        const targetTranslateX = nx * PORTFOLIO_MOTION_CONFIG.maxTranslateX;
        const targetTranslateY = ny * PORTFOLIO_MOTION_CONFIG.maxTranslateY;

        const spring = {
            type: 'spring' as const,
            ...PORTFOLIO_MOTION_CONFIG.followSpring,
        };

        stopAnimations();
        animsRef.current = [
            animate(rotateX, targetRotateX, spring),
            animate(rotateY, targetRotateY, spring),
            animate(translateX, targetTranslateX, spring),
            animate(translateY, targetTranslateY, spring),
            animate(scale, PORTFOLIO_MOTION_CONFIG.hoverScale, spring),
        ];
    };

    const handlePointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
        hoveringRef.current = false;
        if (e.pointerType !== 'mouse' || !tiltEnabled) {
            return;
        }

        const returnSpring = {
            type: 'spring' as const,
            ...PORTFOLIO_MOTION_CONFIG.returnSpring,
        };

        stopAnimations();
        const anims = [
            animate(rotateX, 0, returnSpring),
            animate(rotateY, 0, returnSpring),
            animate(translateX, 0, returnSpring),
            animate(translateY, 0, returnSpring),
            animate(scale, 1, returnSpring),
        ];
        animsRef.current = anims;

        Promise.all(anims.map((ctrl) => ctrl.finished)).then(() => {
            if (!hoveringRef.current) {
                setWillChange(false);
            }
        });
    };

    return (
        <m.div
            layout={!reduce}
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: reduce ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
        >
            {/* Stationary outer wrapper detects pointer bounds without shifting on 3D rotation */}
            <div
                ref={wrapperRef}
                onPointerEnter={handlePointerEnter}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{ '--reveal-delay': `${50 + index * 55}ms` } as CSSProperties}
                className="gunova-portfolio-reveal gunova-portfolio-tilt-stage h-full"
            >
                <m.article
                    ref={cardRef}
                    style={
                        tiltEnabled
                            ? {
                                  rotateX,
                                  rotateY,
                                  x: translateX,
                                  y: translateY,
                                  scale,
                              }
                            : undefined
                    }
                    className="gunova-portfolio-card group flex h-full flex-col overflow-hidden rounded-2xl"
                >
                    {/* Section 1: Thumbnail + Category Pill + Hover Overlay */}
                    <ProjectThumbnail project={project} onOpenDetail={onOpenDetail} />

                    {/* Section 2: Clean Card Body (Type + Title + Short Description) */}
                    <div className="flex flex-1 flex-col p-6">
                        <span className="text-xs font-semibold text-[color:var(--pf-accent)]">
                            {project.type}
                        </span>

                        <h3 className="font-display mt-1.5 text-lg leading-snug font-bold text-[color:var(--pf-ink)] transition-colors duration-250 group-hover:text-[color:var(--pf-accent)] sm:text-xl">
                            {project.title}
                        </h3>

                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[color:var(--pf-muted)]">
                            {project.short_description}
                        </p>

                        {/* Section 3: Card Footer Navigation */}
                        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[color:var(--pf-line)] pt-4">
                            <button
                                type="button"
                                onClick={() => onOpenDetail(project)}
                                aria-label={`${PORTFOLIO_COPY.viewDetailsLabel} ${project.title}`}
                                title={PORTFOLIO_COPY.viewDetailsLabel}
                                className="gunova-portfolio-detail-btn inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[color:var(--pf-line)] bg-white/5 text-[color:var(--pf-muted)] transition-colors hover:border-[color:var(--pf-accent-solid)] hover:bg-[color:var(--pf-accent-solid)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pf-accent)]"
                            >
                                <Eye
                                    className="gunova-portfolio-detail-icon gunova-portfolio-card-depth-sm size-4"
                                    strokeWidth={1.85}
                                    aria-hidden
                                />
                            </button>

                            {project.external_url && (
                                <a
                                    href={project.external_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="gunova-portfolio-ext-link inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--pf-accent)] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pf-accent)]"
                                >
                                    <span>{PORTFOLIO_COPY.visitSiteLabel}</span>
                                    <ArrowUpRight
                                        className="gunova-portfolio-ext-arrow size-4"
                                        strokeWidth={1.85}
                                        aria-hidden
                                    />
                                </a>
                            )}
                        </div>
                    </div>
                </m.article>
            </div>
        </m.div>
    );
};
