import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PolicyImpact, PolicyParams } from '../types';
import { formatInr, formatSignedPct } from '../utils/format';

interface InsightsViewProps {
  params: PolicyParams;
  impact: PolicyImpact;
  onChangeParams: (next: Partial<PolicyParams>) => void;
}

export const InsightsView: React.FC<InsightsViewProps> = ({
  params,
  impact,
  onChangeParams,
}) => {
  const [segmentMode, setSegmentMode] = useState<'farmer' | 'household'>('farmer');
  const rows = segmentMode === 'farmer' ? impact.farmerTwins : impact.householdTwins;

  const chartData = rows.map((r) => ({
    name: r.category.split(' (')[0].split(' ').slice(0, 2).join(' '),
    Baseline: r.baselineNet,
    Projected: r.projectedNet,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Hydrological Insights &amp; Household Digital Twins
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Water-balance breakdown, aquifer extraction profile, targeted fiscal companions, and cohort income microsimulations for {impact.district.label}.
        </p>
      </div>

      {/* Top 3 Summary Cards */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Card 1: Water Balance Breakdown */}
        <div className="jal-card p-5">
          <h2 className="text-base font-semibold text-white">Water Balance Breakdown</h2>
          <p className="mt-0.5 text-xs text-slate-400">Deterministic 5-module reservoir ledger</p>
          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Gross Inflow</span>
              <span className="font-mono tabular-nums text-white">{impact.grossInflowMcm} MCM</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Baseline Quota</span>
              <span className="font-mono tabular-nums text-slate-200">{impact.baselineQuotaPct.toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Proposed Quota</span>
              <span className="font-mono tabular-nums text-sky-300">{impact.effectiveQuotaPct.toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Evaporation &amp; Seepage</span>
              <span className="font-mono tabular-nums text-amber-300">-{impact.evapSeepageMcm} MCM</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-white">Net Available Water</span>
              <span className="font-mono text-base font-semibold tabular-nums text-emerald-400">
                {impact.netAvailableMcm.toFixed(2)} MCM
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Macro, Groundwater & Fiscal Summary */}
        <div className="jal-card p-5">
          <h2 className="text-base font-semibold text-white">Macro, Groundwater &amp; Fiscal Summary</h2>
          <p className="mt-0.5 text-xs text-slate-400">Aquifer sustainability &amp; equity shifts</p>
          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Groundwater Extraction</span>
              <span className="font-mono tabular-nums text-rose-300">
                {impact.district.groundwaterExtractionPct}% → {impact.groundwaterAfterPct}%
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Relief Cost Saved</span>
              <span className="font-mono tabular-nums text-emerald-300">
                ₹{impact.reliefCostSavedCr.toFixed(1)} Cr
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Irrigation Over-draft Share</span>
              <span className="font-mono tabular-nums text-amber-300">{impact.district.irrigationSharePct}%</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Tail-End Equity Index</span>
              <span className="font-mono tabular-nums text-sky-300">
                {impact.tailEndEquityBefore}% → {impact.tailEndEquityAfter}%
              </span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-400">Self-Reliance Share</span>
              <span className="font-mono tabular-nums text-white">
                {impact.selfRelianceBefore}% → {impact.selfRelianceAfter}%
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Targeted Policy Companions (Live Microsim) */}
        <div className="jal-card flex flex-col justify-between p-5">
          <div>
            <h2 className="text-base font-semibold text-white">Targeted Policy Companions</h2>
            <p className="mt-0.5 text-xs text-slate-400">Live fiscal microsimulation sliders</p>

            <div className="mt-4 space-y-5">
              <div>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <label htmlFor="tanker-slider" className="font-medium text-slate-300">
                    Targeted Tanker Relief (₹ Cr)
                  </label>
                  <span className="font-mono tabular-nums text-amber-300">
                    ₹{params.tankerReliefCr} Cr
                  </span>
                </div>
                <input
                  id="tanker-slider"
                  type="range"
                  min={0}
                  max={600}
                  step={20}
                  value={params.tankerReliefCr}
                  onChange={(e) => onChangeParams({ tankerReliefCr: Number(e.target.value) })}
                  className="jal-slider mt-2.5 w-full"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <label htmlFor="drip-slider" className="font-medium text-slate-300">
                    PM-KUSUM / Drip Support (₹ Cr)
                  </label>
                  <span className="font-mono tabular-nums text-sky-300">
                    ₹{params.dripSupportCr} Cr
                  </span>
                </div>
                <input
                  id="drip-slider"
                  type="range"
                  min={0}
                  max={800}
                  step={20}
                  value={params.dripSupportCr}
                  onChange={(e) => onChangeParams({ dripSupportCr: Number(e.target.value) })}
                  className="jal-slider mt-2.5 w-full"
                />
              </div>
            </div>
          </div>

          <div className="jal-card-subtle mt-5 flex items-center justify-between p-3.5">
            <div>
              <p className="text-[11px] text-slate-400">Net Fiscal Balance After Outlays</p>
              <p className="text-[11px] text-slate-500">Relief saved minus companion spends</p>
            </div>
            <span
              className={`font-mono text-base font-semibold tabular-nums ${
                impact.netFiscalBalanceCr >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {impact.netFiscalBalanceCr >= 0 ? '+' : ''}₹{impact.netFiscalBalanceCr.toFixed(1)} Cr
            </span>
          </div>
        </div>
      </div>

      {/* Household Digital Twins Table & Bar Chart */}
      <section className="jal-card p-5 lg:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">Household Digital Twins</h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Projected annual net income delta across cohort archetypes under current policy settings.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-slate-700/70 bg-[#0b1021] p-1">
            <button
              type="button"
              onClick={() => setSegmentMode('farmer')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                segmentMode === 'farmer'
                  ? 'bg-sky-500/20 text-sky-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Farmer Segments (4)
            </button>
            <button
              type="button"
              onClick={() => setSegmentMode('household')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                segmentMode === 'household'
                  ? 'bg-sky-500/20 text-sky-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Household Segments (4)
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-6 xl:grid-cols-12">
          <div className="overflow-x-auto xl:col-span-7">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-700/70 text-slate-400">
                  <th className="pb-3 font-medium">Farm / Cohort Category</th>
                  <th className="pb-3 font-medium">{segmentMode === 'farmer' ? 'Avg Area' : 'Profile'}</th>
                  <th className="pb-3 text-right font-medium">Baseline Net</th>
                  <th className="pb-3 text-right font-medium">Projected Net</th>
                  <th className="pb-3 text-right font-medium">Delta</th>
                  <th className="pb-3 pl-4 font-medium">MSP / Water Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/75 font-mono tabular-nums">
                {rows.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-800/35">
                    <td className="py-3 font-sans font-medium text-white">{row.category}</td>
                    <td className="py-3 font-sans text-slate-300">{row.avgAreaOrSize}</td>
                    <td className="py-3 text-right text-slate-300">{formatInr(row.baselineNet)}</td>
                    <td className="py-3 text-right text-sky-300">{formatInr(row.projectedNet)}</td>
                    <td className="py-3 text-right text-emerald-400">
                      +{formatInr(row.deltaInr)} ({formatSignedPct(row.deltaPct)})
                    </td>
                    <td className="py-3 pl-4 font-sans">
                      <span className={row.critical ? 'text-amber-300' : 'text-emerald-300'}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="h-[260px] w-full rounded-xl border border-slate-700/60 bg-[#0b1021]/75 p-4 xl:col-span-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.12)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value) =>
                    formatInr(Number(Array.isArray(value) ? value[0] : (value ?? 0)))
                  }
                  contentStyle={{
                    backgroundColor: '#0b1021',
                    borderColor: 'rgba(99, 179, 237, 0.35)',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Baseline" fill="#475569" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Projected" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
};
