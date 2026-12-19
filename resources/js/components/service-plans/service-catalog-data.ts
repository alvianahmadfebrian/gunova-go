export type ServiceCatalogTabId = 'web-sistem' | 'otomasi-ai' | 'erp' | 'aplikasi-mobile';

export type ServiceCatalogIconKey = 'Globe' | 'Workflow' | 'Building2' | 'Smartphone';

export type ServiceCatalogItem = {
    id: string;
    title: string;
    summary: string;
    tag: string;
    categorySlug: string;
};

export type ServiceCatalogGroup = {
    id: ServiceCatalogTabId;
    label: string;
    shortLabel: string;
    badge: string;
    heading: string;
    description: string;
    icon: ServiceCatalogIconKey;
    categorySlug: string;
    items: readonly ServiceCatalogItem[];
};

export const SERVICE_CATALOG_COPY = {
    eyebrow: 'CAKUPAN JASA PENGEMBANGAN',
    headlineLead: 'Apa Saja yang Bisa ',
    headlineAccent: 'Kami Bangun?',
    description:
        'Pilih jenis solusi yang paling dekat dengan kebutuhan operasional Anda. Ruang lingkup fitur dan estimasi pengerjaan disesuaikan setelah diskusi kebutuhan.',
    groupCtaLabel: 'Diskusikan kategori ini',
    itemCtaLabel: 'Konsultasikan',
} as const;

