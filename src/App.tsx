import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  AuditEntry,
  LiveSynthesisResult,
  OfficerProfile,
  PolicyAlternative,
  PolicyAuditType,
  PolicyParams,
  ViewId,
} from './types';
import {
  calculatePolicyImpact,
  DEFAULT_OFFICER,
  DEFAULT_POLICY_PARAMS,
  DISTRICTS,
  EVIDENCE_SOURCES,
  INITIAL_AUDIT_LOG,
  POLICY_ALTERNATIVES,
  SECTORS,
} from './data/waterEngine';
import { computeSha256Hex, formatTimestamp } from './utils/format';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { LoginView } from './components/LoginView';
import { PolicyWorkspaceView } from './views/PolicyWorkspaceView';
import { InsightsView } from './views/InsightsView';
import { DebateRoomView } from './views/DebateRoomView';
import { PolicyExplorerView } from './views/PolicyExplorerView';
import { StressTestingView } from './views/StressTestingView';
import { EvidenceSourcesView } from './views/EvidenceSourcesView';
import { AuditTrailView } from './views/AuditTrailView';
import { SettingsView } from './views/SettingsView';

const STORAGE_KEYS = {
  session: 'jalniti_session_v1',
  officer: 'jalniti_officer_v1',
  params: 'jalniti_params_v1',
  audit: 'jalniti_audit_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [signedIn, setSignedIn] = useState<boolean>(() =>
    loadJson<boolean>(STORAGE_KEYS.session, true)
  );
  const [activeView, setActiveView] = useState<ViewId>('workspace');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [officer, setOfficer] = useState<OfficerProfile>(() =>
    loadJson<OfficerProfile>(STORAGE_KEYS.officer, DEFAULT_OFFICER)
  );
  const [params, setParams] = useState<PolicyParams>(() =>
    loadJson<PolicyParams>(STORAGE_KEYS.params, DEFAULT_POLICY_PARAMS)
  );
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>(() =>
    loadJson<AuditEntry[]>(STORAGE_KEYS.audit, INITIAL_AUDIT_LOG)
  );

  const [toast, setToast] = useState<string | null>(null);
  const [approvalModalOpen, setApprovalModalOpen] = useState(false);
  const [approvalNote, setApprovalNote] = useState(
    'Endorsed balanced quota adjustment with fortnightly tail-end canal audit and standby tanker voucher watch.'
  );

  const [liveSynthesis, setLiveSynthesis] = useState<LiveSynthesisResult | null>(null);
  const [synthesisLoading, setSynthesisLoading] = useState(false);
  const [synthesisError, setSynthesisError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(signedIn));
    } catch {
      // ignore storage quota failures
    }
  }, [signedIn]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.officer, JSON.stringify(officer));
    } catch {
      // ignore
    }
  }, [officer]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.params, JSON.stringify(params));
    } catch {
      // ignore
    }
  }, [params]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.audit, JSON.stringify(auditEntries));
    } catch {
      // ignore
    }
  }, [auditEntries]);

  const impact = useMemo(() => calculatePolicyImpact(params), [params]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const appendAuditEntry = async (
    type: PolicyAuditType,
    title: string,
    notes: string
  ) => {
    const prevHash = auditEntries[0]?.hash ?? '0'.repeat(64);
    const nextNum = 1001 + auditEntries.length;
    const id = `AUD-${nextNum}`;
    const timestamp = formatTimestamp(new Date());

    const payload = JSON.stringify({
      id,
      type,
      timestamp,
      title,
      district: impact.district.label,
      adjustmentPct: params.adjustmentPct,
      prevHash,
    });
    const hash = await computeSha256Hex(payload);

    const entry: AuditEntry = {
      id,
      type,
      timestamp,
      title,
      district: impact.district.label,
      sector: impact.sector.label,
      baselineQuotaPct: impact.baselineQuotaPct,
      proposedQuotaPct: impact.effectiveQuotaPct,
      adjustmentPct: params.adjustmentPct,
      farmerDeltaPct: impact.farmerIncomeDeltaPct,
      householdDeltaPct: impact.householdSupplyDeltaPct,
      cropDeficitDeltaPct: impact.cropDeficitDeltaPct,
      officer: officer.name,
      notes,
      prevHash,
      hash,
    };

    setAuditEntries((prev) => [entry, ...prev]);
    return id;
  };

  const handleChangeParams = (next: Partial<PolicyParams>) => {
    setParams((prev) => ({ ...prev, ...next }));
  };

  const handleReset = () => {
    setParams(DEFAULT_POLICY_PARAMS);
    showToast('Workspace reset to Kolar Drought Taluk baseline (+10% balanced cut).');
  };

  const handleSaveSnapshot = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.params, JSON.stringify(params));
      showToast(`Saved snapshot: ${impact.district.label} (${params.adjustmentPct >= 0 ? '+' : ''}${params.adjustmentPct}%).`);
    } catch {
      showToast('Unable to save snapshot to local storage.');
    }
  };

  const handleApplyAndLog = async () => {
    const sign = params.adjustmentPct >= 0 ? '+' : '';
    const id = await appendAuditEntry(
      'Applied Run',
      `${impact.sector.shortLabel} / ${impact.district.label} (${sign}${params.adjustmentPct}pp: ${impact.baselineQuotaPct.toFixed(1)}% → ${impact.effectiveQuotaPct.toFixed(1)}%)`,
      `Deterministic water-balance run applied. Net available ${impact.netAvailableMcm.toFixed(2)} MCM, GW extraction ${impact.groundwaterAfterPct}%.`
    );
    showToast(`Policy applied and logged to Audit Trail as ${id}.`);
  };

  const handleSelectAlternative = (pkg: PolicyAlternative) => {
    setParams((prev) => ({
      ...prev,
      adjustmentPct: pkg.quotaDeltaPp,
      tankerReliefCr: pkg.tankerReliefCr,
      dripSupportCr: pkg.dripSupportCr,
      activePackageId: pkg.id,
    }));
    showToast(`Loaded ${pkg.title} into the active simulation.`);
  };

  const handleSimulateFromExplorer = (pkg: PolicyAlternative) => {
    handleSelectAlternative(pkg);
    setActiveView('workspace');
  };

  const handleApprovalDecision = async (decision: 'Human Approval' | 'Rejection') => {
    const sign = params.adjustmentPct >= 0 ? '+' : '';
    const id = await appendAuditEntry(
      decision,
      `${decision === 'Human Approval' ? 'Approved' : 'Rejected'} ${impact.sector.shortLabel} / ${impact.district.label} (${sign}${params.adjustmentPct}pp)`,
      approvalNote.trim() || `${decision} recorded by ${officer.name}.`
    );
    setApprovalModalOpen(false);
    showToast(`${decision} logged as ${id}.`);
  };

  const handleLogStressTest = async (
    presetName: string,
    deltaMcm: number,
    cpiBps: number
  ) => {
    const id = await appendAuditEntry(
      'Black Swan Test',
      `Stress Test: ${presetName} (+${deltaMcm.toFixed(2)} MCM deficit)`,
      `Tail-risk run against ${impact.effectiveQuotaPct.toFixed(1)}% quota yielded +${cpiBps.toFixed(1)} bps CPI/tanker impact.`
    );
    showToast(`Stress test logged to Audit Trail as ${id}.`);
  };

  const handleRunLiveSynthesis = async () => {
    setSynthesisLoading(true);
    setSynthesisError('');
    try {
      const response = await fetch('/api/agents/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sector: impact.sector.label,
          district: impact.district.label,
          baselineQuota: impact.baselineQuotaPct,
          adjustmentPct: params.adjustmentPct,
          effectiveQuota: impact.effectiveQuotaPct,
          metrics: {
            netAvailableMcm: impact.netAvailableMcm,
            farmerIncomeDeltaPct: impact.farmerIncomeDeltaPct,
            householdSupplyDeltaPct: impact.householdSupplyDeltaPct,
            projectedLpcd: impact.projectedLpcd,
            cropDeficitMcm: impact.cropDeficitMcm,
            agriGdpProtectedCr: impact.agriGdpProtectedCr,
            groundwaterAfterPct: impact.groundwaterAfterPct,
            tailEndEquityAfter: impact.tailEndEquityAfter,
          },
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setSynthesisError(data?.error || 'Unable to complete live cabinet synthesis.');
      } else {
        setLiveSynthesis(data as LiveSynthesisResult);
        showToast('Live multi-agent cabinet synthesis updated.');
      }
    } catch {
      setSynthesisError('Network error while contacting /api/agents/synthesize.');
    } finally {
      setSynthesisLoading(false);
    }
  };

  const notifications = useMemo(
    () =>
      auditEntries.slice(0, 5).map((entry) => ({
        id: entry.id,
        text: `${entry.id} · ${entry.title}`,
        time: entry.timestamp,
      })),
    [auditEntries]
  );

  if (!signedIn) {
    return (
      <LoginView
        existingOfficer={officer}
        onSignIn={(nextOfficer) => {
          setOfficer(nextOfficer);
          setSignedIn(true);
          showToast(`Signed in as ${nextOfficer.name}.`);
        }}
      />
    );
  }

  return (
    <div className="jal-canvas flex min-h-screen w-full text-slate-100">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        auditCount={auditEntries.length}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          adjustmentPct={params.adjustmentPct}
          officer={officer}
          districts={DISTRICTS}
          policies={POLICY_ALTERNATIVES}
          sources={EVIDENCE_SOURCES}
          notifications={notifications}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onSelectDistrict={(id) => handleChangeParams({ districtId: id })}
          onSelectPolicy={handleSelectAlternative}
          onNavigate={setActiveView}
          onLockTerminal={() => setSignedIn(false)}
        />

        <main className="mx-auto w-full max-w-[1480px] flex-1 p-4 lg:p-6">
          {activeView === 'workspace' && (
            <PolicyWorkspaceView
              params={params}
              impact={impact}
              sectors={SECTORS}
              districts={DISTRICTS}
              alternatives={POLICY_ALTERNATIVES}
              onChangeParams={handleChangeParams}
              onReset={handleReset}
              onSaveSnapshot={handleSaveSnapshot}
              onApplyAndLog={handleApplyAndLog}
              onSubmitApproval={() => setApprovalModalOpen(true)}
              onSelectAlternative={handleSelectAlternative}
              onNavigate={setActiveView}
            />
          )}

          {activeView === 'insights' && (
            <InsightsView
              params={params}
              impact={impact}
              onChangeParams={handleChangeParams}
            />
          )}

          {activeView === 'debate' && (
            <DebateRoomView
              impact={impact}
              adjustmentPct={params.adjustmentPct}
              liveSynthesis={liveSynthesis}
              synthesisLoading={synthesisLoading}
              synthesisError={synthesisError}
              onRunLiveSynthesis={handleRunLiveSynthesis}
            />
          )}

          {activeView === 'explorer' && (
            <PolicyExplorerView
              alternatives={POLICY_ALTERNATIVES}
              activePackageId={params.activePackageId}
              onSimulatePackage={handleSimulateFromExplorer}
            />
          )}

          {activeView === 'stress' && (
            <StressTestingView
              impact={impact}
              onLogStressTest={handleLogStressTest}
            />
          )}

          {activeView === 'evidence' && (
            <EvidenceSourcesView sources={EVIDENCE_SOURCES} />
          )}

          {activeView === 'audit' && (
            <AuditTrailView
              entries={auditEntries}
              onClearLog={() => {
                setAuditEntries([]);
                showToast('Audit session ledger cleared.');
              }}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              officer={officer}
              onSaveOfficer={(next) => {
                setOfficer(next);
                showToast('Authorised officer profile updated.');
              }}
            />
          )}
        </main>
      </div>

      {/* Human Approval Sign-Off Modal */}
      {approvalModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="approval-modal-title"
        >
          <div className="jal-card w-full max-w-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="approval-modal-title" className="text-lg font-semibold text-white">
                  Human-in-the-Loop Cabinet Sign-Off
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Authorising officer: {officer.name} ({officer.designation})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApprovalModalOpen(false)}
                aria-label="Close approval modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="jal-card-subtle mt-4 grid grid-cols-3 gap-3 p-3.5 text-xs">
              <div>
                <p className="text-slate-400">Effective Quota</p>
                <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-white">
                  {impact.effectiveQuotaPct.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-slate-400">Farmer Income</p>
                <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-400">
                  {impact.farmerIncomeDeltaPct >= 0 ? '+' : ''}
                  {impact.farmerIncomeDeltaPct.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-slate-400">Household</p>
                <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-amber-300">
                  {impact.householdSupplyDeltaPct >= 0 ? '+' : ''}
                  {impact.householdSupplyDeltaPct.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="approval-note" className="block text-xs font-medium text-slate-300">
                Sign-Off Remark (appended to SHA-256 RTI Audit Ledger)
              </label>
              <textarea
                id="approval-note"
                rows={3}
                value={approvalNote}
                onChange={(e) => setApprovalNote(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1021] p-3 text-xs leading-relaxed text-white outline-none focus:border-sky-400"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => handleApprovalDecision('Rejection')}
                className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/25"
              >
                Reject Proposal
              </button>
              <button
                type="button"
                onClick={() => handleApprovalDecision('Human Approval')}
                className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
              >
                Approve &amp; Hash-Sign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-sky-400/35 bg-[#0e1630]/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
