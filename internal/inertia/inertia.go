package inertia

import (
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"html/template"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gunova-go/internal/config"
)

const flashCookieName = "gunova_flash"

type FlashData struct {
	Status         string            `json:"status,omitempty"`
	ContactSuccess string            `json:"contact_success,omitempty"`
	Errors         map[string]string `json:"errors,omitempty"`
}

type Page struct {
	Component      string         `json:"component"`
	Props          map[string]any `json:"props"`
	URL            string         `json:"url"`
	Version        string         `json:"version"`
	ClearHistory   bool           `json:"clearHistory"`
	EncryptHistory bool           `json:"encryptHistory"`
}

type manifestEntry struct {
	File    string   `json:"file"`
	CSS     []string `json:"css"`
	IsEntry bool     `json:"isEntry"`
}

type Renderer struct {
	rootTemplate *template.Template
	brand        config.BrandConfig
	categories   []config.CategoryItem
	manifestPath string
	hotPath      string
	viteDevURL   string
	version      string
}

type templateViewData struct {
	Title            string
	Description      string
	BrandLogo        string
	BrandMark        string
	SplashEnabled    bool
	SplashConfigJSON template.JS
	ViteTags         template.HTML
	PageJSON         template.JS
}

func NewRenderer(templatePath, manifestPath, hotPath, viteDevURL string) (*Renderer, error) {
	tmpl, err := template.ParseFiles(templatePath)
	if err != nil {
		return nil, fmt.Errorf("parse root template %s: %w", templatePath, err)
	}

	r := &Renderer{
		rootTemplate: tmpl,
		brand:        config.GunovaBrand(),
		categories:   config.Categories(),
		manifestPath: manifestPath,
		hotPath:      hotPath,
		viteDevURL:   strings.TrimRight(viteDevURL, "/"),
	}
	r.version = r.computeVersion()
	return r, nil
}

func (r *Renderer) computeVersion() string {
	data, err := os.ReadFile(r.manifestPath)
	if err != nil {
		return "dev"
	}
	sum := sha256.Sum256(data)
	return hex.EncodeToString(sum[:8])
}

func (r *Renderer) IsInertiaRequest(req *http.Request) bool {
	return req.Header.Get("X-Inertia") == "true"
}

func (r *Renderer) SetFlash(w http.ResponseWriter, flash FlashData) {
	raw, err := json.Marshal(flash)
	if err != nil {
		return
	}
	http.SetCookie(w, &http.Cookie{
		Name:     flashCookieName,
		Value:    base64.URLEncoding.EncodeToString(raw),
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   120,
	})
}

func (r *Renderer) PopFlash(w http.ResponseWriter, req *http.Request) FlashData {
	c, err := req.Cookie(flashCookieName)
	if err != nil || c.Value == "" {
		return FlashData{}
	}

	http.SetCookie(w, &http.Cookie{
		Name:     flashCookieName,
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   -1,
	})

	decoded, err := base64.URLEncoding.DecodeString(c.Value)
	if err != nil {
		return FlashData{}
	}

	var flash FlashData
	if err := json.Unmarshal(decoded, &flash); err != nil {
		return FlashData{}
	}
	return flash
}

func (r *Renderer) Redirect(w http.ResponseWriter, req *http.Request, target string) {
	status := http.StatusFound
	if r.IsInertiaRequest(req) && (req.Method == http.MethodPost || req.Method == http.MethodPut || req.Method == http.MethodPatch || req.Method == http.MethodDelete) {
		status = http.StatusSeeOther
	}
	http.Redirect(w, req, target, status)
}

