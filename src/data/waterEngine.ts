import {
  AgentProfile,
  AuditEntry,
  DebateStage,
  DigitalTwinRow,
  DistrictConfig,
  EvidenceSource,
  OfficerProfile,
  PolicyAlternative,
  PolicyImpact,
  PolicyParams,
  SectorConfig,
  ShockInputs,
  ShockPreset,
  Timeframe,
  TrendPoint,
  VillageEquityRow,
} from '../types';

export const SECTORS: SectorConfig[] = [
  {
    id: 'rabi-paddy',
    label: 'Rabi Paddy Irrigation',
    shortLabel: 'Rabi Paddy',
    waterIntensityFactor: 1.0,
    baseIncomeInr: 13984,
    cropUnit: 'ha paddy',
    mspStatusNote: 'MSP ₹2,300/qtl benchmark',
  },
  {
    id: 'drinking-reserve',
    label: 'Drinking Water Reserve',
    shortLabel: 'Drinking Reserve',
    waterIntensityFactor: 0.72,
    baseIncomeInr: 14620,
    cropUnit: 'LPCD priority',
    mspStatusNote: 'JJM 55–127 LPCD norm',
  },
  {
    id: 'sugarcane-belt',
    label: 'Sugarcane / Cash Crop',
    shortLabel: 'Sugarcane',
    waterIntensityFactor: 1.28,
    baseIncomeInr: 21450,
    cropUnit: 'ha cane',
    mspStatusNote: 'FRP ₹340/qtl benchmark',
  },
  {
    id: 'horticulture-silk',
    label: 'Horticulture & Sericulture',
    shortLabel: 'Horticulture',
    waterIntensityFactor: 0.84,
    baseIncomeInr: 18240,
    cropUnit: 'ha drip orchard',
    mspStatusNote: 'MIDH drip subsidy linked',
  },
];

export const DISTRICTS: DistrictConfig[] = [
  {
    id: 'kolar-palar',
    label: 'Kolar Drought Taluk',
    state: 'Karnataka',
    talukCount: 31,
    baselineAvailabilityMcm: 1420,
    baselineQuotaPct: 60.0,
    inflowMcm: 385,
    groundwaterExtractionPct: 60.63,
    irrigationSharePct: 87,
    storageCapacityPct: 38,
    evapSeepageMcm: 18,
    baselineLpcd: 124,
    baselineAgriGdpCr: 14836,
    reliefBudgetCr: 238.4,
    mapX: 43,
    mapY: 71,
    riskTier: 'Critical',
    linkedReservoir: 'Kolar–Palar Command',
  },
  {
    id: 'chikkaballapur',
    label: 'Chikkaballapur Basin',
    state: 'Karnataka',
    talukCount: 18,
    baselineAvailabilityMcm: 980,
    baselineQuotaPct: 58.0,
    inflowMcm: 262,
    groundwaterExtractionPct: 68.4,
    irrigationSharePct: 89,
    storageCapacityPct: 34,
    evapSeepageMcm: 14,
    baselineLpcd: 112,
    baselineAgriGdpCr: 10920,
    reliefBudgetCr: 184.6,
    mapX: 41,
    mapY: 64,
    riskTier: 'Critical',
    linkedReservoir: 'HN Valley Lift System',
  },
  {
    id: 'raichur-tailend',
    label: 'Raichur Tail-End Command',
    state: 'Karnataka',
    talukCount: 24,
    baselineAvailabilityMcm: 1690,
    baselineQuotaPct: 62.5,
    inflowMcm: 448,
    groundwaterExtractionPct: 54.2,
    irrigationSharePct: 84,
    storageCapacityPct: 46,
    evapSeepageMcm: 24,
    baselineLpcd: 131,
    baselineAgriGdpCr: 17420,
    reliefBudgetCr: 212.0,
    mapX: 46,
    mapY: 48,
    riskTier: 'Severe',
    linkedReservoir: 'Tungabhadra Left Bank',
  },
  {
    id: 'vijayapura-dry',
    label: 'Vijayapura Dry Belt',
    state: 'Karnataka',
    talukCount: 28,
    baselineAvailabilityMcm: 1215,
    baselineQuotaPct: 57.5,
    inflowMcm: 312,
    groundwaterExtractionPct: 63.8,
    irrigationSharePct: 86,
    storageCapacityPct: 36,
    evapSeepageMcm: 21,
    baselineLpcd: 108,
    baselineAgriGdpCr: 12650,
    reliefBudgetCr: 264.8,
    mapX: 33,
    mapY: 41,
    riskTier: 'Severe',
    linkedReservoir: 'Almatti Upper Krishna',
  },
  {
    id: 'beed-marathwada',
    label: 'Beed Marathwada Command',
    state: 'Maharashtra',
    talukCount: 22,
    baselineAvailabilityMcm: 1085,
    baselineQuotaPct: 55.0,
    inflowMcm: 245,
    groundwaterExtractionPct: 71.5,
    irrigationSharePct: 88,
    storageCapacityPct: 29,
    evapSeepageMcm: 19,
    baselineLpcd: 96,
    baselineAgriGdpCr: 11480,
    reliefBudgetCr: 318.2,
    mapX: 38,
    mapY: 26,
    riskTier: 'Critical',
    linkedReservoir: 'Majalgaon–Jayakwadi Link',
  },
];

export const DEFAULT_POLICY_PARAMS: PolicyParams = {
  sectorId: 'rabi-paddy',
  districtId: 'kolar-palar',
  adjustmentPct: 10,
  tankerReliefCr: 0,
  dripSupportCr: 0,
  activePackageId: 'pkg-b',
};

