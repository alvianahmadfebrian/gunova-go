package config

type BrandInfo struct {
	Name        string `json:"name"`
	ShortName   string `json:"short_name"`
	Tagline     string `json:"tagline"`
	Description string `json:"description"`
	Logo        string `json:"logo"`
	Mark        string `json:"mark"`
	Year        string `json:"year"`
}

type ContactInfo struct {
	Email           string `json:"email"`
	SupportEmail    string `json:"support_email"`
	WhatsappNumber  string `json:"whatsapp_number"`
	WhatsappDisplay string `json:"whatsapp_display"`
	Location        string `json:"location"`
	Hours           string `json:"hours"`
	ResponseSLA     string `json:"response_sla"`
}

type SocialLink struct {
	Name   string `json:"name"`
	Handle string `json:"handle"`
	URL    string `json:"url"`
}

type LicenseInfo struct {
	Label    string   `json:"label"`
	Code     string   `json:"code"`
	Summary  string   `json:"summary"`
	Includes []string `json:"includes"`
}

type SplashConfig struct {
	Enabled        bool   `json:"enabled"`
	OncePerSession bool   `json:"once_per_session"`
	SessionKey     string `json:"session_key"`
}

type BrandConfig struct {
	Brand    BrandInfo              `json:"brand"`
	Contact  ContactInfo            `json:"contact"`
	Social   []SocialLink           `json:"social"`
	Licenses map[string]LicenseInfo `json:"licenses"`
	Splash   SplashConfig           `json:"splash"`
}

type CategoryItem struct {
	Slug    string `json:"slug"`
	Number  string `json:"number"`
	Name    string `json:"name"`
	Summary string `json:"summary"`
	Icon    string `json:"icon"`
	URL     string `json:"url,omitempty"`
}

type PortfolioProject struct {
	Slug               string   `json:"slug"`
	Title              string   `json:"title"`
	Category           string   `json:"category"`
	CategorySlug       string   `json:"category_slug"`
	Type               string   `json:"type"`
	Status             string   `json:"status"`
	ShortDescription   string   `json:"short_description"`
	Objective          string   `json:"objective"`
	ConfirmedFeatures  []string `json:"confirmed_features"`
	TechStack          []string `json:"tech_stack"`
	ImagePath          *string  `json:"image_path"`
	PlaceholderVariant string   `json:"placeholder_variant"`
	ExternalURL        *string  `json:"external_url"`
}

func strPtr(s string) *string {
	return &s
}

func GunovaBrand() BrandConfig {
	return BrandConfig{
		Brand: BrandInfo{
			Name:        "GUNOVA DIGITAL",
			ShortName:   "GUNOVA",
			Tagline:     "Studio Pengembang Produk & Solusi Digital Bisnis",
			Description: "GUNOVA DIGITAL merancang dan mengembangkan aplikasi bisnis, sistem informasi, dashboard administrasi, website template, dan source code siap pakai untuk mendukung operasional usaha yang terstruktur.",
			Logo:        "/images/gunova-logo.png",
			Mark:        "/images/gunova-mark.png",
			Year:        "2026",
		},
		Contact: ContactInfo{
			Email:           "gunovadigital@gmail.com",
			SupportEmail:    "gunovadigital@gmail.com",
			WhatsappNumber:  "6288907128113",
			WhatsappDisplay: "+62 889-0712-8113",
			Location:        "Indonesia (Operasional Daring Nasional)",
			Hours:           "Senin – Jumat, 09.00 – 17.00 WIB",
			ResponseSLA:     "Balasan pertanyaan produk maksimal 1 hari kerja",
		},
		Social: []SocialLink{
			{
				Name:   "Instagram",
				Handle: "@gunovadigital",
				URL:    "https://www.instagram.com/gunovadigital?bqrl=aXphZ2hwaDdyZTUw",
			},
			{
				Name:   "Facebook",
				Handle: "GUNOVA DIGITAL",
				URL:    "https://www.facebook.com/share/1bGCotmzDe/",
			},
			{
				Name:   "TikTok",
				Handle: "@gunovadigital",
				URL:    "https://www.tiktok.com/@gunovadigital",
			},
		},
		Licenses: map[string]LicenseInfo{
			"standard": {
				Label:   "Lisensi Bisnis Tunggal",
				Code:    "standard",
				Summary: "Untuk penggunaan pada 1 entitas bisnis atau 1 domain produksi milik klien.",
				Includes: []string{
					"Source code lengkap atau paket instalasi sesuai ruang lingkup produk",
					"Dokumentasi instalasi & panduan pengguna (Bahasa Indonesia)",
					"Pembaruan minor & perbaikan bug selama 6 bulan",
					"Dukungan teknis instalasi awal via email/WhatsApp resmi",
				},
			},
			"extended": {
				Label:   "Lisensi Multi-Cabang / Agensi",
				Code:    "extended",
				Summary: "Untuk implementasi multi-cabang atau pengembangan proyek klien internal tanpa dijual ulang sebagai produk sejenis.",
				Includes: []string{
					"Seluruh cakupan Lisensi Bisnis Tunggal",
					"Hak instalasi hingga 5 cabang atau 5 proyek klien aktif",
					"Pembaruan fitur minor & keamanan selama 12 bulan",
					"Prioritas konsultasi penyesuaian alur & konfigurasi server",
				},
			},
		},
		Splash: SplashConfig{
			Enabled:        true,
			OncePerSession: true,
			SessionKey:     "gunova_splash_seen",
		},
	}
}

