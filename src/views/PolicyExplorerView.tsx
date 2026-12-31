import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
import { PolicyAlternative } from '../types';
import { formatSignedPct } from '../utils/format';

interface PolicyExplorerViewProps {
  alternatives: PolicyAlternative[];
  activePackageId: string;
  onSimulatePackage: (pkg: PolicyAlternative) => void;
}

export const PolicyExplorerView: React.FC<PolicyExplorerViewProps> = ({
  alternatives,
  activePackageId,
  onSimulatePackage,
}) => {
  const chartData = alternatives.map((a) => ({
    name: `Option ${a.code}`,
    'Farmer Income (%)': a.farmerIncomePct,
    'Household Supply (%)': a.householdSupplyPct,
    'Crop Deficit (%)': Math.abs(a.cropDeficitPct),
    'GW Relief (pp)': a.groundwaterReliefPp,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Policy Alternative Engine &amp; Scenario Comparison
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Compare five structured allocation and non-structural packages side by side. Click Simulate on any option to load it into the active workspace.
        </p>
      </div>

      {/* Grouped Bar Chart */}
      <section className="jal-card p-5 lg:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white">
              Multi-Stakeholder Impact Comparison (% Change vs Baseline)
            </h2>
            <p className="text-xs text-slate-400">
              Comparing income gains, drinking supply stability, deficit reduction magnitude, and aquifer relief across Options A–E.
            </p>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.12)" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0b1021',
                  borderColor: 'rgba(99, 179, 237, 0.35)',
                  borderRadius: '10px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="Farmer Income (%)" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Household Supply (%)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Crop Deficit (%)" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              <Bar dataKey="GW Relief (pp)" fill="#a78bfa" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Trade-Off Matrix Table */}
      <section className="jal-card p-5 lg:p-6">
        <h2 className="text-base font-semibold text-white">Full Trade-Off Matrix</h2>
        <p className="mt-0.5 text-xs text-slate-400">
          Option B represents the cabinet-recommended balance between tail-end farm protection and fiscal prudence.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-700/75 text-slate-400">
                <th className="pb-3 font-medium">Policy Package</th>
                <th className="pb-3 text-right font-medium">Quota Δ</th>
                <th className="pb-3 text-right font-medium">Farmer Inc.</th>
                <th className="pb-3 text-right font-medium">Household</th>
                <th className="pb-3 text-right font-medium">Crop Deficit</th>
                <th className="pb-3 text-right font-medium">Fiscal Outlay</th>
                <th className="pb-3 text-right font-medium">GW Relief</th>
                <th className="pb-3 pl-5 font-medium">Primary Risk &amp; Trade-Off</th>
                <th className="pb-3 pl-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/75">
              {alternatives.map((alt) => {
                const isActive = activePackageId === alt.id;
                return (
                  <tr
                    key={alt.id}
                    className={`transition-colors hover:bg-slate-800/35 ${
                      isActive ? 'bg-sky-500/8' : ''
                    }`}
                  >
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{alt.title}</span>
                        {alt.recommended && (
                          <span className="whitespace-nowrap font-mono text-[10px] text-emerald-300">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-400">{alt.leaning}</p>
                    </td>
                    <td className="py-3.5 text-right font-mono tabular-nums text-white">
                      {alt.quotaDeltaPp >= 0 ? '+' : ''}
                      {alt.quotaDeltaPp}pp
                    </td>
                    <td className="py-3.5 text-right font-mono tabular-nums text-emerald-400">
                      {formatSignedPct(alt.farmerIncomePct)}
                    </td>
                    <td className="py-3.5 text-right font-mono tabular-nums text-amber-300">
                      {formatSignedPct(alt.householdSupplyPct)}
                    </td>
                    <td className="py-3.5 text-right font-mono tabular-nums text-sky-300">
                      {formatSignedPct(alt.cropDeficitPct)}
                    </td>
                    <td className="py-3.5 text-right font-mono tabular-nums text-slate-200">
                      ₹{alt.fiscalOutlayCr.toLocaleString('en-IN')} Cr
                    </td>
                    <td className="py-3.5 text-right font-mono tabular-nums text-violet-300">
                      -{alt.groundwaterReliefPp.toFixed(1)}pp
                    </td>
                    <td className="max-w-[260px] py-3.5 pl-5 leading-snug text-slate-300">
                      {alt.primaryRisk}
                    </td>
                    <td className="py-3.5 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => onSimulatePackage(alt)}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-sky-500/15 text-sky-200 hover:bg-sky-500/30'
                        }`}
                      >
                        {isActive ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Active</span>
                          </>
                        ) : (
                          <>
                            <span>Simulate</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
