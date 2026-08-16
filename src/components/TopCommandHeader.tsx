import React from 'react';
import { 
  Zap, 
  Flame, 
  DollarSign, 
  Clock, 
  Activity, 
  PlusCircle, 
  Settings 
} from 'lucide-react';
import { LeadMetricsDTO } from '../types/ipc';

interface TopCommandHeaderProps {
  metrics: LeadMetricsDTO;
  onSimulateInbound: () => void;
  onOpenAISettings: () => void;
}

export const TopCommandHeader: React.FC<TopCommandHeaderProps> = ({
  metrics,
  onSimulateInbound,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#0b131b] border-b border-[#1e2f40] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Webhook Ingestion Gateway */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#050a0e] border border-[#0d9488] flex items-center justify-center shadow-lg shadow-teal-500/10">
          <Zap className="w-5 h-5 text-[#14b8a6]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Teal Horizon
            </h1>
            <span className="text-[10px] bg-[#121e2a] text-[#14b8a6] border border-[#0d9488]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              LEAD-08
            </span>
          </div>
          <p className="text-[11px] text-[#94a3b8] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>Omnichannel Gateway Active on <code className="text-white font-mono">:8088</code></span>
          </p>
        </div>
      </div>

      {/* Real-Time Sales Telemetry */}
      <div className="hidden lg:flex items-center space-x-6">
        <div className="flex items-center space-x-2.5 bg-[#050a0e] px-3 py-1.5 rounded-lg border border-[#1e2f40]">
          <Flame className="w-4 h-4 text-[#f59e0b] animate-bounce" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Hot Opportunities</div>
            <div className="text-xs font-bold text-[#f59e0b] font-mono">{metrics.hot_leads_count} High Intent</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#050a0e] px-3 py-1.5 rounded-lg border border-[#1e2f40]">
          <DollarSign className="w-4 h-4 text-[#10b981]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Pipeline Value</div>
            <div className="text-xs font-bold text-[#10b981] font-mono">
              ${(metrics.pipeline_value_usd).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#050a0e] px-3 py-1.5 rounded-lg border border-[#1e2f40]">
          <Clock className="w-4 h-4 text-[#38bdf8]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">5m Golden Window SLA</div>
            <div className="text-xs font-bold text-white font-mono">{metrics.sla_compliance_rate}% On-Time</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#050a0e] px-3 py-1.5 rounded-lg border border-[#1e2f40]">
          <Activity className="w-4 h-4 text-[#14b8a6]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Ingest Latency</div>
            <div className="text-xs font-bold text-white font-mono">{metrics.avg_ingest_ms}ms (Sub-2ms)</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onSimulateInbound}
          className="flex items-center space-x-1.5 bg-[#121e2a] hover:bg-[#1a2b3c] text-white border border-[#1e2f40] hover:border-[#14b8a6] px-3 py-1.5 rounded-lg text-xs font-medium transition shadow-sm"
          title="Simulate live incoming multi-channel webhook payload"
        >
          <PlusCircle className="w-3.5 h-3.5 text-[#14b8a6]" />
          <span>+ Simulate Inbound</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#121e2a] hover:bg-[#1a2b3c] text-[#94a3b8] hover:text-white border border-[#1e2f40] rounded-lg transition shadow-sm"
          title="Configure Multi-Model Lead Enrichment & Scoring Engine"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
