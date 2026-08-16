use rusqlite::{Connection, Result};

pub fn seed_initial_leads(conn: &Connection) -> Result<()> {
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM captured_leads", [], |row| row.get(0))?;
    if count > 0 {
        return Ok(());
    }

    conn.execute(
        "INSERT INTO captured_leads (id, channel, first_name, last_name, email, phone_e164, company_name, job_title, company_size, budget_range, intent_score, utm_source, utm_campaign, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)",
        (
            "LEAD-10492",
            "typeform",
            "Sarah",
            "Lin",
            "s.lin@datascale.io",
            "+15550192834",
            "DataScale Inc",
            "VP of Systems Engineering",
            "201-1000",
            "$50k-$250k",
            96,
            "google_ads",
            "Scale2026_SOC2_Enterprise",
            "new",
        ),
    )?;

    conn.execute(
        "INSERT INTO lead_enrichments (id, lead_id, domain, linkedin_url, technology_stack_json, estimated_arr, ai_summary, suggested_pitch) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
        (
            "enr-10492",
            "LEAD-10492",
            "datascale.io",
            "https://linkedin.com/in/sarah-lin-datascale",
            r#"["AWS", "Kubernetes", "PostgreSQL", "Datadog", "Snowflake", "React"]"#,
            45000000.0,
            "High-intent enterprise buyer actively replacing legacy compliance agents. 250+ engineering headcount. Immediate budgetary authority for Q3 rollout.",
            "Emphasize local-first offline SQLite WAL architecture, zero cloud telemetry leak, and seamless petgraph multi-agent pipeline orchestration.",
        ),
    )?;

    Ok(())
}
