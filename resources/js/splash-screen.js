import gsap from 'gsap';
import { SPLASH_CONFIG } from './splash-config.js';

/**
 * Orchestrates the 6-phase GUNOVA DIGITAL geometric splash screen & diagonal entrance reveal.
 */
export class GunovaSplashScreen {
    constructor(rootEl, userConfig = {}) {
        this.root = rootEl;
        this.config = this.mergeConfig(SPLASH_CONFIG, userConfig);
        this.timeline = null;
        this.failSafeTimer = null;
        this.isCleanedUp = false;
    }

    mergeConfig(base, overrides) {
        return {
            ...base,
            ...overrides,
            durations: { ...base.durations, ...(overrides.durations || {}) },
            staggers: { ...base.staggers, ...(overrides.staggers || {}) },
            motion: {
                ...base.motion,
                ...(overrides.motion || {}),
                easings: {
                    ...base.motion.easings,
                    ...(overrides.motion?.easings || {}),
                },
            },
        };
    }

    start() {
        const htmlEl = document.documentElement;
        const isActive = htmlEl.classList.contains('gunova-splash-active');

        if (!isActive || !this.root) {
            this.cleanupImmediately();
            return;
        }

        // Fail-safe guarantee: never trap visitor on splash screen
        this.failSafeTimer = window.setTimeout(() => {
            this.cleanupImmediately();
        }, this.config.failSafeTimeoutMs);

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
            this.runReducedMotionExit();
            return;
        }

