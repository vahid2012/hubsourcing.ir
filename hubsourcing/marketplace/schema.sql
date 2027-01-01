PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS listings (
  id TEXT PRIMARY KEY,
  listing_type TEXT NOT NULL CHECK (listing_type IN ('buy', 'sell')),
  supplier_type TEXT CHECK (supplier_type IN ('supplier', 'manufacturer')),
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  quantity TEXT,
  unit TEXT,
  country TEXT,
  city TEXT,
  location TEXT,
  price_terms TEXT,
  barter_enabled INTEGER NOT NULL DEFAULT 0 CHECK (barter_enabled IN (0, 1)),
  barter_product TEXT,
  barter_terms TEXT,
  contact_name TEXT NOT NULL,
  company TEXT,
  phone TEXT NOT NULL,
  whatsapp_phone TEXT NOT NULL,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'archived')),
  locale TEXT NOT NULL DEFAULT 'fa' CHECK (locale IN ('fa', 'en')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed_at TEXT,
  reviewer_note TEXT
);

CREATE INDEX IF NOT EXISTS idx_listings_public ON listings(status, listing_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_listings_review ON listings(status, created_at ASC);

CREATE TABLE IF NOT EXISTS listing_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  note TEXT,
  actor TEXT NOT NULL DEFAULT 'system',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
