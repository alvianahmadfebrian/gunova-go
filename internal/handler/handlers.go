package handler

import (
	"encoding/json"
	"log"
	"net/http"
	"net/mail"
	"net/url"
	"regexp"
	"strings"
	"time"
	"unicode/utf8"

	"gunova-go/internal/config"
	"gunova-go/internal/database"
	"gunova-go/internal/inertia"
	"gunova-go/internal/middleware"
	"gunova-go/internal/notify"
)

var (
	htmlTagRe      = regexp.MustCompile(`<[^>]*>`)
	whatsappRe     = regexp.MustCompile(`^[0-9+\-\s()]{8,40}$`)
	nonSlugRe      = regexp.MustCompile(`[^a-z0-9]+`)
	allowedTopics  = map[string]bool{"pertanyaan-produk": true, "konsultasi-bisnis": true, "lisensi-agensi": true, "dukungan-teknis": true}
	allowedService = map[string]bool{"ready-to-use": true, "custom-development": true, "belum-menentukan": true}
	allowedTime    = map[string]bool{"belum-menentukan": true, "secepatnya": true, "1-3-bulan": true, "3-6-bulan": true, "fleksibel": true}
	allowedPref    = map[string]bool{"belum-menentukan": true, "pagi": true, "siang-sore": true}
)

type App struct {
	Inertia     *inertia.Renderer
	Store       *database.Store
	Brand       config.BrandConfig
	ContactRate *middleware.RateLimiter
	Notifier    *notify.WhatsAppNotifier
}

func NewApp(renderer *inertia.Renderer, store *database.Store) *App {
	brand := config.GunovaBrand()
	return &App{
		Inertia:     renderer,
		Store:       store,
		Brand:       brand,
		ContactRate: middleware.NewRateLimiter(5, time.Minute),
		Notifier:    notify.NewWhatsAppFromEnv(brand.Contact.WhatsappNumber),
	}
}

func (a *App) Home(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/" {
		a.NotFound(w, r)
		return
	}

	rawCategories := config.Categories()
	categories := make([]config.CategoryItem, 0, len(rawCategories))
	for _, cat := range rawCategories {
		q := url.Values{}
		q.Set("topik", "konsultasi-bisnis")
		q.Set("category", cat.Slug)
		q.Set("produk", cat.Name)
		cat.URL = "/kontak?" + q.Encode() + "#konsultasi"
		categories = append(categories, cat)
	}

	projects := config.PortfolioProjects()
	if len(projects) > 6 {
		projects = projects[:6]
	}

	a.Inertia.Render(w, r, http.StatusOK, "home", map[string]any{
		"categories":        categories,
		"portfolioProjects": projects,
	}, a.Brand.Brand.Name+" — Produk Digital untuk Kebutuhan Bisnis Anda", a.Brand.Brand.Description)
}

func (a *App) ContactIndex(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	categories := config.Categories()

	rawService := strings.ToLower(strings.TrimSpace(firstNonEmpty(q.Get("service"), q.Get("layanan"))))
	serviceAliasMap := map[string]string{
		"ready":              "ready-to-use",
		"ready-to-use":       "ready-to-use",
		"custom":             "custom-development",
		"custom-development": "custom-development",
		"belum-menentukan":   "belum-menentukan",
	}
	selectedService := serviceAliasMap[rawService]
	if selectedService == "" && allowedService[rawService] {
		selectedService = rawService
	}

	rawTopic := strings.TrimSpace(q.Get("topik"))
	selectedTopic := "pertanyaan-produk"
	if allowedTopics[rawTopic] {
		selectedTopic = rawTopic
	} else if selectedService == "custom-development" {
		selectedTopic = "konsultasi-bisnis"
	}

	rawCategory := cleanString(firstNonEmpty(q.Get("category"), q.Get("produk")))
	var matchedCategory *config.CategoryItem
	for i := range categories {
		if strings.EqualFold(categories[i].Slug, rawCategory) || strings.EqualFold(categories[i].Name, rawCategory) {
			matchedCategory = &categories[i]
			break
		}
	}

	selectedProduct := limitRunes(rawCategory, 120)
	if matchedCategory != nil {
		selectedProduct = matchedCategory.Name
	}

	rawProject := cleanString(firstNonEmpty(q.Get("proyek"), q.Get("project")))
	if rawProject == "" && rawCategory != "" && matchedCategory == nil && !strings.EqualFold(rawCategory, "Pengembangan Sistem Kustom") {
		rawProject = rawCategory
		selectedProduct = ""
	}
	selectedProjectTitle := limitRunes(rawProject, 160)

	var sourceParts []string
	if selectedService != "" {
		sourceParts = append(sourceParts, "service:"+selectedService)
	}
	if selectedProduct != "" {
		sourceParts = append(sourceParts, "category:"+slugify(selectedProduct))
	}
	if selectedProjectTitle != "" {
		sourceParts = append(sourceParts, "project:"+slugify(selectedProjectTitle))
	}
	sourceContext := limitRunes(strings.Join(sourceParts, "|"), 120)

	a.Inertia.Render(w, r, http.StatusOK, "contact", map[string]any{
		"selectedTopic":        selectedTopic,
		"selectedService":      selectedService,
		"selectedProduct":      selectedProduct,
		"selectedProjectTitle": selectedProjectTitle,
		"sourceContext":        sourceContext,
	}, "Kontak & Konsultasi — GUNOVA DIGITAL", "Hubungi GUNOVA DIGITAL untuk diskusi kebutuhan proyek, pertanyaan solusi digital siap pakai maupun pengembangan custom.")
}

