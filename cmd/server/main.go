package main

import (
	"log"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"github.com/joho/godotenv"

	"gunova-go/internal/database"
	"gunova-go/internal/handler"
	"gunova-go/internal/inertia"
	"gunova-go/internal/middleware"
)

func main() {
	_ = godotenv.Load()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	viteDevURL := os.Getenv("VITE_DEV_URL")
	if viteDevURL == "" {
		viteDevURL = "http://localhost:5173"
	}

	renderer, err := inertia.NewRenderer(
		filepath.Join("templates", "app.html"),
		filepath.Join("public", "build", "manifest.json"),
		filepath.Join("public", "hot"),
		viteDevURL,
	)
	if err != nil {
		log.Fatalf("init inertia renderer: %v", err)
	}

	store, err := database.Connect()
	if err != nil {
		log.Printf("warning: mysql not available at startup (%v) — pages will still serve and POST /kontak will retry connecting", err)
	} else {
		defer store.DB.Close()
		log.Printf("connected to MySQL database successfully")
	}

	app := handler.NewApp(renderer, store)
	mux := http.NewServeMux()

	// Static assets
	mux.Handle("GET /build/", http.StripPrefix("/build/", http.FileServer(http.Dir(filepath.Join("public", "build")))))
	mux.Handle("GET /images/", http.StripPrefix("/images/", http.FileServer(http.Dir(filepath.Join("public", "images")))))
	mux.HandleFunc("GET /favicon.ico", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, filepath.Join("public", "favicon.ico"))
	})
	mux.HandleFunc("GET /robots.txt", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, filepath.Join("public", "robots.txt"))
	})

	// Application routes
	mux.HandleFunc("GET /", app.Home)
	mux.HandleFunc("GET /kontak", app.ContactIndex)
	mux.HandleFunc("POST /kontak", app.ContactStore)
	mux.HandleFunc("GET /kebijakan-privasi", app.LegalPrivacy)
	mux.HandleFunc("GET /syarat-ketentuan", app.LegalTerms)
	mux.HandleFunc("GET /informasi-lisensi", app.LegalLicense)

	srv := &http.Server{
		Addr:              ":" + port,
		Handler:           middleware.CSRF(mux),
		ReadHeaderTimeout: 10 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	log.Printf("GUNOVA DIGITAL (Go + Inertia.js) listening on http://localhost:%s", port)
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("server error: %v", err)
	}
}
