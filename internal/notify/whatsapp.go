package notify

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"gunova-go/internal/database"
)

type WhatsAppNotifier struct {
	BaseURL  string
	APIKey   string
	Session  string
	NotifyTo string
	Client   *http.Client
}

type sendTextRequest struct {
	Session string `json:"session"`
	ChatID  string `json:"chatId"`
	Text    string `json:"text"`
}

func NewWhatsAppFromEnv(defaultNumber string) *WhatsAppNotifier {
	baseURL := strings.TrimRight(strings.TrimSpace(os.Getenv("WAHA_API_URL")), "/")
	apiKey := strings.TrimSpace(os.Getenv("WAHA_API_KEY"))
	session := strings.TrimSpace(os.Getenv("WAHA_SESSION"))
	if session == "" {
		session = "gunova"
	}

	rawTarget := strings.TrimSpace(os.Getenv("WAHA_NOTIFY_TO"))
	if rawTarget == "" {
		rawTarget = defaultNumber
	}

	return &WhatsAppNotifier{
		BaseURL:  baseURL,
		APIKey:   apiKey,
		Session:  session,
		NotifyTo: FormatChatID(rawTarget),
		Client:   &http.Client{Timeout: 10 * time.Second},
	}
}

func (n *WhatsAppNotifier) Enabled() bool {
	return n != nil && n.BaseURL != "" && n.NotifyTo != ""
}

func FormatChatID(raw string) string {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return ""
	}
	if strings.Contains(trimmed, "@") {
		return trimmed
	}

	digits := normalizePhoneDigits(trimmed)
	if digits == "" {
		return ""
	}
	return digits + "@c.us"
}

func normalizePhoneDigits(raw string) string {
	var b strings.Builder
	for _, r := range raw {
		if r >= '0' && r <= '9' {
			b.WriteRune(r)
		}
	}
	digits := b.String()
	if strings.HasPrefix(digits, "0") {
		digits = "62" + digits[1:]
	}
	return digits
}

func serviceTypeLabel(code string) string {
	switch strings.TrimSpace(strings.ToLower(code)) {
	case "ready-to-use":
		return "Ready-to-Use Solution"
	case "custom-development":
		return "Custom Development"
	case "belum-menentukan", "":
		return "Belum Menentukan"
	default:
		return code
	}
}

func FormatInquiryMessage(inq database.ContactInquiry) string {
	var lines []string
	lines = append(lines, "*Pesan Konsultasi Baru — GUNOVA DIGITAL*")
	lines = append(lines, "")
	lines = append(lines, "Nama: "+inq.Name)
	lines = append(lines, "Email: "+inq.Email)

	if inq.Whatsapp != nil && strings.TrimSpace(*inq.Whatsapp) != "" {
		waRaw := strings.TrimSpace(*inq.Whatsapp)
		lines = append(lines, "WhatsApp: "+waRaw)
		if digits := normalizePhoneDigits(waRaw); digits != "" {
			lines = append(lines, "Balas WA: https://wa.me/"+digits)
		}
	}

	svc := ""
	if inq.ServiceType != nil {
		svc = *inq.ServiceType
	}
	lines = append(lines, "Layanan: "+serviceTypeLabel(svc))

	if inq.ProductInterest != nil && strings.TrimSpace(*inq.ProductInterest) != "" {
		lines = append(lines, "Kategori: "+strings.TrimSpace(*inq.ProductInterest))
	}
	if inq.ProjectTitle != nil && strings.TrimSpace(*inq.ProjectTitle) != "" {
		lines = append(lines, "Referensi Proyek: "+strings.TrimSpace(*inq.ProjectTitle))
	}

	lines = append(lines, "")
	lines = append(lines, "Pesan:")
	lines = append(lines, inq.Message)

	return strings.Join(lines, "\n")
}

func (n *WhatsAppNotifier) SendInquiry(ctx context.Context, inq database.ContactInquiry) error {
	if !n.Enabled() {
		return nil
	}

	client := n.Client
	if client == nil {
		client = &http.Client{Timeout: 10 * time.Second}
	}

	bodyBytes, err := json.Marshal(sendTextRequest{
		Session: n.Session,
		ChatID:  n.NotifyTo,
		Text:    FormatInquiryMessage(inq),
	})
	if err != nil {
		return fmt.Errorf("marshal waha payload: %w", err)
	}

	endpoint := strings.TrimRight(n.BaseURL, "/") + "/api/sendText"
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(bodyBytes))
	if err != nil {
		return fmt.Errorf("build waha request: %w", err)
	}
	req.Header.Set("Content-Type", "application/json")
	if n.APIKey != "" {
		req.Header.Set("X-Api-Key", n.APIKey)
	}

	resp, err := client.Do(req)
	if err != nil {
		return fmt.Errorf("send waha request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		respSnippet, _ := io.ReadAll(io.LimitReader(resp.Body, 512))
		return fmt.Errorf("waha returned status %d: %s", resp.StatusCode, strings.TrimSpace(string(respSnippet)))
	}

	return nil
}

func (n *WhatsAppNotifier) NotifyInquiryAsync(inq database.ContactInquiry) {
	if !n.Enabled() {
		return
	}

	go func() {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()

		if err := n.SendInquiry(ctx, inq); err != nil {
			log.Printf("[notify] whatsapp notification failed: %v", err)
			return
		}
		log.Printf("[notify] whatsapp inquiry notification sent (session=%s)", n.Session)
	}()
}