func Categories() []CategoryItem {
	return []CategoryItem{
		{
			Slug:    "bisnis-perusahaan",
			Number:  "01",
			Name:    "Bisnis & Perusahaan",
			Summary: "Sistem operasional dan manajemen perusahaan.",
			Icon:    "Building2",
		},
		{
			Slug:    "pendidikan",
			Number:  "02",
			Name:    "Pendidikan",
			Summary: "Sistem akademik dan pembelajaran digital.",
			Icon:    "GraduationCap",
		},
		{
			Slug:    "umkm-perdagangan",
			Number:  "03",
			Name:    "UMKM & Perdagangan",
			Summary: "Transaksi, inventaris, dan pengelolaan usaha.",
			Icon:    "Store",
		},
		{
			Slug:    "undangan-digital-event",
			Number:  "04",
			Name:    "Undangan Digital & Event",
			Summary: "Undangan, registrasi, dan manajemen acara.",
			Icon:    "CalendarDays",
		},
		{
			Slug:    "website-web-development",
			Number:  "05",
			Name:    "Website & Web Development",
			Summary: "Website profesional dan aplikasi berbasis web.",
			Icon:    "Globe",
		},
		{
			Slug:    "mobile-application",
			Number:  "06",
			Name:    "Mobile Application",
			Summary: "Aplikasi untuk berbagai kebutuhan mobile.",
			Icon:    "Smartphone",
		},
		{
			Slug:    "automation-integration",
			Number:  "07",
			Name:    "Automation & Integration",
			Summary: "Otomatisasi pekerjaan dan integrasi sistem.",
			Icon:    "Workflow",
		},
		{
			Slug:    "digital-templates-assets",
			Number:  "08",
			Name:    "Digital Templates & Assets",
			Summary: "Template dan aset digital siap dikembangkan.",
			Icon:    "LayoutTemplate",
		},
		{
			Slug:    "ai-based-products",
			Number:  "09",
			Name:    "AI-Based Products",
			Summary: "Solusi berbasis kecerdasan buatan.",
			Icon:    "BrainCircuit",
		},
		{
			Slug:    "saas",
			Number:  "10",
			Name:    "Software as a Service (SaaS)",
			Summary: "Perangkat lunak dengan model berlangganan.",
			Icon:    "Cloud",
		},
	}
}

