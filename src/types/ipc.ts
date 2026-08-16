export type LeadChannel = 'meta_ads' | 'google_ads' | 'typeform' | 'linkedin' | 'webflow' | 'custom';
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'meeting_booked' | 'disqualified';
export type IntentTier = 'hot' | 'warm' | 'nurture' | 'cold';

export interface LeadEnrichmentDTO {
  domain: string;
  linkedin_url?: string;
  tech_stack: string[];
  estimated_arr_usd: number;
  ai_summary: string;
  suggested_pitch: string;
  pii_verified: boolean;
}

export interface LeadItemDTO {
  id: string;
  channel: LeadChannel;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  is_corporate_email: boolean;
  phone_e164: string;
  is_valid_phone: boolean;
  company_name: string;
  job_title: string;
  seniority: 'c_level' | 'vp_director' | 'manager' | 'ic';
  company_size: string;
  industry: string;
  budget_range: string;
  estimated_deal_value_usd: number;
  intent_score: number; // 0 - 100
  intent_tier: IntentTier;
  utm_source: string;
  utm_campaign: string;
  status: LeadStatus;
  seconds_since_submission: number;
  assigned_rep: string;
  enrichment: LeadEnrichmentDTO;
  created_at: string;
  contacted_at?: string;
}

export interface OutreachPayload {
  lead_id: string;
  channel: 'call_sip' | 'email_intro' | 'book_calendar';
  message?: string;
}

export interface FilterMatrixState {
  searchQuery: string;
  channels: LeadChannel[];
  intentTiers: IntentTier[];
  minIntentScore: number;
  budgetRanges: string[];
  companySizes: string[];
  status: LeadStatus | 'all';
  slaWindow: 'all' | 'golden_5m' | 'under_15m' | 'breached';
  corporateEmailOnly: boolean;
  phoneValidOnly: boolean;
  industries: string[];
  seniorities: string[];
  assignedRep: string;
}

export interface LeadMetricsDTO {
  total_captured: number;
  hot_leads_count: number;
  avg_ingest_ms: number;
  sla_compliance_rate: number; // e.g. 94.8%
  pipeline_value_usd: number;
  converted_today_count: number;
}
