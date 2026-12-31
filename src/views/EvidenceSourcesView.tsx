import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Database } from 'lucide-react';
import { EvidenceSource } from '../types';

interface EvidenceSourcesViewProps {
  sources: EvidenceSource[];
}

const FILTER_CATEGORIES = [
  'All',
  'CGWB Notification',
  'Ministry / CRIDA',
  'Satellite Market Data',
  'Historical Dataset',
  'Cached Snapshot',
] as const;

export const EvidenceSourcesView: React.FC<EvidenceSourcesViewProps> = ({ sources }) => {
  const [filter, setFilter] = useState<(typeof FILTER_CATEGORIES)[number]>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleSources =
    filter === 'All' ? sources : sources.filter((s) => s.category === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Evidence Provenance &amp; Data Sources
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Every hydrological figure traces back to satellite, IMD, CGWB, and contingency plan sources.
        </p>
      </div>

      {/* Interactive Filter Controls */}
      <div className="flex flex-wrap gap-2">
        {FILTER_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === cat
                ? 'border-sky-400/50 bg-sky-500/20 text-white'
                : 'border-slate-700/75 bg-[#0b1021] text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 2-Column Source Cards Grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {visibleSources.map((src) => {
          const isExpanded = expandedId === src.id;
          const statusColor =
            src.status === 'Verified Ref'
              ? 'text-emerald-300'
              : src.status === 'Active Snapshot'
                ? 'text-sky-300'
                : 'text-amber-300';

          return (
            <article key={src.id} className="jal-card flex flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>{src.category}</span>
                  <span className={`font-medium ${statusColor}`}>{src.status}</span>
                </div>

                <h2 className="mt-2 flex items-start gap-2.5 text-base font-semibold text-white">
                  <Database className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{src.title}</span>
                </h2>

                <p className="mt-2 font-mono text-xs text-sky-300">{src.keyMetric}</p>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{src.summary}</p>
              </div>

              <div className="mt-4 border-t border-slate-800/80 pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span>
                    {src.authority} · {src.updatedAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : src.id)}
                    className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200"
                  >
                    <span>{isExpanded ? 'Hide Citation' : 'View Citation'}</span>
                    {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="jal-card-subtle mt-3 space-y-1.5 p-3 text-xs">
                    <p className="text-slate-400">
                      Coverage: <span className="text-slate-200">{src.coverage}</span>
                    </p>
                    <p className="font-mono text-[11px] text-sky-200">{src.citation}</p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
