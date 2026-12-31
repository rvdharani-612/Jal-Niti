import React, { useState } from 'react';
import { ArrowRight, Calculator, Droplets, FileCheck2, Lock, ShieldCheck, Users } from 'lucide-react';
import { OfficerProfile } from '../types';
import { DEFAULT_OFFICER } from '../data/waterEngine';

interface LoginViewProps {
  onSignIn: (officer: OfficerProfile) => void;
  existingOfficer: OfficerProfile;
}

export const LoginView: React.FC<LoginViewProps> = ({ onSignIn, existingOfficer }) => {
  const [email, setEmail] = useState(DEFAULT_OFFICER.email);
  const [password, setPassword] = useState('jalniti2026');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Enter your officer email and passcode to access the cabinet terminal.');
      return;
    }
    setError('');
    onSignIn({
      ...existingOfficer,
      email: email.trim(),
    });
  };

  const handleDemoSignIn = () => {
    setError('');
    onSignIn(existingOfficer);
  };

  return (
    <div className="jal-canvas flex min-h-screen w-full items-center justify-center p-6">
      <div className="jal-card grid w-full max-w-5xl overflow-hidden lg:grid-cols-12">
        {/* Left column: branding & capability cards */}
        <div className="flex flex-col justify-between gap-8 border-b border-sky-400/15 bg-gradient-to-br from-[#121938]/90 via-[#0d142c]/90 to-[#091224]/95 p-8 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-lg shadow-sky-500/20">
                <Droplets className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">Jal-Niti</h1>
                <p className="text-xs text-sky-200/80">Human-in-the-Loop Policy Terminal</p>
              </div>
            </div>

            <h2 className="mt-8 text-3xl font-semibold leading-tight tracking-tight text-white" style={{ textWrap: 'balance' }}>
              Agentic Water-Allocation Cabinet for Drought Districts
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              Analyse reservoir inflows, simulate statutory quota adjustments across tail-end villages, convene structured multi-agent policy debate, and record traceable human sign-off.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="jal-card-subtle p-4">
              <Calculator className="h-4 w-4 text-sky-400" />
              <p className="mt-2.5 text-sm font-semibold text-white">Deterministic 5-Module Water Engine</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Verified MCM mass balance, LPCD norms, and CGWB aquifer thresholds.
              </p>
            </div>
            <div className="jal-card-subtle p-4">
              <Users className="h-4 w-4 text-violet-400" />
              <p className="mt-2.5 text-sm font-semibold text-white">5-Agent Policy Debate</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Structured 7-stage deliberation with preserved minority dissent.
              </p>
            </div>
            <div className="jal-card-subtle p-4">
              <FileCheck2 className="h-4 w-4 text-emerald-400" />
              <p className="mt-2.5 text-sm font-semibold text-white">Traceable Officer Sign-Off</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Hash-chained audit ledger designed for statutory RTI review.
              </p>
            </div>
          </div>

          <p className="font-mono text-xs text-slate-400">
            Karnataka 226 Drought-Affected Taluks · Cached Snapshot 14 Dec 2026
          </p>
        </div>

        {/* Right column: Officer Sign In form */}
        <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-10">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
            <ShieldCheck className="h-4 w-4" />
            <span>Authorised Cabinet Access</span>
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-white">Officer Sign In</h3>
          <p className="mt-1 text-sm text-slate-400">
            Use the district collector credentials below or launch directly into the demo command room.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="officer-email" className="block text-xs font-medium text-slate-300">
                Official Email
              </label>
              <input
                id="officer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-sky-400"
                placeholder="collector@districts.gov.in"
              />
            </div>

            <div>
              <label htmlFor="officer-password" className="block text-xs font-medium text-slate-300">
                Access Passcode
              </label>
              <div className="relative mt-1.5">
                <input
                  id="officer-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0b1021] px-3.5 py-2.5 pr-10 font-mono text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-sky-400"
                  placeholder="••••••••••"
                />
                <Lock className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </div>
            </div>

            {error && (
              <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="jal-gradient-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.99]"
            >
              <span>Sign In to Cabinet</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={handleDemoSignIn}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-500/20"
          >
            Quick Demo Sign-In
          </button>

          <div className="jal-card-subtle mt-6 space-y-1.5 p-3.5 text-xs">
            <p className="font-medium text-slate-300">Demo Credentials</p>
            <p className="font-mono text-slate-400">
              collector@districts.gov.in / jalniti2026
            </p>
            <p className="pt-1 text-[11px] leading-relaxed text-slate-500">
              Session state, officer profile updates, saved policies, and audit entries are stored locally in your browser&apos;s localStorage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
