CREATE TABLE IF NOT EXISTS enquiries (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, platform TEXT NOT NULL, stage TEXT NOT NULL, launch_date TEXT, services TEXT NOT NULL, budget TEXT NOT NULL, project_url TEXT, details TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries(created_at);