        try {
            this.runFullSequence();
        } catch (err) {
            console.warn('[GUNOVA Splash] Sequence fallback triggered:', err);
            this.cleanupImmediately();
        }
    }

    runReducedMotionExit() {
        const stage = this.root.querySelector('.gunova-splash-stage');
        const unified = this.root.querySelector('.gunova-slice-unified');

        if (unified) {
            unified.style.opacity = '1';
        }

        this.timeline = gsap.timeline({
            onComplete: () => this.cleanupImmediately(),
        });

        this.timeline
            .to(stage, { opacity: 1, duration: 0.25 })
            .to(this.root, { opacity: 0, duration: 0.28, ease: 'power2.out' }, '+=0.15');
    }

    runFullSequence() {
        const stage = this.root.querySelector('.gunova-splash-stage');
        const gNavy = this.root.querySelector('.gunova-slice-g-navy');
        const gBlue = this.root.querySelector('.gunova-slice-g-blue');
        const divider = this.root.querySelector('.gunova-slice-divider');
        const wordGunova = this.root.querySelector('.gunova-slice-gunova');
        const wordDigital = this.root.querySelector('.gunova-slice-digital');
        const unified = this.root.querySelector('.gunova-slice-unified');
        const sweepBeam = this.root.querySelector('.gunova-splash-sweep-beam');
        const progressBar = this.root.querySelector('.gunova-splash-progress-bar');
        const progressTrack = this.root.querySelector('.gunova-splash-progress-track');
        const revealTargets = Array.from(document.querySelectorAll('[data-splash-reveal]'));

        if (!stage || !gNavy || !gBlue || !divider || !wordGunova || !wordDigital || !unified) {
            this.cleanupImmediately();
            return;
        }

        const isMobile = window.innerWidth < 768;
        const { durations, staggers, motion } = this.config;
        const moveScale = isMobile ? 0.72 : 1;

        // Phase 1 — Prepare initial off-seam & masked states cleanly
        gsap.set(gNavy, {
            x: motion.navyFrom.x * moveScale,
            y: motion.navyFrom.y * moveScale,
            opacity: 0,
        });
        gsap.set(gBlue, {
            x: motion.blueFrom.x * moveScale,
            y: motion.blueFrom.y * moveScale,
            opacity: 0,
        });
        gsap.set(divider, { scaleY: 0, opacity: 0 });
        gsap.set(wordGunova, {
            clipPath: 'inset(0% 70% 39.5% 30%)',
            x: motion.gunovaOffsetX,
            opacity: 0,
        });
        gsap.set(wordDigital, {
            clipPath: 'inset(61.5% 70% 0% 30%)',
            y: motion.digitalOffsetY,
            opacity: 0,
        });
        gsap.set(unified, { opacity: 0 });

        if (sweepBeam) {
            gsap.set(sweepBeam, {
                xPercent: -170,
                opacity: isMobile ? motion.lightSweepOpacity * 0.65 : motion.lightSweepOpacity,
            });
        }

        const tl = gsap.timeline({
            onComplete: () => {
                this.markSessionSeen();
                this.cleanupImmediately();
            },
        });
        this.timeline = tl;

        // Intro progress bar tracks Phases 1–4 smoothly (not a fake loader)
        const introTotalDuration =
            durations.initialHold +
            durations.logoAssembly +
            durations.dividerReveal +
            durations.wordmarkReveal +
            durations.lightSweep;

        if (progressBar && this.config.showProgressIndicator) {
            tl.to(
                progressBar,
                {
                    scaleX: 1,
                    duration: introTotalDuration,
                    ease: 'power2.inOut',
                },
                0
            );
        }

        // Phase 2 — Geometric Logo Assembly (0.14s -> ~0.70s)
        const assemblyStart = durations.initialHold;
        tl.to(
            gNavy,
            {
                x: 0,
                y: 0,
                opacity: 1,
                duration: durations.logoAssembly,
                ease: motion.easings.assembly,
            },
            assemblyStart
        ).to(
            gBlue,
            {
                x: 0,
                y: 0,
                opacity: 1,
                duration: durations.logoAssembly,
                ease: motion.easings.assembly,
            },
            assemblyStart + staggers.logoPieces
        );

        // Phase 3 — Brand Typography Reveal (~0.66s -> ~1.25s)
        const typoStart = assemblyStart + durations.logoAssembly * 0.82;
        tl.to(
            divider,
            {
                scaleY: 1,
                opacity: 1,
                duration: durations.dividerReveal,
                ease: motion.easings.typography,
            },
            typoStart
        )
            .to(
                wordGunova,
                {
                    clipPath: 'inset(0% 0% 39.5% 30%)',
                    x: 0,
                    opacity: 1,
                    duration: durations.wordmarkReveal,
                    ease: motion.easings.typography,
                },
                typoStart + 0.08
            )
            .to(
                wordDigital,
                {
                    clipPath: 'inset(61.5% 0% 0% 30%)',
                    y: 0,
                    opacity: 1,
                    duration: durations.subtitleReveal,
                    ease: motion.easings.typography,
                },
                typoStart + 0.08 + staggers.typography
            );

        // Lock in single crisp unclipped official PNG layer before light sweep
        const lockTime = typoStart + 0.08 + staggers.typography + durations.subtitleReveal;
        tl.to(unified, { opacity: 1, duration: 0.08 }, lockTime)
            .set([gNavy, gBlue, divider, wordGunova, wordDigital], { opacity: 0 }, lockTime + 0.08);

        // Phase 4 — Subtle Diagonal Light Sweep (~1.28s -> ~1.78s)
        if (sweepBeam) {
            tl.to(
                sweepBeam,
                {
                    xPercent: 420,
                    duration: durations.lightSweep,
                    ease: motion.easings.sweep,
                },
                lockTime + 0.04
            );
        }

        // Phase 5 — Geometric Diagonal Page Transition (~1.94s -> ~2.48s)
        const exitStart = lockTime + 0.04 + (sweepBeam ? durations.lightSweep : 0.15) + durations.postSweepHold;

        tl.to(
            stage,
            {
                scale: 0.965,
                opacity: 0,
                duration: durations.logoExit,
                ease: 'power2.in',
            },
            exitStart
        );

        if (progressTrack) {
            tl.to(progressTrack, { opacity: 0, duration: 0.18, ease: 'power2.in' }, exitStart);
        }

        tl.to(
            this.root,
            {
                clipPath: 'polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)',
                duration: durations.pageTransition,
                ease: motion.easings.transition,
            },
            exitStart + 0.06
        );

        // Phase 6 — Smooth Staggered Homepage Content Reveal (~2.25s -> ~2.65s)
        if (revealTargets.length > 0) {
            const revealStart = exitStart + durations.pageTransition * 0.56;
            tl.fromTo(
                revealTargets,
                {
                    opacity: 0,
                    y: motion.contentOffsetY,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: durations.contentReveal,
                    stagger: staggers.contentItems,
                    ease: motion.easings.content,
                    clearProps: 'transform,opacity',
                },
                revealStart
            );
        }
    }

    markSessionSeen() {
        try {
            window.sessionStorage.setItem(this.config.sessionKey, '1');
        } catch {
            // Ignore storage restrictions
        }
    }

    cleanupImmediately() {
        if (this.isCleanedUp) {
            return;
        }
        this.isCleanedUp = true;

        if (this.failSafeTimer !== null) {
            clearTimeout(this.failSafeTimer);
            this.failSafeTimer = null;
        }

        if (this.timeline) {
            this.timeline.kill();
            this.timeline = null;
        }

        this.markSessionSeen();
        document.documentElement.classList.remove('gunova-splash-active');

        document.querySelectorAll('[data-splash-reveal]').forEach((el) => {
            el.style.opacity = '';
            el.style.transform = '';
        });

        if (this.root && this.root.parentNode) {
            this.root.parentNode.removeChild(this.root);
        }
    }
}

export function initGunovaSplashScreen() {
    const root = document.getElementById('gunova-splash-screen');
    const serverConfig = window.__gunovaSplashConfig || {};

    const splash = new GunovaSplashScreen(root, serverConfig);

    // Developer utility to replay or reset splash state during development
    window.__gunovaSplash = {
        replay: () => {
            try {
                window.sessionStorage.removeItem(SPLASH_CONFIG.sessionKey);
            } catch {
                // Ignore
            }
            window.location.reload();
        },
        clearSession: () => {
            try {
                window.sessionStorage.removeItem(SPLASH_CONFIG.sessionKey);
            } catch {
                // Ignore
            }
        },
        skip: () => splash.cleanupImmediately(),
    };

    splash.start();
    return splash;
}