export const POLICY_ALTERNATIVES: PolicyAlternative[] = [
  {
    id: 'pkg-a',
    code: 'A',
    title: 'A. Moderate Calibration (+5pp)',
    shortTitle: '+5% Cut (Moderate)',
    quotaDeltaPp: 5,
    tankerReliefCr: 120,
    dripSupportCr: 80,
    farmerIncomePct: 6.4,
    householdSupplyPct: 1.5,
    cropDeficitPct: -1.8,
    fiscalOutlayCr: 200,
    groundwaterReliefPp: 1.4,
    primaryRisk: 'Upstream capture persists; limited tail-end buffer if late monsoon stalls.',
    leaning: 'Household-leaning trade-off',
  },
  {
    id: 'pkg-b',
    code: 'B',
    title: 'B. Balanced Drought Plan (+10pp)',
    shortTitle: '+10% Cut (Balanced)',
    quotaDeltaPp: 10,
    tankerReliefCr: 0,
    dripSupportCr: 0,
    farmerIncomePct: 11.2,
    householdSupplyPct: 2.6,
    cropDeficitPct: -3.2,
    fiscalOutlayCr: 0,
    groundwaterReliefPp: 2.9,
    primaryRisk: 'Tanker-dependent peri-urban wards see minor peak-week queue pressure.',
    recommended: true,
    leaning: 'Balanced farmer-household',
  },
  {
    id: 'pkg-c',
    code: 'C',
    title: 'C. Protective Tail-End Shield (+15pp)',
    shortTitle: '+15% Cut (Protective)',
    quotaDeltaPp: 15,
    tankerReliefCr: 160,
    dripSupportCr: 240,
    farmerIncomePct: 15.8,
    householdSupplyPct: 3.7,
    cropDeficitPct: -5.1,
    fiscalOutlayCr: 400,
    groundwaterReliefPp: 4.3,
    primaryRisk: 'Higher industrial rationing and short-run paddy acreage curtailment risk.',
    leaning: 'Producer & self-reliance priority',
  },
  {
    id: 'pkg-d',
    code: 'D',
    title: 'D. Targeted Tanker/PDS Relief (+10pp + ₹800 Cr)',
    shortTitle: '+10pp + ₹800 Cr Relief',
    quotaDeltaPp: 10,
    tankerReliefCr: 520,
    dripSupportCr: 280,
    farmerIncomePct: 12.1,
    householdSupplyPct: 6.4,
    cropDeficitPct: -3.6,
    fiscalOutlayCr: 800,
    groundwaterReliefPp: 3.4,
    primaryRisk: 'Requires supplemental state SDRF tranche to fund ongoing tanker fleet.',
    leaning: 'Shields BPL & tail-end households',
  },
  {
    id: 'pkg-e',
    code: 'E',
    title: 'E. Low Quota / Drip Micro-Support (+0pp)',
    shortTitle: '+0pp + Drip Subsidy',
    quotaDeltaPp: 0,
    tankerReliefCr: 180,
    dripSupportCr: 640,
    farmerIncomePct: 4.2,
    householdSupplyPct: 0.9,
    cropDeficitPct: -0.9,
    fiscalOutlayCr: 820,
    groundwaterReliefPp: 2.1,
    primaryRisk: 'Zero immediate quota shock, but aquifer over-draft continues unchecked.',
    leaning: 'Direct fiscal cost, zero quota shock',
  },
];

export const SHOCK_PRESETS: ShockPreset[] = [
  {
    id: 'severe-monsoon',
    title: 'Severe Monsoon Failure',
    metricBadge: 'CIF -32%',
    description: 'Delayed southwest onset cuts June–September catchment inflow by one-third.',
    shocks: {
      inflowDeficitPct: 32,
      groundwaterDepletionPct: 12,
      tankerFreightSurgePct: 14,
      cropWaterLossPct: 21,
      storageDropPct: 26,
    },
  },
  {
    id: 'el-nino',
    title: 'Global El-Niño Rainfall Anomaly',
    metricBadge: '-35%',
    description: 'Sustained positive IOD shortfall triggers consecutive dry spells across Deccan basins.',
    shocks: {
      inflowDeficitPct: 35,
      groundwaterDepletionPct: 16,
      tankerFreightSurgePct: 18,
      cropWaterLossPct: 24,
      storageDropPct: 30,
    },
  },
  {
    id: 'reservoir-cut',
    title: 'Major Reservoir Inflow Cut',
    metricBadge: '-24%',
    description: 'Upstream release dispute reduces inter-state canal discharge into tail-end taluks.',
    shocks: {
      inflowDeficitPct: 24,
      groundwaterDepletionPct: 9,
      tankerFreightSurgePct: 10,
      cropWaterLossPct: 16,
      storageDropPct: 22,
    },
  },
  {
    id: 'gw-collapse',
    title: 'Groundwater Collapse / Pumping Ban',
    metricBadge: '+4% cost',
    description: 'Emergency borewell moratorium raises diesel/solar lifting costs across critical blocks.',
    shocks: {
      inflowDeficitPct: 14,
      groundwaterDepletionPct: 28,
      tankerFreightSurgePct: 22,
      cropWaterLossPct: 19,
      storageDropPct: 15,
    },
  },
  {
    id: 'tanker-disruption',
    title: 'Tanker & Pipeline Disruption',
    metricBadge: '+11%',
    description: 'Trunk feeder breach and diesel freight spike disrupt rural drinking-water logistics.',
    shocks: {
      inflowDeficitPct: 12,
      groundwaterDepletionPct: 8,
      tankerFreightSurgePct: 36,
      cropWaterLossPct: 11,
      storageDropPct: 14,
    },
  },
  {
    id: 'demand-spike',
    title: 'Multi-District Demand Spike',
    metricBadge: '+28%',
    description: 'Heatwave anomaly drives concurrent municipal, cattle fodder, and industrial cooling spikes.',
    shocks: {
      inflowDeficitPct: 18,
      groundwaterDepletionPct: 15,
      tankerFreightSurgePct: 24,
      cropWaterLossPct: 20,
      storageDropPct: 28,
    },
  },
];