type contactPayload struct {
	WebsiteConfirm       string `json:"website_confirm"`
	Name                 string `json:"name"`
	Email                string `json:"email"`
	Whatsapp             string `json:"whatsapp"`
	Company              string `json:"company"`
	Topic                string `json:"topic"`
	ServiceType          string `json:"service_type"`
	ProductInterest      string `json:"product_interest"`
	ProjectTitle         string `json:"project_title"`
	ReferenceURL         string `json:"reference_url"`
	Timeline             string `json:"timeline"`
	PreferredContactTime string `json:"preferred_contact_time"`
	SourceContext        string `json:"source_context"`
	Message              string `json:"message"`
}

func (a *App) ContactStore(w http.ResponseWriter, r *http.Request) {
	if !a.ContactRate.Allow(r) {
		a.Inertia.SetFlash(w, inertia.FlashData{
			Errors: map[string]string{
				"message": "Terlalu banyak permintaan. Mohon tunggu sebentar sebelum mengirim pesan kembali.",
			},
		})
		a.Inertia.Redirect(w, r, "/kontak#konsultasi")
		return
	}

	var payload contactPayload
	contentType := r.Header.Get("Content-Type")
	if strings.Contains(contentType, "application/json") {
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&payload); err != nil {
			a.Inertia.SetFlash(w, inertia.FlashData{
				Errors: map[string]string{"message": "Format data permintaan tidak valid."},
			})
			a.Inertia.Redirect(w, r, "/kontak#konsultasi")
			return
		}
	} else {
		_ = r.ParseForm()
		payload = contactPayload{
			WebsiteConfirm:       r.FormValue("website_confirm"),
			Name:                 r.FormValue("name"),
			Email:                r.FormValue("email"),
			Whatsapp:             r.FormValue("whatsapp"),
			Company:              r.FormValue("company"),
			Topic:                r.FormValue("topic"),
			ServiceType:          r.FormValue("service_type"),
			ProductInterest:      r.FormValue("product_interest"),
			ProjectTitle:         r.FormValue("project_title"),
			ReferenceURL:         r.FormValue("reference_url"),
			Timeline:             r.FormValue("timeline"),
			PreferredContactTime: r.FormValue("preferred_contact_time"),
			SourceContext:        r.FormValue("source_context"),
			Message:              r.FormValue("message"),
		}
	}

	// Sanitize inputs (matching StoreContactInquiryRequest::prepareForValidation)
	payload.Name = cleanString(payload.Name)
	payload.Email = cleanString(payload.Email)
	payload.Whatsapp = cleanString(payload.Whatsapp)
	payload.Company = cleanString(payload.Company)
	payload.Topic = cleanString(payload.Topic)
	payload.ServiceType = cleanString(payload.ServiceType)
	payload.ProductInterest = cleanString(payload.ProductInterest)
	payload.ProjectTitle = cleanString(payload.ProjectTitle)
	payload.ReferenceURL = cleanString(payload.ReferenceURL)
	payload.Timeline = cleanString(payload.Timeline)
	payload.PreferredContactTime = cleanString(payload.PreferredContactTime)
	payload.SourceContext = cleanString(payload.SourceContext)
	payload.Message = cleanString(payload.Message)

	if payload.Topic == "" {
		if payload.ServiceType == "ready-to-use" {
			payload.Topic = "pertanyaan-produk"
		} else {
			payload.Topic = "konsultasi-bisnis"
		}
	}

	errs := validateContactPayload(payload)
	if len(errs) > 0 {
		a.Inertia.SetFlash(w, inertia.FlashData{Errors: errs})
		a.Inertia.Redirect(w, r, "/kontak#konsultasi")
		return
	}

	if a.Store == nil {
		if connected, err := database.Connect(); err == nil {
			a.Store = connected
		} else {
			log.Printf("[contact] mysql unavailable: %v", err)
			a.Inertia.SetFlash(w, inertia.FlashData{
				Errors: map[string]string{
					"message": "Layanan penyimpanan sedang sibuk. Silakan coba lagi sebentar atau hubungi via WhatsApp.",
				},
			})
			a.Inertia.Redirect(w, r, "/kontak#konsultasi")
			return
		}
	}

	if a.Store != nil {
		duplicate, err := a.Store.HasRecentDuplicate(r.Context(), payload.Email, payload.Message)
		if err != nil {
			log.Printf("[contact] duplicate check error: %v", err)
		}
		if !duplicate {
			inq := database.ContactInquiry{
				Name:                 payload.Name,
				Email:                payload.Email,
				Whatsapp:             optionalStr(payload.Whatsapp),
				Company:              optionalStr(payload.Company),
				Topic:                payload.Topic,
				ServiceType:          optionalStr(payload.ServiceType),
				ProductInterest:      optionalStr(payload.ProductInterest),
				ProjectTitle:         optionalStr(payload.ProjectTitle),
				ReferenceURL:         optionalStr(payload.ReferenceURL),
				Message:              payload.Message,
				Timeline:             optionalStr(payload.Timeline),
				PreferredContactTime: optionalStr(payload.PreferredContactTime),
				SourceContext:        optionalStr(payload.SourceContext),
			}
			if err := a.Store.CreateContactInquiry(r.Context(), inq); err != nil {
				log.Printf("[contact] insert error: %v", err)
				a.Inertia.SetFlash(w, inertia.FlashData{
					Errors: map[string]string{
						"message": "Terjadi kendala saat menyimpan pesan Anda. Silakan coba lagi atau hubungi via WhatsApp.",
					},
				})
				a.Inertia.Redirect(w, r, "/kontak#konsultasi")
				return
			}
			a.Notifier.NotifyInquiryAsync(inq)
		}
	}

	a.Inertia.SetFlash(w, inertia.FlashData{
		ContactSuccess: "Terima kasih. Permintaan konsultasi Anda telah diterima oleh GUNOVA DIGITAL.",
	})
	a.Inertia.Redirect(w, r, "/kontak#konsultasi")
}

