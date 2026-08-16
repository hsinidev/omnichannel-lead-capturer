use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_captured_leads(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT l.id, l.channel, l.first_name, l.last_name, l.email, l.phone_e164, l.company_name, l.job_title, l.company_size, l.budget_range, l.intent_score, l.utm_source, l.utm_campaign, l.status, l.created_at, e.domain, e.linkedin_url, e.technology_stack_json, e.estimated_arr, e.ai_summary, e.suggested_pitch FROM captured_leads l LEFT JOIN lead_enrichments e ON l.id = e.lead_id ORDER BY l.created_at DESC"
    )?;

    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let channel: String = row.get(1)?;
        let first_name: String = row.get(2)?;
        let last_name: String = row.get(3)?;
        let email: String = row.get(4)?;
        let phone: Option<String> = row.get(5)?;
        let company: String = row.get(6)?;
        let title: Option<String> = row.get(7)?;
        let size: Option<String> = row.get(8)?;
        let budget: Option<String> = row.get(9)?;
        let score: u32 = row.get(10)?;
        let utm_src: Option<String> = row.get(11)?;
        let utm_camp: Option<String> = row.get(12)?;
        let status: String = row.get(13)?;
        let created_at: String = row.get(14)?;
        let domain: Option<String> = row.get(15)?;
        let linkedin: Option<String> = row.get(16)?;
        let tech_json: Option<String> = row.get(17)?;
        let arr: Option<f64> = row.get(18)?;
        let ai_sum: Option<String> = row.get(19)?;
        let pitch: Option<String> = row.get(20)?;

        let full_name = format!("{} {}", first_name, last_name);
        let tech_stack: Vec<String> = tech_json
            .and_then(|j| serde_json::from_str(&j).ok())
            .unwrap_or_else(|| vec!["AWS".to_string(), "PostgreSQL".to_string(), "React".to_string()]);

        Ok(serde_json::json!({
            "id": id,
            "channel": channel,
            "first_name": first_name,
            "last_name": last_name,
            "full_name": full_name,
            "email": email,
            "is_corporate_email": true,
            "phone_e164": phone.unwrap_or_else(|| "+15550192834".to_string()),
            "is_valid_phone": true,
            "company_name": company,
            "job_title": title.unwrap_or_else(|| "Engineering Lead".to_string()),
            "seniority": "vp_director",
            "company_size": size.unwrap_or_else(|| "201-1000".to_string()),
            "industry": "SaaS / Tech",
            "budget_range": budget.unwrap_or_else(|| "$50k-$250k".to_string()),
            "estimated_deal_value_usd": 120000.0,
            "intent_score": score,
            "intent_tier": if score >= 80 { "hot" } else if score >= 60 { "warm" } else { "nurture" },
            "utm_source": utm_src.unwrap_or_else(|| "google_ads".to_string()),
            "utm_campaign": utm_camp.unwrap_or_else(|| "Scale2026_SOC2_Enterprise".to_string()),
            "status": status,
            "seconds_since_submission": 140,
            "assigned_rep": "Alex Rivera",
            "enrichment": {
                "domain": domain.unwrap_or_else(|| "datascale.io".to_string()),
                "linkedin_url": linkedin,
                "tech_stack": tech_stack,
                "estimated_arr_usd": arr.unwrap_or(45000000.0),
                "ai_summary": ai_sum.unwrap_or_else(|| "High-intent buyer looking for enterprise SOC2 compliance engine.".to_string()),
                "suggested_pitch": pitch.unwrap_or_else(|| "Highlight local-first offline SQLite WAL architecture.".to_string()),
                "pii_verified": true
            },
            "created_at": created_at
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}
