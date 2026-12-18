export const PORTFOLIO_FILTERS = [
    'Semua',
    'Website Bisnis',
    'Aplikasi & Sistem',
] as const;

export type PortfolioFilterValue = (typeof PORTFOLIO_FILTERS)[number];

/**
 * Centralized Mouse-Tracking 3D Tilt & Micro-Interaction Motion Configuration.
 * Tune perspective, rotation angles, scale, and damped spring return here.
 */
export const PORTFOLIO_MOTION_CONFIG = {
    perspective: 1000,
    maxRotateX: 10,
    maxRotateY: 10,
    maxTranslateX: 5,
    maxTranslateY: 5,
    hoverScale: 1.025,
    returnDurationMs: 520,
    followSpring: {
        stiffness: 250,
        damping: 25,
        mass: 0.32,
    },
    returnSpring: {
        stiffness: 135,
        damping: 17.5,
        mass: 0.52,
    },
} as const;

export const PORTFOLIO_COPY = {
    eyebrow: 'PORTOFOLIO KAMI',
    headlineLead: 'Solusi digital yang telah ',
    headlineAccent: 'kami wujudkan.',
    description:
        'Eksplorasi berbagai proyek website dan aplikasi yang merepresentasikan kemampuan kami dalam merancang dan mengembangkan solusi digital.',
    viewDetailsLabel: 'Lihat Detail',
    visitSiteLabel: 'Kunjungi Website',
    illustrationBadge: 'Ilustrasi Proyek',
    emptyFilterText: 'Belum ada proyek yang sesuai dengan filter kategori ini.',
} as const;
