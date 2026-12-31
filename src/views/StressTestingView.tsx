import React, { useMemo, useState } from 'react';
import { AlertOctagon, FilePlus2, ShieldAlert } from 'lucide-react';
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
import { PolicyImpact, ShockInputs } from '../types';
import { calculateBlackSwanImpact, SHOCK_PRESETS } from '../data/waterEngine';

interface StressTestingViewProps {
  impact: PolicyImpact;
  onLogStressTest: (presetName: string, deltaMcm: number, cpiBps: number) => void;
}

export const StressTestingView: React.FC<StressTestingViewProps> = ({
  impact,
  onLogStressTest,
}) => {
  const [activePresetId, setActivePresetId] = useState(SHOCK_PRESETS[0].id);
  const [shocks, setShocks] = useState<ShockInputs>(SHOCK_PRESETS[0].shocks);

  const activePreset = SHOCK_PRESETS.find((p) => p.id === activePresetId);
  const result = useMemo(() => calculateBlackSwanImpact(impact, shocks), [impact, shocks]);

  const selectPreset = (presetId: string) => {
    const preset = SHOCK_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setShocks(preset.shocks);
  };

  const updateShock = (key: keyof ShockInputs, value: number) => {
    setActivePresetId('custom');
    setShocks((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Black Swan Stress-Testing Engine
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Test active policy ({impact.effectiveQuotaPct.toFixed(1)}% quota) against tail-risk drought, monsoon, energy, and supply shocks.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onLogStressTest(
              activePreset?.title ?? 'Custom Compound Shock',
              result.waterDeficitDeltaMcm,
              result.extraCpiBps
            )
          }
          className="jal-gradient-btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-transform active:scale-[0.98]"
        >
          <FilePlus2 className="h-4 w-4" />
          <span>Log Stress Test to Audit</span>
        </button>
      </div>

      {/* 6 Shock Presets Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SHOCK_PRESETS.map((preset) => {
          const isSelected = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectPreset(preset.id)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                isSelected
                  ? 'border-rose-400/55 bg-rose-500/12'
                  : 'border-sky-400/18 bg-[#0f1428]/85 hover:border-rose-400/35'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-white">{preset.title}</span>
                <span className="shrink-0 font-mono text-xs tabular-nums text-rose-300">
                  {preset.metricBadge}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{preset.description}</p>
            </button>
          );
        })}
      </div>

      {/* Main 2-column sliders + delta dashboard */}
      <div className="grid gap-5 xl:grid-cols-12">
        {/* Left: Shock Assumptions Sliders */}
        <div className="jal-card p-5 xl:col-span-4">
          <h2 className="text-base font-semibold text-white">Shock Assumptions</h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Tune tail-risk parameters to stress-test reserve buffers.
          </p>

          <div className="mt-5 space-y-5">
            {(
              [
                { key: 'inflowDeficitPct', label: 'Inflow Deficit', max: 60 },
                { key: 'groundwaterDepletionPct', label: 'Groundwater Depletion', max: 50 },
                { key: 'tankerFreightSurgePct', label: 'Tanker Freight Surge', max: 60 },
                { key: 'cropWaterLossPct', label: 'Crop Water Loss', max: 50 },
                { key: 'storageDropPct', label: 'Storage Availability Drop', max: 55 },
              ] as const
            ).map((s) => (
              <div key={s.key}>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <label htmlFor={`shock-${s.key}`} className="font-medium text-slate-300">
                    {s.label}
                  </label>
                  <span className="font-mono tabular-nums text-rose-300">{shocks[s.key]}%</span>
                </div>
                <input
                  id={`shock-${s.key}`}
                  type="range"
                  min={0}
                  max={s.max}
                  value={shocks[s.key]}
                  onChange={(e) => updateShock(s.key, Number(e.target.value))}
                  className="jal-slider mt-2.5 w-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Delta KPIs, Vulnerable Alert, Comparison Chart */}
        <div className="space-y-4 xl:col-span-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="jal-card p-4">
              <p className="text-[11px] text-slate-400">Water Deficit Delta</p>
              <p className="mt-1.5 font-mono text-lg font-semibold tabular-nums text-rose-400">
                +{result.waterDeficitDeltaMcm.toFixed(2)} MCM
              </p>
            </div>
            <div className="jal-card p-4">
              <p className="text-[11px] text-slate-400">Retail / Tanker Price Delta</p>
              <p className="mt-1.5 font-mono text-lg font-semibold tabular-nums text-amber-300">
                +₹{result.retailPriceDeltaInr.toFixed(2)}/L
              </p>
            </div>
            <div className="jal-card p-4">
              <p className="text-[11px] text-slate-400">Agri Output Bill Shift</p>
              <p className="mt-1.5 font-mono text-lg font-semibold tabular-nums text-sky-300">
                +${result.agriBillShiftM.toLocaleString('en-US')}M
              </p>
            </div>
            <div className="jal-card p-4">
              <p className="text-[11px] text-slate-400">Extra CPI / Tanker Impact</p>
              <p className="mt-1.5 font-mono text-lg font-semibold tabular-nums text-rose-300">
                +{result.extraCpiBps.toFixed(1)} bps
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4">
            <div className="flex items-start gap-3">
              <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
              <div>
                <p className="text-sm font-semibold text-rose-200">
                  Most Vulnerable Stakeholder Alert
                </p>
                <p className="mt-1 text-xs leading-relaxed text-rose-100/90">
                  Tail-end small &amp; marginal farmers (&lt;1 ha) and tanker-dependent BPL families in {impact.district.label} absorb the sharpest shock under a {shocks.inflowDeficitPct}% inflow drop and {shocks.tankerFreightSurgePct}% freight surge. Immediate emergency drinking reserve lock-in is recommended.
                </p>
              </div>
            </div>
          </div>

          <div className="jal-card p-5">
            <h3 className="text-sm font-semibold text-white">Baseline vs Shock Comparison</h3>
            <div className="mt-3 h-[235px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.comparison} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.12)" />
                  <XAxis dataKey="metric" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0b1021',
                      borderColor: 'rgba(244, 63, 94, 0.35)',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="baseline" name="Baseline Policy" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="shocked" name="Under Black Swan Shock" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: 5-Agent Crisis Responses & Mitigations */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="jal-card p-5">
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <ShieldAlert className="h-4 w-4 text-rose-400" />
            <span>5-Agent Crisis Responses</span>
          </div>
          <div className="mt-3.5 space-y-2.5 text-xs">
            <div className="jal-card-subtle p-3">
              <span className="font-semibold text-white">Farmer Agent:</span>{' '}
              <span className="text-slate-300">
                Invoke PMFBY mid-season adversity trigger and shift tail-end paddy nurseries to short-duration ragi/millets.
              </span>
            </div>
            <div className="jal-card-subtle p-3">
              <span className="font-semibold text-white">Drinking-Water Agent:</span>{' '}
              <span className="text-slate-300">
                Freeze secondary industrial draw; dispatch GPS-tagged SDRF tankers to hamlets falling below 55 LPCD.
              </span>
            </div>
            <div className="jal-card-subtle p-3">
              <span className="font-semibold text-white">Groundwater Agent:</span>{' '}
              <span className="text-slate-300">
                Enforce temporary borewell drilling moratorium in blocks exceeding 65% extraction.
              </span>
            </div>
            <div className="jal-card-subtle p-3">
              <span className="font-semibold text-white">Industry &amp; Energy Agent:</span>{' '}
              <span className="text-slate-300">
                Stagger agricultural 3-phase feeder schedules to lower peak diesel backup burn during freight surges.
              </span>
            </div>
            <div className="jal-card-subtle p-3">
              <span className="font-semibold text-white">Equity Agent:</span>{' '}
              <span className="text-slate-300">
                Publish daily Gram Panchayat release ledgers to prevent upstream political diversion.
              </span>
            </div>
          </div>
        </div>

        <div className="jal-card p-5">
          <h2 className="text-base font-semibold text-white">Suggested Policy Mitigations</h2>
          <div className="mt-3.5 space-y-3 text-xs">
            <div className="jal-card-subtle p-3.5">
              <p className="font-semibold text-emerald-300">1. Counter-Cyclical Water Cushioning</p>
              <p className="mt-1 leading-relaxed text-slate-300">
                Temporarily step down irrigation release quota by 5pp while ring-fencing 100% of dead-storage pumping reserves for municipal drinking trunks.
              </p>
            </div>
            <div className="jal-card-subtle p-3.5">
              <p className="font-semibold text-sky-300">2. Short-Term Tanker Relief Vouchers</p>
              <p className="mt-1 leading-relaxed text-slate-300">
                Deploy ₹180–240 Cr SDRF freight equalization tranche to neutralize the +{shocks.tankerFreightSurgePct}% diesel tanker surcharge for BPL cards.
              </p>
            </div>
            <div className="jal-card-subtle p-3.5">
              <p className="font-semibold text-amber-300">3. Rapid Micro-Irrigation &amp; Fodder Shield</p>
              <p className="mt-1 leading-relaxed text-slate-300">
                Pre-authorize MGNREGA farm-pond desilting and subsidized drip retrofits across critical taluks before the next rabi window.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
