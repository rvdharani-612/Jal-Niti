import React from 'react';
import {
  Activity,
  Database,
  Droplets,
  FileText,
  GitCompare,
  LayoutDashboard,
  MessageSquareText,
  Settings,
  ShieldAlert,
  X,
} from 'lucide-react';
import { ViewId } from '../types';

interface SidebarProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  auditCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'workspace', label: 'Policy Workspace', icon: LayoutDashboard },
  { id: 'insights', label: 'Hydrological Insights', icon: Activity },
  { id: 'debate', label: 'Agent Debate Room', icon: MessageSquareText },
  { id: 'explorer', label: 'Policy Explorer', icon: GitCompare },
  { id: 'stress', label: 'Black Swan Stress Testing', icon: ShieldAlert },
  { id: 'evidence', label: 'Evidence & Sources', icon: Database },
  { id: 'audit', label: 'Audit Trail', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  auditCount,
  mobileOpen,
  onCloseMobile,
}) => {
  const handleSelect = (id: ViewId) => {
    onSelectView(id);
    onCloseMobile();
  };

  const sidebarBody = (
    <aside className="flex h-full w-[250px] shrink-0 flex-col border-r border-sky-400/15 bg-[#080c1c]/95 px-3.5 py-5 backdrop-blur-xl">
      {/* Brand header */}
      <div className="flex items-center justify-between px-2">
        <button
          type="button"
          onClick={() => handleSelect('workspace')}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-lg shadow-sky-500/20">
            <Droplets className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-bold tracking-tight text-white">Jal-Niti</p>
            <p className="truncate text-[11px] leading-tight text-slate-400">
              Agentic Water Cabinet for Drought Districts
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-7 flex-1 space-y-1 overflow-y-auto pr-0.5" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`group flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition-all ${
                active
                  ? 'jal-active-nav text-white'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-slate-400 group-hover:text-sky-300'}`} />
                <span className="truncate whitespace-nowrap">{item.label}</span>
              </span>
              {item.id === 'audit' && (
                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11px] tabular-nums ${
                    active ? 'bg-white/20 text-white' : 'bg-sky-500/15 text-sky-300'
                  }`}
                >
                  {auditCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom India Gate / Reservoir dam card */}
      <div className="jal-card-subtle mt-5 p-3.5">
        <svg
          viewBox="0 0 200 56"
          className="h-12 w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Stylized dam & India Gate arch crest */}
          <path d="M12 46 H188" stroke="rgba(99,179,237,0.35)" strokeWidth="1.2" />
          <path d="M22 46 V26 L44 20 V46" stroke="rgba(99,179,237,0.32)" strokeWidth="1.1" />
          <path d="M156 46 V20 L178 26 V46" stroke="rgba(99,179,237,0.32)" strokeWidth="1.1" />
          <path d="M68 46 V14 H132 V46" stroke="rgba(56,189,248,0.55)" strokeWidth="1.3" />
          <path d="M84 46 V30 C84 21 116 21 116 30 V46" stroke="rgba(167,139,250,0.65)" strokeWidth="1.3" />
          <path d="M74 14 H126 M78 9 H122" stroke="rgba(56,189,248,0.4)" strokeWidth="1.1" />
          <path d="M44 36 C52 33 60 39 68 36 M132 36 C140 33 148 39 156 36" stroke="rgba(16,185,129,0.55)" strokeWidth="1.2" />
          <path d="M26 51 C56 47 86 55 116 51 C146 47 166 54 184 50" stroke="rgba(14,165,233,0.45)" strokeWidth="1.1" />
        </svg>
        <p className="mt-2 text-center text-[11px] leading-relaxed text-slate-300">
          Deterministic Water-Balance + Multi-Agent AI — Human-in-the-Loop Cabinet Terminal
        </p>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <div className="hidden h-screen shrink-0 lg:sticky lg:top-0 lg:block">{sidebarBody}</div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
