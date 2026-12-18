/**
 * Centralized configuration for the GUNOVA DIGITAL Splash Screen & Entrance Transition.
 * Adjust timings, staggers, easings, motion offsets, and session frequency here.
 */
export const SPLASH_CONFIG = {
    enabled: true,
    oncePerSession: true,
    sessionKey: 'gunova_splash_seen',
    replayQueryParam: 'replay_splash',
    showProgressIndicator: true,
    failSafeTimeoutMs: 5200,

    durations: {
        initialHold: 0.18,
        logoAssembly: 0.62,
        dividerReveal: 0.30,
        wordmarkReveal: 0.48,
        subtitleReveal: 0.38,
        lightSweep: 0.64,
        postSweepHold: 0.24,
        logoExit: 0.28,
        pageTransition: 0.68,
        contentReveal: 0.42,
    },

    staggers: {
        logoPieces: 0.10,
        typography: 0.15,
        contentItems: 0.06,
    },

    motion: {
        navyFrom: { x: -34, y: -24 },
        blueFrom: { x: 34, y: 24 },
        gunovaOffsetX: -12,
        digitalOffsetY: 8,
        lightSweepOpacity: 0.82,
        contentOffsetY: 12,
        easings: {
            assembly: 'power3.out',
            typography: 'power3.out',
            sweep: 'power2.inOut',
            transition: 'power4.inOut',
            content: 'power2.out',
        },
    },
};
