export type WhyChooseVisualKey =
    | 'business-flow'
    | 'quality-gauge'
    | 'docs-action'
    | 'modular-stack'
    | 'process-flow';

export type WhyChooseCardItem = {
    id: string;
    title: string;
    description: string;
    colSpan: 'md:col-span-2' | 'md:col-span-3';
    visual: WhyChooseVisualKey;
};

export const WHY_CHOOSE_COPY = {
    eyebrow: 'Mengapa Memilih Kami',
    headlineLead: 'Dibangun terstruktur untuk ',
    headlineAccent: 'keandalan sistem nyata.',
    description:
        'Standar pengembangan perangkat lunak yang mengutamakan kejelasan arsitektur, pengujian terukur, dan dukungan jangka panjang bagi bisnis Anda.',
} as const;

export const WHY_CHOOSE_CARDS: readonly WhyChooseCardItem[] = [
    {
        id: 'business-flow',
        title: 'Sesuai Alur Bisnis Nyata',
        description:
            'Setiap modul disusun mengikuti proses kerja tim operasional di lapangan agar langsung relevan saat diterapkan.',
        colSpan: 'md:col-span-2',
        visual: 'business-flow',
    },
    {
        id: 'quality-testing',
        title: 'Teruji Sebelum Rilis',
        description:
            'Alur utama, validasi input, dan konsistensi tampilan diperiksa menyeluruh sebelum sistem diserahkan.',
        colSpan: 'md:col-span-2',
        visual: 'quality-gauge',
    },
    {
        id: 'docs-support',
        title: 'Dokumentasi & Dukungan Resmi',
        description:
            'Disertai panduan instalasi berbahasa Indonesia serta pendampingan teknis melalui kanal resmi.',
        colSpan: 'md:col-span-2',
        visual: 'docs-action',
    },
    {
        id: 'modular-stack',
        title: 'Arsitektur Skalabel & Responsif',
        description:
            'Dibangun dengan tumpukan teknologi standar tanpa enkripsi kode agar mudah dipelihara, dikembangkan lanjut, dan rapi dari desktop hingga ponsel.',
        colSpan: 'md:col-span-3',
        visual: 'modular-stack',
    },
    {
        id: 'process-flow',
        title: 'Transparansi Proses Kerja Sama',
        description:
            'Tahapan kerja disampaikan terbuka sejak diskusi kebutuhan awal, perancangan sistem, implementasi fitur, hingga serah terima akhir.',
        colSpan: 'md:col-span-3',
        visual: 'process-flow',
    },
] as const;
