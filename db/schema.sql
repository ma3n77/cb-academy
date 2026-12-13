-- Code Blue Academy — MySQL schema (Hostinger shared hosting, MySQL 8 / MariaDB)
-- Import once via hPanel → phpMyAdmin.

CREATE TABLE IF NOT EXISTS applications (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(190) NOT NULL,
  phone         VARCHAR(40)  NOT NULL,
  course        VARCHAR(80)      NULL,
  city          VARCHAR(80)      NULL,
  background    VARCHAR(80)      NULL,
  experience    VARCHAR(80)      NULL,
  why           TEXT             NULL,
  heard         VARCHAR(190)     NULL,
  lang          CHAR(2)      NOT NULL DEFAULT 'en',
  status        ENUM('new','contacted','accepted','rejected') NOT NULL DEFAULT 'new',
  admin_note    TEXT             NULL,
  ip_hash       CHAR(64)         NULL,
  user_agent    VARCHAR(255)     NULL,
  PRIMARY KEY (id),
  KEY idx_created (created_at),
  KEY idx_status (status),
  KEY idx_course (course),
  KEY idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admins (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username      VARCHAR(60)  NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  last_login    DATETIME         NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Simple per-IP throttle for the public endpoint.
CREATE TABLE IF NOT EXISTS submit_log (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  ip_hash    CHAR(64)  NOT NULL,
  created_at DATETIME  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_ip_time (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
