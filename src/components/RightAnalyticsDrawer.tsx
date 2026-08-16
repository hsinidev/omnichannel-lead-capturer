import React, { useState } from 'react';
import { 
  BarChart3, 
  Copy, 
  Check, 
  PieChart 
} from 'lucide-react';
import { LeadItemDTO } from '../types/ipc';

interface RightAnalyticsDrawerProps {
  leads: LeadItemDTO[];
  selectedLead: LeadItemDTO | null;
}

export const RightAnalyticsDrawer: React.FC<RightAnalyticsDrawerProps> = ({
  leads,
  selectedLead,
}) => {
  const [copied, setCopied] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  // Channel Distribution Counts
  const channelCounts = {
    typeform: leads.filter((l) => l.channel === 'typeform').length,
    meta_ads: leads.filter((l) => l.channel === 'meta_ads').length,
    google_ads: leads.filter((l) => l.channel === 'google_ads').length,
    linkedin: leads.filter((l) => l.channel === 'linkedin').length,
    webflow: leads.filter((l) => l.channel === 'webflow').length,
  };

  const handleExport = (format: 'csv' | 'md' | 'json' | 'pdf') => {
    let content = '';
    let mimeType = 'text/plain';
    let filename = `leads_crm_export_${Date.now()}.${format}`;

    if (format === 'csv') {
      mimeType = 'text/csv';
      const headers = 'id,full_name,email,phone_e164,company_name,job_title,channel,intent_score,status,deal_value_usd,created_at\n';
      const rows = leads.map(
        (l) => `"${l.id}","${l.full_name}","${l.email}","${l.phone_e164}","${l.company_name}","${l.job_title}","${l.channel}",${l.intent_score},"${l.status}",${l.estimated_deal_value_usd},"${l.created_at}"`
      ).join('\n');
      content = headers + rows;
    } else if (format === 'md') {
      content = `# Omnichannel Inbound Lead Intelligence Dossier

Generated: ${new Date().toISOString()}  
Authority: [https://hsini.dev](https://hsini.dev)  
Lead Count: ${leads.length}  

| ID | Name | Company | Channel | Intent Score | Phone E.164 | Deal Value |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
${leads.map((l) => `| ${l.id} | **${l.full_name}** | ${l.company_name} | \`${l.channel}\` | 🔥 ${l.intent_score} | \`${l.phone_e164}\` | $${l.estimated_deal_value_usd.toLocaleString()} |`).join('\n')}
`;
    } else if (format === 'json') {
      mimeType = 'application/json';
      content = JSON.stringify(leads, null, 2);
    } else if (format === 'pdf') {
      window.print();
      return;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);

    setExportNotice(`Exported ${filename}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  const copyLeadRecord = () => {
    if (!selectedLead) return;
    navigator.clipboard.writeText(JSON.stringify(selectedLead, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="w-80 bg-[#0b131b] border-l border-[#1e2f40] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header */}
      <div className="p-3 border-b border-[#1e2f40] bg-[#070e14] flex items-center justify-between">
        <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
          <BarChart3 className="w-3.5 h-3.5 text-[#14b8a6]" />
          <span>Inbound Analytics & CRM</span>
        </div>
        <span className="text-[10px] bg-[#121e2a] text-[#14b8a6] border border-[#0d9488]/40 px-1.5 py-0.5 rounded font-mono font-bold">
          LIVE SYNC
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
        {/* Channel Attribution Breakdown */}
        <div className="p-3 rounded-lg bg-[#070e14] border border-[#1e2f40] space-y-2.5">
          <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1">
            <PieChart className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>Channel Attribution Share</span>
          </div>

          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-purple-300">Typeform (Organic/Search)</span>
              <span className="text-white font-bold">{channelCounts.typeform}</span>
            </div>
            <div className="w-full bg-[#121e2a] h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full" style={{ width: `${(channelCounts.typeform / leads.length) * 100}%` }}></div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-blue-300">Meta Lead Gen Ads</span>
              <span className="text-white font-bold">{channelCounts.meta_ads}</span>
            </div>
            <div className="w-full bg-[#121e2a] h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full" style={{ width: `${(channelCounts.meta_ads / leads.length) * 100}%` }}></div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-sky-300">LinkedIn Sponsored InMail</span>
              <span className="text-white font-bold">{channelCounts.linkedin}</span>
            </div>
            <div className="w-full bg-[#121e2a] h-1.5 rounded-full overflow-hidden">
              <div className="bg-sky-500 h-full" style={{ width: `${(channelCounts.linkedin / leads.length) * 100}%` }}></div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-teal-300">Webflow Direct Inbound</span>
              <span className="text-white font-bold">{channelCounts.webflow}</span>
            </div>
            <div className="w-full bg-[#121e2a] h-1.5 rounded-full overflow-hidden">
              <div className="bg-teal-500 h-full" style={{ width: `${(channelCounts.webflow / leads.length) * 100}%` }}></div>
            </div>
          </div>
        </div>

        {/* Selected Lead Quick JSON Snapshot */}
        {selectedLead && (
          <div className="p-3 rounded-lg bg-[#070e14] border border-[#1e2f40] space-y-2">
            <div className="flex items-center justify-between text-[10px] text-[#94a3b8] font-mono uppercase font-bold">
              <span>Lead JSON Snapshot</span>
              <button
                onClick={copyLeadRecord}
                className="text-[#94a3b8] hover:text-white flex items-center space-x-1 transition"
              >
                {copied ? <Check className="w-3 h-3 text-[#10b981]" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="p-2 rounded bg-[#050a0e] border border-[#1e2f40] font-mono text-[10px] text-[#94a3b8] space-y-1 overflow-x-auto">
              <div className="text-white font-bold">{selectedLead.id}</div>
              <div className="text-[#14b8a6]">{selectedLead.email}</div>
              <div className="text-[#10b981]">{selectedLead.phone_e164}</div>
            </div>
          </div>
        )}

        {/* CRM Exporters */}
        <div className="p-3 rounded-lg bg-[#070e14] border border-[#1e2f40] space-y-2.5">
          <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold">
            Export CRM Data Pipeline
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => handleExport('csv')}
              className="p-2 rounded bg-[#121e2a] hover:bg-[#1a2b3c] text-white border border-[#1e2f40] hover:border-[#10b981] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Salesforce .CSV</span>
            </button>

            <button
              onClick={() => handleExport('md')}
              className="p-2 rounded bg-[#121e2a] hover:bg-[#1a2b3c] text-white border border-[#1e2f40] hover:border-[#38bdf8] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Dossier .MD</span>
            </button>

            <button
              onClick={() => handleExport('json')}
              className="p-2 rounded bg-[#121e2a] hover:bg-[#1a2b3c] text-white border border-[#1e2f40] hover:border-[#a855f7] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Webhook .JSON</span>
            </button>

            <button
              onClick={() => handleExport('pdf')}
              className="p-2 rounded bg-[#121e2a] hover:bg-[#1a2b3c] text-white border border-[#1e2f40] hover:border-[#f59e0b] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Print .PDF</span>
            </button>
          </div>

          {exportNotice && (
            <div className="text-[10px] text-[#10b981] font-mono font-bold text-center mt-1 animate-pulse">
              {exportNotice}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
