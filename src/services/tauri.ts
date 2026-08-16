import { 
  LeadItemDTO, 
  LeadMetricsDTO, 
  OutreachPayload 
} from '../types/ipc';

// Detect if running inside native Tauri v2 shell
export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const INITIAL_METRICS: LeadMetricsDTO = {
  total_captured: 1842,
  hot_leads_count: 48,
  avg_ingest_ms: 1.4,
  sla_compliance_rate: 96.2,
  pipeline_value_usd: 4820000.0,
  converted_today_count: 14,
};

export const DEFAULT_LEADS: LeadItemDTO[] = [
  {
    id: 'LEAD-10492',
    channel: 'typeform',
    first_name: 'Sarah',
    last_name: 'Lin',
    full_name: 'Sarah Lin',
    email: 's.lin@datascale.io',
    is_corporate_email: true,
    phone_e164: '+15550192834',
    is_valid_phone: true,
    company_name: 'DataScale Inc',
    job_title: 'VP of Systems Engineering',
    seniority: 'vp_director',
    company_size: '201-1000',
    industry: 'SaaS / Tech',
    budget_range: '$50k-$250k',
    estimated_deal_value_usd: 120000.0,
    intent_score: 96,
    intent_tier: 'hot',
    utm_source: 'google_ads',
    utm_campaign: 'Scale2026_SOC2_Enterprise',
    status: 'new',
    seconds_since_submission: 140, // 2m 20s (Golden 5m window)
    assigned_rep: 'Alex Rivera',
    enrichment: {
      domain: 'datascale.io',
      linkedin_url: 'https://linkedin.com/in/sarah-lin-datascale',
      tech_stack: ['AWS', 'Kubernetes', 'PostgreSQL', 'Datadog', 'Snowflake', 'React'],
      estimated_arr_usd: 45000000.0,
      ai_summary: 'High-intent enterprise buyer actively replacing legacy compliance agents. 250+ engineering headcount. Immediate budgetary authority for Q3 rollout.',
      suggested_pitch: 'Emphasize local-first offline SQLite WAL architecture, zero cloud telemetry leak, and seamless petgraph multi-agent pipeline orchestration.',
      pii_verified: true,
    },
    created_at: new Date(Date.now() - 140000).toISOString(),
  },
  {
    id: 'LEAD-10493',
    channel: 'meta_ads',
    first_name: 'Marcus',
    last_name: 'Zhao',
    full_name: 'Marcus Zhao',
    email: 'marcus.zhao@vortextrading.com',
    is_corporate_email: true,
    phone_e164: '+14155550192',
    is_valid_phone: true,
    company_name: 'Vortex Trading Global',
    job_title: 'Head of Quantitative Infrastructure',
    seniority: 'vp_director',
    company_size: '51-200',
    industry: 'Fintech',
    budget_range: '$250k+',
    estimated_deal_value_usd: 240000.0,
    intent_score: 88,
    intent_tier: 'hot',
    utm_source: 'meta_ads',
    utm_campaign: 'Fintech_HighFrequency_Orchestration',
    status: 'new',
    seconds_since_submission: 260, // 4m 20s
    assigned_rep: 'Sarah Chen',
    enrichment: {
      domain: 'vortextrading.com',
      linkedin_url: 'https://linkedin.com/in/marcus-zhao-vortex',
      tech_stack: ['Rust', 'Tokio', 'C++', 'Kafka', 'ClickHouse', 'FIX Protocol'],
      estimated_arr_usd: 120000000.0,
      ai_summary: 'High-frequency algorithmic fund looking for sub-millisecond local execution gates with SIMD graph traversals. Zero cloud vendor tolerance.',
      suggested_pitch: 'Highlight pure Rust embedded backend with zero latency IPC, local Ed25519 cryptographic signing, and DPAPI key protection.',
      pii_verified: true,
    },
    created_at: new Date(Date.now() - 260000).toISOString(),
  },
  {
    id: 'LEAD-10494',
    channel: 'linkedin',
    first_name: 'Elena',
    last_name: 'Ward',
    full_name: 'Elena Ward',
    email: 'elena.ward@apexhealth.org',
    is_corporate_email: true,
    phone_e164: '+442079460192',
    is_valid_phone: true,
    company_name: 'Apex Health Systems',
    job_title: 'Chief Information Security Officer',
    seniority: 'c_level',
    company_size: '1000+',
    industry: 'Healthcare',
    budget_range: '$50k-$250k',
    estimated_deal_value_usd: 180000.0,
    intent_score: 92,
    intent_tier: 'hot',
    utm_source: 'linkedin',
    utm_campaign: 'HIPAA_AirGapped_AI_Security',
    status: 'new',
    seconds_since_submission: 340, // 5m 40s (SLA warning)
    assigned_rep: 'Alex Rivera',
    enrichment: {
      domain: 'apexhealth.org',
      linkedin_url: 'https://linkedin.com/in/elena-ward-apex',
      tech_stack: ['Azure Healthcare APIs', 'Epic Systems', 'FHIR', 'Docker', 'Kubernetes'],
      estimated_arr_usd: 850000000.0,
      ai_summary: 'C-Level decision maker requiring air-gapped local LLM inference (deepseek-r1 / llama3.2) with strict Presidio PII scrubbing for patient data.',
      suggested_pitch: 'Pitch 100% offline standalone Windows single-file executable with air-gapped local Ollama integration and HIPAA-grade local audit vault.',
      pii_verified: true,
    },
    created_at: new Date(Date.now() - 340000).toISOString(),
  },
  {
    id: 'LEAD-10488',
    channel: 'webflow',
    first_name: 'David',
    last_name: 'Miller',
    full_name: 'David Miller',
    email: 'd.miller@linearlogistics.com',
    is_corporate_email: true,
    phone_e164: '+13125550183',
    is_valid_phone: true,
    company_name: 'Linear Logistics Group',
    job_title: 'Director of Operational Efficiency',
    seniority: 'vp_director',
    company_size: '201-1000',
    industry: 'Manufacturing',
    budget_range: '$10k-$50k',
    estimated_deal_value_usd: 45000.0,
    intent_score: 74,
    intent_tier: 'warm',
    utm_source: 'webflow',
    utm_campaign: 'SupplyChain_Document_Automation',
    status: 'contacted',
    seconds_since_submission: 1800,
    assigned_rep: 'Sarah Chen',
    enrichment: {
      domain: 'linearlogistics.com',
      tech_stack: ['SAP ERP', 'Salesforce', 'PowerBI', 'Twilio'],
      estimated_arr_usd: 62000000.0,
      ai_summary: 'Automating multi-carrier freight receipt extraction and OCR triage. Initial phone qualification completed.',
      suggested_pitch: 'Demonstrate automated batch invoice parsing with Amber Ledger Pro engine.',
      pii_verified: true,
    },
    created_at: new Date(Date.now() - 1800000).toISOString(),
    contacted_at: new Date(Date.now() - 1200000).toISOString(),
  }
];

// Bridge to Tauri IPC or Local Simulation
export async function fetchCapturedLeads(): Promise<LeadItemDTO[]> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<LeadItemDTO[]>('fetch_captured_leads');
    } catch (e) {
      console.warn('Tauri IPC fetch_captured_leads fallback:', e);
    }
  }
  return DEFAULT_LEADS;
}

export async function triggerInstantOutreach(payload: OutreachPayload): Promise<boolean> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<boolean>('trigger_instant_outreach', { 
        leadId: payload.lead_id, 
        channel: payload.channel 
      });
    } catch (e) {
      console.warn('Tauri IPC trigger_instant_outreach fallback:', e);
    }
  }
  return true;
}

export async function exportLeadsDossier(format: string): Promise<string> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<string>('export_leads_dossier', { format });
    } catch (e) {
      console.warn('Tauri IPC export_leads_dossier fallback:', e);
    }
  }
  return `Exported CRM dossier in ${format} format.`;
}
