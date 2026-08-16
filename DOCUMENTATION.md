# Comprehensive User Guide & Technical Manual: Omnichannel Lead Capturer (`Teal Horizon`)

Welcome to the comprehensive documentation manual for **Teal Horizon** (High-Velocity Inbound Lead Ingestion Gateway, 15-Point Lead Matrix, Predictive Intent Scoring, and 1-Click Instant Sales Outreach Workstation).

---

## 1. Executive Overview & Problem Solved

B2B sales organizations lose up to 50% of inbound leads due to delayed response times and incomplete lead qualification. Leads arriving from website webhooks, Typeform submissions, LinkedIn lead gen forms, and Calendly invites often languish in disconnected inboxes.

**Teal Horizon** captures and converts leads instantly with:
1. **Multi-Source Inbound Webhook Listener**: Embedded HTTP listener capturing lead submissions across Web, Typeform, LinkedIn, and Zapier in real time.
2. **15-Point Lead Scoring Matrix**: Automatically evaluates company size, industry relevance, budget, decision-maker authority, and timeline.
3. **Predictive Buying Intent Engine**: Uses local AI heuristics and LLM classifiers to score conversion probability ($0 \rightarrow 100\%$).
4. **1-Click Outreach Dispatcher**: Pre-generates personalized first-touch email and LinkedIn connection drafts tailored to the lead's exact inquiry.

---

## 2. System Architecture & Processing Pipeline

```mermaid
graph TD
    A["Inbound Lead Webhooks (Webforms, LinkedIn, Typeform)"] --> B["Embedded Lead Ingestion Gateway"]
    B --> C["Data Deduplication & Email Normalizer"]
    C --> D["15-Point Scoring Matrix & Intent Classifier"]
    D --> E["SQLite WAL Local CRM"]
    E --> F["React 19 Tri-Zone Lead Cockpit"]
    F --> G["AI Personalized Outreach Generator"]
    G --> H["1-Click Email / CRM Dispatch"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  TEAL HORIZON v2.0  [🟢 Ingestion Active] [⭐ Hot Leads (Score >80): 12] [⚡ Response: <5m]   |
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: LEAD STREAM |  ZONE 2: LEAD DOSSIER & MATRIX        |  ZONE 3: AI OUTREACH DISPATCH   |
|                      |                                       |                                 |
|  📥 [Inbound Queue]  |  Lead: Alexander Wright               |  [AI Hyper-Personalized Pitch]  |
|  • Alex Wright (94%) |  Company: NextGen Robotics (50-200)   |  Tone: Consultative & Direct    |
|    "Needs API quota" |  Role: VP of Engineering              |                                 |
|  • Elena Rostova (81)|                                       |  "Hi Alexander,                 |
|    "Demo request"    |  15-Point Qualification Matrix:       |   Noticed NextGen Robotics is   |
|  • Mike Chang (42%)  |  • Budget: $50k+ (Verified)           |   expanding its robotic fleet..."|
|    "Student inquiry" |  • Authority: Decision Maker (C-Level)|                                 |
|                      |  • Need: High (API quota limits)      |  [1-Click Channel Dispatch]     |
|  [ Filter Hot Leads ]|  • Timeline: Immediate (< 14 days)    |  [📧 Send Email] [💼 LinkedIn]  |
|  [ Filter Enterprise]|                                       |  [📞 Schedule Call via Cal.com] |
+----------------------+---------------------------------------+---------------------------------+
```

### Zone 1: Inbound Lead Queue & Scoring Triage
- Filter by lead quality (*Hot >80, Warm 50-79, Cold <50*).
- Live counter of response speed against company SLA targets.

### Zone 2: Lead Dossier & 15-Point Matrix
- Company profile, employee count, estimated annual revenue, and inquiry message.
- Score breakdown showing exactly how points were assigned across the qualification matrix.

### Zone 3: AI Outreach Engine & Multi-Channel Dispatch
- 1-click dispatch to SendGrid, Gmail, Outlook, or webhook into Salesforce/HubSpot.

---

## 4. Step-by-Step User Workflows

### 4.1 Capturing & Engaging a New Inbound Lead
1. A new lead appears in Zone 1 with an instant notification and Intent Score.
2. Click the lead to view their 15-Point Matrix breakdown in Zone 2.
3. Review the AI-generated outreach email draft in Zone 3.
4. Click **📧 Send Email** to initiate contact within 60 seconds of form submission.

---

## 5. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    company_name TEXT NOT NULL,
    company_size TEXT,
    job_title TEXT,
    inquiry_message TEXT,
    lead_source TEXT NOT NULL, -- 'webform', 'linkedin', 'typeform'
    score INTEGER NOT NULL DEFAULT 0,
    intent_tier TEXT NOT NULL DEFAULT 'warm', -- 'hot', 'warm', 'cold'
    status TEXT NOT NULL DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'disqualified'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_leads_score ON leads(score DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
```

---

## 6. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_lead_stream` | `{ filter_tier: String }` | `Vec<LeadRecord>` |
| `score_incoming_lead` | `{ lead_data: RawLeadInput }` | `ScoredLeadResponse` |
| `generate_outreach_pitch` | `{ lead_id: String, tone: String }` | `OutreachDraftPayload` |
| `dispatch_lead_email` | `{ lead_id: String, subject: String, body: String }` | `Result<(), String>` |
