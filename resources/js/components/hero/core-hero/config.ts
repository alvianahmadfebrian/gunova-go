export const EASE = [0.22, 1, 0.36, 1] as const;

export const ARTBOARD = 1000;

export const COPY = {
    eyebrow: 'Studio Produk & Solusi Digital',
    headline: ['Produk Digital untuk', 'Kebutuhan Bisnis'],
    accentWord: 'Anda.',
    body: 'GUNOVA DIGITAL mengembangkan aplikasi berbasis web, sistem informasi, dashboard administrasi, dan berbagai solusi perangkat lunak yang membantu operasional bisnis berjalan lebih praktis, efisien, dan terorganisir.',
    primaryCta: 'Jelajahi Produk',
    secondaryCta: 'Lihat Portofolio',
    hintDesktop: 'Arahkan kursor untuk melihat cara kerjanya',
    hintTouch: 'Ketuk untuk melihat cara kerjanya',
    coreAriaLabel: 'Arsitektur core GUNOVA DIGITAL: arahkan kursor atau ketuk untuk melihat 5 tahapan kerja',
} as const;

export const HIGHLIGHTS = [
    {
        title: 'Siap Pakai',
        subtitle: 'Aplikasi & sistem web',
        icon: 'rocket',
    },
    {
        title: 'Source Code',
        subtitle: 'Terstruktur & modular',
        icon: 'code',
    },
    {
        title: 'Dokumentasi',
        subtitle: 'Panduan Bahasa Indonesia',
        icon: 'book',
    },
] as const;

export const MOTION = {
    floatDistance: 10,
    floatSeconds: 6.5,
    tiltDegrees: 3.5,
    ringParallax: 12,
    backdropParallax: 5,
    orbitSeconds: [70, 95] as const,
    orbitOpenOpacity: 0.15,
} as const;

export type StageConfig = {
    title: string;
    items: readonly string[];
    side: 'left' | 'right';
    main?: boolean;
    mainTag?: string;
    stageIcon?: 'workflow' | 'layers' | 'shield' | 'chart';
    cardIcons: readonly ('database' | 'server' | 'code' | 'chart')[];
};

/**
 * 5 stages from bottom plate (01) to top plate (05).
 */
export const STAGES: readonly StageConfig[] = [
    {
        title: 'Kebutuhan Bisnis',
        items: ['Analisis', 'Alur Kerja', 'Prioritas'],
        side: 'right',
        stageIcon: 'workflow',
        cardIcons: ['database', 'server'],
    },
    {
        title: 'Desain Sistem',
        items: ['Antarmuka', 'Database', 'Arsitektur'],
        side: 'left',
        stageIcon: 'layers',
        cardIcons: ['database', 'code'],
    },
    {
        title: 'Pengembangan',
        items: ['Backend', 'Frontend', 'Integrasi'],
        side: 'right',
        main: true,
        mainTag: 'Tahap utama',
        cardIcons: ['server', 'code', 'database'],
    },
    {
        title: 'Pengujian & Rilis',
        items: ['QA', 'Deploy', 'Optimasi'],
        side: 'left',
        stageIcon: 'shield',
        cardIcons: ['server', 'chart'],
    },
    {
        title: 'Hasil Operasional',
        items: ['Laporan', 'Efisiensi', 'Pertumbuhan'],
        side: 'right',
        stageIcon: 'chart',
        cardIcons: ['chart', 'database'],
    },
];

export const isMainStage = (stage: StageConfig): boolean => Boolean(stage.main);

export const EXPLODE = {
    spring: { stiffness: 105, damping: 25, mass: 1 },
    gap: 94,
    mainLift: 12,
    topPlateY: 230,
    stagger: 0.05,
    scales: [0.63, 0.62, 0.7, 1.07, 1.06] as const,
};

export const STAGE_CARDS = {
    left: { edge: -2, width: 31 },
    right: { edge: 0, width: 29 },
    restInset: 10,
    outward: 2,
    beadSeconds: 1.6,
} as const;
