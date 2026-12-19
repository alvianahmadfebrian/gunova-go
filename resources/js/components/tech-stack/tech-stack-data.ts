export type TechId =
    | 'html5'
    | 'css3'
    | 'javascript'
    | 'typescript'
    | 'react'
    | 'tailwind'
    | 'vite'
    | 'php'
    | 'laravel'
    | 'go'
    | 'inertia'
    | 'flutter'
    | 'mysql'
    | 'sqlite'
    | 'mongodb'
    | 'github';

export type TechStackItem = {
    id: TechId;
    name: string;
    category: 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'Tools';
    role: string;
};

export const TECH_STACK_COPY = {
    eyebrow: 'TEKNOLOGI KAMI',
    headlineLead: 'Teknologi yang mendukung ',
    headlineAccent: 'solusi kami.',
    description:
        'Kami memanfaatkan teknologi modern untuk merancang dan mengembangkan solusi digital yang andal, efisien, dan sesuai dengan kebutuhan bisnis Anda.',
} as const;

export const TECH_STACK_MOTION_CONFIG = {
    rowOneDurationSec: 46,
    rowTwoDurationSec: 50,
} as const;

/**
 * Verified technologies grounded in GUNOVA DIGITAL's codebase, package manifests,
 * database config, and project documentation.
 */
export const TECH_ROW_ONE: readonly TechStackItem[] = [
    { id: 'html5', name: 'HTML5', category: 'Frontend', role: 'Struktur semantik web & aksesibilitas' },
    { id: 'css3', name: 'CSS3', category: 'Frontend', role: 'Styling responsif & animasi GPU' },
    { id: 'javascript', name: 'JavaScript', category: 'Frontend', role: 'Interaktivitas klien & logika UI' },
    { id: 'typescript', name: 'TypeScript', category: 'Frontend', role: 'Pengembangan antarmuka type-safe' },
    { id: 'react', name: 'React', category: 'Frontend', role: 'Komponen antarmuka modular' },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', role: 'Design system & utility styling' },
    { id: 'vite', name: 'Vite', category: 'Frontend', role: 'Bundling aset frontend modern' },
] as const;

export const TECH_ROW_TWO: readonly TechStackItem[] = [
    { id: 'php', name: 'PHP', category: 'Backend', role: 'Runtime server aplikasi bisnis' },
    { id: 'laravel', name: 'Laravel', category: 'Backend', role: 'Framework utama sistem web & API' },
    { id: 'go', name: 'Go', category: 'Backend', role: 'Layanan backend performa tinggi & API' },
    { id: 'inertia', name: 'Inertia.js', category: 'Backend', role: 'Jembatan routing Laravel dan React' },
    { id: 'flutter', name: 'Flutter', category: 'Mobile', role: 'Starter kit & aplikasi mobile lintas platform' },
    { id: 'mysql', name: 'MySQL', category: 'Database', role: 'Basis data relasional operasional' },
    { id: 'sqlite', name: 'SQLite', category: 'Database', role: 'Basis data ringan & portabel' },
    { id: 'mongodb', name: 'MongoDB', category: 'Database', role: 'Basis data NoSQL dokumen yang skalabel' },
    { id: 'github', name: 'GitHub', category: 'Tools', role: 'Version control & repositori tim' },
] as const;
