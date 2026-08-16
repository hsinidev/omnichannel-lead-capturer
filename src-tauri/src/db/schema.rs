pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS captured_leads (
    id TEXT PRIMARY KEY,
    channel TEXT CHECK(channel IN ('meta_ads', 'google_ads', 'typeform', 'linkedin', 'webflow', 'custom')) NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone_e164 TEXT,
    company_name TEXT NOT NULL,
    job_title TEXT,
    company_size TEXT,
    budget_range TEXT,
    intent_score INTEGER DEFAULT 50,
    utm_source TEXT,
    utm_campaign TEXT,
    status TEXT CHECK(status IN ('new', 'contacted', 'qualified', 'meeting_booked', 'disqualified')) DEFAULT 'new',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    contacted_at DATETIME
);

CREATE TABLE IF NOT EXISTS lead_enrichments (
    id TEXT PRIMARY KEY,
    lead_id TEXT NOT NULL REFERENCES captured_leads(id) ON DELETE CASCADE,
    domain TEXT NOT NULL,
    linkedin_url TEXT,
    technology_stack_json TEXT,
    estimated_arr REAL DEFAULT 0.0,
    ai_summary TEXT NOT NULL,
    suggested_pitch TEXT NOT NULL,
    enriched_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lead_interactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lead_id TEXT NOT NULL REFERENCES captured_leads(id) ON DELETE CASCADE,
    interaction_type TEXT NOT NULL,
    details TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_leads_intent ON captured_leads(intent_score, status);
CREATE INDEX IF NOT EXISTS idx_leads_email ON captured_leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_created ON captured_leads(created_at);
"#;
