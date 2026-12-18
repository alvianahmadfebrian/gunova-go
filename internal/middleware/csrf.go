package middleware

import (
	"crypto/rand"
	"crypto/subtle"
	"encoding/hex"
	"net/http"
	"net/url"
)

const csRFCookieName = "XSRF-TOKEN"

func CSRF(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		token := ""
		if c, err := r.Cookie(csRFCookieName); err == nil && len(c.Value) >= 32 {
			token = c.Value
		}

		if token == "" {
			token = generateToken()
			http.SetCookie(w, &http.Cookie{
				Name:     csRFCookieName,
				Value:    token,
				Path:     "/",
				HttpOnly: false, // Inertia/axios reads XSRF-TOKEN cookie and sends X-XSRF-TOKEN header.
				SameSite: http.SameSiteLaxMode,
			})
			r.AddCookie(&http.Cookie{Name: csRFCookieName, Value: token})
		}

		switch r.Method {
		case http.MethodGet, http.MethodHead, http.MethodOptions:
			next.ServeHTTP(w, r)
			return
		}

		provided := r.Header.Get("X-XSRF-TOKEN")
		if provided != "" {
			if decoded, err := url.QueryUnescape(provided); err == nil {
				provided = decoded
			}
		}
		if provided == "" {
			provided = r.Header.Get("X-CSRF-TOKEN")
		}
		if provided == "" {
			_ = r.ParseForm()
			provided = r.FormValue("_token")
		}

		if len(provided) == 0 || subtle.ConstantTimeCompare([]byte(token), []byte(provided)) != 1 {
			http.Error(w, "CSRF token mismatch.", http.StatusForbidden)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func generateToken() string {
	b := make([]byte, 32)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}
