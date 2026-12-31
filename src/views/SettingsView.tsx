import React, { useEffect, useState } from 'react';
import { CheckCircle2, Cpu, Server, ShieldCheck, Wrench } from 'lucide-react';
import { OfficerProfile } from '../types';
import { getInitials } from '../utils/format';

interface SettingsViewProps {
  officer: OfficerProfile;
  onSaveOfficer: (next: OfficerProfile) => void;
}

const MCP_TOOLS = [
  'rainfall_lookup',
  'reservoir_simulator',
  'groundwater_engine',
  'household_twin_engine',
  'equity_analyzer',
];

export const SettingsView: React.FC<SettingsViewProps> = ({ officer, onSaveOfficer }) => {
  const [name, setName] = useState(officer.name);
  const [designation, setDesignation] = useState(officer.designation);
  const [email, setEmail] = useState(officer.email);
  const [districtCommand, setDistrictCommand] = useState(officer.districtCommand);
  const [savedNotice, setSavedNotice] = useState(false);
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    setName(officer.name);
    setDesignation(officer.designation);
    setEmail(officer.email);
    setDistrictCommand(officer.districtCommand);
  }, [officer]);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setGeminiConfigured(Boolean(data?.geminiConfigured)))
      .catch(() => setGeminiConfigured(false));
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveOfficer({
      ...officer,
      name: name.trim() || officer.name,
      designation: designation.trim() || officer.designation,
      email: email.trim() || officer.email,
      districtCommand: districtCommand.trim() || officer.districtCommand,
      initials: getInitials(name.trim() || officer.name),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Platform Settings &amp; Architecture Adapters
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage the authorised human-in-the-loop officer profile and inspect honest runtime status across reasoning and water-balance modules.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* Left Card: Officer Profile */}
        <form onSubmit={handleSave} className="jal-card space-y-4 p-6 xl:col-span-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <div>
              <h2 className="text-base font-semibold text-white">Authorised Officer Profile</h2>
              <p className="text-xs text-slate-400">Human-in-the-Loop sign-off identity</p>
            </div>
          </div>

          <div>
            <label htmlFor="officer-name" className="block text-xs font-medium text-slate-300">
              Officer Name
            </label>
            <input
              id="officer-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3.5 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="officer-designation" className="block text-xs font-medium text-slate-300">
              Designation
            </label>
            <input
              id="officer-designation"
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3.5 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="officer-email-setting" className="block text-xs font-medium text-slate-300">
              Official Email
            </label>
            <input
              id="officer-email-setting"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3.5 py-2 font-mono text-xs text-white outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="officer-command" className="block text-xs font-medium text-slate-300">
              District Command Jurisdiction
            </label>
            <input
              id="officer-command"
              type="text"
              value={districtCommand}
              onChange={(e) => setDistrictCommand(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3.5 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="jal-gradient-btn rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              Save Officer Profile
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Saved locally
              </span>
            )}
          </div>
        </form>

        {/* Right Card: Modular Integration Adapters */}
        <div className="jal-card space-y-4 p-6 xl:col-span-7">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-sky-400" />
            <div>
              <h2 className="text-base font-semibold text-white">Modular Integration Adapters</h2>
              <p className="text-xs text-slate-400">Honest runtime status across orchestration layers</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="jal-card-subtle p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Server className="h-4 w-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold text-white">
                    Server-Side Gemini Reasoning Proxy (/api/agents/synthesize)
                  </h3>
                </div>
                <span
                  className={`font-mono text-xs ${
                    geminiConfigured === true
                      ? 'text-emerald-300'
                      : geminiConfigured === false
                        ? 'text-amber-300'
                        : 'text-slate-400'
                  }`}
                >
                  {geminiConfigured === true
                    ? 'Live Server-Side SDK'
                    : geminiConfigured === false
                      ? 'Key Not Configured'
                      : 'Checking…'}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Executes live multi-agent cabinet synthesis server-side using the @google/genai Interactions API (<span className="font-mono text-slate-300">gemini-helium</span>). Key availability is managed in the platform Secrets panel.
              </p>
            </div>

            <div className="jal-card-subtle p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">TrueFoundry AI Gateway</h3>
                <span className="font-mono text-xs text-amber-300">Mock Integration Adapter</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Adapter interface prepared for model routing, fallback policy enforcement, and department-level token accounting when connected to a live state cloud gateway.
              </p>
            </div>

            <div className="jal-card-subtle p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-sky-400" />
                  <h3 className="text-sm font-semibold text-white">MCP Gateway &amp; Tool Orchestration</h3>
                </div>
                <span className="font-mono text-xs text-sky-300">5 Registered Schemas</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {MCP_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-slate-700/70 bg-[#070b18] px-2.5 py-1 font-mono text-[11px] text-sky-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="jal-card-subtle p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">
                  Python FastAPI + Water-Balance Engine
                </h3>
                <span className="font-mono text-xs text-emerald-300">Ready</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Deterministic 5-module parity engine active in TypeScript for zero-latency browser microsimulation alongside the FastAPI contract schema.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
