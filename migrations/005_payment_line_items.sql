-- Immutable snapshots for payments created from the services and public pricing catalogs.
CREATE TABLE IF NOT EXISTS payment_line_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  payment_id INTEGER NOT NULL REFERENCES payments(id) ON DELETE CASCADE,
  service_id INTEGER,
  pricing_id INTEGER,
  pricing_variant TEXT CHECK (pricing_variant IS NULL OR pricing_variant IN ('yeminli','noter','apostil')),
  sku TEXT NOT NULL,
  name TEXT NOT NULL,
  unit TEXT,
  unit_price REAL NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  line_total REAL NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_payment_line_items_payment ON payment_line_items(payment_id);