export const SERVICE_CATALOG_GROUPS: readonly ServiceCatalogGroup[] = [
    {
        id: 'web-sistem',
        label: 'Web & Sistem Bisnis',
        shortLabel: 'Web & Sistem',
        badge: 'Aplikasi Web & Platform',
        heading: 'Website, Sistem Operasional & Platform Bisnis',
        description:
            'Solusi berbasis web mulai dari profil perusahaan hingga sistem informasi multi-tenant yang terstruktur untuk operasional harian.',
        icon: 'Globe',
        categorySlug: 'website-web-development',
        items: [
            {
                id: 'company-profile-landing-page',
                title: 'Company Profile & Landing Page',
                summary:
                    'Website profil perusahaan dan landing page profesional yang responsif serta siap konversi.',
                tag: 'Website',
                categorySlug: 'website-web-development',
            },
            {
                id: 'sistem-antrian-ticketing',
                title: 'Sistem Antrian & Ticketing',
                summary:
                    'Pengelolaan nomor antrean, loket layanan, dan tiket antrean secara tertib dan real-time.',
                tag: 'Operasional',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'sistem-pengaduan-helpdesk',
                title: 'Sistem Pengaduan & Helpdesk',
                summary:
                    'Pencatatan laporan, pelacakan status tiket, dan eskalasi penanganan layanan pelanggan atau internal.',
                tag: 'Layanan',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'sistem-booking-reservasi',
                title: 'Sistem Booking & Reservasi',
                summary:
                    'Pemesanan jadwal, ketersediaan slot otomatis, dan manajemen reservasi berbasis web.',
                tag: 'Reservasi',
                categorySlug: 'undangan-digital-event',
            },
            {
                id: 'point-of-sale-pos',
                title: 'Point of Sale (POS)',
                summary:
                    'Sistem kasir modern untuk transaksi cepat, cetak struk, dan rekap penjualan harian.',
                tag: 'Ritel & Kasir',
                categorySlug: 'umkm-perdagangan',
            },
            {
                id: 'sistem-inventaris-stok',
                title: 'Sistem Inventaris & Stok',
                summary:
                    'Pemantauan keluar-masuk barang, stok gudang, dan peringatan persediaan minimum.',
                tag: 'Inventori',
                categorySlug: 'umkm-perdagangan',
            },
            {
                id: 'sistem-pembukuan-sederhana',
                title: 'Sistem Pembukuan Sederhana',
                summary:
                    'Pencatatan pemasukan, pengeluaran, arus kas, dan laporan keuangan usaha yang rapi.',
                tag: 'Keuangan',
                categorySlug: 'umkm-perdagangan',
            },
            {
                id: 'manajemen-proyek-task',
                title: 'Manajemen Proyek & Task',
                summary:
                    'Pengelolaan tugas tim, progres milestone, tenggat waktu, dan kolaborasi kerja terstruktur.',
                tag: 'Produktivitas',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'sistem-absensi-hris',
                title: 'Sistem Absensi & HRIS Sederhana',
                summary:
                    'Rekap kehadiran karyawan, pengajuan cuti/izin, dan pengelolaan data kepegawaian dasar.',
                tag: 'HR & Tim',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'dashboard-analitik',
                title: 'Dashboard Analitik',
                summary:
                    'Visualisasi metrik bisnis, grafik performa, dan laporan terpusat untuk pengambilan keputusan.',
                tag: 'Analitik',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'manajemen-klinik-apotek',
                title: 'Sistem Manajemen Klinik & Apotek',
                summary:
                    'Pendaftaran pasien, antrean praktik, rekam medis, stok obat apotek, hingga billing terpadu.',
                tag: 'Kesehatan',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'sistem-informasi-sekolah-siakad',
                title: 'Sistem Informasi Sekolah (SIAKAD)',
                summary:
                    'Administrasi akademik, data siswa & guru, jadwal pelajaran, nilai, serta pelaporan sekolah.',
                tag: 'Pendidikan',
                categorySlug: 'pendidikan',
            },
            {
                id: 'ecommerce-marketplace',
                title: 'E-Commerce & Marketplace',
                summary:
                    'Toko online lengkap dengan katalog produk, keranjang belanja, checkout, dan manajemen pesanan.',
                tag: 'E-Commerce',
                categorySlug: 'umkm-perdagangan',
            },
            {
                id: 'learning-management-system-lms',
                title: 'Learning Management System (LMS)',
                summary:
                    'Platform kelas online, materi pembelajaran, kuis, progres peserta, dan sertifikasi.',
                tag: 'E-Learning',
                categorySlug: 'pendidikan',
            },
            {
                id: 'saas-multi-tenant',
                title: 'SaaS Multi-Tenant',
                summary:
                    'Aplikasi berbasis langganan dengan isolasi data per tenant dan arsitektur yang siap bertumbuh.',
                tag: 'SaaS',
                categorySlug: 'saas',
            },
            {
                id: 'integrasi-payment-whatsapp',
                title: 'Integrasi Payment Gateway & WhatsApp API',
                summary:
                    'Penyambungan pembayaran daring otomatis serta notifikasi atau komunikasi via WhatsApp API.',
                tag: 'Integrasi',
                categorySlug: 'automation-integration',
            },
            {
                id: 'desain-ui-ux',
                title: 'Desain UI/UX',
                summary:
                    'Perancangan alur pengguna, wireframe, dan desain antarmuka modern yang konsisten dengan karakter brand.',
                tag: 'Desain',
                categorySlug: 'digital-templates-assets',
            },
            {
                id: 'maintenance-support-sistem',
                title: 'Maintenance & Support Sistem',
                summary:
                    'Pemeliharaan berkala, pembaruan keamanan, pemantauan performa, dan dukungan teknis berkelanjutan.',
                tag: 'Dukungan',
                categorySlug: 'website-web-development',
            },
        ],
    },
    {
        id: 'otomasi-ai',
        label: 'Otomatisasi & AI',
        shortLabel: 'Otomasi & AI',
        badge: 'Workflow & Integrasi',
        heading: 'Otomatisasi Alur Kerja, Integrasi Sistem & AI',
        description:
            'Pangkas pekerjaan manual berulang dengan menghubungkan aplikasi bisnis, notifikasi otomatis, n8n, serta alur kerja berbasis LLM.',
        icon: 'Workflow',
        categorySlug: 'automation-integration',
        items: [
            {
                id: 'automasi-notifikasi-wa-email',
                title: 'Automasi Notifikasi WhatsApp & Email',
                summary:
                    'Pengiriman otomatis notifikasi order masuk, pengingat jadwal (reminder), hingga invoice ke pelanggan.',
                tag: 'Automasi',
                categorySlug: 'automation-integration',
            },
            {
                id: 'integrasi-form-sheets-crm-notion',
                title: 'Integrasi Form ke Google Sheets, CRM & Notion',
                summary:
                    'Sinkronisasi otomatis data formulir website ke Google Sheets, CRM, atau workspace Notion.',
                tag: 'Integrasi',
                categorySlug: 'automation-integration',
            },
            {
                id: 'automasi-lead-crm',
                title: 'Automasi Lead Website & Social Media ke CRM',
                summary:
                    'Pengumpulan dan penerusan prospek dari website maupun media sosial langsung ke pipeline CRM.',
                tag: 'CRM & Lead',
                categorySlug: 'automation-integration',
            },
            {
                id: 'integrasi-wa-chatbot-n8n',
                title: 'Integrasi WhatsApp API & Chatbot berbasis n8n',
                summary:
                    'Alur balas otomatis, routing pesan, dan chatbot WhatsApp terstruktur menggunakan n8n.',
                tag: 'n8n & Bot',
                categorySlug: 'automation-integration',
            },
            {
                id: 'automasi-laporan-terjadwal',
                title: 'Automasi Laporan Harian & Mingguan',
                summary:
                    'Pembuatan dan pengiriman ringkasan laporan operasional secara terjadwal tanpa rekap manual.',
                tag: 'Reporting',
                categorySlug: 'automation-integration',
            },
            {
                id: 'integrasi-multi-platform',
                title: 'Integrasi Multi-Platform Bisnis',
                summary:
                    'Penyambungan data lintas platform seperti Shopify, Tokopedia, Accurate, dan layanan bisnis lainnya.',
                tag: 'Multi-Platform',
                categorySlug: 'automation-integration',
            },
            {
                id: 'workflow-ai-llm',
                title: 'Workflow AI (LLM)',
                summary:
                    'Implementasi chatbot cerdas, ringkasan dokumen otomatis, dan klasifikasi data berbasis model AI/LLM.',
                tag: 'AI / LLM',
                categorySlug: 'ai-based-products',
            },
        ],
    },
    {
        id: 'erp',
        label: 'Khusus ERP',
        shortLabel: 'ERP',
        badge: 'Enterprise Resource Planning',
        heading: 'Sistem ERP Terpadu untuk UKM hingga Perusahaan',
        description:
            'Integrasikan keuangan, inventaris, pembelian, penjualan, produksi, HR, hingga CRM dalam satu ekosistem ERP yang rapi.',
        icon: 'Building2',
        categorySlug: 'bisnis-perusahaan',
        items: [
            {
                id: 'erp-ringan-ukm',
                title: 'ERP Ringan untuk UKM',
                summary:
                    'Sistem ERP terpadu khusus UKM mencakup modul keuangan, inventaris, pembelian, dan penjualan.',
                tag: 'ERP UKM',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'erp-multi-modul',
                title: 'ERP Multi-Modul Terintegrasi',
                summary:
                    'Solusi ERP skala perusahaan yang menyatukan modul keuangan, inventaris, produksi, HR, dan CRM.',
                tag: 'Enterprise',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'kustomisasi-modul-erp',
                title: 'Kustomisasi Modul Tambahan ERP',
                summary:
                    'Pengembangan dan penyesuaian modul tambahan khusus mengikuti aturan operasional perusahaan Anda.',
                tag: 'Kustomisasi',
                categorySlug: 'bisnis-perusahaan',
            },
            {
                id: 'maintenance-support-erp',
                title: 'Maintenance & Support ERP',
                summary:
                    'Pemeliharaan sistem ERP, optimasi database, perbaikan bug, dan pendampingan teknis rutin.',
                tag: 'Dukungan ERP',
                categorySlug: 'bisnis-perusahaan',
            },
        ],
    },
    {
        id: 'aplikasi-mobile',
        label: 'Aplikasi Mobile',
        shortLabel: 'Mobile',
        badge: 'Android & iOS',
        heading: 'Aplikasi Mobile (HP) untuk Pelanggan & Operasional',
        description:
            'Dari aplikasi profil, POS kasir mobile, booking, e-commerce, IoT, hingga publikasi ke Play Store & App Store dan pemeliharaannya.',
        icon: 'Smartphone',
        categorySlug: 'mobile-application',
        items: [
            {
                id: 'mobile-company-profile-katalog',
                title: 'Aplikasi Company Profile & Katalog Produk',
                summary:
                    'Aplikasi Android/iOS untuk menampilkan profil perusahaan serta katalog produk interaktif.',
                tag: 'Android / iOS',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-pos-kasir',
                title: 'Aplikasi POS / Kasir Mobile',
                summary:
                    'Aplikasi kasir portabel untuk transaksi cepat, manajemen produk, dan rekap penjualan dari perangkat mobile.',
                tag: 'POS Mobile',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-booking-reservasi',
                title: 'Aplikasi Booking & Reservasi',
                summary:
                    'Pemesanan layanan, pemilihan jadwal, dan notifikasi konfirmasi langsung dari ponsel pelanggan.',
                tag: 'Reservasi',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-ecommerce',
                title: 'Aplikasi E-Commerce Mobile',
                summary:
                    'Pengalaman belanja mobile lengkap dengan katalog, keranjang, checkout, dan integrasi payment gateway.',
                tag: 'E-Commerce',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-marketplace-multi-vendor',
                title: 'Aplikasi Marketplace Multi-Vendor',
                summary:
                    'Platform transaksi multi-penjual berbasis mobile dengan pengelolaan toko, pesanan, dan pembayaran terpadu.',
                tag: 'Multi-Vendor',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-lms-belajar-online',
                title: 'Aplikasi LMS / Belajar Online',
                summary:
                    'Aplikasi pembelajaran mobile untuk akses materi kursus, kuis interaktif, dan pemantauan progres belajar.',
                tag: 'E-Learning',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-absensi-hris',
                title: 'Aplikasi Absensi & HRIS Mobile',
                summary:
                    'Presensi karyawan berbasis GPS, swafoto verifikasi, dan notifikasi aktivitas kehadiran secara langsung.',
                tag: 'GPS & HRIS',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-delivery-ojek-kurir',
                title: 'Aplikasi Delivery / Ojek / Kurir',
                summary:
                    'Aplikasi pengiriman dan pengantaran dengan pelacakan pesanan, manajemen kurir, serta pembaruan status.',
                tag: 'Logistik',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-pengaduan-ticketing',
                title: 'Aplikasi Sistem Pengaduan & Ticketing',
                summary:
                    'Pelaporan kendala, lampiran bukti, dan pelacakan penyelesaian tiket langsung dari aplikasi HP.',
                tag: 'Helpdesk',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-chat-komunitas',
                title: 'Aplikasi Chat & Komunitas Sederhana',
                summary:
                    'Ruang percakapan, grup diskusi, dan interaksi anggota komunitas dalam aplikasi mobile.',
                tag: 'Komunitas',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-monitoring-iot',
                title: 'Aplikasi Monitoring & IoT',
                summary:
                    'Pemantauan sensor/perangkat terhubung secara real-time lengkap dengan dashboard kontrol mobile.',
                tag: 'IoT',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-wrapper-pwa-webview',
                title: 'Aplikasi Wrapper Web (PWA / WebView)',
                summary:
                    'Pengemasan website atau web app yang sudah ada menjadi aplikasi Android/iOS berbasis PWA atau WebView.',
                tag: 'PWA / WebView',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-publikasi-store',
                title: 'Publikasi ke Play Store & App Store',
                summary:
                    'Pendampingan setup akun developer, persiapan aset rilis, hingga proses review dan publikasi aplikasi.',
                tag: 'Publikasi',
                categorySlug: 'mobile-application',
            },
            {
                id: 'mobile-maintenance',
                title: 'Maintenance Aplikasi Mobile',
                summary:
                    'Pemeliharaan rutin, pembaruan kompatibilitas OS Android/iOS, perbaikan bug, dan optimasi performa.',
                tag: 'Dukungan',
                categorySlug: 'mobile-application',
            },
        ],
    },
] as const;
