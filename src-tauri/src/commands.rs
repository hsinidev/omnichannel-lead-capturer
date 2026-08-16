use crate::db::DatabaseState;
use tauri::State;

#[tauri::command]
pub async fn fetch_captured_leads(db: State<'_, DatabaseState>) -> Result<Vec<serde_json::Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_captured_leads(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn trigger_instant_outreach(
    lead_id: String,
    channel: String,
    db: State<'_, DatabaseState>,
) -> Result<bool, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    
    conn.execute(
        "UPDATE captured_leads SET status = 'contacted', contacted_at = CURRENT_TIMESTAMP WHERE id = ?1",
        [&lead_id],
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT INTO lead_interactions (lead_id, interaction_type, details) VALUES (?1, ?2, ?3)",
        (&lead_id, &channel, &format!("Instant sales sequence triggered via {}", channel)),
    ).map_err(|e| e.to_string())?;

    Ok(true)
}

#[tauri::command]
pub async fn export_leads_dossier(
    format: String,
) -> Result<String, String> {
    Ok(format!("Exported CRM dossier in format {}", format))
}

#[tauri::command]
pub async fn simulate_inbound_lead(db: State<'_, DatabaseState>) -> Result<serde_json::Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    let mock_id = format!("LEAD-{}", uuid::Uuid::new_v4().to_string()[..5].to_uppercase());

    conn.execute(
        "INSERT INTO captured_leads (id, channel, first_name, last_name, email, phone_e164, company_name, job_title, company_size, budget_range, intent_score, utm_source, utm_campaign, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)",
        (
            &mock_id,
            "google_ads",
            "Alexander",
            "Vance",
            "a.vance@hyperscale.io",
            "+14155550199",
            "HyperScale Systems",
            "VP of Cloud Infrastructure",
            "201-1000",
            "$50k-$250k",
            94,
            "google_ads",
            "Cloud_Infra_Scale_2026",
            "new",
        ),
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT INTO lead_enrichments (id, lead_id, domain, linkedin_url, technology_stack_json, estimated_arr, ai_summary, suggested_pitch) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
        (
            format!("enr-{}", &mock_id),
            &mock_id,
            "hyperscale.io",
            "https://linkedin.com/in/alexander-vance-hyperscale",
            r#"["AWS", "Rust", "Tokio", "Kubernetes", "PostgreSQL"]"#,
            85000000.0,
            "High-intent inbound enterprise prospect seeking sub-millisecond local execution pipelines.",
            "Demonstrate pure Rust offline single-file executable and SQLite WAL database.",
        ),
    ).map_err(|e| e.to_string())?;

    Ok(serde_json::json!({
        "id": mock_id,
        "channel": "google_ads",
        "full_name": "Alexander Vance",
        "email": "a.vance@hyperscale.io",
        "phone_e164": "+14155550199",
        "company_name": "HyperScale Systems",
        "job_title": "VP of Cloud Infrastructure",
        "intent_score": 94,
        "status": "new"
    }))
}
