import React, { useState, useEffect } from 'react';
import { 
  LeadItemDTO, 
  LeadMetricsDTO, 
  FilterMatrixState, 
  LeadStatus,
  OutreachPayload
} from './types/ipc';
import { 
  fetchCapturedLeads, 
  triggerInstantOutreach, 
  DEFAULT_LEADS, 
  INITIAL_METRICS 
} from './services/tauri';
import { TopCommandHeader } from './components/TopCommandHeader';
import { LeftFilterSidebar } from './components/LeftFilterSidebar';
import { CenterLeadDossier } from './components/CenterLeadDossier';
import { RightAnalyticsDrawer } from './components/RightAnalyticsDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';

export const App: React.FC = () => {
  const [leads, setLeads] = useState<LeadItemDTO[]>(DEFAULT_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(DEFAULT_LEADS[0]?.id || null);
  const [metrics, setMetrics] = useState<LeadMetricsDTO>(INITIAL_METRICS);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  const initialFilterState: FilterMatrixState = {
    searchQuery: '',
    channels: [],
    intentTiers: [],
    minIntentScore: 0,
    budgetRanges: [],
    companySizes: [],
    status: 'all',
    slaWindow: 'all',
    corporateEmailOnly: false,
    phoneValidOnly: false,
    industries: [],
    seniorities: [],
    assignedRep: 'all',
  };

  const [filters, setFilters] = useState<FilterMatrixState>(initialFilterState);

  // Load initial leads from Tauri / SQLite or mock
  useEffect(() => {
    fetchCapturedLeads().then((data) => {
      if (data && data.length > 0) {
        setLeads(data);
        setSelectedLeadId(data[0].id);
      }
    });
  }, []);

  // Tick second counters on pending leads for real-time SLA stopwatch
  useEffect(() => {
    const timer = setInterval(() => {
      setLeads((prevLeads) =>
        prevLeads.map((l) =>
          l.status === 'new'
            ? { ...l, seconds_since_submission: l.seconds_since_submission + 1 }
            : l
        )
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectLead = (id: string) => {
    setSelectedLeadId(id);
  };

  const handleUpdateFilters = (newFilters: Partial<FilterMatrixState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilterState);
  };

  const handleStatusChange = (leadId: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status, contacted_at: new Date().toISOString() } : l))
    );
  };

  const handleTriggerOutreach = async (
    leadId: string,
    channel: 'call_sip' | 'email_intro' | 'book_calendar'
  ) => {
    const payload: OutreachPayload = { lead_id: leadId, channel };
    await triggerInstantOutreach(payload);
  };

  const handleSimulateInbound = () => {
    const channels = ['typeform', 'meta_ads', 'google_ads', 'linkedin', 'webflow'] as const;
    const randomCh = channels[Math.floor(Math.random() * channels.length)];
    const mockId = `LEAD-${Math.floor(10500 + Math.random() * 900)}`;

    const names = [
      { first: 'Alexander', last: 'Vance', title: 'VP of Cloud Infrastructure', company: 'HyperScale Systems', arr: 85000000, industry: 'SaaS / Tech', budget: '$50k-$250k', deal: 145000 },
      { first: 'Clara', last: 'Oswald', title: 'Chief Product Officer', company: 'NovaTech Financia', arr: 210000000, industry: 'Fintech', budget: '$250k+', deal: 280000 },
      { first: 'Julian', last: 'Thorne', title: 'Head of Data Compliance', company: 'BioGen Therapeutics', arr: 340000000, industry: 'Healthcare', budget: '$50k-$250k', deal: 195000 },
    ];

    const pick = names[Math.floor(Math.random() * names.length)];

    const newLead: LeadItemDTO = {
      id: mockId,
      channel: randomCh,
      first_name: pick.first,
      last_name: pick.last,
      full_name: `${pick.first} ${pick.last}`,
      email: `${pick.first.toLowerCase()}.${pick.last.toLowerCase()}@${pick.company.toLowerCase().replace(/\s+/g, '')}.com`,
      is_corporate_email: true,
      phone_e164: `+1415${Math.floor(1000000 + Math.random() * 9000000)}`,
      is_valid_phone: true,
      company_name: pick.company,
      job_title: pick.title,
      seniority: 'vp_director',
      company_size: '201-1000',
      industry: pick.industry,
      budget_range: pick.budget,
      estimated_deal_value_usd: pick.deal,
      intent_score: Math.floor(82 + Math.random() * 17),
      intent_tier: 'hot',
      utm_source: randomCh,
      utm_campaign: 'Enterprise_Inbound_2026',
      status: 'new',
      seconds_since_submission: 0,
      assigned_rep: 'Alex Rivera',
      enrichment: {
        domain: `${pick.company.toLowerCase().replace(/\s+/g, '')}.com`,
        linkedin_url: `https://linkedin.com/in/${pick.first.toLowerCase()}-${pick.last.toLowerCase()}`,
        tech_stack: ['Rust', 'AWS', 'Kubernetes', 'PostgreSQL', 'Docker'],
        estimated_arr_usd: pick.arr,
        ai_summary: `Newly ingested high-velocity inbound lead via ${randomCh.toUpperCase()}. Ready for instant 5m golden SLA triage.`,
        suggested_pitch: 'Highlight pure Rust local execution, SQLite WAL storage, and zero data leakage.',
        pii_verified: true,
      },
      created_at: new Date().toISOString(),
    };

    setLeads((prev) => [newLead, ...prev]);
    setSelectedLeadId(newLead.id);
    setMetrics((prev) => ({
      ...prev,
      total_captured: prev.total_captured + 1,
      hot_leads_count: prev.hot_leads_count + 1,
      pipeline_value_usd: prev.pipeline_value_usd + pick.deal,
    }));
  };

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || null;

  return (
    <div className="flex flex-col h-screen w-screen bg-[#050a0e] text-[#f8fafc] overflow-hidden">
      {/* Top Command Bar */}
      <TopCommandHeader
        metrics={metrics}
        onSimulateInbound={handleSimulateInbound}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left 15-Point Filter Sidebar & Inbound Queue */}
        <LeftFilterSidebar
          leads={leads}
          selectedLeadId={selectedLeadId}
          onSelectLead={handleSelectLead}
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
        />

        {/* Center Lead Dossier & 1-Click Outreach Station */}
        <CenterLeadDossier
          lead={selectedLead}
          onStatusChange={handleStatusChange}
          onTriggerOutreach={handleTriggerOutreach}
        />

        {/* Right Analytics Drawer & CRM Exporters */}
        <RightAnalyticsDrawer
          leads={leads}
          selectedLead={selectedLead}
        />
      </div>

      {/* Developer Branding Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
};
