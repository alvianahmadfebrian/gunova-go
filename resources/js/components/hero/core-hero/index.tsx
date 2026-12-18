import {
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type CSSProperties,
    type MouseEvent,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
} from 'react';
import {
    LazyMotion,
    domAnimation,
    m,
    useInView,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
    type MotionValue,
} from 'motion/react';
import { MousePointer2 } from 'lucide-react';
import { COPY, EXPLODE, MOTION } from './config';
import { CoreObject, CoreShadow, DepthBackdrop, TechnicalBackdrop } from './core-object';
import { ExplodedCore } from './exploded-core';
import { HeroCopy } from './hero-copy';
import { HeroFloor } from './hero-floor';
import { OrbitalSystem } from './orbital-system';
import { Particles } from './particles';
import { StageCards, StageList } from './stage-cards';
import { StageConnectors } from './stage-connectors';
import './core-hero.css';

const subscribeToVisibility = (onChange: () => void) => {
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
};

const isPageVisible = (): boolean => !document.hidden;
const isPageVisibleOnServer = (): boolean => true;

const ParallaxLayer = ({
    x,
    y,
    reach,
    children,
}: {
    x: MotionValue<number>;
    y: MotionValue<number>;
    reach: number;
    children: ReactNode;
}) => {
    const tx = useTransform(x, (v) => v * reach);
    const ty = useTransform(y, (v) => v * reach);

    return (
        <m.div style={{ x: tx, y: ty }} className="pointer-events-none absolute inset-0">
            {children}
        </m.div>
    );
};

const Tilted = ({
    rotateX,
    rotateY,
    children,
}: {
    rotateX: MotionValue<number>;
    rotateY: MotionValue<number>;
    children: ReactNode;
}) => (
    <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
        <m.div style={{ rotateX, rotateY }} className="absolute inset-0">
            <div className="core-float absolute inset-0">{children}</div>
        </m.div>
    </div>
);

