# Omnichannel Lead Capturer & Local CRM (`Teal Horizon`)

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-08-teal?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Gateway](https://img.shields.io/badge/Rust-Port%208088%20Axum-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![Speed to Lead](https://img.shields.io/badge/Speed--to--Lead-Golden%205m%20SLA-emerald?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**High-Velocity Inbound Lead Ingestion Gateway, 15-Point Lead Matrix, Predictive Intent Scoring, and 1-Click Instant Sales Outreach Workstation.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Omnichannel Lead Capturer (`Teal Horizon`)** is a zero-latency, local-first inbound lead management command center designed for Enterprise Sales Development Representatives (SDRs), Growth Marketers, and Revenue Operations Leads. Built with **Tauri v2**, an embedded **Rust Webhook Gateway on port `:8088`**, **SQLite WAL storage**, and a **React 19 High-Density Slate Cockpit**, it normalizes multi-source payloads (Meta Ads, Google Ads, Typeform, LinkedIn, Webflow) in sub-2ms, computes instant predictive intent scores, formats international phone numbers into standardized E.164 format, and triggers instant 1-click SIP calls and personalized email sequences within the critical 5-minute Golden Window.

---

## 🎨 Visual Identity: "Teal Horizon"

- **Obsidian Base (`#050a0e`)**: Deep obsidian canvas for zero-fatigue high-velocity multi-screen triage.
- **Slate Panel (`#0b131b` / `#121e2a`)**: Elevated dark slate workstation docks and containers.
- **Velocity Teal (`#0d9488` / `#14b8a6`)**: Active channels, network telemetry, and primary interface accents.
- **Hot Conversion Mint (`#10b981`)**: Golden 5m SLA countdown timers and verified E.164 telecommunication badges.
- **High Intent Flame (`#f59e0b`)**: Predictive intent flame scoring badges (80-100 Hot).
- **SLA Breach Warning (`#f43f5e`)**: Real-time triage urgency alerts.

---


---

## 📸 Application Showcase

![Omnichannel Lead Capturer & Local CRM (`Teal Horizon`)](./project  8.png)

---

## 🌟 Key Capabilities & Highlights

- ⚡ **Port :8088 Embedded Webhook Gateway**: Sub-2ms HTTP ingestion with HMAC signature validation and automated payload deduplication.
- 🎛️ **15-Point Granular Filter Matrix Engine**: Filter by ad channel, predictive intent score (0-100), declared budget range ($10k to $250k+), company headcount, corporate MX verification, valid E.164 phone numbers, and UTM campaign tags.
- ⏱️ **Real-Time Speed-to-Lead SLA Stopwatch**: Live ticking stopwatch counters with pulsating visual alerts for the 5-minute Golden Sales Window.
- 🧠 **Multi-Model Predictive Intent & Dossier Synthesis**: Enriches leads with company tech stacks, estimated revenue, executive qualification summaries, and tailored 30-second phone pitches.
- 📞 **1-Click Instant Sales Outreach Deck**: Instant Twilio SIP phone dialing, AI-personalized email draft openers, and direct Calendly demo scheduling.
- 📊 **Multi-Format CRM Data Pipeline**: 1-click export to Salesforce/HubSpot CSV (`.csv`), Executive Intelligence Dossier (`.md`), Ingestion Stream JSON (`.json`), or Printable Briefing Slip (`.pdf`).
- 📦 **100% Offline Standalone Windows Executable**: Zero cloud reliance with embedded SQLite WAL database.

---

## 🏗️ Architecture & Data Pipeline

```mermaid
graph TD
    A["Omnichannel Inbound (Meta, Google, Typeform, Webflow)"] -->|"POST /v1/lead/ingest"| B["Rust Embedded Gateway (:8088)"]
    B --> C["E.164 Phone Normalizer & Corporate MX Check"]
    C --> D["15-Point Matrix & Intent Scoring Engine"]
    D --> E["SQLite WAL Database (omnichannel_leads.db)"]
    
    E --> F["Tauri v2 IPC Event Stream"]
    F --> G["React 19 Teal Horizon Cockpit"]
    
    G --> H["Real-Time Stream with 5m Golden SLA Timer"]
    G --> I["Deep Lead Dossier & AI Pitch Angle"]
    
    I --> J{"1-Click Outreach Action"}
    J -->|"SIP Call"| K["Twilio WebRTC Voice Bridge"]
    J -->|"AI Email"| L["SendGrid Personalized Dispatch"]
    J -->|"Demo Book"| M["Calendly Calendar Sync"]
```

---

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `captured_leads` | Ingested lead profiles, channel sources, contact info, and intent scores | `idx_leads_intent`, `idx_leads_email` |
| `lead_enrichments` | Company domain, LinkedIn profiles, tech stack JSON, and AI summaries | `PRIMARY KEY (id)` |
| `lead_interactions` | Immutable interaction history (calls, emails, demo notes) | `PRIMARY KEY (id)` |

---

## 📦 Dual-Distribution Directory Structure

```
apps/08-omnichannel-lead-capturer/dist/
├── desktop/
│   └── 08-omnichannel-lead-capturer.exe   # Standalone Offline Windows Executable
└── web/
    ├── index.html                         # Production SPA entrypoint
    ├── profile.png                        # Developer Avatar Asset
    └── assets/                            # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
