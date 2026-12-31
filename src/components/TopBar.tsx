import React, { useMemo, useRef, useState } from 'react';
import { Bell, LogOut, Menu, Search, UserCheck } from 'lucide-react';
import {
  DistrictConfig,
  EvidenceSource,
  OfficerProfile,
  PolicyAlternative,
  ViewId,
} from '../types';

interface TopBarProps {
  adjustmentPct: number;
  officer: OfficerProfile;
  districts: DistrictConfig[];
  policies: PolicyAlternative[];
  sources: EvidenceSource[];
  notifications: { id: string; text: string; time: string }[];
  onOpenMobileNav: () => void;
  onSelectDistrict: (districtId: string) => void;
  onSelectPolicy: (policy: PolicyAlternative) => void;
  onNavigate: (view: ViewId) => void;
  onLockTerminal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  adjustmentPct,
  officer,
  districts,
  policies,
  sources,
  notifications,
  onOpenMobileNav,
  onSelectDistrict,
  onSelectPolicy,
  onNavigate,
  onLockTerminal,
}) => {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matchedDistricts = districts
      .filter(
        (d) =>
          d.label.toLowerCase().includes(q) ||
          d.linkedReservoir.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q)
      )
      .map((d) => ({
        id: `d-${d.id}`,
        title: d.label,
        meta: `${d.state} · ${d.linkedReservoir}`,
        action: () => {
          onSelectDistrict(d.id);
          onNavigate('workspace');
        },
      }));

    const matchedPolicies = policies
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.leaning.toLowerCase().includes(q)
      )
      .map((p) => ({
        id: `p-${p.id}`,
        title: p.title,
        meta: `Policy Package · ${p.leaning}`,
        action: () => {
          onSelectPolicy(p);
          onNavigate('explorer');
        },
      }));

    const matchedSources = sources
      .filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      )
      .map((s) => ({
        id: `s-${s.id}`,
        title: s.title,
        meta: `Source · ${s.category}`,
        action: () => onNavigate('evidence'),
      }));

    return [...matchedDistricts, ...matchedPolicies, ...matchedSources].slice(0, 7);
  }, [query, districts, policies, sources, onSelectDistrict, onSelectPolicy, onNavigate]);

  const adjSign = adjustmentPct >= 0 ? '+' : '';

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-sky-400/15 bg-[#070b18]/90 px-4 backdrop-blur-xl lg:px-6">
      {/* Left: mobile toggle + global search */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="rounded-lg border border-slate-700/80 bg-[#0d1328] p-2 text-slate-300 hover:text-white lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
            placeholder="Search districts, reservoirs, villages, policies..."
            className="w-full rounded-xl border border-slate-700/75 bg-[#0d1328]/90 py-2 pl-9 pr-3 text-[13px] text-slate-100 placeholder-slate-400 outline-none transition-colors focus:border-sky-400/80"
          />

          {searchFocused && query.trim().length > 0 && (
            <div className="jal-card absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden p-1.5 shadow-2xl">
              {searchResults.length === 0 ? (
                <p className="px-3 py-2.5 text-xs text-slate-400">
                  No districts, policies, or sources matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                searchResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      res.action();
                      setQuery('');
                      inputRef.current?.blur();
                    }}
                    className="flex w-full flex-col rounded-lg px-3 py-2 text-left transition-colors hover:bg-sky-500/15"
                  >
                    <span className="truncate text-xs font-semibold text-white">{res.title}</span>
                    <span className="truncate text-[11px] text-slate-400">{res.meta}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: active policy indicator, snapshot timestamp, notification bell, officer avatar */}
      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('workspace')}
          className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-500/20 xl:flex"
        >
          <span>Active: Drought Contingency Plan ({adjSign}{adjustmentPct}% Cut)</span>
        </button>

        <span className="hidden whitespace-nowrap font-mono text-xs text-slate-400 md:inline">
          Cached Snapshot · 14 Dec 2026
        </span>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setBellOpen((prev) => !prev);
              setUserOpen(false);
            }}
            aria-label="Open notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/75 bg-[#0d1328] text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
          >
            <Bell className="h-4 w-4" />
            {notifications.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 font-mono text-[10px] font-semibold text-white">
                {notifications.length}
              </span>
            )}
          </button>

          {bellOpen && (
            <div className="jal-card absolute right-0 top-[calc(100%+8px)] z-40 w-80 p-3 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                <p className="text-xs font-semibold text-white">Cabinet Alerts</p>
                <span className="font-mono text-[11px] text-slate-400">{notifications.length} logged</span>
              </div>
              <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="py-3 text-center text-xs text-slate-400">No pending alerts.</p>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className="rounded-lg bg-[#0b1021]/90 p-2.5">
                      <p className="text-xs leading-snug text-slate-200">{n.text}</p>
                      <p className="mt-1 font-mono text-[10px] text-slate-400">{n.time}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Officer avatar menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setUserOpen((prev) => !prev);
              setBellOpen(false);
            }}
            aria-label="Open officer profile menu"
            className="flex h-9 items-center gap-2 rounded-xl border border-sky-400/25 bg-gradient-to-br from-violet-600/30 to-sky-500/25 px-2.5 text-xs font-semibold text-white transition-colors hover:border-sky-400/60"
          >
            <span className="font-mono">{officer.initials}</span>
          </button>

          {userOpen && (
            <div className="jal-card absolute right-0 top-[calc(100%+8px)] z-40 w-64 p-3 shadow-2xl">
              <div className="border-b border-slate-700/60 pb-2.5">
                <p className="text-sm font-semibold text-white">{officer.name}</p>
                <p className="text-xs text-slate-400">{officer.designation}</p>
                <p className="mt-0.5 font-mono text-[11px] text-sky-300">{officer.email}</p>
              </div>
              <div className="mt-2 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setUserOpen(false);
                    onNavigate('settings');
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-200 hover:bg-slate-800/80"
                >
                  <UserCheck className="h-3.5 w-3.5 text-sky-400" />
                  <span>Officer Profile & Adapters</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserOpen(false);
                    onLockTerminal();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-rose-300 hover:bg-rose-500/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out / Officer Login</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
