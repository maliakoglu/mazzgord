-- Admin CRM takibi: her e-posta için yaşam döngüsü ve iletişim geçmişi
CREATE TABLE IF NOT EXISTS customer_tracking (
  email TEXT PRIMARY KEY COLLATE NOCASE,
  name TEXT,
  phone TEXT,
  stage TEXT NOT NULL DEFAULT 'new' CHECK (stage IN ('new','contacted','quote_sent','waiting_reply','won','follow_up','lost')),
  priority TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low','normal','high','urgent')),
  source TEXT,
  assigned_to TEXT,
  last_contact_at TEXT,
  next_follow_up_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_customer_tracking_follow_up
  ON customer_tracking(next_follow_up_at, priority);

CREATE TABLE IF NOT EXISTS customer_tracking_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL COLLATE NOCASE,
  note TEXT NOT NULL,
  created_by TEXT NOT NULL DEFAULT 'Admin',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_customer_tracking_notes_email_date
  ON customer_tracking_notes(email, created_at DESC);
