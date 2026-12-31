import React, { useState } from 'react';
import { Download, FileText, Trash2 } from 'lucide-react';
import { AuditEntry, PolicyAuditType } from '../types';
import { formatSignedPct } from '../utils/format';

interface AuditTrailViewProps {
  entries: AuditEntry[];
  onClearLog: () => void;
}

const FILTER_OPTIONS: ('All Events' | PolicyAuditType)[] = [
  'All Events',
  'Human Approval',
  'Rejection',
  'Applied Run',
  'Black Swan Test',
];

const TYPE_STYLE: Record<PolicyAuditType, string> = {
  'Human Approval': 'text-emerald-300',
  Rejection: 'text-rose-300',
  'Applied Run': 'text-sky-300',
  'Black Swan Test': 'text-amber-300',
};

export const AuditTrailView: React.FC<AuditTrailViewProps> = ({ entries, onClearLog }) => {
  const [filter, setFilter] = useState<'All Events' | PolicyAuditType>('All Events');
  const [confirmClear, setConfirmClear] = useState(false);

  const visibleEntries =
    filter === 'All Events' ? entries : entries.filter((e) => e.type === filter);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jal-niti-audit-ledger-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Policy Audit Trail &amp; Approval Ledger
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">
            Chronological log of scenario inputs, deterministic calculation snapshots, agent synthesis, and authorised human sign-offs. Hash-chained for RTI auditability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/20"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Audit JSON</span>
          </button>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear Session Log</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-2.5 py-1.5 text-xs">
              <span className="text-rose-100">Confirm clear?</span>
              <button
                type="button"
                onClick={() => {
                  onClearLog();
                  setConfirmClear(false);
                }}
                className="rounded-md bg-rose-600 px-2 py-0.5 font-semibold text-white hover:bg-rose-500"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-md px-2 py-0.5 text-slate-200 hover:bg-slate-800"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setFilter(opt)}
            className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === opt
                ? 'border-sky-400/50 bg-sky-500/20 text-white'
                : 'border-slate-700/75 bg-[#0b1021] text-slate-400 hover:text-white'
            }`}
          >
            {opt === 'Human Approval'
              ? 'Human Approvals'
              : opt === 'Rejection'
                ? 'Rejections'
                : opt === 'Applied Run'
                  ? 'Applied Runs'
                  : opt === 'Black Swan Test'
                    ? 'Black Swan Tests'
                    : opt}
          </button>
        ))}
      </div>

      {/* Ledger Entries */}
      {visibleEntries.length === 0 ? (
        <div className="jal-card flex flex-col items-center justify-center p-12 text-center">
          <FileText className="h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm font-semibold text-white">No audit entries in this view</p>
          <p className="mt-1 text-xs text-slate-400">
            Apply a policy run, submit an officer approval, or execute a stress test to populate the ledger.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {visibleEntries.map((entry) => (
            <article key={entry.id} className="jal-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono font-semibold text-sky-300">{entry.id}</span>
                    <span>·</span>
                    <span className={`font-medium ${TYPE_STYLE[entry.type]}`}>{entry.type}</span>
                    <span>·</span>
                    <span className="font-mono">{entry.timestamp}</span>
                  </div>
                  <h2 className="mt-1.5 text-base font-semibold text-white">{entry.title}</h2>
                </div>

                <div className="text-right font-mono text-xs tabular-nums">
                  <p className="text-slate-400">Officer</p>
                  <p className="font-sans font-medium text-slate-200">{entry.officer}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                <div className="jal-card-subtle p-2.5 text-xs">
                  <p className="text-slate-400">District</p>
                  <p className="mt-0.5 font-medium text-white">{entry.district}</p>
                </div>
                <div className="jal-card-subtle p-2.5 text-xs">
                  <p className="text-slate-400">Statutory Baseline</p>
                  <p className="mt-0.5 font-mono tabular-nums text-white">
                    {entry.baselineQuotaPct.toFixed(1)}% → {entry.proposedQuotaPct.toFixed(1)}%
                  </p>
                </div>
                <div className="jal-card-subtle p-2.5 text-xs">
                  <p className="text-slate-400">Projected Farmer</p>
                  <p className="mt-0.5 font-mono tabular-nums text-emerald-400">
                    {formatSignedPct(entry.farmerDeltaPct)}
                  </p>
                </div>
                <div className="jal-card-subtle p-2.5 text-xs">
                  <p className="text-slate-400">Household Supply</p>
                  <p className="mt-0.5 font-mono tabular-nums text-amber-300">
                    {formatSignedPct(entry.householdDeltaPct)}
                  </p>
                </div>
                <div className="jal-card-subtle p-2.5 text-xs">
                  <p className="text-slate-400">Crop Deficit Δ</p>
                  <p className="mt-0.5 font-mono tabular-nums text-sky-300">
                    {formatSignedPct(entry.cropDeficitDeltaPct)}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-300">{entry.notes}</p>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                <span className="truncate">
                  Prev: <span className="text-slate-500">{entry.prevHash.slice(0, 18)}…</span>
                </span>
                <span className="truncate">
                  SHA-256: <span className="text-sky-300">{entry.hash.slice(0, 28)}…</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
