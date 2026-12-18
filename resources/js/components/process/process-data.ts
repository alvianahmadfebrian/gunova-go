export type ProcessVisualKey =
    | 'discovery'
    | 'planning'
    | 'ui-architecture'
    | 'engineering'
    | 'qa-refinement'
    | 'deployment-support';

export type ProcessStepItem = {
    step: string;
    phase: string;
    title: string;
    description: string;
    visual: ProcessVisualKey;
};

export const PROCESS_COPY = {
    eyebrow: 'Proses Pengembangan',
    headlineLead: 'Alur kerja sama yang jelas dari ',
    headlineAccent: 'diskusi hingga serah terima.',
    description:
        'Setiap proyek dijalankan secara bertahap dan terukur agar kebutuhan bisnis Anda terwujud dengan rapi.',
} as const;

export const PROCESS_STEPS: readonly ProcessStepItem[] = [
    {
        step: '01',
        phase: 'Langkah 01',
        title: 'Konsultasi & Identifikasi Kebutuhan',
        description:
            'Memahami tujuan bisnis, kendala operasional yang ingin diselesaikan, serta peran pengguna yang akan menjalankan sistem sehari-hari.',
        visual: 'discovery',
    },
    {
        step: '02',
        phase: 'Langkah 02',
        title: 'Analisis Bisnis & Perencanaan Proyek',
        description:
            'Menyusun ruang lingkup fitur prioritas, alur kerja sistem, pembagian milestone, dan jadwal pengerjaan yang disepakati bersama.',
        visual: 'planning',
    },
    {
        step: '03',
        phase: 'Langkah 03',
        title: 'Perancangan UI/UX & Arsitektur Sistem',
        description:
            'Merancang tata letak antarmuka yang bersih, struktur basis data, serta rancangan integrasi antarmodul sebelum masuk ke tahap kode.',
        visual: 'ui-architecture',
    },
    {
        step: '04',
        phase: 'Langkah 04',
        title: 'Pengembangan Perangkat Lunak',
        description:
            'Membangun backend, antarmuka frontend, dan logika bisnis secara bertahap dengan struktur kode sumber yang rapi dan mudah dipelihara.',
        visual: 'engineering',
    },
    {
        step: '05',
        phase: 'Langkah 05',
        title: 'Pengujian & Penyempurnaan',
        description:
            'Menguji alur fungsi utama, validasi input, hak akses pengguna, serta kenyamanan tampilan lintas desktop, tablet, dan mobile.',
        visual: 'qa-refinement',
    },
    {
        step: '06',
        phase: 'Langkah 06',
        title: 'Deployment, Dokumentasi & Dukungan',
        description:
            'Menerapkan sistem ke lingkungan produksi disertai panduan penggunaan berbahasa Indonesia dan dukungan teknis sesuai kesepakatan.',
        visual: 'deployment-support',
    },
] as const;
