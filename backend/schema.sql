CREATE TABLE IF NOT EXISTS purchase_targets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_name TEXT NOT NULL,
  target_price INTEGER NOT NULL CHECK (target_price > 0),
  saved_amount INTEGER NOT NULL DEFAULT 0 CHECK (saved_amount >= 0),
  category TEXT DEFAULT 'Umum',
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);