const CoreVisual = ({ brandName }: { brandName: string }) => {
    const [open, setOpen] = useState(false);
    const [hovered, setHovered] = useState<number | null>(null);

    const pointerType = useRef('mouse');
    const visualRef = useRef<HTMLDivElement>(null);

    const reduce = useReducedMotion() ?? false;
    const onScreen = useInView(visualRef, { initial: true, margin: '40px' });
    const pageVisible = useSyncExternalStore(
        subscribeToVisibility,
        isPageVisible,
        isPageVisibleOnServer
    );

    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
    const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
    const rotateY = useTransform(x, (v) => v * MOTION.tiltDegrees);

    const target = useMotionValue(0);
    const progress = useSpring(target, reduce ? { duration: 0.01 } : EXPLODE.spring);

    const rotateX = useTransform([y, progress], (vals: number[]) => {
        const [v, p] = vals;
        return v * -MOTION.tiltDegrees + p * 4;
    });
    const restOpacity = useTransform(progress, [0, 0.04], [1, 0]);
    const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1]);
    const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55]);
    const orbitOpacity = useTransform(progress, [0, 0.6], [1, MOTION.orbitOpenOpacity]);
    const hintOpacity = useTransform(progress, [0, 0.25], [1, 0]);

    const beadsPaused = open || !onScreen || !pageVisible;

    useEffect(() => {
        target.set(open ? 1 : 0);
    }, [open, target]);

    const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (reduce || e.pointerType !== 'mouse') {
            return;
        }
        const box = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - box.left) / box.width - 0.5) * 2);
        py.set(((e.clientY - box.top) / box.height - 0.5) * 2);
    };

    const handlePointerLeave = () => {
        px.set(0);
        py.set(0);
        setOpen(false);
    };

    const handleCardHover = (index: number | null) => {
        setHovered(index);
        if (index !== null && !reduce) {
            setOpen(true);
        }
    };

    const handleCorePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
        pointerType.current = e.pointerType;
    };

    const handleCorePointerEnter = (e: ReactPointerEvent<HTMLButtonElement>) => {
        if (e.pointerType === 'mouse' && !reduce) {
            setOpen(true);
        }
    };

    const handleCoreClick = (e: MouseEvent<HTMLButtonElement>) => {
        if (e.detail === 0 || pointerType.current !== 'mouse') {
            setOpen((v) => !v);
        }
    };

    const handleCoreBlur = () => {
        setOpen(false);
    };

    return (
        <>
            <div
                ref={visualRef}
                data-splash-reveal
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="core-enter @container relative -my-[6%] -ml-[12.5%] aspect-square w-[125%] max-w-none md:mx-auto md:my-0 md:w-full md:max-w-[780px] lg:mx-0 lg:w-[104%] lg:max-w-none"
            >
                <div className="absolute inset-0">
                    <div aria-hidden className="core-halo pointer-events-none absolute inset-[6%]" />

                    <div className="core-fade-edge absolute inset-0">
                        <ParallaxLayer x={x} y={y} reach={-MOTION.backdropParallax}>
                            <DepthBackdrop className="absolute inset-0 size-full overflow-visible" />
                            <TechnicalBackdrop className="absolute inset-0 size-full overflow-visible" />
                        </ParallaxLayer>
                    </div>

                    <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
                        <m.div style={{ opacity: orbitOpacity }} className="absolute inset-0">
                            <OrbitalSystem className="absolute inset-0 size-full overflow-visible" />
                            <Particles
                                half="back"
                                animate={!reduce}
                                paused={beadsPaused}
                                className="absolute inset-0 size-full overflow-visible"
                            />
                        </m.div>
                    </ParallaxLayer>

                    <m.div style={{ opacity: shadowOpacity }} className="absolute inset-0">
                        <CoreShadow className="pointer-events-none absolute inset-0 size-full overflow-visible" />
                    </m.div>

                    <Tilted rotateX={rotateX} rotateY={rotateY}>
                        <m.div style={{ opacity: restOpacity }} className="absolute inset-0">
                            <CoreObject className="absolute inset-0 size-full overflow-visible" />
                        </m.div>
                        <m.div style={{ opacity: explodedOpacity }} className="absolute inset-0">
                            <ExplodedCore
                                progress={progress}
                                className="absolute inset-0 size-full overflow-visible"
                            />
                        </m.div>
                        <StageConnectors
                            progress={progress}
                            active={open && !reduce}
                            hovered={hovered}
                        />
                    </Tilted>

                    <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
                        <m.div style={{ opacity: orbitOpacity }} className="absolute inset-0">
                            <Particles
                                half="front"
                                animate={!reduce}
                                paused={beadsPaused}
                                className="absolute inset-0 size-full overflow-visible"
                            />
                        </m.div>
                    </ParallaxLayer>

                    <Tilted rotateX={rotateX} rotateY={rotateY}>
                        <StageCards
                            progress={progress}
                            open={open}
                            hovered={hovered}
                            onHover={handleCardHover}
                        />
                    </Tilted>
                </div>

                <m.p
                    aria-hidden
                    style={{ opacity: hintOpacity }}
                    className="pointer-events-none absolute top-[84%] left-1/2 m-0 flex -translate-x-1/2 items-center gap-1.5 text-[12.5px] whitespace-nowrap text-[color:var(--hero-grey)]"
                >
                    <MousePointer2
                        className="size-3.5 text-[color:var(--hero-accent)]"
                        strokeWidth={1.8}
                    />
                    <span className="[@media(hover:none)]:hidden">{COPY.hintDesktop}</span>
                    <span className="hidden [@media(hover:none)]:inline">{COPY.hintTouch}</span>
                </m.p>

                <button
                    type="button"
                    aria-expanded={open}
                    aria-label={`Lihat arsitektur 5 tahapan kerja ${brandName}`}
                    onPointerDown={handleCorePointerDown}
                    onPointerEnter={handleCorePointerEnter}
                    onClick={handleCoreClick}
                    onBlur={handleCoreBlur}
                    className="absolute top-[30%] left-[22%] h-[44%] w-[56%] cursor-default rounded-[3rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--hero-accent)]"
                />
            </div>

            <StageList reduce={reduce} />
        </>
    );
};

export type CoreHeroProps = {
    brandName: string;
    productsUrl: string;
    portfolioUrl: string;
};

export const CoreHero = ({ brandName, productsUrl, portfolioUrl }: CoreHeroProps) => {
    const motionVars = {
        '--core-float': MOTION.floatDistance,
        '--core-float-seconds': `${MOTION.floatSeconds}s`,
    } as CSSProperties;

    return (
        <LazyMotion features={domAnimation}>
            <section
                id="hero-section"
                aria-labelledby="core-hero-title"
                style={motionVars}
                className="core-hero core-bg relative isolate overflow-x-clip border-b border-[color:var(--hero-line)]"
            >
                <HeroFloor />
                <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pt-8 pb-14 sm:px-6 lg:min-h-[inherit] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 lg:px-8 lg:py-10 xl:gap-14">
                    <HeroCopy productsUrl={productsUrl} portfolioUrl={portfolioUrl} />
                    <CoreVisual brandName={brandName} />
                </div>
            </section>
        </LazyMotion>
    );
};

export default CoreHero;