func validateContactPayload(p contactPayload) map[string]string {
	errs := map[string]string{}

	if p.WebsiteConfirm != "" {
		errs["website_confirm"] = "Permintaan tidak dapat diproses."
	}

	nameLen := utf8.RuneCountInString(p.Name)
	if nameLen == 0 {
		errs["name"] = "Nama lengkap wajib diisi."
	} else if nameLen < 2 {
		errs["name"] = "Nama lengkap minimal terdiri dari 2 karakter."
	} else if nameLen > 120 {
		errs["name"] = "Nama lengkap maksimal 120 karakter."
	}

	emailLen := utf8.RuneCountInString(p.Email)
	if emailLen == 0 {
		errs["email"] = "Alamat email wajib diisi."
	} else if emailLen > 160 {
		errs["email"] = "Alamat email maksimal 160 karakter."
	} else if addr, err := mail.ParseAddress(p.Email); err != nil || addr.Address != p.Email || !strings.Contains(p.Email, ".") {
		errs["email"] = "Format alamat email tidak valid."
	}

	if p.Whatsapp != "" {
		waLen := utf8.RuneCountInString(p.Whatsapp)
		if waLen < 8 {
			errs["whatsapp"] = "Nomor WhatsApp minimal 8 karakter."
		} else if waLen > 40 {
			errs["whatsapp"] = "Nomor WhatsApp maksimal 40 karakter."
		} else if !whatsappRe.MatchString(p.Whatsapp) {
			errs["whatsapp"] = "Nomor WhatsApp hanya boleh berisi angka, spasi, tanda +, tanda hubung, atau tanda kurung."
		}
	}

	if utf8.RuneCountInString(p.Company) > 120 {
		errs["company"] = "Nama perusahaan maksimal 120 karakter."
	}

	if p.Topic == "" {
		errs["topic"] = "Pilih topik keperluan terlebih dahulu."
	} else if !allowedTopics[p.Topic] {
		errs["topic"] = "Topik yang dipilih tidak valid."
	}

	if p.ServiceType != "" && !allowedService[p.ServiceType] {
		errs["service_type"] = "Jenis pendekatan layanan tidak valid."
	}

	if utf8.RuneCountInString(p.ProductInterest) > 120 {
		errs["product_interest"] = "Kategori solusi maksimal 120 karakter."
	}

	if utf8.RuneCountInString(p.ProjectTitle) > 160 {
		errs["project_title"] = "Referensi proyek maksimal 160 karakter."
	}

	if p.ReferenceURL != "" {
		if utf8.RuneCountInString(p.ReferenceURL) > 255 {
			errs["reference_url"] = "URL referensi maksimal 255 karakter."
		} else if u, err := url.ParseRequestURI(p.ReferenceURL); err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
			errs["reference_url"] = "URL referensi harus diawali http:// atau https:// yang valid."
		}
	}

	if p.Timeline != "" && !allowedTime[p.Timeline] {
		errs["timeline"] = "Target waktu pengerjaan tidak valid."
	}

	if p.PreferredContactTime != "" && !allowedPref[p.PreferredContactTime] {
		errs["preferred_contact_time"] = "Preferensi waktu dihubungi tidak valid."
	}

	if utf8.RuneCountInString(p.SourceContext) > 120 {
		errs["source_context"] = "Konteks sumber maksimal 120 karakter."
	}

	msgLen := utf8.RuneCountInString(p.Message)
	if msgLen == 0 {
		errs["message"] = "Deskripsi kebutuhan atau pertanyaan wajib diisi."
	} else if msgLen < 10 {
		errs["message"] = "Jelaskan kebutuhan Anda minimal 10 karakter agar tim kami dapat memahami konteksnya."
	} else if msgLen > 2000 {
		errs["message"] = "Deskripsi kebutuhan maksimal 2000 karakter."
	}

	return errs
}