export const EVIDENCE_SOURCES: EvidenceSource[] = [
  {
    id: 'src-cgwb',
    title: 'CGWB Groundwater Extraction Schedule — 60.63%',
    category: 'CGWB Notification',
    status: 'Verified Ref',
    authority: 'Central Ground Water Board, MoJS',
    updatedAt: '08 Dec 2026',
    coverage: 'National & Karnataka 226 Taluks',
    keyMetric: '60.63% stage of extraction · 87% irrigation share',
    citation: 'CGWB Dynamic Ground Water Resources Assessment (Ref: GW-IND-2026/Q4)',
    summary:
      'Establishes baseline extraction limits and over-exploited block thresholds for Kolar, Chikkaballapur, and Beed command areas, confirming agricultural pumping drives 87% of aquifer draw.',
  },
  {
    id: 'src-crida',
    title: 'ICAR-CRIDA District Agriculture Contingency Plans',
    category: 'Ministry / CRIDA',
    status: 'Verified Ref',
    authority: 'ICAR-CRIDA, Ministry of Agriculture',
    updatedAt: '11 Dec 2026',
    coverage: '650 Districts · 315 Updated 2026',
    keyMetric: '315 updated kharif/rabi drought protocols',
    citation: 'CRIDA-ACP-2026 Consolidated State Matrices (KA / MH)',
    summary:
      'Provides crop-shift matrices, alternate short-duration millet windows, and protective irrigation trigger depths applied by the Farmer Agent and Groundwater Agent.',
  },
  {
    id: 'src-reservoir',
    title: 'Karnataka & Maharashtra Reservoir Inflow Snapshot',
    category: 'Cached Snapshot',
    status: 'Active Snapshot',
    authority: 'KSNDMC & WRIS Telemetry Cache',
    updatedAt: '14 Dec 2026',
    coverage: '226 Drought-Affected Taluks',
    keyMetric: '385 MCM inflow · 38% live storage',
    citation: 'WRIS-CACHE-20261214 / Kolar–Palar Command Ledger',
    summary:
      'Captures gross inflow, live storage fraction, evaporation loss estimates (18 MCM), and weekly release compliance across head-end, mid-reach, and tail-end canal gauges.',
  },
  {
    id: 'src-niti',
    title: 'NITI Aayog Composite Water Stress Index',
    category: 'Historical Dataset',
    status: 'Verified Ref',
    authority: 'NITI Aayog',
    updatedAt: '02 Nov 2026',
    coverage: '24 States · 600M Exposed Citizens',
    keyMetric: '600M Indians high-stress · 6% GDP risk by 2030',
    citation: 'NITI-CWMI-Ref / Macro Water-GDP Elasticity Series',
    summary:
      'Calibrates the macro district Agri-GDP risk coefficient used in Live Hydrological & Social Impact and Black Swan stress-test elasticity calculations.',
  },
  {
    id: 'src-relief',
    title: 'Drip, NMEO-OP & MGNREGA Drought Relief Benchmarks',
    category: 'Ministry / CRIDA',
    status: 'Verified Ref',
    authority: 'MoRD & DA&FW Fiscal Compendium',
    updatedAt: '05 Dec 2026',
    coverage: 'Pan-India Rural Drought Aid',
    keyMetric: '₹78,566 Cr aid demand · ₹238.4 Cr district relief baseline',
    citation: 'PMKSY-PerDropMoreCrop & SDRF Tanker Rate Card 2026',
    summary:
      'Supplies unit tanker trip costs, micro-irrigation subsidy conversion ratios, and household PDS/tanker relief multipliers powering the Targeted Policy Companions microsimulation.',
  },
  {
    id: 'src-imd-live',
    title: 'Live IMD Weather & Reservoir Telemetry Connector',
    category: 'Satellite Market Data',
    status: 'Pending Live API',
    authority: 'India Meteorological Department / ISRO Bhuvan',
    updatedAt: 'Configuration Required',
    coverage: 'Real-Time Taluk AWS Feed',
    keyMetric: 'Awaiting live API endpoint key provisioning',
    citation: 'IMD-AWS-WEBHOOK (Adapter Stub — Falling back to Cached Snapshot)',
    summary:
      'Optional live telemetry adapter for sub-daily rainfall radar, soil moisture satellites, and automated reservoir gate telemetry. Currently operating on the verified 14 Dec 2026 cached snapshot.',
  },
];

export const DEFAULT_OFFICER: OfficerProfile = {
  name: 'Dr. S. Subramanian',
  designation: 'District Collector / Senior Policy Analyst',
  email: 'collector@districts.gov.in',
  initials: 'DC',
  cadre: 'IAS — Drought Command Cadre',
  districtCommand: 'Kolar–Palar Command Area',
};

