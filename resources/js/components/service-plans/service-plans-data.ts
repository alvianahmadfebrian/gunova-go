export type ServicePlanAction = {
    label: string;
    hrefKey: 'categories' | 'portfolio' | 'contactProduct' | 'contactCustom';
};

export type ServicePlanOption = {
    id: 'ready-to-use' | 'custom-development';
    indexLabel: string;
    name: string;
    offeringTag: string;
    summary: string;
    idealFor: string;
    scopeHeading: string;
    deliverables: string[];
    primaryAction: ServicePlanAction;
    secondaryAction: ServicePlanAction;
};

export const SERVICE_PLANS_COPY = {
    eyebrow: 'Pilihan Layanan',
    headlineLead: 'Dua Pendekatan Solusi,',
    headlineAccent: 'Satu Standar Kualitas.',
    description:
        'Pilih jalur implementasi yang paling sesuai dengan kesiapan tim, kecepatan rilis yang diharapkan, serta tingkat kekhususan alur kerja bisnis Anda.',
} as const;

export const SERVICE_PLAN_OPTIONS: readonly ServicePlanOption[] = [
    {
        id: 'ready-to-use',
        indexLabel: '01 · Ready-to-Use',
        name: 'Ready-to-Use Solution',
        offeringTag: 'Sesuai Produk & Penyesuaian',
        summary:
            'Produk dan sistem digital siap pakai yang telah teruji strukturnya untuk mempercepat implementasi operasional usaha tanpa memulai perancangan dari nol.',
        idealFor: 'Tepat untuk kebutuhan bisnis terstandar yang mengutamakan implementasi praktis dan terukur.',
        scopeHeading: 'Cakupan Layanan',
        deliverables: [
            'Pilihan sistem & produk digital siap pakai yang tersedia di katalog',
            'Instalasi, konfigurasi awal, dan penyiapan lingkungan sistem',
            'Penyesuaian identitas visual serta alur kerja minor sesuai kesepakatan',
            'Dokumentasi penggunaan dan panduan pengelolaan operasional',
            'Penyerahan source code atau hak akses lisensi sesuai perjanjian',
            'Dukungan teknis instalasi dan pendampingan pasca-implementasi',
        ],
        primaryAction: {
            label: 'Jelajahi Solusi',
            hrefKey: 'categories',
        },
        secondaryAction: {
            label: 'Konsultasi Solusi',
            hrefKey: 'contactProduct',
        },
    },
    {
        id: 'custom-development',
        indexLabel: '02 · Custom Build',
        name: 'Custom Development',
        offeringTag: 'Berdasarkan Ruang Lingkup',
        summary:
            'Pengembangan perangkat lunak yang dibangun khusus dari awal mengikuti alur kerja unik, aturan operasional, serta target integrasi perusahaan Anda.',
        idealFor: 'Tepat untuk sistem eksklusif, aturan bisnis spesifik, atau integrasi lintas divisi.',
        scopeHeading: 'Cakupan Pengembangan',
        deliverables: [
            'Analisis kebutuhan bisnis, pemetaan proses, dan perencanaan arsitektur',
            'Perancangan desain antarmuka (UI/UX) khusus sesuai karakter brand',
            'Pengembangan fitur dan modul logika bisnis secara terstruktur',
            'Integrasi API, layanan pihak ketiga, atau sistem internal yang ada',
            'Pengujian kualitas (QA), optimasi performa, hingga deployment produksi',
            'Dokumentasi teknis, serah terima penuh, dan dukungan berkelanjutan',
        ],
        primaryAction: {
            label: 'Konsultasi Proyek',
            hrefKey: 'contactCustom',
        },
        secondaryAction: {
            label: 'Lihat Portofolio',
            hrefKey: 'portfolio',
        },
    },
] as const;
