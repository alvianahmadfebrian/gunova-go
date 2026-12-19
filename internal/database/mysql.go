package database

import (
	"context"
	"database/sql"
	"fmt"
	"net"
	"os"
	"time"

	mysqldriver "github.com/go-sql-driver/mysql"
)

type ContactInquiry struct {
	Name                 string
	Email                string
	Whatsapp             *string
	Company              *string
	Topic                string
	ServiceType          *string
	ProductInterest      *string
	ProjectTitle         *string
	ReferenceURL         *string
	Message              string
	Timeline             *string
	PreferredContactTime *string
	SourceContext        *string
}

type Store struct {
	DB *sql.DB
}

func Connect() (*Store, error) {
	host := envOr("DB_HOST", "127.0.0.1")
	port := envOr("DB_PORT", "3306")
	name := envOr("DB_DATABASE", "gunova")
	user := envOr("DB_USERNAME", "root")
	pass := os.Getenv("DB_PASSWORD")

	cfg := mysqldriver.NewConfig()
	cfg.User = user
	cfg.Passwd = pass
	cfg.Net = "tcp"
	cfg.Addr = net.JoinHostPort(host, port)
	cfg.DBName = name
	cfg.ParseTime = true
	cfg.Loc = time.Local
	cfg.Timeout = 10 * time.Second
	cfg.ReadTimeout = 15 * time.Second
	cfg.WriteTimeout = 15 * time.Second
	cfg.Params = map[string]string{
		"charset": "utf8mb4",
	}

	connector, err := mysqldriver.NewConnector(cfg)
	if err != nil {
		return nil, fmt.Errorf("create mysql connector: %w", err)
	}
	db := sql.OpenDB(connector)

	db.SetMaxOpenConns(10)
	db.SetMaxIdleConns(5)
	db.SetConnMaxLifetime(5 * time.Minute)

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := db.PingContext(ctx); err != nil {
		_ = db.Close()
		return nil, fmt.Errorf("ping mysql (%s:%s/%s): %w", host, port, name, err)
	}

	store := &Store{DB: db}
	if err := store.EnsureSchema(ctx); err != nil {
		_ = db.Close()
		return nil, err
	}

	return store, nil
}

func (s *Store) EnsureSchema(ctx context.Context) error {
	const ddl = `
CREATE TABLE IF NOT EXISTS contact_inquiries (
	id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
	name VARCHAR(120) NOT NULL,
	email VARCHAR(160) NOT NULL,
	whatsapp VARCHAR(40) NULL,
	company VARCHAR(120) NULL,
	topic VARCHAR(100) NOT NULL,
	service_type VARCHAR(40) NULL,
	product_interest VARCHAR(120) NULL,
	project_title VARCHAR(160) NULL,
	reference_url VARCHAR(255) NULL,
	message TEXT NOT NULL,
	timeline VARCHAR(60) NULL,
	preferred_contact_time VARCHAR(60) NULL,
	source_context VARCHAR(120) NULL,
	status VARCHAR(30) NOT NULL DEFAULT 'new',
	created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`

	_, err := s.DB.ExecContext(ctx, ddl)
	if err != nil {
		return fmt.Errorf("ensure contact_inquiries schema: %w", err)
	}
	return nil
}

func (s *Store) HasRecentDuplicate(ctx context.Context, email, message string) (bool, error) {
	if s == nil || s.DB == nil {
		return false, nil
	}

	cutoff := time.Now().Add(-2 * time.Minute)
	var exists int
	err := s.DB.QueryRowContext(
		ctx,
		`SELECT 1 FROM contact_inquiries WHERE email = ? AND message = ? AND created_at >= ? LIMIT 1`,
		email, message, cutoff,
	).Scan(&exists)
	if err == sql.ErrNoRows {
		return false, nil
	}
	if err != nil {
		return false, err
	}
	return true, nil
}

func (s *Store) CreateContactInquiry(ctx context.Context, inq ContactInquiry) error {
	if s == nil || s.DB == nil {
		return fmt.Errorf("database connection not initialized")
	}

	now := time.Now()
	_, err := s.DB.ExecContext(
		ctx,
		`INSERT INTO contact_inquiries (
			name, email, whatsapp, company, topic, service_type,
			product_interest, project_title, reference_url, message,
			timeline, preferred_contact_time, source_context, status,
			created_at, updated_at
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
		inq.Name,
		inq.Email,
		inq.Whatsapp,
		inq.Company,
		inq.Topic,
		inq.ServiceType,
		inq.ProductInterest,
		inq.ProjectTitle,
		inq.ReferenceURL,
		inq.Message,
		inq.Timeline,
		inq.PreferredContactTime,
		inq.SourceContext,
		now,
		now,
	)
	return err
}

func envOr(key, fallback string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return fallback
}
