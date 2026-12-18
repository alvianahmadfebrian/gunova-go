package handler

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"

	"gunova-go/internal/inertia"
	"gunova-go/internal/middleware"
)

func newTestServer(t *testing.T) http.Handler {
	t.Helper()
	rootDir := filepath.Join("..", "..")
	renderer, err := inertia.NewRenderer(
		filepath.Join(rootDir, "templates", "app.html"),
		filepath.Join(rootDir, "public", "build", "manifest.json"),
		filepath.Join(rootDir, "public", "hot"),
		"http://localhost:5173",
	)
	if err != nil {
		t.Fatalf("NewRenderer failed: %v", err)
	}

	app := NewApp(renderer, nil)
	mux := http.NewServeMux()
	mux.HandleFunc("GET /", app.Home)
	mux.HandleFunc("GET /kontak", app.ContactIndex)
	mux.HandleFunc("POST /kontak", app.ContactStore)
	mux.HandleFunc("GET /kebijakan-privasi", app.LegalPrivacy)
	mux.HandleFunc("GET /syarat-ketentuan", app.LegalTerms)
	mux.HandleFunc("GET /informasi-lisensi", app.LegalLicense)

	return middleware.CSRF(mux)
}

func TestAllRoutesRenderInertia(t *testing.T) {
	srv := newTestServer(t)

	cases := []struct {
		path      string
		status    int
		component string
	}{
		{"/", http.StatusOK, "home"},
		{"/kontak?service=custom&category=saas", http.StatusOK, "contact"},
		{"/kebijakan-privasi", http.StatusOK, "legal"},
		{"/syarat-ketentuan", http.StatusOK, "legal"},
		{"/informasi-lisensi", http.StatusOK, "legal"},
		{"/halaman-tidak-ada", http.StatusNotFound, "not-found"},
	}

	for _, tc := range cases {
		t.Run(tc.path, func(t *testing.T) {
			// 1. Standard HTML request
			req := httptest.NewRequest(http.MethodGet, tc.path, nil)
			rec := httptest.NewRecorder()
			srv.ServeHTTP(rec, req)
			if rec.Code != tc.status {
				t.Fatalf("HTML GET %s: expected status %d, got %d", tc.path, tc.status, rec.Code)
			}
			if !strings.Contains(rec.Body.String(), `id="app"`) {
				t.Fatalf("HTML GET %s: missing #app mount element", tc.path)
			}

			// 2. Inertia XHR request
			ireq := httptest.NewRequest(http.MethodGet, tc.path, nil)
			ireq.Header.Set("X-Inertia", "true")
			irec := httptest.NewRecorder()
			srv.ServeHTTP(irec, ireq)
			if irec.Code != tc.status {
				t.Fatalf("Inertia GET %s: expected status %d, got %d", tc.path, tc.status, irec.Code)
			}
			if irec.Header().Get("X-Inertia") != "true" {
				t.Fatalf("Inertia GET %s: missing X-Inertia response header", tc.path)
			}

			var page inertia.Page
			if err := json.Unmarshal(irec.Body.Bytes(), &page); err != nil {
				t.Fatalf("Inertia GET %s: invalid JSON: %v", tc.path, err)
			}
			if page.Component != tc.component {
				t.Fatalf("Inertia GET %s: expected component %q, got %q", tc.path, tc.component, page.Component)
			}
		})
	}
}

func TestContactPrefillAndValidation(t *testing.T) {
	srv := newTestServer(t)

	// Prefill query check
	req := httptest.NewRequest(http.MethodGet, "/kontak?service=custom&category=saas", nil)
	req.Header.Set("X-Inertia", "true")
	rec := httptest.NewRecorder()
	srv.ServeHTTP(rec, req)

	var page inertia.Page
	if err := json.Unmarshal(rec.Body.Bytes(), &page); err != nil {
		t.Fatalf("decode page: %v", err)
	}
	if page.Props["selectedService"] != "custom-development" {
		t.Fatalf("expected selectedService=custom-development, got %v", page.Props["selectedService"])
	}
	if page.Props["selectedTopic"] != "konsultasi-bisnis" {
		t.Fatalf("expected selectedTopic=konsultasi-bisnis, got %v", page.Props["selectedTopic"])
	}
	if page.Props["selectedProduct"] != "Software as a Service (SaaS)" {
		t.Fatalf("expected SaaS product, got %v", page.Props["selectedProduct"])
	}

	// Grab XSRF-TOKEN cookie from GET response
	var xsrfCookie *http.Cookie
	for _, c := range rec.Result().Cookies() {
		if c.Name == "XSRF-TOKEN" {
			xsrfCookie = c
			break
		}
	}
	if xsrfCookie == nil {
		t.Fatal("missing XSRF-TOKEN cookie")
	}

	// POST invalid payload via Inertia
	postReq := httptest.NewRequest(http.MethodPost, "/kontak", strings.NewReader(`{"name":"A","email":"invalid","message":"short"}`))
	postReq.Header.Set("Content-Type", "application/json")
	postReq.Header.Set("X-Inertia", "true")
	postReq.Header.Set("X-XSRF-TOKEN", xsrfCookie.Value)
	postReq.AddCookie(xsrfCookie)
	postRec := httptest.NewRecorder()
	srv.ServeHTTP(postRec, postReq)

	if postRec.Code != http.StatusSeeOther {
		t.Fatalf("expected 303 See Other for Inertia POST, got %d", postRec.Code)
	}
	if loc := postRec.Header().Get("Location"); loc != "/kontak#konsultasi" {
		t.Fatalf("expected redirect to /kontak#konsultasi, got %q", loc)
	}
}
