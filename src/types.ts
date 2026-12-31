export type ViewId =
  | 'workspace'
  | 'insights'
  | 'debate'
  | 'explorer'
  | 'stress'
  | 'evidence'
  | 'audit'
  | 'settings';

export type AgentStance = 'Support' | 'Caution' | 'Conditional';

export type Timeframe = 'Today' | '1M' | '3M' | '6M' | '1Y';

export type PolicyAuditType =
  | 'Human Approval'
  | 'Rejection'
  | 'Applied Run'
  | 'Black Swan Test';

export interface SectorConfig {
  id: string;
  label: string;
  shortLabel: string;
  waterIntensityFactor: number;
  baseIncomeInr: number;
  cropUnit: string;
  mspStatusNote: string;
}

export interface DistrictConfig {
  id: string;
  label: string;
  state: string;
  talukCount: number;
  baselineAvailabilityMcm: number;
  baselineQuotaPct: number;
  inflowMcm: number;
  groundwaterExtractionPct: number;
  irrigationSharePct: number;
  storageCapacityPct: number;
  evapSeepageMcm: number;
  baselineLpcd: number;
  baselineAgriGdpCr: number;
  reliefBudgetCr: number;
  mapX: number;
  mapY: number;
  riskTier: 'Critical' | 'Severe' | 'High' | 'Watch';
  linkedReservoir: string;
}

export interface PolicyParams {
  sectorId: string;
  districtId: string;
  adjustmentPct: number; // -20 to +40 (default 10)
  tankerReliefCr: number; // microsim slider
  dripSupportCr: number; // microsim slider
  activePackageId: string;
}

export interface TrendPoint {
  period: string;
  farmerIncome: number;
  householdSupply: number;
  reservoirBalance: number;
  storagePct: number;
  inflowMcm: number;
}

export interface VillageEquityRow {
  village: string;
  reach: 'Head-End' | 'Mid-Reach' | 'Tail-End';
  households: number;
  baselineLpcd: number;
  projectedLpcd: number;
  equityScore: number;
  tankerCutPct: number;
}

export interface DigitalTwinRow {
  category: string;
  avgAreaOrSize: string;
  baselineNet: number;
  projectedNet: number;
  deltaInr: number;
  deltaPct: number;
  status: string;
  critical: boolean;
}

export interface AgentProfile {
  id: string;
  name: string;
  role: string;
  stance: AgentStance;
  summary: string;
  quote: string;
  metricRef: string;
  confidenceLabel: string;
}

export interface PolicyImpact {
  sector: SectorConfig;
  district: DistrictConfig;
  baselineQuotaPct: number;
  effectiveQuotaPct: number;
  grossInflowMcm: number;
  evapSeepageMcm: number;
  netAvailableMcm: number;
  farmerIncomeDeltaPct: number;
  farmerNetInr: number;
  householdSupplyDeltaPct: number;
  projectedLpcd: number;
  tankerTripsDeltaPct: number;
  cropDeficitDeltaPct: number;
  cropDeficitMcm: number;
  agriGdpDeltaPct: number;
  agriGdpProtectedCr: number;
  reliefCostSavedCr: number;
  netFiscalBalanceCr: number;
  groundwaterAfterPct: number;
  tailEndEquityBefore: number;
  tailEndEquityAfter: number;
  selfRelianceBefore: number;
  selfRelianceAfter: number;
  waterBalanceSplit: {
    drinkingPct: number;
    agriPct: number;
    reservePct: number;
  };
  trendsByTimeframe: Record<Timeframe, TrendPoint[]>;
  villageEquity: VillageEquityRow[];
  farmerTwins: DigitalTwinRow[];
  householdTwins: DigitalTwinRow[];
  agents: AgentProfile[];
}

export interface PolicyAlternative {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  quotaDeltaPp: number;
  tankerReliefCr: number;
  dripSupportCr: number;
  farmerIncomePct: number;
  householdSupplyPct: number;
  cropDeficitPct: number;
  fiscalOutlayCr: number;
  groundwaterReliefPp: number;
  primaryRisk: string;
  recommended?: boolean;
  leaning: string;
}

export interface DebateStage {
  stage: number;
  title: string;
  subtitle: string;
  entries: {
    agent: string;
    stance: AgentStance;
    message: string;
    ref: string;
  }[];
}

export interface ShockInputs {
  inflowDeficitPct: number;
  groundwaterDepletionPct: number;
  tankerFreightSurgePct: number;
  cropWaterLossPct: number;
  storageDropPct: number;
}

export interface ShockPreset {
  id: string;
  title: string;
  metricBadge: string;
  description: string;
  shocks: ShockInputs;
}

export interface EvidenceSource {
  id: string;
  title: string;
  category:
    | 'CGWB Notification'
    | 'Ministry / CRIDA'
    | 'Satellite Market Data'
    | 'Historical Dataset'
    | 'Cached Snapshot';
  status: 'Verified Ref' | 'Pending Live API' | 'Active Snapshot';
  authority: string;
  updatedAt: string;
  coverage: string;
  keyMetric: string;
  citation: string;
  summary: string;
}

export interface AuditEntry {
  id: string;
  type: PolicyAuditType;
  timestamp: string;
  title: string;
  district: string;
  sector: string;
  baselineQuotaPct: number;
  proposedQuotaPct: number;
  adjustmentPct: number;
  farmerDeltaPct: number;
  householdDeltaPct: number;
  cropDeficitDeltaPct: number;
  officer: string;
  notes: string;
  prevHash: string;
  hash: string;
}

export interface OfficerProfile {
  name: string;
  designation: string;
  email: string;
  initials: string;
  cadre: string;
  districtCommand: string;
}

export interface LiveSynthesisResult {
  generatedAt: string;
  model: string;
  synthesis: {
    executiveSummary: string;
    recommendedAction: string;
    keyConflict: string;
    minorityOpinion: string;
    agentBriefs: {
      agent: string;
      stance: string;
      statement: string;
    }[];
  };
}