type legalSection struct {
	Heading    string   `json:"heading"`
	Paragraphs []string `json:"paragraphs"`
}

func (a *App) LegalPrivacy(w http.ResponseWriter, r *http.Request) {
	title := "Kebijakan Privasi"
	subtitle := "Ketentuan pengelolaan data formulir konsultasi, kontak, dan informasi komunikasi resmi di situs GUNOVA DIGITAL."
	sections := []legalSection{
		{
			Heading: "1. Data yang Dikumpulkan",
			Paragraphs: []string{
				"Saat Anda mengisi formulir konsultasi atau kontak di situs GUNOVA DIGITAL, kami hanya mencatat informasi yang Anda kirimkan secara langsung, yaitu nama, alamat email, nomor WhatsApp, nama usaha atau instansi (jika diisi), serta rincian kebutuhan proyek atau produk yang ditanyakan.",
			},
		},
		{
			Heading: "2. Tujuan Penggunaan Data",
			Paragraphs: []string{
				"Informasi yang Anda kirimkan digunakan semata-mata untuk menanggapi pertanyaan produk, mendiskusikan ruang lingkup pengembangan sistem, menyusun proposal penawaran, serta memberikan dukungan implementasi.",
				"GUNOVA DIGITAL tidak menjual, menyewakan, atau membagikan data kontak Anda kepada pihak ketiga di luar keperluan komunikasi dan pelaksanaan layanan terkait.",
			},
		},
		{
			Heading: "3. Penyimpanan & Permintaan Penghapusan",
			Paragraphs: []string{
				"Data permintaan konsultasi disimpan pada basis data internal selama diperlukan untuk keperluan tindak lanjut dan komunikasi proyek. Anda dapat meminta pembaruan atau penghapusan data kapan saja melalui email resmi " + a.Brand.Contact.Email + ".",
			},
		},
	}

	a.Inertia.Render(w, r, http.StatusOK, "legal", map[string]any{
		"title":     title,
		"subtitle":  subtitle,
		"updatedAt": "Desember 2026",
		"sections":  sections,
	}, title+" — GUNOVA DIGITAL", subtitle)
}