func (r *Renderer) Render(w http.ResponseWriter, req *http.Request, statusCode int, component string, pageProps map[string]any, pageTitle, pageDesc string) {
	currentVersion := r.computeVersion()

	if r.IsInertiaRequest(req) && req.Method == http.MethodGet {
		if clientVer := req.Header.Get("X-Inertia-Version"); clientVer != "" && clientVer != currentVersion {
			w.Header().Set("X-Inertia-Location", req.URL.RequestURI())
			w.WriteHeader(http.StatusConflict)
			return
		}
	}

	flash := r.PopFlash(w, req)
	csrfToken := ""
	if c, err := req.Cookie("XSRF-TOKEN"); err == nil {
		csrfToken = c.Value
	}

	errorsMap := flash.Errors
	if errorsMap == nil {
		errorsMap = map[string]string{}
	}

	props := map[string]any{
		"brandName":  r.brand.Brand.Name,
		"brand":      r.brand,
		"categories": r.categories,
		"csrfToken":  csrfToken,
		"errors":     errorsMap,
		"flash": map[string]any{
			"status":          nullableString(flash.Status),
			"contact_success": nullableString(flash.ContactSuccess),
		},
		"routes": map[string]string{
			"home":         "/",
			"contactIndex": "/kontak",
			"legalPrivacy": "/kebijakan-privasi",
			"legalTerms":   "/syarat-ketentuan",
			"legalLicense": "/informasi-lisensi",
		},
	}

	for k, v := range pageProps {
		props[k] = v
	}

	if r.IsInertiaRequest(req) {
		partialComponent := req.Header.Get("X-Inertia-Partial-Component")
		partialData := req.Header.Get("X-Inertia-Partial-Data")
		if partialComponent == component && partialData != "" {
			allowed := map[string]bool{"errors": true, "flash": true}
			for _, key := range strings.Split(partialData, ",") {
				key = strings.TrimSpace(key)
				if key != "" {
					allowed[key] = true
				}
			}
			filtered := make(map[string]any, len(allowed))
			for k, v := range props {
				if allowed[k] {
					filtered[k] = v
				}
			}
			props = filtered
		}
	}

	page := Page{
		Component: component,
		Props:     props,
		URL:       req.URL.RequestURI(),
		Version:   currentVersion,
	}

	pageJSONBytes, err := json.Marshal(page)
	if err != nil {
		http.Error(w, "failed to encode page payload", http.StatusInternalServerError)
		return
	}

	if r.IsInertiaRequest(req) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.Header().Set("X-Inertia", "true")
		w.Header().Set("Vary", "X-Inertia")
		w.WriteHeader(statusCode)
		_, _ = w.Write(pageJSONBytes)
		return
	}

	if pageTitle == "" {
		pageTitle = r.brand.Brand.Name + " — Produk Digital untuk Kebutuhan Bisnis Anda"
	}
	if pageDesc == "" {
		pageDesc = r.brand.Brand.Description
	}

	splashBytes, _ := json.Marshal(r.brand.Splash)

	viewData := templateViewData{
		Title:            pageTitle,
		Description:      pageDesc,
		BrandLogo:        r.brand.Brand.Logo,
		BrandMark:        r.brand.Brand.Mark,
		SplashEnabled:    r.brand.Splash.Enabled,
		SplashConfigJSON: template.JS(splashBytes),
		ViteTags:         r.buildViteTags(),
		PageJSON:         template.JS(pageJSONBytes),
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Vary", "X-Inertia")
	w.WriteHeader(statusCode)
	_ = r.rootTemplate.Execute(w, viewData)
}

func (r *Renderer) buildViteTags() template.HTML {
	if hotBytes, err := os.ReadFile(r.hotPath); err == nil {
		devURL := strings.TrimSpace(string(hotBytes))
		if devURL == "" {
			devURL = r.viteDevURL
		}
		devURL = strings.TrimRight(devURL, "/")
		return template.HTML(fmt.Sprintf(`
<script type="module">
import RefreshRuntime from '%s/@react-refresh'
RefreshRuntime.injectIntoGlobalHook(window)
window.$RefreshReg$ = () => {}
window.$RefreshSig$ = () => (type) => type
window.__vite_plugin_react_preamble_installed__ = true
</script>
<script type="module" src="%s/@vite/client"></script>
<link rel="stylesheet" href="%s/resources/css/app.css">
<script type="module" src="%s/resources/js/app.tsx"></script>`, devURL, devURL, devURL, devURL))
	}

	raw, err := os.ReadFile(r.manifestPath)
	if err != nil {
		return template.HTML("<!-- Vite manifest not found. Run npm run build -->")
	}

	var manifest map[string]manifestEntry
	if err := json.Unmarshal(raw, &manifest); err != nil {
		return template.HTML("<!-- Invalid Vite manifest -->")
	}

	var b strings.Builder
	seenCSS := map[string]bool{}

	if cssEntry, ok := manifest["resources/css/app.css"]; ok && cssEntry.File != "" {
		href := "/build/" + filepath.ToSlash(cssEntry.File)
		seenCSS[href] = true
		b.WriteString(fmt.Sprintf(`<link rel="stylesheet" href="%s">`+"\n", href))
	}

	if jsEntry, ok := manifest["resources/js/app.tsx"]; ok {
		for _, cssFile := range jsEntry.CSS {
			href := "/build/" + filepath.ToSlash(cssFile)
			if !seenCSS[href] {
				seenCSS[href] = true
				b.WriteString(fmt.Sprintf(`<link rel="stylesheet" href="%s">`+"\n", href))
			}
		}
		if jsEntry.File != "" {
			src := "/build/" + filepath.ToSlash(jsEntry.File)
			b.WriteString(fmt.Sprintf(`<script type="module" src="%s"></script>`+"\n", src))
		}
	}

	return template.HTML(b.String())
}

func nullableString(s string) any {
	if s == "" {
		return nil
	}
	return s
}