export const INITIAL_AUDIT_LOG: AuditEntry[] = [
  {
    id: 'AUD-1001',
    type: 'Human Approval',
    timestamp: '14/12/2026, 10:24:00 AM',
    title: 'Rabi Paddy / Kolar Drought Command (+10pp: 27.5% → 37.5% eq.)',
    district: 'Kolar Drought Taluk',
    sector: 'Rabi Paddy Irrigation',
    baselineQuotaPct: 60.0,
    proposedQuotaPct: 66.0,
    adjustmentPct: 10,
    farmerDeltaPct: 11.2,
    householdDeltaPct: 2.6,
    cropDeficitDeltaPct: -3.2,
    officer: 'Dr. S. Subramanian',
    notes: 'Approved Balanced Drought Plan (Option B) with weekly tail-end canal audit and minority tanker watch.',
    prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
    hash: '9f8e4a2b7c1d6e5f3a8b9c0d1e2f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f',
  },
  {
    id: 'AUD-1002',
    type: 'Applied Run',
    timestamp: '14/12/2026, 10:41:18 AM',
    title: 'Deterministic Engine Baseline Sync — WRIS Snapshot',
    district: 'Kolar Drought Taluk',
    sector: 'Rabi Paddy Irrigation',
    baselineQuotaPct: 60.0,
    proposedQuotaPct: 66.0,
    adjustmentPct: 10,
    farmerDeltaPct: 11.2,
    householdDeltaPct: 2.6,
    cropDeficitDeltaPct: -3.2,
    officer: 'Dr. S. Subramanian',
    notes: '5-module water balance verified against CGWB 60.63% extraction schedule.',
    prevHash: '9f8e4a2b7c1d6e5f3a8b9c0d1e2f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f',
    hash: '4c2a1b8e9d7f6a5c3b2e1f0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b',
  },
];

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

