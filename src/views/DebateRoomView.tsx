import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, RefreshCw, Scale } from 'lucide-react';
import { LiveSynthesisResult, PolicyImpact } from '../types';
import { buildDebateStages } from '../data/waterEngine';

interface DebateRoomViewProps {
  impact: PolicyImpact;
  adjustmentPct: number;
  liveSynthesis: LiveSynthesisResult | null;
  synthesisLoading: boolean;
  synthesisError: string;
  onRunLiveSynthesis: () => void;
}

const STANCE_COLOR = {
  Support: 'text-emerald-300',
  Caution: 'text-amber-300',
  Conditional: 'text-sky-300',
};

const STAGE_LABELS = [
  'All 7 Stages',
  '1. Scenario Presentation',
  '2. Independent Agent Analysis',
  '3. Agent Recommendations',
  '4. Conflicting Objectives',
  '5. Cross-Examination',
  '6. Final Policy Synthesis',
  '7. Minority Opinion',
];

export const DebateRoomView: React.FC<DebateRoomViewProps> = ({
  impact,
  adjustmentPct,
  liveSynthesis,
  synthesisLoading,
  synthesisError,
  onRunLiveSynthesis,
}) => {
  const [selectedStage, setSelectedStage] = useState<number>(0); // 0 = all
  const stages = buildDebateStages(impact, adjustmentPct);
  const visibleStages = selectedStage === 0 ? stages : stages.filter((s) => s.stage === selectedStage);

  const adjSign = adjustmentPct >= 0 ? '+' : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Multi-Agent Policy Debate Room
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Structured 7-stage deliberation on {impact.district.label} ({adjSign}{adjustmentPct}pp Adjustment). All 5 agents evaluate identical deterministic figures.
          </p>
        </div>

        <button
          type="button"
          onClick={onRunLiveSynthesis}
          disabled={synthesisLoading}
          className="jal-gradient-btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-transform active:scale-[0.98]"
        >
          {synthesisLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          <span>{synthesisLoading ? 'Synthesizing...' : 'Run Live Cabinet Synthesis'}</span>
        </button>
      </div>

      {synthesisError && (
        <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200">
          {synthesisError}
        </div>
      )}

      {liveSynthesis && (
        <section className="jal-card border-sky-400/35 bg-gradient-to-br from-[#111938]/95 to-[#0b152a]/95 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <h2 className="text-sm font-semibold text-white">Live Server-Side Synthesis Result</h2>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              {liveSynthesis.model} · {new Date(liveSynthesis.generatedAt).toLocaleTimeString()}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            {liveSynthesis.synthesis.executiveSummary}
          </p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="jal-card-subtle p-3">
              <p className="text-[11px] font-medium text-emerald-300">Recommended Action</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {liveSynthesis.synthesis.recommendedAction}
              </p>
            </div>
            <div className="jal-card-subtle p-3">
              <p className="text-[11px] font-medium text-amber-300">Preserved Minority View</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {liveSynthesis.synthesis.minorityOpinion}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Top 5 Agent Summary Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {impact.agents.map((agent) => (
          <div key={agent.id} className="jal-card p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-xs font-semibold text-white">{agent.name}</p>
              <span className={`shrink-0 text-[11px] font-medium ${STANCE_COLOR[agent.stance]}`}>
                {agent.stance}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-400">{agent.role}</p>
            <p className="mt-2.5 font-mono text-[11px] tabular-nums text-sky-300">
              {agent.metricRef}
            </p>
          </div>
        ))}
      </div>

      {/* 7 Stage Filter Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGE_LABELS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setSelectedStage(idx)}
            className={`shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedStage === idx
                ? 'border-sky-400/50 bg-sky-500/20 text-white'
                : 'border-slate-700/70 bg-[#0b1021] text-slate-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main 2-column deliberation layout */}
      <div className="grid gap-5 xl:grid-cols-12">
        {/* Left: Stage cards */}
        <div className="space-y-4 xl:col-span-8">
          {visibleStages.map((stage) => (
            <article key={stage.stage} className="jal-card p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600/80 to-sky-500/80 font-mono text-xs font-semibold text-white">
                  {stage.stage}
                </span>
                <div>
                  <h2 className="text-base font-semibold text-white">{stage.title}</h2>
                  <p className="text-xs text-slate-400">{stage.subtitle}</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {stage.entries.map((entry, i) => (
                  <div key={`${stage.stage}-${i}`} className="jal-card-subtle p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-white">{entry.agent}</span>
                      <div className="flex items-center gap-3">
                        <span className={`font-medium ${STANCE_COLOR[entry.stance]}`}>
                          {entry.stance}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">Ref: {entry.ref}</span>
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{entry.message}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Right: Minority Opinion & Identified Conflicts */}
        <div className="space-y-4 xl:col-span-4">
          <div className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Preserved Minority Opinion</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-amber-100/90">
              Drinking-Water Agent records formal dissent: although average supply reaches {impact.projectedLpcd} LPCD ({impact.tankerTripsDeltaPct}% tanker trips), 18 non-piped tail-end habitations remain exposed to private borewell price spikes during peak dry weeks.
            </p>
            <p className="mt-3 font-mono text-[11px] text-amber-300/90">
              Trigger: Standby tanker voucher if live storage falls below 32%
            </p>
          </div>

          <div className="jal-card p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Scale className="h-4 w-4 text-sky-400" />
              <span>Identified Policy Conflicts</span>
            </div>

            <div className="mt-3.5 space-y-3">
              <div className="jal-card-subtle p-3.5">
                <p className="text-xs font-semibold text-white">Farmer vs Drinking-Water</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Canal paddy release lifts marginal income ({impact.farmerIncomeDeltaPct >= 0 ? '+' : ''}{impact.farmerIncomeDeltaPct}%) while requiring tighter reserve allocation for rural piped feeders.
                </p>
              </div>
              <div className="jal-card-subtle p-3.5">
                <p className="text-xs font-semibold text-white">Groundwater vs Industry &amp; Energy</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Curbing extraction from {impact.district.groundwaterExtractionPct}% to {impact.groundwaterAfterPct}% lowers aquifer stress but tightens pumping windows for agro-mills.
                </p>
              </div>
              <div className="jal-card-subtle p-3.5">
                <p className="text-xs font-semibold text-white">Equity vs Upstream Capture</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Closing head-end diversion raises tail-end equity to {impact.tailEndEquityAfter}%, requiring enforceable gate telemetry along middle distributaries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
