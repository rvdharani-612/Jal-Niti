import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  GitCompare,
  MessageSquareText,
  RotateCcw,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  DistrictConfig,
  PolicyAlternative,
  PolicyImpact,
  PolicyParams,
  SectorConfig,
  Timeframe,
  ViewId,
} from '../types';
import { IndiaReservoirMap } from '../components/IndiaReservoirMap';
import { formatInr, formatSignedPct } from '../utils/format';

interface PolicyWorkspaceViewProps {
  params: PolicyParams;
  impact: PolicyImpact;
  sectors: SectorConfig[];
  districts: DistrictConfig[];
  alternatives: PolicyAlternative[];
  onChangeParams: (next: Partial<PolicyParams>) => void;
  onReset: () => void;
  onSaveSnapshot: () => void;
  onApplyAndLog: () => void;
  onSubmitApproval: () => void;
  onSelectAlternative: (pkg: PolicyAlternative) => void;
  onNavigate: (view: ViewId) => void;
}

const TIMEFRAMES: Timeframe[] = ['Today', '1M', '3M', '6M', '1Y'];

const STANCE_STYLES = {
  Support: 'text-emerald-300',
  Caution: 'text-amber-300',
  Conditional: 'text-sky-300',
};

export const PolicyWorkspaceView: React.FC<PolicyWorkspaceViewProps> = ({
  params,
  impact,
  sectors,
  districts,
  alternatives,
  onChangeParams,
  onReset,
  onSaveSnapshot,
  onApplyAndLog,
  onSubmitApproval,
  onSelectAlternative,
  onNavigate,
}) => {
  const [impactTab, setImpactTab] = useState<'overview' | 'trends' | 'equity'>('overview');
  const [timeframe, setTimeframe] = useState<Timeframe>('3M');

  const chartData = impact.trendsByTimeframe[timeframe];
  const topAlternatives = alternatives.slice(0, 3);
  const minorityAgent = impact.agents[1]; // Drinking-Water Agent

  return (
    <div className="space-y-6">
      {/* Hero Banner with Interactive SVG Map */}
      <section className="jal-card relative overflow-hidden bg-gradient-to-r from-[#14193a]/95 via-[#0f1630]/95 to-[#0b192e]/95 p-6 lg:p-7">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-sky-300">
              {impact.district.state} · {impact.district.talukCount} Drought Command Taluks · {impact.district.baselineAvailabilityMcm.toLocaleString('en-IN')} MCM Pool
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white lg:text-4xl" style={{ textWrap: 'balance' }}>
              Jal-Niti
            </h1>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
              Analyse · Simulate · Debate · Decide — Balancing Tail-End Farmers, Drinking Supply, Groundwater &amp; Economic Growth.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onApplyAndLog}
                className="jal-gradient-btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
              >
                <span>Apply Policy &amp; Log Run</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('debate')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-sky-400/25 bg-[#0c1228]/80 px-4 py-2.5 text-sm font-medium text-sky-100 transition-colors hover:border-sky-400/50 hover:bg-sky-500/10"
              >
                <MessageSquareText className="h-4 w-4 text-sky-400" />
                <span>Open Debate Room</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <IndiaReservoirMap
              districts={districts}
              selectedDistrictId={params.districtId}
              onSelectDistrict={(id) => onChangeParams({ districtId: id })}
            />
          </div>
        </div>
      </section>

      {/* Main 3-Column Grid */}
      <section className="grid items-stretch gap-5 xl:grid-cols-12">
        {/* Column 1: Allocation Control Centre */}
        <div className="jal-card flex flex-col justify-between p-5 xl:col-span-3">
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-semibold text-white">1. Allocation Control Centre</h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Adjust statutory quota shift to run the deterministic engine.
              </p>
            </div>

            <div>
              <label htmlFor="sector-select" className="block text-xs font-medium text-slate-300">
                Sector / Commodity
              </label>
              <select
                id="sector-select"
                value={params.sectorId}
                onChange={(e) => onChangeParams({ sectorId: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3 py-2 text-sm text-white outline-none transition-colors focus:border-sky-400"
              >
                {sectors.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="district-select" className="block text-xs font-medium text-slate-300">
                District / Basin
              </label>
              <select
                id="district-select"
                value={params.districtId}
                onChange={(e) => onChangeParams({ districtId: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3 py-2 text-sm text-white outline-none transition-colors focus:border-sky-400"
              >
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label} ({d.state})
                  </option>
                ))}
              </select>
            </div>

            <div className="jal-card-subtle p-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-400">Verified Baseline Quota</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-white">
                  {impact.baselineQuotaPct.toFixed(1)}%
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                {impact.waterBalanceSplit.drinkingPct}% Drinking · {impact.waterBalanceSplit.agriPct}% Agri · {impact.waterBalanceSplit.reservePct}% Reserve
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="quota-slider" className="text-xs font-medium text-slate-300">
                  Proposed Cut / Adjustment
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-sky-300">
                  {params.adjustmentPct >= 0 ? '+' : ''}
                  {params.adjustmentPct}%
                </span>
              </div>
              <input
                id="quota-slider"
                type="range"
                min={-20}
                max={40}
                step={1}
                value={params.adjustmentPct}
                onChange={(e) =>
                  onChangeParams({
                    adjustmentPct: Number(e.target.value),
                    activePackageId: 'custom',
                  })
                }
                className="jal-slider mt-3 w-full"
              />
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] tabular-nums text-slate-400">
                <span>-20%</span>
                <span className="text-slate-200">New: {impact.effectiveQuotaPct.toFixed(1)}%</span>
                <span>+40%</span>
              </div>
            </div>

            <div className="jal-card-subtle p-3 text-xs">
              <p className="text-slate-400">Reservoir Assumptions</p>
              <p className="mt-1 font-mono tabular-nums text-sky-200">
                {impact.grossInflowMcm} MCM Inflow · {impact.district.groundwaterExtractionPct}% GW Stress
              </p>
              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                {impact.district.storageCapacityPct}% Live Capacity · {impact.evapSeepageMcm} MCM Loss
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={onApplyAndLog}
              className="jal-gradient-btn w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              Apply Policy &amp; Log Run
            </button>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={onReset}
                className="flex items-center justify-center gap-1 rounded-lg border border-slate-700/80 bg-[#0b1021] px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={onSaveSnapshot}
                className="flex items-center justify-center gap-1 rounded-lg border border-slate-700/80 bg-[#0b1021] px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('explorer')}
                className="flex items-center justify-center gap-1 rounded-lg border border-slate-700/80 bg-[#0b1021] px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <GitCompare className="h-3.5 w-3.5" />
                <span>Compare</span>
              </button>
            </div>
          </div>
        </div>

        {/* Column 2: Live Hydrological & Social Impact */}
        <div className="jal-card flex flex-col p-5 xl:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">2. Live Hydrological &amp; Social Impact</h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Real-time projection for {impact.sector.shortLabel} across {impact.district.label}.
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-slate-700/70 bg-[#0b1021] p-1">
              {(
                [
                  { id: 'overview', label: 'Impact Overview' },
                  { id: 'trends', label: 'Reservoir Trends' },
                  { id: 'equity', label: 'Village Equity' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setImpactTab(t.id)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    impactTab === t.id
                      ? 'bg-sky-500/20 text-sky-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="jal-card-subtle p-3.5">
              <p className="text-[11px] font-medium text-slate-400">Tail-End Farmer Net Income</p>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className={`font-mono text-lg font-semibold tabular-nums ${impact.farmerIncomeDeltaPct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatSignedPct(impact.farmerIncomeDeltaPct)}
                </span>
                {impact.farmerIncomeDeltaPct >= 0 ? (
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5 text-rose-400" />
                )}
              </div>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-slate-400">
                {formatInr(impact.farmerNetInr)}/season
              </p>
            </div>

            <div className="jal-card-subtle p-3.5">
              <p className="text-[11px] font-medium text-slate-400">Household Drinking Supply</p>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className={`font-mono text-lg font-semibold tabular-nums ${impact.householdSupplyDeltaPct >= 0 ? 'text-amber-300' : 'text-rose-400'}`}>
                  {formatSignedPct(impact.householdSupplyDeltaPct)}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-amber-300" />
              </div>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-slate-400">
                {impact.projectedLpcd} LPCD · trips {formatSignedPct(impact.tankerTripsDeltaPct)}
              </p>
            </div>

            <div className="jal-card-subtle p-3.5">
              <p className="text-[11px] font-medium text-slate-400">Crop Water Deficit</p>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className={`font-mono text-lg font-semibold tabular-nums ${impact.cropDeficitDeltaPct <= 0 ? 'text-sky-300' : 'text-rose-400'}`}>
                  {formatSignedPct(impact.cropDeficitDeltaPct)}
                </span>
                <ArrowDownRight className="h-3.5 w-3.5 text-sky-300" />
              </div>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-slate-400">
                {impact.cropDeficitMcm} MCM deficit
              </p>
            </div>

            <div className="jal-card-subtle p-3.5">
              <p className="text-[11px] font-medium text-slate-400">District Agri GDP</p>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className="font-mono text-lg font-semibold tabular-nums text-emerald-300">
                  {formatSignedPct(impact.agriGdpDeltaPct, 2)}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
              </div>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-slate-400">
                +₹{impact.agriGdpProtectedCr.toLocaleString('en-IN')} Cr protected
              </p>
            </div>
          </div>

          {/* Chart / Table area */}
          <div className="mt-4 flex flex-1 flex-col rounded-xl border border-slate-700/60 bg-[#0b1021]/75 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-200">
                {impactTab === 'overview' && 'Multi-Stakeholder Projection Trajectory (%)'}
                {impactTab === 'trends' && 'Reservoir Live Storage (%) & Gross Inflow (MCM)'}
                {impactTab === 'equity' && 'Head-End vs Tail-End Village Allocation Equity'}
              </p>

              {impactTab !== 'equity' && (
                <div className="flex items-center gap-1 rounded-lg bg-[#070b18] p-0.5">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors ${
                        timeframe === tf
                          ? 'bg-violet-600/40 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {impactTab === 'overview' && (
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.12)" />
                    <XAxis dataKey="period" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0b1021',
                        borderColor: 'rgba(99, 179, 237, 0.35)',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Line
                      type="monotone"
                      dataKey="farmerIncome"
                      name="Farmer Income (%)"
                      stroke="#10b981"
                      strokeWidth={2.4}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="householdSupply"
                      name="Household Supply (%)"
                      stroke="#f59e0b"
                      strokeWidth={2.2}
                      dot={{ r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="reservoirBalance"
                      name="Reservoir Balance (%)"
                      stroke="#0ea5e9"
                      strokeWidth={2.2}
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {impactTab === 'trends' && (
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id="storageFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.12)" />
                    <XAxis dataKey="period" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0b1021',
                        borderColor: 'rgba(99, 179, 237, 0.35)',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Area
                      type="monotone"
                      dataKey="storagePct"
                      name="Live Storage (%)"
                      stroke="#0ea5e9"
                      fillOpacity={1}
                      fill="url(#storageFill)"
                      strokeWidth={2.2}
                    />
                    <Line
                      type="monotone"
                      dataKey="inflowMcm"
                      name="Inflow (MCM)"
                      stroke="#a78bfa"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}

            {impactTab === 'equity' && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/70 text-slate-400">
                      <th className="pb-2.5 font-medium">Cluster / Gram Panchayat</th>
                      <th className="pb-2.5 font-medium">Reach</th>
                      <th className="pb-2.5 text-right font-medium">Base LPCD</th>
                      <th className="pb-2.5 text-right font-medium">Proj. LPCD</th>
                      <th className="pb-2.5 text-right font-medium">Equity</th>
                      <th className="pb-2.5 text-right font-medium">Tanker Δ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 font-mono tabular-nums">
                    {impact.villageEquity.map((row) => (
                      <tr key={row.village} className="hover:bg-slate-800/35">
                        <td className="py-2.5 font-sans font-medium text-slate-100">{row.village}</td>
                        <td className="py-2.5 font-sans text-slate-300">{row.reach}</td>
                        <td className="py-2.5 text-right text-slate-400">{row.baselineLpcd}</td>
                        <td className="py-2.5 text-right text-sky-300">{row.projectedLpcd}</td>
                        <td className="py-2.5 text-right text-emerald-300">{row.equityScore}%</td>
                        <td className="py-2.5 text-right text-amber-300">{formatSignedPct(row.tankerCutPct)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Column 3: AI Policy Agents (5 Active) */}
        <div className="jal-card flex flex-col justify-between p-5 xl:col-span-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-white">AI Policy Agents (5 Active)</h2>
              <Users className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              All seats evaluate identical deterministic figures.
            </p>

            <div className="mt-4 space-y-2.5">
              {impact.agents.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => onNavigate('debate')}
                  className="jal-card-subtle flex w-full flex-col gap-1 p-3 text-left transition-colors hover:border-sky-400/40 hover:bg-[#111936]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-semibold text-white">{agent.name}</span>
                    <span className={`shrink-0 text-[11px] font-medium ${STANCE_STYLES[agent.stance]}`}>
                      {agent.stance}
                    </span>
                  </div>
                  <p className="text-[11px] leading-snug text-slate-400">{agent.summary}</p>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('debate')}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-2.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/20"
          >
            <span>Open Full Debate Room</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Bottom 3-Column Row */}
      <section className="grid gap-5 lg:grid-cols-3">
        {/* 3. Multi-Agent Debate Preview */}
        <div className="jal-card flex flex-col justify-between p-5">
          <div>
            <h3 className="text-base font-semibold text-white">3. Multi-Agent Debate Room</h3>
            <p className="mt-0.5 text-xs text-slate-400">Latest 7-stage deliberation highlights</p>

            <div className="mt-3.5 space-y-2.5">
              {impact.agents.slice(0, 3).map((agent) => (
                <div key={agent.id} className="jal-card-subtle p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{agent.name}</span>
                    <span className={STANCE_STYLES[agent.stance]}>{agent.stance}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    &ldquo;{agent.quote}&rdquo;
                  </p>
                </div>
              ))}

              <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-200">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Minority Opinion Preserved</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-amber-100/90">
                  {minorityAgent.name}: Non-piped tail-end wards remain exposed without standby tanker vouchers when storage falls below 32%.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('debate')}
            className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#0b1021] px-3 py-2 text-xs font-semibold text-sky-200 transition-colors hover:border-sky-400/40"
          >
            <span>View Debate</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 4. Policy Alternatives */}
        <div className="jal-card flex flex-col justify-between p-5">
          <div>
            <h3 className="text-base font-semibold text-white">4. Policy Alternatives</h3>
            <p className="mt-0.5 text-xs text-slate-400">Select a structured allocation package</p>

            <div className="mt-3.5 space-y-2.5">
              {topAlternatives.map((alt) => {
                const isSelected = params.activePackageId === alt.id;
                return (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() => onSelectAlternative(alt)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      isSelected
                        ? 'border-sky-400/55 bg-sky-500/12'
                        : 'border-slate-700/65 bg-[#0b1021]/80 hover:border-sky-400/35'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {alt.code}. {alt.shortTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">{alt.leaning}</p>
                      <p className="mt-1 font-mono text-[11px] tabular-nums text-sky-300">
                        Farmer {formatSignedPct(alt.farmerIncomePct)} · HH {formatSignedPct(alt.householdSupplyPct)}
                      </p>
                    </div>
                    {isSelected && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('explorer')}
            className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#0b1021] px-3 py-2 text-xs font-semibold text-sky-200 transition-colors hover:border-sky-400/40"
          >
            <span>Compare All 5 Policy Packages</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 5. Final Recommendation */}
        <div className="jal-card flex flex-col justify-between p-5">
          <div>
            <h3 className="text-base font-semibold text-white">5. Final Recommendation</h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Review cabinet recommendation before officer sign-off
            </p>

            <div className="jal-card-subtle mt-3.5 p-4">
              <p className="text-xs font-medium text-emerald-300">Recommended Option B (+10pp)</p>
              <p className="mt-1 text-base font-semibold text-white">
                Balanced Drought Plan — {impact.effectiveQuotaPct.toFixed(1)}% Quota
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Stabilizes groundwater draw at {impact.groundwaterAfterPct}% while raising tail-end equity to {impact.tailEndEquityAfter}%.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-700/60 pt-3">
                <div>
                  <p className="text-[11px] text-slate-400">Farmer Income</p>
                  <p className="font-mono text-sm font-semibold tabular-nums text-emerald-400">
                    {formatSignedPct(impact.farmerIncomeDeltaPct)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Household</p>
                  <p className="font-mono text-sm font-semibold tabular-nums text-amber-300">
                    {formatSignedPct(impact.householdSupplyDeltaPct)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Crop Deficit</p>
                  <p className="font-mono text-sm font-semibold tabular-nums text-sky-300">
                    {formatSignedPct(impact.cropDeficitDeltaPct)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onSubmitApproval}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/40 transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <span>Submit for Human Approval</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Bottom Quick-Access Strip */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {(
          [
            { title: 'Black Swan', sub: 'Tail-risk stress lab', icon: ShieldAlert, view: 'stress' as ViewId },
            { title: 'Household Twins', sub: 'Micro-cohort deltas', icon: Users, view: 'insights' as ViewId },
            { title: 'Policy Alternatives', sub: 'Packages A to E', icon: GitCompare, view: 'explorer' as ViewId },
            { title: 'Evidence Provenance', sub: 'CGWB & CRIDA refs', icon: Database, view: 'evidence' as ViewId },
            { title: 'Audit Trail', sub: 'RTI hash ledger', icon: FileText, view: 'audit' as ViewId },
            { title: 'FastAPI Water Engine', sub: 'Adapters & MCP', icon: Cpu, view: 'settings' as ViewId },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onNavigate(item.view)}
              className="jal-card-subtle flex items-center gap-3 p-3.5 text-left transition-colors hover:border-sky-400/45 hover:bg-[#121a38]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/12 text-sky-300">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">{item.title}</p>
                <p className="truncate text-[11px] text-slate-400">{item.sub}</p>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