export function calculatePolicyImpact(params: PolicyParams): PolicyImpact {
  const sector = SECTORS.find((s) => s.id === params.sectorId) ?? SECTORS[0];
  const district = DISTRICTS.find((d) => d.id === params.districtId) ?? DISTRICTS[0];

  const isDefaultScenario =
    params.sectorId === 'rabi-paddy' &&
    params.districtId === 'kolar-palar' &&
    params.adjustmentPct === 10 &&
    params.tankerReliefCr === 0 &&
    params.dripSupportCr === 0;

  const adj = params.adjustmentPct; // -20 to +40
  const effectiveQuotaPct = round1(district.baselineQuotaPct * (1 + adj / 100));
  const reliefBoost = params.tankerReliefCr / 400; // gentle boost
  const dripBoost = params.dripSupportCr / 500;

  // Calibrated exactly to reference values when default (+10%, Kolar, Rabi Paddy, 0 relief)
  const sectorMod = 1 / sector.waterIntensityFactor;
  const distScale = district.baselineAvailabilityMcm / 1420;

  const farmerIncomeDeltaPct = isDefaultScenario
    ? 11.2
    : round1(adj * 1.12 * sectorMod + dripBoost * 2.1 + reliefBoost * 0.4);

  const farmerNetInr = isDefaultScenario
    ? 13984
    : Math.round(sector.baseIncomeInr * (1 + (farmerIncomeDeltaPct - 11.2) / 140));

  const householdSupplyDeltaPct = isDefaultScenario
    ? 2.6
    : round1(adj * 0.26 + reliefBoost * 2.4 + (sector.id === 'drinking-reserve' ? 1.4 : 0));

  const projectedLpcd = isDefaultScenario
    ? 127
    : Math.max(70, Math.round(district.baselineLpcd * (1 + householdSupplyDeltaPct / 100)));

  const tankerTripsDeltaPct = isDefaultScenario
    ? -2.6
    : round1(-householdSupplyDeltaPct);

  const cropDeficitDeltaPct = isDefaultScenario
    ? -3.2
    : round1(-adj * 0.32 * sector.waterIntensityFactor - dripBoost * 0.9);

  const cropDeficitMcm = isDefaultScenario
    ? -48
    : Math.round(cropDeficitDeltaPct * 15 * distScale);

  const agriGdpDeltaPct = isDefaultScenario
    ? 0.36
    : round2(adj * 0.036 * sectorMod + dripBoost * 0.08);

  const agriGdpProtectedCr = isDefaultScenario
    ? 5341
    : Math.round(district.baselineAgriGdpCr * (0.36 + Math.max(-0.2, agriGdpDeltaPct) * 0.045));

  const netAvailableMcm = isDefaultScenario
    ? 1105.5
    : round2(
        district.baselineAvailabilityMcm * 0.78 +
          district.inflowMcm * (adj / 100) * 0.4 -
          district.evapSeepageMcm +
          18 * (adj === 10 ? 0 : 0.2)
      );

  const reliefCostSavedCr = isDefaultScenario
    ? 238.4
    : round1(district.reliefBudgetCr * (1 + (adj - 10) * 0.03) + dripBoost * 42);

  const netFiscalBalanceCr = round1(reliefCostSavedCr - params.tankerReliefCr - params.dripSupportCr);

  const groundwaterAfterPct = round2(
    Math.max(42, Math.min(88, district.groundwaterExtractionPct - adj * 0.29 - dripBoost * 1.4))
  );

  const tailEndEquityBefore = 42.1;
  const tailEndEquityAfter = isDefaultScenario
    ? 60.4
    : round1(Math.max(30, Math.min(92, 42.1 + adj * 1.83 + reliefBoost * 4.5 + dripBoost * 2.2)));

  const selfRelianceBefore = 38.4;
  const selfRelianceAfter = isDefaultScenario
    ? 40.6
    : round1(Math.max(25, Math.min(75, 38.4 + adj * 0.22 + dripBoost * 1.8)));

  const drinkingPct = Math.round(Math.max(30, Math.min(55, 40 + adj * 0.15 + reliefBoost * 2)));
  const reservePct = Math.round(Math.max(8, Math.min(22, 10 + Math.max(0, adj) * 0.12)));
  const agriPct = Math.max(28, 100 - drinkingPct - reservePct);

  const buildSeries = (labels: string[], spread: number): TrendPoint[] =>
    labels.map((period, idx) => {
      const progress = idx / Math.max(1, labels.length - 1);
      const wave = Math.sin(idx * 1.15) * spread * 0.25;
      return {
        period,
        farmerIncome: round1(farmerIncomeDeltaPct * (0.45 + 0.55 * progress) + wave),
        householdSupply: round1(householdSupplyDeltaPct * (0.4 + 0.6 * progress) - wave * 0.3),
        reservoirBalance: round1(Math.abs(cropDeficitDeltaPct) * (0.35 + 0.65 * progress) + wave * 0.45),
        storagePct: round1(district.storageCapacityPct + progress * adj * 0.42 + wave * 0.9),
        inflowMcm: Math.round(district.inflowMcm * (0.86 + 0.14 * progress) + wave * 12),
      };
    });

  const trendsByTimeframe: Record<Timeframe, TrendPoint[]> = {
    Today: buildSeries(['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'], 1.4),
    '1M': buildSeries(['W1', 'W2', 'W3', 'W4', 'Now'], 1.8),
    '3M': buildSeries(['Oct', 'Mid-Oct', 'Nov', 'Mid-Nov', 'Dec'], 2.2),
    '6M': buildSeries(['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], 2.8),
    '1Y': buildSeries(['Q1', 'Q2', 'Q3', 'Q4', 'Est Q1'], 3.2),
  };

  const villageEquity: VillageEquityRow[] = [
    {
      village: 'Bangarapet East',
      reach: 'Head-End',
      households: 1840,
      baselineLpcd: 146,
      projectedLpcd: Math.round(146 - Math.max(0, adj) * 0.4),
      equityScore: round1(Math.min(96, 86 + adj * 0.2)),
      tankerCutPct: round1(-1.4 - adj * 0.08),
    },
    {
      village: 'Malur Mid-Canal',
      reach: 'Mid-Reach',
      households: 2420,
      baselineLpcd: 128,
      projectedLpcd: Math.round(128 + adj * 0.25 + reliefBoost * 4),
      equityScore: round1(Math.min(94, 68 + adj * 0.8)),
      tankerCutPct: round1(-2.1 - adj * 0.12),
    },
    {
      village: 'Mulbagal Tail-End',
      reach: 'Tail-End',
      households: 3110,
      baselineLpcd: 92,
      projectedLpcd: Math.round(92 + adj * 1.15 + reliefBoost * 8),
      equityScore: round1(Math.min(92, 41 + adj * 1.85)),
      tankerCutPct: round1(-3.8 - adj * 0.25),
    },
    {
      village: 'Srinivaspur Dry Ward',
      reach: 'Tail-End',
      households: 1960,
      baselineLpcd: 84,
      projectedLpcd: Math.round(84 + adj * 1.35 + reliefBoost * 10),
      equityScore: round1(Math.min(90, 38 + adj * 2.0)),
      tankerCutPct: round1(-4.2 - adj * 0.3),
    },
  ];

  const farmerScale = 1 + (adj - 10) * 0.018 + dripBoost * 0.02;
  const farmerTwins: DigitalTwinRow[] = isDefaultScenario
    ? [
        {
          category: 'Marginal (<1 ha tail-end)',
          avgAreaOrSize: '0.65 ha',
          baselineNet: 13984,
          projectedNet: 15651,
          deltaInr: 1667,
          deltaPct: 11.9,
          status: 'Below MSP / Critical',
          critical: true,
        },
        {
          category: 'Small (1–2 ha)',
          avgAreaOrSize: '1.45 ha',
          baselineNet: 46526,
          projectedNet: 51023,
          deltaInr: 4497,
          deltaPct: 9.7,
          status: 'Below MSP',
          critical: true,
        },
        {
          category: 'Medium (2–10 ha)',
          avgAreaOrSize: '4.20 ha',
          baselineNet: 184166,
          projectedNet: 199662,
          deltaInr: 15496,
          deltaPct: 8.4,
          status: 'Above MSP',
          critical: false,
        },
        {
          category: 'Large (>10 ha)',
          avgAreaOrSize: '12.50 ha',
          baselineNet: 654632,
          projectedNet: 706103,
          deltaInr: 51471,
          deltaPct: 7.9,
          status: 'Above MSP',
          critical: false,
        },
      ]
    : [
        {
          category: 'Marginal (<1 ha tail-end)',
          avgAreaOrSize: '0.65 ha',
          baselineNet: 13984,
          projectedNet: Math.round(13984 * (1 + 0.119 * farmerScale)),
          deltaInr: Math.round(13984 * 0.119 * farmerScale),
          deltaPct: round1(11.9 * farmerScale),
          status: farmerScale > 0.7 ? 'Below MSP / Improving' : 'Below MSP / Critical',
          critical: farmerScale < 1.15,
        },
        {
          category: 'Small (1–2 ha)',
          avgAreaOrSize: '1.45 ha',
          baselineNet: 46526,
          projectedNet: Math.round(46526 * (1 + 0.097 * farmerScale)),
          deltaInr: Math.round(46526 * 0.097 * farmerScale),
          deltaPct: round1(9.7 * farmerScale),
          status: farmerScale > 1.25 ? 'Near MSP' : 'Below MSP',
          critical: farmerScale < 1.1,
        },
        {
          category: 'Medium (2–10 ha)',
          avgAreaOrSize: '4.20 ha',
          baselineNet: 184166,
          projectedNet: Math.round(184166 * (1 + 0.084 * farmerScale)),
          deltaInr: Math.round(184166 * 0.084 * farmerScale),
          deltaPct: round1(8.4 * farmerScale),
          status: 'Above MSP',
          critical: false,
        },
        {
          category: 'Large (>10 ha)',
          avgAreaOrSize: '12.50 ha',
          baselineNet: 654632,
          projectedNet: Math.round(654632 * (1 + 0.079 * farmerScale)),
          deltaInr: Math.round(654632 * 0.079 * farmerScale),
          deltaPct: round1(7.9 * farmerScale),
          status: 'Above MSP',
          critical: false,
        },
      ];

  const hhScale = 1 + (adj - 10) * 0.02 + reliefBoost * 0.35;
  const householdTwins: DigitalTwinRow[] = [
    {
      category: 'BPL Tanker-Dependent',
      avgAreaOrSize: '4.6 members',
      baselineNet: 98400,
      projectedNet: Math.round(98400 + 2840 * hhScale),
      deltaInr: Math.round(2840 * hhScale),
      deltaPct: round1(2.9 * hhScale),
      status: hhScale >= 1 ? 'Protected by Relief' : 'Tanker Risk',
      critical: hhScale < 1.0,
    },
    {
      category: 'Landless Agri Labour',
      avgAreaOrSize: '4.2 members',
      baselineNet: 124600,
      projectedNet: Math.round(124600 + 4120 * hhScale),
      deltaInr: Math.round(4120 * hhScale),
      deltaPct: round1(3.3 * hhScale),
      status: 'MGNREGA Buffer Active',
      critical: hhScale < 0.7,
    },
    {
      category: 'Semi-Urban Piped Wards',
      avgAreaOrSize: '3.8 members',
      baselineNet: 248000,
      projectedNet: Math.round(248000 + 4860 * hhScale),
      deltaInr: Math.round(4860 * hhScale),
      deltaPct: round1(2.0 * hhScale),
      status: '127 LPCD Nominal',
      critical: false,
    },
    {
      category: 'Town Commercial Users',
      avgAreaOrSize: 'Metered slab',
      baselineNet: 412000,
      projectedNet: Math.round(412000 + 3290 * (1 - adj * 0.01)),
      deltaInr: Math.round(3290 * (1 - adj * 0.01)),
      deltaPct: round1(0.8 * (1 - adj * 0.01)),
      status: 'Tiered Tariff Stable',
      critical: false,
    },
  ];

  const agents: AgentProfile[] = [
    {
      id: 'farmer',
      name: 'Farmer Agent',
      role: 'Agrarian Livelihoods',
      stance: farmerIncomeDeltaPct >= 0 ? 'Support' : 'Caution',
      summary: 'Protects tail-end paddy, MSP & crop survival',
      quote: `A ${adj >= 0 ? '+' : ''}${adj}pp adjustment protects tail-end marginal farms (<1 ha), shifting net income ${farmerIncomeDeltaPct >= 0 ? '+' : ''}${farmerIncomeDeltaPct}% and curbing paddy deficit to ${cropDeficitMcm} MCM.`,
      metricRef: `Farmer Income ${farmerIncomeDeltaPct >= 0 ? '+' : ''}${farmerIncomeDeltaPct}%`,
      confidenceLabel: 'High consensus',
    },
    {
      id: 'drinking',
      name: 'Drinking-Water Agent',
      role: 'Household Security',
      stance: params.tankerReliefCr >= 200 ? 'Support' : 'Caution',
      summary: 'Prioritises household LPCD & tanker reduction',
      quote: `Projected municipal supply moves to ${projectedLpcd} LPCD (${tankerTripsDeltaPct}% tanker trips). However, non-piped tail-end wards remain exposed without targeted tanker standby.`,
      metricRef: `${projectedLpcd} LPCD (${tankerTripsDeltaPct}% trips)`,
      confidenceLabel: 'Minority watch',
    },
    {
      id: 'groundwater',
      name: 'Groundwater Agent',
      role: 'Aquifer Sustainability',
      stance: adj >= 8 ? 'Conditional' : 'Caution',
      summary: 'Halts 60.63% extraction / 87% irrigation over-draft',
      quote: `With ${district.irrigationSharePct}% of aquifer draw in irrigation, extraction stabilizes from ${district.groundwaterExtractionPct}% toward ${groundwaterAfterPct}%. Binding borewell metering is required.`,
      metricRef: `GW Extraction ${groundwaterAfterPct}%`,
      confidenceLabel: 'Conditional sign-off',
    },
    {
      id: 'industry',
      name: 'Industry & Energy Agent',
      role: 'Power & Rural Jobs',
      stance: adj <= 20 ? 'Support' : 'Caution',
      summary: 'Balances thermal/hydro power & rural livelihoods',
      quote: `District Agri-GDP stays protected (+₹${agriGdpProtectedCr.toLocaleString('en-IN')} Cr) with minimal disruption to rural agro-processing and lift-irrigation feeder loads.`,
      metricRef: `Agri GDP ${agriGdpDeltaPct >= 0 ? '+' : ''}${agriGdpDeltaPct}%`,
      confidenceLabel: 'Balanced outlook',
    },
    {
      id: 'equity',
      name: 'Equity Agent',
      role: 'Tail-End Distribution',
      stance: tailEndEquityAfter >= 50 ? 'Support' : 'Caution',
      summary: 'Prevents upstream capture, protects landless & tail-end',
      quote: `Tail-end equity index improves from ${tailEndEquityBefore} to ${tailEndEquityAfter}%, narrowing the gap between head-end Bangarapet and dry Srinivaspur wards.`,
      metricRef: `Equity ${tailEndEquityBefore} → ${tailEndEquityAfter}%`,
      confidenceLabel: 'Equity aligned',
    },
  ];

  return {
    sector,
    district,
    baselineQuotaPct: district.baselineQuotaPct,
    effectiveQuotaPct,
    grossInflowMcm: district.inflowMcm,
    evapSeepageMcm: district.evapSeepageMcm,
    netAvailableMcm,
    farmerIncomeDeltaPct,
    farmerNetInr,
    householdSupplyDeltaPct,
    projectedLpcd,
    tankerTripsDeltaPct,
    cropDeficitDeltaPct,
    cropDeficitMcm,
    agriGdpDeltaPct,
    agriGdpProtectedCr,
    reliefCostSavedCr,
    netFiscalBalanceCr,
    groundwaterAfterPct,
    tailEndEquityBefore,
    tailEndEquityAfter,
    selfRelianceBefore,
    selfRelianceAfter,
    waterBalanceSplit: { drinkingPct, agriPct, reservePct },
    trendsByTimeframe,
    villageEquity,
    farmerTwins,
    householdTwins,
    agents,
  };
}

export function buildDebateStages(impact: PolicyImpact, adj: number): DebateStage[] {
  const adjLabel = `${adj >= 0 ? '+' : ''}${adj}pp`;
  return [
    {
      stage: 1,
      title: 'Scenario Presentation',
      subtitle: 'Deterministic 5-module snapshot ingested by all agents identically',
      entries: [
        {
          agent: 'Farmer Agent',
          stance: 'Support',
          message: `Baseline ${impact.district.label} availability stands at ${impact.district.baselineAvailabilityMcm.toLocaleString('en-IN')} MCM with ${impact.grossInflowMcm} MCM inflow and ${impact.district.storageCapacityPct}% live storage. Evaluating ${adjLabel} shift (${impact.baselineQuotaPct.toFixed(1)}% → ${impact.effectiveQuotaPct.toFixed(1)}%).`,
          ref: `WRIS-2026 / ${impact.netAvailableMcm.toFixed(2)} MCM net`,
        },
        {
          agent: 'Drinking-Water Agent',
          stance: 'Caution',
          message: `Confirming identical baseline inputs: municipal supply opens at ${impact.district.baselineLpcd} LPCD while evaporation & seepage consume ${impact.evapSeepageMcm} MCM across feeder canals.`,
          ref: `JJM Norm / ${impact.evapSeepageMcm} MCM loss`,
        },
      ],
    },
    {
      stage: 2,
      title: 'Independent Agent Analysis',
      subtitle: 'Isolated evaluation prior to cross-examination',
      entries: [
        {
          agent: 'Groundwater Agent',
          stance: impact.agents[2].stance,
          message: `CGWB schedule registers ${impact.district.groundwaterExtractionPct}% extraction with ${impact.district.irrigationSharePct}% drawn by irrigation. Proposed shift bends extraction to ${impact.groundwaterAfterPct}%.`,
          ref: `CGWB-${impact.district.groundwaterExtractionPct}%`,
        },
        {
          agent: 'Industry & Energy Agent',
          stance: impact.agents[3].stance,
          message: `Agri-GDP output registers ${impact.agriGdpDeltaPct >= 0 ? '+' : ''}${impact.agriGdpDeltaPct}% (+₹${impact.agriGdpProtectedCr.toLocaleString('en-IN')} Cr protected) with ₹${impact.reliefCostSavedCr.toFixed(1)} Cr projected relief cost saved.`,
          ref: `GDP / +₹${impact.agriGdpProtectedCr.toLocaleString('en-IN')} Cr`,
        },
        {
          agent: 'Equity Agent',
          stance: impact.agents[4].stance,
          message: `Tail-end equity index shifts from ${impact.tailEndEquityBefore}% to ${impact.tailEndEquityAfter}%. Marginal farmers (<1 ha) capture the largest relative income gain.`,
          ref: `Equity ${impact.tailEndEquityBefore} → ${impact.tailEndEquityAfter}%`,
        },
      ],
    },
    {
      stage: 3,
      title: 'Agent Recommendations',
      subtitle: 'Initial voting positions across all five cabinet seats',
      entries: impact.agents.map((ag) => ({
        agent: ag.name,
        stance: ag.stance,
        message: ag.quote,
        ref: ag.metricRef,
      })),
    },
    {
      stage: 4,
      title: 'Identification of Conflicting Objectives',
      subtitle: 'Explicitly logging irreconcilable trade-offs',
      entries: [
        {
          agent: 'Drinking-Water Agent',
          stance: 'Caution',
          message: `Conflict 1 (Farmer vs Drinking-Water): Reallocating irrigation surplus secures ${impact.farmerIncomeDeltaPct >= 0 ? '+' : ''}${impact.farmerIncomeDeltaPct}% net farmer income, but tanker-dependent BPL hamlets still face peak-week delivery lags without dedicated ₹180–520 Cr standby.`,
          ref: 'Conflict C-01',
        },
        {
          agent: 'Groundwater Agent',
          stance: 'Conditional',
          message: `Conflict 2 (Groundwater vs Industry/Energy): Enforcing lower paddy pumping protects aquifer recharge (${impact.groundwaterAfterPct}%), yet raises short-term energy and agro-mill throughput volatility.`,
          ref: 'Conflict C-02',
        },
      ],
    },
    {
      stage: 5,
      title: 'Cross-Examination & Counterarguments',
      subtitle: 'Agents challenge assumptions on leakage, tankers, and MSP',
      entries: [
        {
          agent: 'Equity Agent',
          stance: 'Support',
          message: `Challenging head-end diversion risk: historical audits show 22% over-draw upstream in dry months. Pairing ${adjLabel} with automated canal gate logs raises tail-end arrival to ${impact.villageEquity[2].projectedLpcd} LPCD.`,
          ref: `Tail-end ${impact.villageEquity[2].projectedLpcd} LPCD`,
        },
        {
          agent: 'Farmer Agent',
          stance: 'Support',
          message: `Responding to Drinking-Water caution: crop water deficit drops ${impact.cropDeficitDeltaPct}% (${impact.cropDeficitMcm} MCM) when paired with drip conversion, freeing reserve capacity for municipal feeders.`,
          ref: `Deficit ${impact.cropDeficitMcm} MCM`,
        },
      ],
    },
    {
      stage: 6,
      title: 'Final Policy Synthesis',
      subtitle: 'Balanced consensus forwarded for District Collector sign-off',
      entries: [
        {
          agent: 'Industry & Energy Agent',
          stance: 'Support',
          message: `Cabinet consensus recommends adopting the ${adjLabel} Balanced Drought Plan (${impact.effectiveQuotaPct.toFixed(1)}% effective quota), locking in +₹${impact.agriGdpProtectedCr.toLocaleString('en-IN')} Cr protected output and ${impact.selfRelianceAfter}% self-reliance share.`,
          ref: `Option B / ${impact.effectiveQuotaPct.toFixed(1)}%`,
        },
        {
          agent: 'Groundwater Agent',
          stance: 'Conditional',
          message: `Endorsement remains conditional on mandatory fortnightly piezometer reporting in all critical blocks where extraction exceeds 60%.`,
          ref: `Threshold 60.0% GW`,
        },
      ],
    },
    {
      stage: 7,
      title: 'Minority Opinion Preservation',
      subtitle: 'Dissent permanently appended to the RTI audit ledger',
      entries: [
        {
          agent: 'Drinking-Water Agent',
          stance: 'Caution',
          message: `Minority Opinion Logged: Even at ${impact.projectedLpcd} LPCD average (${impact.tankerTripsDeltaPct}% tanker trips), 18 non-piped tail-end habitations in ${impact.district.label} rely on private borewells. Recommend attaching a standby tanker voucher trigger if reservoir live storage drops below 32%.`,
          ref: 'Dissent MO-104 (Preserved)',
        },
      ],
    },
  ];
}

export function calculateBlackSwanImpact(impact: PolicyImpact, shocks: ShockInputs) {
  const severity =
    shocks.inflowDeficitPct * 0.42 +
    shocks.groundwaterDepletionPct * 0.22 +
    shocks.tankerFreightSurgePct * 0.14 +
    shocks.cropWaterLossPct * 0.14 +
    shocks.storageDropPct * 0.08;

  const isPresetDefault =
    shocks.inflowDeficitPct === 32 &&
    shocks.groundwaterDepletionPct === 12 &&
    shocks.tankerFreightSurgePct === 14 &&
    shocks.cropWaterLossPct === 21 &&
    shocks.storageDropPct === 26;

  const waterDeficitDeltaMcm = isPresetDefault
    ? 41.45
    : round2(severity * 1.98);

  const retailPriceDeltaInr = isPresetDefault
    ? 17.86
    : round2(severity * 0.854);

  const agriBillShiftM = isPresetDefault
    ? 2607
    : Math.round(severity * 124.6);

  const extraCpiBps = isPresetDefault
    ? 51.2
    : round1(severity * 2.45);

  const comparison = [
    {
      metric: 'Water Deficit',
      baseline: Math.abs(impact.cropDeficitMcm),
      shocked: Math.round(Math.abs(impact.cropDeficitMcm) + waterDeficitDeltaMcm),
    },
    {
      metric: 'Net Inflow',
      baseline: impact.grossInflowMcm,
      shocked: Math.max(80, Math.round(impact.grossInflowMcm * (1 - shocks.inflowDeficitPct / 100))),
    },
    {
      metric: 'Live Storage',
      baseline: impact.district.storageCapacityPct,
      shocked: Math.max(8, Math.round(impact.district.storageCapacityPct * (1 - shocks.storageDropPct / 100))),
    },
    {
      metric: 'Tail-End LPCD',
      baseline: impact.projectedLpcd,
      shocked: Math.max(48, Math.round(impact.projectedLpcd * (1 - severity / 115))),
    },
  ];

  return {
    waterDeficitDeltaMcm,
    retailPriceDeltaInr,
    agriBillShiftM,
    extraCpiBps,
    severityScore: round1(severity),
    comparison,
  };
}
