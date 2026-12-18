import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type MouseEventHandler,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
} from 'react';
import {
    type AnimationPlaybackControls,
    LazyMotion,
    animate,
    domAnimation,
    m,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from 'motion/react';
import { cn } from '@/lib/utils';

export type MagneticButtonVariant = 'primary' | 'secondary';

export type MagneticDisplacement = {
    x: number;
    y: number;
};

/**
 * Default physics & motion parameters for GUNOVA hero magnetic buttons.
 * All timings and displacement thresholds can be adjusted in one place.
 */
export const MAGNETIC_BUTTON_CONFIG = {
    strength: 0.3,
    maxDisplacement: { x: 20, y: 12 } as MagneticDisplacement,
    innerMovement: 0.22,
    pressScale: 0.97,
    hoverDurationMs: 240,
    returnDurationMs: 520,
    followSpring: {
        stiffness: 240,
        damping: 25,
        mass: 0.3,
    },
    returnSpring: {
        stiffness: 120,
        damping: 14.5,
        mass: 0.65,
    },
} as const;

export type MagneticButtonProps = {
    label: string;
    variant?: MagneticButtonVariant;
    icon?: ReactNode;
    iconPosition?: 'left' | 'right';
    href?: string;
    onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
    type?: 'button' | 'submit' | 'reset';
    ariaLabel?: string;
    magneticStrength?: number;
    maxDisplacement?: MagneticDisplacement;
    innerMovement?: number;
    returnDuration?: number;
    pressScale?: number;
    magneticEnabled?: boolean;
    className?: string;
    innerClassName?: string;
    iconClassName?: string;
};

const saturate = (value: number, max: number): number => {
    if (max <= 0) {
        return 0;
    }

    return max * Math.tanh(value / max);
};

export const MagneticButton = ({
    label,
    variant = 'primary',
    icon,
    iconPosition = 'right',
    href,
    onClick,
    type = 'button',
    ariaLabel,
    magneticStrength = MAGNETIC_BUTTON_CONFIG.strength,
    maxDisplacement = MAGNETIC_BUTTON_CONFIG.maxDisplacement,
    innerMovement = MAGNETIC_BUTTON_CONFIG.innerMovement,
    returnDuration = MAGNETIC_BUTTON_CONFIG.returnDurationMs,
    pressScale = MAGNETIC_BUTTON_CONFIG.pressScale,
    magneticEnabled = true,
    className,
    innerClassName,
    iconClassName,
}: MagneticButtonProps) => {
    const fieldRef = useRef<HTMLDivElement>(null);
    const controlRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
    const rectRef = useRef<DOMRect | null>(null);
    const hoveringRef = useRef(false);
    const animRef = useRef<{ x: AnimationPlaybackControls; y: AnimationPlaybackControls } | null>(
        null
    );
    const [finePointer, setFinePointer] = useState(true);

    const reduce = useReducedMotion() ?? false;
    const isMagneticActive = magneticEnabled && !reduce && finePointer;

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const innerX = useTransform(x, (v) => v * innerMovement);
    const innerY = useTransform(y, (v) => v * innerMovement);

    const setWillChange = useCallback((active: boolean) => {
        if (controlRef.current) {
            controlRef.current.style.willChange = active ? 'transform' : 'auto';
        }
    }, []);

    useEffect(() => {
        const media = window.matchMedia('(hover: hover) and (pointer: fine)');
        const syncPointerCapability = () => setFinePointer(media.matches);
        syncPointerCapability();

        media.addEventListener('change', syncPointerCapability);
        return () => media.removeEventListener('change', syncPointerCapability);
    }, []);

    useEffect(() => {
        const invalidateBounds = () => {
            rectRef.current = null;
        };

        window.addEventListener('scroll', invalidateBounds, { passive: true });
        window.addEventListener('resize', invalidateBounds, { passive: true });

        return () => {
            window.removeEventListener('scroll', invalidateBounds);
            window.removeEventListener('resize', invalidateBounds);
        };
    }, []);

    useEffect(() => {
        if (!isMagneticActive) {
            animRef.current?.x.stop();
            animRef.current?.y.stop();
            x.set(0);
            y.set(0);
            setWillChange(false);
        }
    }, [isMagneticActive, setWillChange, x, y]);

    useEffect(() => {
        return () => {
            animRef.current?.x.stop();
            animRef.current?.y.stop();
        };
    }, []);

    const getBounds = useCallback((): DOMRect | null => {
        if (!fieldRef.current) {
            return null;
        }
        if (!rectRef.current) {
            rectRef.current = fieldRef.current.getBoundingClientRect();
        }
        return rectRef.current;
    }, []);

    const handlePointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!isMagneticActive || e.pointerType !== 'mouse') {
            return;
        }
        hoveringRef.current = true;
        rectRef.current = fieldRef.current?.getBoundingClientRect() ?? null;
        setWillChange(true);
    };

    const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!isMagneticActive || e.pointerType !== 'mouse') {
            return;
        }
        hoveringRef.current = true;
        const rect = getBounds();
        if (!rect || rect.width === 0 || rect.height === 0) {
            return;
        }

        const offsetX = e.clientX - (rect.left + rect.width / 2);
        const offsetY = e.clientY - (rect.top + rect.height / 2);

        const targetX = saturate(offsetX * magneticStrength, maxDisplacement.x);
        const targetY = saturate(offsetY * magneticStrength, maxDisplacement.y);

        animRef.current = {
            x: animate(x, targetX, {
                type: 'spring',
                ...MAGNETIC_BUTTON_CONFIG.followSpring,
            }),
            y: animate(y, targetY, {
                type: 'spring',
                ...MAGNETIC_BUTTON_CONFIG.followSpring,
            }),
        };
    };

    const handlePointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
        hoveringRef.current = false;
        if (e.pointerType !== 'mouse' || (!isMagneticActive && x.get() === 0 && y.get() === 0)) {
            return;
        }

        const safeDuration = Math.max(200, returnDuration);
        const scaleFactor = MAGNETIC_BUTTON_CONFIG.returnDurationMs / safeDuration;
        const returnSpring = {
            type: 'spring' as const,
            stiffness: MAGNETIC_BUTTON_CONFIG.returnSpring.stiffness * scaleFactor * scaleFactor,
            damping: MAGNETIC_BUTTON_CONFIG.returnSpring.damping * scaleFactor,
            mass: MAGNETIC_BUTTON_CONFIG.returnSpring.mass,
        };

        const animX = animate(x, 0, returnSpring);
        const animY = animate(y, 0, returnSpring);
        animRef.current = { x: animX, y: animY };

        Promise.all([animX.finished, animY.finished]).then(() => {
            if (!hoveringRef.current && Math.abs(x.get()) < 0.05 && Math.abs(y.get()) < 0.05) {
                setWillChange(false);
            }
        });
    };

    const variantClass =
        variant === 'primary' ? 'core-magnetic-btn-primary' : 'core-magnetic-btn-secondary';

    const sharedClassName = cn(
        'core-magnetic-btn relative z-10 inline-flex h-[52px] items-center justify-center rounded-full px-7 text-[14.5px] font-semibold tracking-[-0.01em] select-none focus-visible:outline-2 focus-visible:outline-offset-3',
        variantClass,
        className
    );

    const iconNode = icon ? (
        <span aria-hidden className={cn('inline-flex shrink-0 items-center', iconClassName)}>
            {icon}
        </span>
    ) : null;

    const innerContent = (
        <m.span
            style={isMagneticActive ? { x: innerX, y: innerY } : undefined}
            className={cn('inline-flex items-center gap-2.5 whitespace-nowrap', innerClassName)}
        >
            {iconPosition === 'left' && iconNode}
            <span>{label}</span>
            {iconPosition === 'right' && iconNode}
        </m.span>
    );

    const tapAnimation = reduce ? undefined : { scale: pressScale };
    const tapTransition = {
        scale: { type: 'spring' as const, stiffness: 420, damping: 28, mass: 0.5 },
    };

    return (
        <LazyMotion features={domAnimation}>
            <div
                ref={fieldRef}
                onPointerEnter={handlePointerEnter}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="core-magnetic-field relative -mx-1.5 -my-3 inline-flex px-1.5 py-3"
            >
                {href ? (
                    <m.a
                        ref={controlRef}
                        href={href}
                        aria-label={ariaLabel}
                        onClick={onClick}
                        style={isMagneticActive ? { x, y } : undefined}
                        whileTap={tapAnimation}
                        transition={tapTransition}
                        className={sharedClassName}
                    >
                        {innerContent}
                    </m.a>
                ) : (
                    <m.button
                        ref={controlRef}
                        type={type}
                        aria-label={ariaLabel}
                        onClick={onClick}
                        style={isMagneticActive ? { x, y } : undefined}
                        whileTap={tapAnimation}
                        transition={tapTransition}
                        className={cn('cursor-pointer', sharedClassName)}
                    >
                        {innerContent}
                    </m.button>
                )}
            </div>
        </LazyMotion>
    );
};
