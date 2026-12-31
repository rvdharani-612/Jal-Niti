import React from 'react';
import { DistrictConfig } from '../types';

interface IndiaReservoirMapProps {
  districts: DistrictConfig[];
  selectedDistrictId: string;
  onSelectDistrict: (id: string) => void;
}

export const IndiaReservoirMap: React.FC<IndiaReservoirMapProps> = ({
  districts,
  selectedDistrictId,
  onSelectDistrict,
}) => {
  const selected = districts.find((d) => d.id === selectedDistrictId) ?? districts[0];

  const coords: Record<string, { x: number; y: number; labelDx: number; labelDy: number; anchor?: 'start' | 'end' }> = {
    'beed-marathwada': { x: 112, y: 122, labelDx: 10, labelDy: -6, anchor: 'start' },
    'vijayapura-dry': { x: 102, y: 146, labelDx: -10, labelDy: -2, anchor: 'end' },
    'raichur-tailend': { x: 124, y: 158, labelDx: 10, labelDy: 4, anchor: 'start' },
    chikkaballapur: { x: 114, y: 184, labelDx: -10, labelDy: 2, anchor: 'end' },
    'kolar-palar': { x: 127, y: 196, labelDx: 10, labelDy: 6, anchor: 'start' },
  };

  return (
    <div className="relative flex items-center justify-between gap-4 rounded-xl border border-sky-400/15 bg-[#090e20]/70 p-3.5">
      <div className="relative h-[220px] w-[230px] shrink-0">
        <svg
          viewBox="0 0 240 250"
          className="h-full w-full"
          role="img"
          aria-label="Interactive India drought district reservoir network map"
        >
          <defs>
            <linearGradient id="indiaFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(124, 58, 237, 0.24)" />
              <stop offset="55%" stopColor="rgba(14, 165, 233, 0.18)" />
              <stop offset="100%" stopColor="rgba(16, 185, 129, 0.16)" />
            </linearGradient>
            <filter id="nodeGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle latitude/longitude grid */}
          <g stroke="rgba(148, 163, 184, 0.08)" strokeWidth="0.75">
            <line x1="20" y1="60" x2="220" y2="60" />
            <line x1="20" y1="120" x2="220" y2="120" />
            <line x1="20" y1="180" x2="220" y2="180" />
            <line x1="80" y1="15" x2="80" y2="235" />
            <line x1="140" y1="15" x2="140" y2="235" />
          </g>

          {/* Stylized India peninsula silhouette */}
          <path
            d="M114 14 L132 22 L139 38 L153 45 L156 62 L176 74 L198 68 L210 80 L201 98 L184 106 L176 122 L156 144 L144 172 L132 204 L122 232 L113 226 L101 196 L88 164 L78 134 L62 114 L52 94 L66 80 L84 68 L94 48 L104 28 Z"
            fill="url(#indiaFill)"
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />

          {/* Deccan reservoir command region highlight */}
          <path
            d="M94 114 L138 118 L142 162 L132 204 L108 202 L94 166 Z"
            fill="rgba(14, 165, 233, 0.14)"
            stroke="rgba(56, 189, 248, 0.4)"
            strokeDasharray="3 3"
            strokeWidth="0.9"
          />

          {/* Network arcs linking command reservoirs */}
          <g stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.15" fill="none">
            <path d="M112 122 Q 96 135 102 146" />
            <path d="M112 122 Q 126 138 124 158" />
            <path d="M102 146 L124 158" />
            <path d="M124 158 Q 125 174 114 184" />
            <path d="M114 184 L127 196" />
            <path d="M102 146 Q 94 172 114 184" strokeOpacity="0.4" />
          </g>

          {/* Clickable district reservoir nodes */}
          {districts.map((dist) => {
            const pt = coords[dist.id] ?? { x: 120, y: 170, labelDx: 10, labelDy: 4, anchor: 'start' as const };
            const isSelected = dist.id === selectedDistrictId;
            const nodeColor =
              isSelected
                ? '#38bdf8'
                : dist.riskTier === 'Critical'
                  ? '#f43f5e'
                  : '#f59e0b';

            return (
              <g
                key={dist.id}
                onClick={() => onSelectDistrict(dist.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${dist.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDistrict(dist.id);
                  }
                }}
              >
                {isSelected && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="11"
                    fill="rgba(56, 189, 248, 0.18)"
                    stroke="rgba(56, 189, 248, 0.55)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 5 : 3.8}
                  fill={nodeColor}
                  filter="url(#nodeGlow)"
                />
                <text
                  x={pt.x + pt.labelDx}
                  y={pt.y + pt.labelDy}
                  textAnchor={pt.anchor}
                  className="select-none font-mono text-[8.5px]"
                  fill={isSelected ? '#f8fafc' : '#94a3b8'}
                >
                  {dist.label.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected basin summary */}
      <div className="hidden min-w-0 flex-1 flex-col justify-between gap-2.5 sm:flex">
        <div>
          <p className="font-mono text-[11px] text-sky-300">{selected.linkedReservoir}</p>
          <p className="mt-0.5 truncate text-sm font-semibold text-white">{selected.label}</p>
          <p className="text-xs text-slate-400">
            {selected.state} · {selected.talukCount} command taluks
          </p>
        </div>
        <div className="space-y-1.5 border-t border-slate-700/60 pt-2.5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Live Storage</span>
            <span className="font-mono tabular-nums text-amber-300">{selected.storageCapacityPct}%</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">GW Extraction</span>
            <span className="font-mono tabular-nums text-rose-300">{selected.groundwaterExtractionPct}%</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Inflow</span>
            <span className="font-mono tabular-nums text-emerald-300">{selected.inflowMcm} MCM</span>
          </div>
        </div>
        <p className="text-[11px] leading-snug text-slate-400">
          Data-Driven Allocation. A Drought-Resilient Bharat.
        </p>
      </div>
    </div>
  );
};
