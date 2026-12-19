package notify

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"gunova-go/internal/database"
)

func strPtr(s string) *string { return &s }

func TestFormatChatID(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"088907128113", "6288907128113@c.us"},
		{"+62 889-0712-8113", "6288907128113@c.us"},
		{"6288907128113", "6288907128113@c.us"},
		{"120363000@g.us", "120363000@g.us"},
		{"", ""},
	}

	for _, tc := range cases {
		if got := FormatChatID(tc.in); got != tc.want {
			t.Errorf("FormatChatID(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestSendInquiry(t *testing.T) {
	var (
		gotMethod string
		gotPath   string
		gotAPIKey string
		gotBody   sendTextRequest
	)

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotMethod = r.Method
		gotPath = r.URL.Path
		gotAPIKey = r.Header.Get("X-Api-Key")
		if err := json.NewDecoder(r.Body).Decode(&gotBody); err != nil {
			t.Fatalf("decode body: %v", err)
		}
		w.WriteHeader(http.StatusCreated)
		_, _ = w.Write([]byte(`{"id":"msg_1"}`))
	}))
	defer srv.Close()

	n := &WhatsAppNotifier{
		BaseURL:  srv.URL,
		APIKey:   "test-secret-key",
		Session:  "gunova",
		NotifyTo: FormatChatID("+62 889-0712-8113"),
		Client:   srv.Client(),
	}

	inq := database.ContactInquiry{
		Name:            "Budi Santoso",
		Email:           "budi@contoh.id",
		Whatsapp:        strPtr("081234567890"),
		ServiceType:     strPtr("custom-development"),
		ProductInterest: strPtr("Bisnis & Perusahaan"),
		ProjectTitle:    strPtr("ERP Ringan untuk UKM"),
		Message:         "Halo, saya ingin diskusi pembuatan ERP untuk usaha kami.",
	}

	if err := n.SendInquiry(context.Background(), inq); err != nil {
		t.Fatalf("SendInquiry failed: %v", err)
	}

	if gotMethod != http.MethodPost {
		t.Fatalf("method = %q, want POST", gotMethod)
	}
	if gotPath != "/api/sendText" {
		t.Fatalf("path = %q, want /api/sendText", gotPath)
	}
	if gotAPIKey != "test-secret-key" {
		t.Fatalf("X-Api-Key = %q, want test-secret-key", gotAPIKey)
	}
	if gotBody.Session != "gunova" {
		t.Fatalf("session = %q, want gunova", gotBody.Session)
	}
	if gotBody.ChatID != "6288907128113@c.us" {
		t.Fatalf("chatId = %q, want 6288907128113@c.us", gotBody.ChatID)
	}

	for _, want := range []string{
		"Budi Santoso",
		"budi@contoh.id",
		"https://wa.me/6281234567890",
		"Custom Development",
		"ERP Ringan untuk UKM",
		"Halo, saya ingin diskusi pembuatan ERP untuk usaha kami.",
	} {
		if !strings.Contains(gotBody.Text, want) {
			t.Errorf("message missing %q:\n%s", want, gotBody.Text)
		}
	}
}

func TestSendInquiryDisabled(t *testing.T) {
	n := &WhatsAppNotifier{
		BaseURL:  "",
		NotifyTo: "6288907128113@c.us",
	}
	if n.Enabled() {
		t.Fatal("expected notifier to be disabled when BaseURL is empty")
	}
	if err := n.SendInquiry(context.Background(), database.ContactInquiry{Name: "Test"}); err != nil {
		t.Fatalf("expected nil error when disabled, got %v", err)
	}
}