func (a *App) LegalTerms(w http.ResponseWriter, r *http.Request) {
	title := "Syarat dan Ketentuan"
	subtitle := "Ketentuan umum penggunaan situs company profile, katalog solusi, portofolio proyek, serta pengajuan konsultasi GUNOVA DIGITAL."
	sections := []legalSection{
		{
			Heading: "1. Ruang Lingkup Situs & Katalog Solusi",
			Paragraphs: []string{
				"Situs GUNOVA DIGITAL berfungsi sebagai media profil perusahaan, portofolio proyek, dan katalog informasi solusi digital. Spesifikasi fitur, teknologi yang digunakan, serta status ketersediaan masing-masing produk ditampilkan secara informatif pada halaman detail.",
			},
		},
		{
			Heading: "2. Konsultasi & Pemesanan Proyek",
			Paragraphs: []string{
				"Seluruh diskusi pengadaan lisensi produk maupun pengembangan sistem kustom dilakukan melalui jalur komunikasi langsung (formulir kontak website, email resmi, atau WhatsApp bisnis) sebelum kesepakatan ruang lingkup, estimasi biaya, dan jadwal kerja ditetapkan bersama klien.",
			},
		},
		{
			Heading: "3. Cakupan Implementasi & Dukungan Teknis",
			Paragraphs: []string{
				"Ketentuan implementasi, panduan instalasi, garansi perbaikan bug, serta ruang lingkup penyesuaian sistem diatur dalam perjanjian atau rincian paket implementasi yang disepakati bersama tim GUNOVA DIGITAL.",
			},
		},
	}

	a.Inertia.Render(w, r, http.StatusOK, "legal", map[string]any{
		"title":     title,
		"subtitle":  subtitle,
		"updatedAt": "Desember 2026",
		"sections":  sections,
	}, title+" — GUNOVA DIGITAL", subtitle)
}

func (a *App) LegalLicense(w http.ResponseWriter, r *http.Request) {
	title := "Informasi Lisensi Produk"
	subtitle := "Penjelasan cakupan hak penggunaan, modifikasi, serta batasan distribusi ulang solusi digital GUNOVA DIGITAL."
	sections := []legalSection{
		{
			Heading: "1. Lisensi Bisnis Tunggal (Standard)",
			Paragraphs: []string{
				"Memberikan hak penggunaan untuk satu (1) entitas usaha atau satu (1) domain produksi milik klien. Klien berhak menyesuaikan kode sumber untuk kebutuhan alur kerja internal usahanya sendiri sesuai paket yang disepakati.",
			},
		},
		{
			Heading: "2. Lisensi Multi-Cabang / Agensi (Extended)",
			Paragraphs: []string{
				"Memberikan hak instalasi hingga lima (5) cabang operasional milik klien atau hingga lima (5) proyek implementasi klien oleh agensi/pengembang tanpa biaya lisensi tambahan per proyek dalam batas kuota tersebut.",
			},
		},
		{
			Heading: "3. Batasan yang Tidak Diperkenankan",
			Paragraphs: []string{
				"Tidak diperkenankan menjual ulang, membagikan secara gratis, mengunggah ke repositori publik, atau mendistribusikan ulang kode sumber asli GUNOVA DIGITAL sebagai produk template, starter kit, atau marketplace digital sejenis.",
			},
		},
	}

	a.Inertia.Render(w, r, http.StatusOK, "legal", map[string]any{
		"title":     title,
		"subtitle":  subtitle,
		"updatedAt": "Desember 2026",
		"sections":  sections,
	}, title+" — GUNOVA DIGITAL", subtitle)
}

func (a *App) NotFound(w http.ResponseWriter, r *http.Request) {
	a.Inertia.Render(w, r, http.StatusNotFound, "not-found", map[string]any{}, "Halaman Tidak Ditemukan — GUNOVA DIGITAL", a.Brand.Brand.Description)
}

func cleanString(s string) string {
	return strings.TrimSpace(htmlTagRe.ReplaceAllString(s, ""))
}

func firstNonEmpty(a, b string) string {
	if strings.TrimSpace(a) != "" {
		return a
	}
	return b
}

func limitRunes(s string, max int) string {
	runes := []rune(s)
	if len(runes) <= max {
		return s
	}
	return string(runes[:max])
}

func slugify(s string) string {
	s = strings.ToLower(strings.TrimSpace(s))
	s = nonSlugRe.ReplaceAllString(s, "-")
	return strings.Trim(s, "-")
}

func optionalStr(s string) *string {
	if s == "" {
		return nil
	}
	return &s
}