func PortfolioProjects() []PortfolioProject {
	return []PortfolioProject{
		{
			Slug:             "proats-catalog-store",
			Title:            "Proats Music Center - Catalog Store",
			Category:         "Website Bisnis",
			CategorySlug:     "website-bisnis",
			Type:             "E-Commerce & Digital Catalog",
			Status:           "Proyek Selesai",
			ShortDescription: "Platform katalog produk & instrumen musik digital modern dengan navigasi kategori terstruktur, showcase produk lengkap, dan integrasi pemesanan WhatsApp instan.",
			Objective:        "Memudahkan pelanggan menelusuri katalog instrumen musik berdasarkan kategori dan langsung terhubung ke tim toko melalui WhatsApp.",
			ConfirmedFeatures: []string{
				"Katalog Produk Digital",
				"Navigasi Kategori Terstruktur",
				"Integrasi Order WhatsApp",
			},
			TechStack:          []string{},
			ImagePath:          nil,
			PlaceholderVariant: "catalog",
			ExternalURL:        strPtr("https://catalog.proatsmusiccenter.com/"),
		},
		{
			Slug:             "proats-official-web",
			Title:            "Proats Music Center - Official Web",
			Category:         "Website Bisnis",
			CategorySlug:     "website-bisnis",
			Type:             "Company Profile & Studio",
			Status:           "Proyek Selesai",
			ShortDescription: "Website company profile resmi pusat alat musik, studio, dan training center dengan informasi layanan komprehensif, galeri kegiatan, dan konsultasi interaktif.",
			Objective:        "Memperkenalkan layanan studio musik, pusat pelatihan, dan identitas resmi Proats Music Center secara terstruktur kepada calon pengunjung.",
			ConfirmedFeatures: []string{
				"Profil Studio & Training Center",
				"Informasi Layanan Komprehensif",
				"Galeri Kegiatan & Konsultasi",
			},
			TechStack:          []string{},
			ImagePath:          nil,
			PlaceholderVariant: "company",
			ExternalURL:        strPtr("https://proatsmusiccenter.com/"),
		},
		{
			Slug:             "evoters-id",
			Title:            "E-Voters.id",
			Category:         "Aplikasi & Sistem",
			CategorySlug:     "aplikasi-sistem",
			Type:             "Web App & E-Voting Platform",
			Status:           "Proyek Selesai",
			ShortDescription: "Platform aplikasi voting & pemilihan daring berbasis web dengan sistem verifikasi pemilih terpercaya, rekapitulasi data real-time transparan, dan antarmuka responsif.",
			Objective:        "Menyediakan mekanisme pemilihan daring yang tertib melalui verifikasi pemilih dan rekapitulasi hasil suara secara langsung.",
			ConfirmedFeatures: []string{
				"Verifikasi Pemilih Daring",
				"Rekapitulasi Real-Time",
				"Antarmuka Responsif",
			},
			TechStack:          []string{},
			ImagePath:          nil,
			PlaceholderVariant: "voting",
			ExternalURL:        strPtr("https://e-voters.id/"),
		},
		{
			Slug:             "gunova-pos-inventory-cloud",
			Title:            "Gunova POS & Inventory Cloud",
			Category:         "Aplikasi & Sistem",
			CategorySlug:     "aplikasi-sistem",
			Type:             "Point of Sale & ERP System",
			Status:           "Konsep Produk",
			ShortDescription: "Konsep aplikasi kasir pintar dan manajemen inventori gudang multi-cabang berbasis cloud dengan pemantauan stok real-time, cetak struk thermal, serta laporan laba rugi otomatis.",
			Objective:        "Merancang sistem kasir dan kendali persediaan terintegrasi bagi usaha ritel maupun multi-cabang yang membutuhkan rekap stok dan keuangan otomatis.",
			ConfirmedFeatures: []string{
				"Manajemen Stok Multi-Cabang",
				"Cetak Struk Thermal",
				"Laporan Laba Rugi Otomatis",
			},
			TechStack:          []string{},
			ImagePath:          nil,
			PlaceholderVariant: "pos",
			ExternalURL:        nil,
		},
		{
			Slug:             "medikacare",
			Title:            "MedikaCare",
			Category:         "Aplikasi & Sistem",
			CategorySlug:     "aplikasi-sistem",
			Type:             "Healthcare Web & Mobile App",
			Status:           "Konsep Produk",
			ShortDescription: "Konsep sistem informasi manajemen klinik terpadu mencakup booking antrean dokter online, rekam medis elektronik (EMR), manajemen stok apotek, dan billing terintegrasi.",
			Objective:        "Menyatukan alur pendaftaran pasien, antrean praktik dokter, pencatatan rekam medis elektronik, farmasi, dan penagihan klinik dalam satu alur kerja.",
			ConfirmedFeatures: []string{
				"Booking Antrean Dokter Online",
				"Rekam Medis Elektronik (EMR)",
				"Stok Apotek & Billing Klinik",
			},
			TechStack:          []string{},
			ImagePath:          nil,
			PlaceholderVariant: "healthcare",
			ExternalURL:        nil,
		},
		{
			Slug:             "nusantara-logistics",
			Title:            "Nusantara Logistics",
			Category:         "Website Bisnis",
			CategorySlug:     "website-bisnis",
			Type:             "Corporate Web & Tracking Portal",
			Status:           "Konsep Produk",
			ShortDescription: "Konsep website korporat perusahaan ekspedisi & kargo nasional yang dilengkapi fitur pelacakan resi real-time, kalkulator ongkos kirim otomatis, dan portal kemitraan B2B.",
			Objective:        "Memfasilitasi informasi layanan logistik, pengecekan status pengiriman resi, estimasi biaya kirim, dan pendaftaran mitra bisnis B2B.",
			ConfirmedFeatures: []string{
				"Pelacakan Resi Real-Time",
				"Kalkulator Ongkos Kirim",
				"Portal Kemitraan B2B",
			},
			TechStack:          []string{},
			ImagePath:          nil,
			PlaceholderVariant: "logistics",
			ExternalURL:        nil,
		},
	}
}
