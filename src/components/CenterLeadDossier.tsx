import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Calendar, 
  Building2, 
  Sparkles, 
  ExternalLink,
  Flame,
  Clock,
  Send,
  Layers
} from 'lucide-react';
import { LeadItemDTO, LeadStatus } from '../types/ipc';

interface CenterLeadDossierProps {
  lead: LeadItemDTO | null;
  onStatusChange: (leadId: string, status: LeadStatus) => void;
  onTriggerOutreach: (leadId: string, channel: 'call_sip' | 'email_intro' | 'book_calendar') => void;
}

export const CenterLeadDossier: React.FC<CenterLeadDossierProps> = ({
  lead,
  onStatusChange,
  onTriggerOutreach,
}) => {
  const [activeTab, setActiveTab] = useState<'dossier' | 'email_preview' | 'raw_webhook'>('dossier');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [isCalling, setIsCalling] = useState(false);
  const [outreachSuccess, setOutreachSuccess] = useState<string | null>(null);

  if (!lead) {
    return (
      <main className="flex-1 bg-[#050a0e] flex items-center justify-center p-6 text-center select-none">
        <div className="max-w-md space-y-3">
          <Building2 className="w-12 h-12 text-[#1e2f40] mx-auto" />
          <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
            No Lead Profile Selected
          </h2>
          <p className="text-xs text-[#94a3b8]">
            Select an inbound lead from the left queue to view verified E.164 phone credentials, predictive AI intelligence, and trigger 1-click sales sequences.
          </p>
        </div>
      </main>
    );
  }

  const isGoldenWindow = lead.status === 'new' && lead.seconds_since_submission <= 300;

  const handleStartCall = () => {
    setIsCalling(true);
    onTriggerOutreach(lead.id, 'call_sip');
    setTimeout(() => {
      setIsCalling(false);
      onStatusChange(lead.id, 'contacted');
      setOutreachSuccess('Twilio SIP Bridge Connected');
      setTimeout(() => setOutreachSuccess(null), 3000);
    }, 2500);
  };

  const handleSendEmail = () => {
    onTriggerOutreach(lead.id, 'email_intro');
    onStatusChange(lead.id, 'contacted');
    setOutreachSuccess('AI Introduction Email Dispatched');
    setTimeout(() => setOutreachSuccess(null), 3000);
  };

  return (
    <main className="flex-1 bg-[#050a0e] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#1e2f40] select-none">
      {/* Top Banner: Lead Header */}
      <div className="p-4 border-b border-[#1e2f40] bg-[#0b131b] flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2.5">
            <h2 className="text-base font-bold text-white tracking-wide">
              {lead.full_name}
            </h2>
            <span className="text-xs text-[#14b8a6] bg-[#121e2a] border border-[#0d9488]/40 px-2 py-0.5 rounded font-mono font-semibold">
              {lead.job_title}
            </span>
            <span className="flex items-center text-xs font-mono font-bold text-[#f59e0b] bg-amber-950/40 border border-amber-500/40 px-2 py-0.5 rounded">
              <Flame className="w-3.5 h-3.5 mr-1" />
              Intent: {lead.intent_score} / 100
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs text-[#94a3b8]">
            <span className="flex items-center space-x-1">
              <Building2 className="w-3.5 h-3.5 text-[#14b8a6]" />
              <strong className="text-white">{lead.company_name}</strong> ({lead.company_size} employees)
            </span>
            <span>•</span>
            <span className="text-[#10b981] font-mono font-bold">
              Est. Deal: ${lead.estimated_deal_value_usd.toLocaleString()} ARR
            </span>
          </div>
        </div>

        {/* Golden SLA Alert */}
        <div>
          {isGoldenWindow ? (
            <div className="flex items-center space-x-2 bg-emerald-950/40 border border-[#10b981] px-3 py-1.5 rounded-lg text-xs text-[#10b981] font-mono font-bold animate-pulse">
              <Clock className="w-3.5 h-3.5" />
              <span>GOLDEN 5M WINDOW (CALL NOW)</span>
            </div>
          ) : (
            <span className={`text-xs font-mono font-bold uppercase px-2.5 py-1 rounded border ${
              lead.status === 'qualified'
                ? 'bg-green-950/30 text-green-400 border-green-500/40'
                : lead.status === 'meeting_booked'
                ? 'bg-teal-950/30 text-teal-400 border-teal-500/40'
                : 'bg-gray-800 text-gray-300 border-gray-700'
            }`}>
              STATUS: {lead.status.replace('_', ' ')}
            </span>
          )}
        </div>
      </div>

      {/* Verified Credentials Deck */}
      <div className="px-4 py-2.5 bg-[#091118] border-b border-[#1e2f40] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-4 font-mono">
          <div className="flex items-center space-x-1.5 text-white">
            <Phone className="w-3.5 h-3.5 text-[#10b981]" />
            <span className="font-bold">{lead.phone_e164}</span>
            <span className="text-[10px] text-[#10b981] bg-emerald-950/40 px-1 rounded">E.164 VERIFIED</span>
          </div>

          <div className="flex items-center space-x-1.5 text-white">
            <Mail className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>{lead.email}</span>
            <span className="text-[10px] text-[#38bdf8] bg-sky-950/40 px-1 rounded">CORP MX OK</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-[11px] text-[#94a3b8] font-mono">
          <span>UTM: <code className="text-white">{lead.utm_campaign}</code></span>
          {lead.enrichment.linkedin_url && (
            <a
              href={lead.enrichment.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1 text-[#38bdf8] hover:underline"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="px-4 py-2 bg-[#070e14] border-b border-[#1e2f40] flex items-center space-x-2">
        <button
          onClick={() => setActiveTab('dossier')}
          className={`flex items-center space-x-1.5 px-3 py-1 rounded text-xs font-mono font-bold transition border ${
            activeTab === 'dossier'
              ? 'bg-[#0d9488]/30 text-[#14b8a6] border-[#0d9488]'
              : 'bg-[#121e2a] text-[#94a3b8] border-[#1e2f40] hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#f59e0b]" />
          <span>AI Intelligence Dossier</span>
        </button>

        <button
          onClick={() => setActiveTab('email_preview')}
          className={`flex items-center space-x-1.5 px-3 py-1 rounded text-xs font-mono font-bold transition border ${
            activeTab === 'email_preview'
              ? 'bg-[#0d9488]/30 text-[#14b8a6] border-[#0d9488]'
              : 'bg-[#121e2a] text-[#94a3b8] border-[#1e2f40] hover:text-white'
          }`}
        >
          <Mail className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span>AI Email Pitch Opener</span>
        </button>

        <button
          onClick={() => setActiveTab('raw_webhook')}
          className={`flex items-center space-x-1.5 px-3 py-1 rounded text-xs font-mono font-bold transition border ${
            activeTab === 'raw_webhook'
              ? 'bg-[#0d9488]/30 text-[#14b8a6] border-[#0d9488]'
              : 'bg-[#121e2a] text-[#94a3b8] border-[#1e2f40] hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Raw Ingested JSON (:8088)</span>
        </button>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'dossier' && (
          <div className="space-y-4">
            {/* AI Executive Summary */}
            <div className="p-3.5 rounded-lg bg-[#0b131b] border border-[#1e2f40]">
              <div className="text-[11px] font-mono text-[#14b8a6] uppercase font-bold mb-1.5 flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-[#f59e0b]" />
                <span>Executive Lead Qualification Analysis</span>
              </div>
              <p className="text-xs text-white leading-relaxed">
                {lead.enrichment.ai_summary}
              </p>
            </div>

            {/* Suggested Sales Pitch Track */}
            <div className="p-3.5 rounded-lg bg-[#0b131b] border border-[#1e2f40]">
              <div className="text-[11px] font-mono text-[#f59e0b] uppercase font-bold mb-1.5">
                🎯 Tailored 30-Second Phone Pitch Angle
              </div>
              <p className="text-xs text-[#94a3b8] leading-relaxed italic bg-[#050a0e] p-2.5 rounded border border-[#1e2f40]">
                "{lead.enrichment.suggested_pitch}"
              </p>
            </div>

            {/* Technology Stack & ARR */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[#0b131b] border border-[#1e2f40]">
                <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold mb-2">
                  Detected Technology Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {lead.enrichment.tech_stack.map((tech) => (
                    <span key={tech} className="text-[10px] bg-[#121e2a] text-[#38bdf8] border border-[#1e2f40] px-2 py-0.5 rounded font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#0b131b] border border-[#1e2f40] space-y-2">
                <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold">
                  Corporate Revenue & Budget Capacity
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#94a3b8]">Estimated Org ARR:</span>
                  <span className="text-white font-bold">${(lead.enrichment.estimated_arr_usd / 1000000).toFixed(1)}M USD</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#94a3b8]">Declared Budget:</span>
                  <span className="text-[#10b981] font-bold">{lead.budget_range}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'email_preview' && (
          <div className="space-y-3 p-4 bg-[#0b131b] rounded-lg border border-[#1e2f40] text-xs font-mono">
            <div>
              <label className="block text-[10px] text-[#94a3b8] mb-1">Subject</label>
              <input
                type="text"
                value={emailSubject || `Fast-tracking ${lead.company_name}'s Compliance Architecture`}
                onChange={(e) => setEmailSubject(e.target.value)}
                className="w-full bg-[#050a0e] text-white p-2 rounded border border-[#1e2f40] focus:outline-none focus:border-[#14b8a6]"
              />
            </div>

            <div>
              <label className="block text-[10px] text-[#94a3b8] mb-1">Personalized Body</label>
              <textarea
                rows={6}
                value={emailBody || `Hi ${lead.first_name},\n\nI noticed you're scaling engineering at ${lead.company_name}. Our offline-first workstation enables sub-millisecond multi-agent DAG pipelines with zero cloud data leaks.\n\nDo you have 10 minutes on Thursday to benchmark with our architecture team?\n\nBest,\nHSINI MOHAMED (Lead Systems Architect)`}
                onChange={(e) => setEmailBody(e.target.value)}
                className="w-full bg-[#050a0e] text-white p-2.5 rounded border border-[#1e2f40] focus:outline-none focus:border-[#14b8a6] leading-relaxed"
              />
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSendEmail}
                className="flex items-center space-x-1.5 bg-[#0d9488] hover:bg-[#0f766e] text-white px-4 py-2 rounded font-bold transition shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Dispatch Email via SendGrid</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'raw_webhook' && (
          <div className="p-4 rounded-lg bg-[#070e14] border border-[#1e2f40] font-mono text-xs overflow-x-auto">
            <div className="text-[10px] text-[#94a3b8] uppercase font-bold mb-2 pb-2 border-b border-[#1e2f40]">
              Ingested Webhook Payload Stream (Port :8088)
            </div>
            <pre className="text-[#38bdf8] leading-relaxed">
              {JSON.stringify(lead, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* 1-Click Instant Sales Outreach Action Bar */}
      <div className="p-3 bg-[#0b131b] border-t border-[#1e2f40] flex flex-wrap items-center justify-between gap-3 select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleStartCall}
            disabled={isCalling}
            className="flex items-center space-x-1.5 bg-[#10b981] hover:bg-[#059669] text-[#050a0e] px-4 py-2 rounded-lg font-mono font-bold text-xs transition shadow-lg shadow-emerald-500/20 disabled:opacity-50"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{isCalling ? 'Connecting SIP...' : `Call via SIP (${lead.phone_e164})`}</span>
          </button>

          <button
            onClick={handleSendEmail}
            className="flex items-center space-x-1.5 bg-[#121e2a] hover:bg-[#1a2b3c] text-white border border-[#1e2f40] hover:border-[#38bdf8] px-3 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <Mail className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>AI Intro Email</span>
          </button>

          <button
            onClick={() => {
              onTriggerOutreach(lead.id, 'book_calendar');
              onStatusChange(lead.id, 'meeting_booked');
            }}
            className="flex items-center space-x-1.5 bg-[#121e2a] hover:bg-[#1a2b3c] text-white border border-[#1e2f40] hover:border-[#f59e0b] px-3 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <Calendar className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>Book Demo</span>
          </button>
        </div>

        {/* Lifecycle Status Quick Switch */}
        <div className="flex items-center space-x-1.5 text-xs font-mono">
          <span className="text-[10px] text-[#94a3b8] uppercase font-bold mr-1">Stage:</span>
          <button
            onClick={() => onStatusChange(lead.id, 'qualified')}
            className={`px-2 py-1 rounded transition ${
              lead.status === 'qualified' ? 'bg-green-600 text-white font-bold' : 'bg-[#121e2a] text-[#94a3b8] hover:text-white'
            }`}
          >
            Qualified
          </button>
          <button
            onClick={() => onStatusChange(lead.id, 'meeting_booked')}
            className={`px-2 py-1 rounded transition ${
              lead.status === 'meeting_booked' ? 'bg-teal-600 text-white font-bold' : 'bg-[#121e2a] text-[#94a3b8] hover:text-white'
            }`}
          >
            Meeting Booked
          </button>
          <button
            onClick={() => onStatusChange(lead.id, 'disqualified')}
            className={`px-2 py-1 rounded transition ${
              lead.status === 'disqualified' ? 'bg-red-600 text-white font-bold' : 'bg-[#121e2a] text-[#94a3b8] hover:text-white'
            }`}
          >
            Disqualify
          </button>
        </div>
      </div>

      {outreachSuccess && (
        <div className="bg-[#10b981] text-[#050a0e] font-mono font-bold text-center text-xs py-1">
          ✓ {outreachSuccess}
        </div>
      )}
    </main>
  );
};
