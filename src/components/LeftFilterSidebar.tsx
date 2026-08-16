import React from 'react';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  Flame, 
  Clock, 
  Building2, 
  Globe
} from 'lucide-react';
import { 
  FilterMatrixState, 
  LeadItemDTO, 
  LeadChannel, 
  LeadStatus 
} from '../types/ipc';

interface LeftFilterSidebarProps {
  leads: LeadItemDTO[];
  selectedLeadId: string | null;
  onSelectLead: (id: string) => void;
  filters: FilterMatrixState;
  onUpdateFilters: (newFilters: Partial<FilterMatrixState>) => void;
  onResetFilters: () => void;
}

export const LeftFilterSidebar: React.FC<LeftFilterSidebarProps> = ({
  leads,
  selectedLeadId,
  onSelectLead,
  filters,
  onUpdateFilters,
  onResetFilters,
}) => {
  // Format seconds to mm:ss or hh:mm
  const formatSlaTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    if (m < 60) {
      return `${m}m ${s.toString().padStart(2, '0')}s`;
    }
    const h = Math.floor(m / 60);
    return `${h}h ${m % 60}m`;
  };

  const getChannelBadge = (channel: LeadChannel) => {
    switch (channel) {
      case 'typeform':
        return <span className="bg-purple-950/40 text-purple-300 border border-purple-500/40 px-1.5 py-0.5 rounded text-[10px] font-mono">Typeform</span>;
      case 'meta_ads':
        return <span className="bg-blue-950/40 text-blue-300 border border-blue-500/40 px-1.5 py-0.5 rounded text-[10px] font-mono">Meta Ads</span>;
      case 'google_ads':
        return <span className="bg-amber-950/40 text-amber-300 border border-amber-500/40 px-1.5 py-0.5 rounded text-[10px] font-mono">Google Ads</span>;
      case 'linkedin':
        return <span className="bg-sky-950/40 text-sky-300 border border-sky-500/40 px-1.5 py-0.5 rounded text-[10px] font-mono">LinkedIn</span>;
      case 'webflow':
        return <span className="bg-teal-950/40 text-teal-300 border border-teal-500/40 px-1.5 py-0.5 rounded text-[10px] font-mono">Webflow</span>;
      default:
        return <span className="bg-gray-800 text-gray-300 px-1.5 py-0.5 rounded text-[10px] font-mono">Custom</span>;
    }
  };

  const toggleChannel = (ch: LeadChannel) => {
    const next = filters.channels.includes(ch)
      ? filters.channels.filter(c => c !== ch)
      : [...filters.channels, ch];
    onUpdateFilters({ channels: next });
  };

  // Filter leads based on active 15-point matrix
  const filteredLeads = leads.filter((lead) => {
    if (filters.status !== 'all' && lead.status !== filters.status) return false;
    if (filters.channels.length > 0 && !filters.channels.includes(lead.channel)) return false;
    if (lead.intent_score < filters.minIntentScore) return false;
    if (filters.corporateEmailOnly && !lead.is_corporate_email) return false;
    if (filters.phoneValidOnly && !lead.is_valid_phone) return false;

    if (filters.slaWindow === 'golden_5m' && lead.seconds_since_submission > 300) return false;
    if (filters.slaWindow === 'under_15m' && lead.seconds_since_submission > 900) return false;
    if (filters.slaWindow === 'breached' && lead.seconds_since_submission <= 300) return false;

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const match = 
        lead.full_name.toLowerCase().includes(q) ||
        lead.company_name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.job_title.toLowerCase().includes(q) ||
        lead.utm_campaign.toLowerCase().includes(q);
      if (!match) return false;
    }

    return true;
  });

  return (
    <aside className="w-84 bg-[#0b131b] border-r border-[#1e2f40] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header & Search */}
      <div className="p-3 border-b border-[#1e2f40] bg-[#070e14] space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#14b8a6]" />
            <span>15-Point Lead Matrix</span>
          </div>
          <button
            onClick={onResetFilters}
            className="text-[11px] text-[#94a3b8] hover:text-[#14b8a6] flex items-center space-x-1 transition"
            title="Reset matrix filters"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Search Field */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#94a3b8] absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Search Name, Company, UTM, Email..."
            value={filters.searchQuery}
            onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
            className="w-full bg-[#121e2a] text-xs text-white placeholder-[#94a3b8] pl-8 pr-2.5 py-1.5 rounded border border-[#1e2f40] focus:outline-none focus:border-[#14b8a6]"
          />
        </div>

        {/* Status Mode Tabs */}
        <div className="grid grid-cols-4 gap-1 bg-[#121e2a] p-0.5 rounded border border-[#1e2f40] text-[10px] font-mono">
          {(['all', 'new', 'contacted', 'qualified'] as const).map((st) => (
            <button
              key={st}
              onClick={() => onUpdateFilters({ status: st as LeadStatus | 'all' })}
              className={`py-1 text-center rounded capitalize transition font-semibold ${
                filters.status === st
                  ? 'bg-[#0d9488] text-white'
                  : 'text-[#94a3b8] hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Matrix Dimension Toggles */}
      <div className="p-3 border-b border-[#1e2f40] bg-[#091118] space-y-3 text-[11px] overflow-y-auto max-h-48">
        {/* Ingestion Channels */}
        <div>
          <div className="text-[10px] text-[#94a3b8] font-mono uppercase font-bold mb-1.5">
            Inbound Ad Channel
          </div>
          <div className="flex flex-wrap gap-1">
            {(['typeform', 'meta_ads', 'google_ads', 'linkedin', 'webflow'] as const).map((ch) => {
              const active = filters.channels.includes(ch);
              return (
                <button
                  key={ch}
                  onClick={() => toggleChannel(ch)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono capitalize transition border ${
                    active
                      ? 'bg-[#0d9488]/30 text-[#14b8a6] border-[#0d9488]'
                      : 'bg-[#121e2a] text-[#94a3b8] border-[#1e2f40] hover:border-[#94a3b8]'
                  }`}
                >
                  {ch.replace('_', ' ')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimum Intent Score Slider */}
        <div>
          <div className="flex items-center justify-between text-[10px] text-[#94a3b8] font-mono uppercase font-bold mb-1">
            <span>Min Intent Score</span>
            <span className="text-[#f59e0b] font-mono font-bold">{filters.minIntentScore} / 100</span>
          </div>
          <input
            type="range"
            min="0"
            max="95"
            step="5"
            value={filters.minIntentScore}
            onChange={(e) => onUpdateFilters({ minIntentScore: Number(e.target.value) })}
            className="w-full h-1 bg-[#121e2a] rounded-lg appearance-none cursor-pointer accent-[#0d9488]"
          />
        </div>

        {/* Quick Toggles */}
        <div className="flex items-center space-x-3 pt-1">
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.corporateEmailOnly}
              onChange={(e) => onUpdateFilters({ corporateEmailOnly: e.target.checked })}
              className="rounded bg-[#121e2a] border-[#1e2f40] text-[#0d9488] focus:ring-0"
            />
            <span className="text-[10px] text-[#94a3b8] font-mono">Corp Email Only</span>
          </label>

          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.phoneValidOnly}
              onChange={(e) => onUpdateFilters({ phoneValidOnly: e.target.checked })}
              className="rounded bg-[#121e2a] border-[#1e2f40] text-[#0d9488] focus:ring-0"
            />
            <span className="text-[10px] text-[#94a3b8] font-mono">Valid E.164</span>
          </label>
        </div>
      </div>

      {/* Real-Time Leads Stream */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        <div className="flex items-center justify-between px-1 text-[10px] text-[#94a3b8] font-mono uppercase font-bold">
          <span>Inbound Stream ({filteredLeads.length})</span>
          <span className="flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping"></span>
            <span>Live Ticker</span>
          </span>
        </div>

        {filteredLeads.length === 0 ? (
          <div className="p-6 text-center text-[#94a3b8] text-xs">
            <Globe className="w-8 h-8 mx-auto text-[#1e2f40] mb-2" />
            <p>No captured leads match active filter criteria.</p>
          </div>
        ) : (
          filteredLeads.map((lead) => {
            const isSelected = lead.id === selectedLeadId;
            const isNew = lead.status === 'new';
            const isGoldenWindow = isNew && lead.seconds_since_submission <= 300;

            return (
              <div
                key={lead.id}
                onClick={() => onSelectLead(lead.id)}
                className={`p-3 rounded-lg border transition cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#152331] border-[#0d9488] shadow-md shadow-teal-500/10'
                    : 'bg-[#121e2a] border-[#1e2f40] hover:border-[#2a4158]'
                } ${isGoldenWindow ? 'ring-1 ring-[#10b981]/50 animate-golden-pulse' : ''}`}
              >
                {/* Top Row: Name, Channel Badge, Intent Flame */}
                <div className="flex items-center justify-between mb-1">
                  <div className="font-bold text-white text-xs tracking-wide">
                    {lead.full_name}
                  </div>
                  <div className="flex items-center space-x-1.5">
                    {getChannelBadge(lead.channel)}
                    <span className="flex items-center text-[10px] font-mono font-bold text-[#f59e0b] bg-amber-950/30 px-1 py-0.5 rounded">
                      <Flame className="w-3 h-3 text-[#f59e0b] mr-0.5" />
                      {lead.intent_score}
                    </span>
                  </div>
                </div>

                {/* Company & Role */}
                <div className="text-[11px] text-[#f8fafc] flex items-center space-x-1.5 mb-1">
                  <Building2 className="w-3 h-3 text-[#14b8a6]" />
                  <span className="font-medium truncate">{lead.company_name}</span>
                </div>

                <div className="text-[10px] text-[#94a3b8] truncate mb-2">
                  {lead.job_title}
                </div>

                {/* Bottom Row: SLA Timer & Deal Value */}
                <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-[#1e2f40]/60 font-mono">
                  <span className="text-[#10b981] font-bold">
                    ${lead.estimated_deal_value_usd.toLocaleString()} ARR
                  </span>

                  <span className={`flex items-center space-x-1 font-bold ${
                    isGoldenWindow ? 'text-[#10b981]' : lead.seconds_since_submission > 900 ? 'text-[#f43f5e]' : 'text-[#94a3b8]'
                  }`}>
                    <Clock className="w-3 h-3" />
                    <span>{formatSlaTimer(lead.seconds_since_submission)}</span>
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
