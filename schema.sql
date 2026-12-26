-- VERSION: 20261226.215147
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_number TEXT NOT NULL UNIQUE,
  seat_row INTEGER NOT NULL,
  seat_col INTEGER NOT NULL,
  name TEXT NOT NULL,
  surname TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'reserved',
  qr_code TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  checked_in_at DATETIME
);

CREATE TABLE IF NOT EXISTS locks (
  seat_row INTEGER NOT NULL,
  seat_col INTEGER NOT NULL,
  locked_until DATETIME NOT NULL,
  PRIMARY KEY (seat_row, seat_col)
);
