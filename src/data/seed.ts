// Canonical seed data per the supplementary spec.
// Kept alongside src/lib/seed.ts during migration; new work should import from here.

import type {
  Session,
  Variable,
  Suggestion,
  Scenario,
  MCVariable,
  BTElement,
  CPSRecord,
  Notification,
  AuditEntry,
  HistoricalIncident,
} from "@/types";

export const SEED_SESSIONS: Session[] = [
  {
    id: "SES-2851",
    name: "Remote Site Power — Kalgoorlie East",
    brief:
      "Select the most viable energy source option for the proposed remote mining site at Kalgoorlie East.",
    sector: "Energy & utilities",
    jurisdiction: "Western Australia",
    riskAppetite: "Moderate",
    template: "Energy decision template",
    options: [
      { letter: "A", name: "Grid connect", excluded: false },
      { letter: "B", name: "Solar + battery", excluded: false },
      { letter: "C", name: "Diesel gen", excluded: false },
      {
        letter: "D",
        name: "Grid diesel hybrid",
        excluded: true,
        exclusionReason: "SWIS grid extension lead time exceeds project window by 14 months.",
      },
    ],
    stakeholders: ["M. Caldwell", "K. Nakamura", "L. Okafor"],
    currentModule: 4,
    status: "at-risk",
    dueDate: "2026-05-28",
    owner: "J. Reynolds",
    createdAt: "2026-04-15",
  },
  {
    id: "SES-2803",
    name: "Fleet Strategy Review FY26",
    brief: "Annual review of heavy equipment fleet strategy for Goldfields operations.",
    sector: "Mining & resources",
    jurisdiction: "Western Australia",
    riskAppetite: "Conservative",
    options: [
      { letter: "A", name: "Full fleet renewal", excluded: false },
      { letter: "B", name: "Hybrid renewal + lease", excluded: false },
      { letter: "C", name: "Extend + refurbish", excluded: false },
    ],
    stakeholders: ["J. Reynolds", "L. Okafor"],
    currentModule: 4,
    status: "review",
    dueDate: "2026-06-12",
    owner: "M. Caldwell",
    createdAt: "2026-03-20",
  },
  {
    id: "SES-2794",
    name: "Contractor Selection — Pit 7",
    brief: "Select primary earthworks contractor for Pit 7 expansion phase.",
    sector: "Mining & resources",
    jurisdiction: "Western Australia",
    riskAppetite: "Moderate",
    options: [
      { letter: "A", name: "Contractor Alpha", excluded: false },
      { letter: "B", name: "Contractor Beta", excluded: false },
      { letter: "C", name: "Hybrid JV model", excluded: false },
    ],
    stakeholders: ["L. Okafor"],
    currentModule: 1,
    status: "active",
    dueDate: "2026-07-03",
    owner: "L. Okafor",
    createdAt: "2026-05-01",
  },
];

export const SEED_VARIABLES: Variable[] = [
  { id: "v1", name: "Capital Cost Intensity", src: "MVL-2.1 · CostRisk-044", weight: 25, scores: [5, 4, 3, 0], aiSuggested: true },
  { id: "v2", name: "Revenue / Production Potential", src: "MVL-2.1 · RevRisk-011", weight: 20, scores: [4, 3, 4, 0], aiSuggested: false },
  { id: "v3", name: "Regulatory Complexity", src: "MVL-2.1 · REG-006", weight: 15, scores: [3, 4, 2, 0], aiSuggested: true },
  { id: "v4", name: "Implementation Timeline", src: "MVL-2.1 · SCH-002", weight: 15, scores: [4, 3, 3, 0], aiSuggested: false },
  { id: "v5", name: "Environmental Footprint", src: "MVL-2.1 · ENV-018", weight: 10, scores: [3, 5, 2, 0], aiSuggested: false },
  { id: "v6", name: "Stakeholder Acceptance", src: "MVL-2.1 · STKE-003", weight: 10, scores: [4, 3, 3, 0], aiSuggested: false },
  { id: "v7", name: "Operational Complexity", src: "MVL-2.1 · OPS-009", weight: 5, scores: [3, 4, 3, 0], aiSuggested: false },
];

export const SEED_SUGGESTIONS: Suggestion[] = [
  { id: "sug1", name: "Water availability index", ref: "MVL-2.1 · ENV-031", desc: "Seasonal water access risk for remote site operations and processing requirements." },
  { id: "sug2", name: "Grid connection cost", ref: "MVL-2.1 · INFRA-018", desc: "SWIS / off-grid capital connection penalty per km distance from nearest grid node." },
  { id: "sug3", name: "Carbon accounting burden", ref: "MVL-2.1 · REG-009", desc: "Safeguard Mechanism reporting and offset obligation estimate for each option." },
  { id: "sug4", name: "Supply chain resilience", ref: "MVL-2.1 · OPS-022", desc: "Component sourcing and lead time exposure during peak demand periods." },
  { id: "sug5", name: "Infrastructure fibre delay", ref: "MVL-2.1 · INFRA-041", desc: "Fibre delay correlates with SWIS grid connection risk (0.7 confidence)." },
];

export const SEED_SCENARIOS: Scenario[] = [
  {
    id: "sc-base",
    name: "Base scenario",
    sub: "System-locked · Library defaults",
    isBase: true,
    weights: [25, 20, 15, 15, 10, 10, 5],
    scores: [[5, 4, 3, 0], [4, 3, 4, 0], [3, 4, 2, 0], [4, 3, 3, 0], [3, 5, 2, 0], [4, 3, 3, 0], [3, 4, 3, 0]],
    createdAt: "2026-04-15",
    createdBy: "System",
  },
  {
    id: "sc-capex",
    name: "Capital-priority weighting",
    sub: "Capital Cost Intensity elevated to 35%",
    isBase: false,
    weights: [35, 15, 15, 10, 10, 10, 5],
    scores: [[5, 4, 3, 0], [4, 3, 4, 0], [3, 4, 2, 0], [4, 3, 3, 0], [3, 5, 2, 0], [4, 3, 3, 0], [3, 4, 3, 0]],
    createdAt: "2026-04-28",
    createdBy: "J. Reynolds",
  },
  {
    id: "sc-env",
    name: "Environment-first scenario",
    sub: "Environmental Footprint weighted to 25%",
    isBase: false,
    weights: [20, 15, 15, 10, 25, 10, 5],
    scores: [[5, 4, 3, 0], [4, 3, 4, 0], [3, 4, 2, 0], [4, 3, 3, 0], [3, 5, 2, 0], [4, 3, 3, 0], [3, 4, 3, 0]],
    createdAt: "2026-05-02",
    createdBy: "J. Reynolds",
  },
];

export const SEED_MC_VARS: MCVariable[] = [
  { name: "NPV baseline", min: "$42M", ml: "$58M", max: "$74M", ai: true, ok: false },
  { name: "Capex estimate", min: "$18M", ml: "$24M", max: "$31M", ai: true, ok: false },
  { name: "Opex annual", min: "$3.2M", ml: "$4.1M", max: "$5.8M", ai: false, ok: true },
  { name: "Rate of return", min: "9%", ml: "14%", max: "19%", ai: false, ok: true },
  { name: "Project duration", min: "18 mo", ml: "24 mo", max: "32 mo", ai: false, ok: true },
];

export const SEED_DIST_RESULTS = {
  optA: { p10: 44.2, p50: 58.1, p90: 71.4, label: "Option A — Grid connect" },
  optB: { p10: 38.5, p50: 51.2, p90: 64.8, label: "Option B — Solar + battery" },
  optC: { p10: 31.1, p50: 43.7, p90: 56.9, label: "Option C — Diesel gen" },
} as const;

export const SEED_TORNADO_DATA = [
  { variable: "Capital Cost Intensity", impact: 82, direction: "positive" as const },
  { variable: "Rate of return", impact: 61, direction: "positive" as const },
  { variable: "Project duration", impact: 44, direction: "negative" as const },
  { variable: "Opex annual", impact: 38, direction: "negative" as const },
  { variable: "NPV baseline", impact: 29, direction: "positive" as const },
];

export const SEED_BT_ELEMENTS: BTElement[] = [
  // Option A
  { id: "t1", optionLetter: "A", type: "threat", name: "Fuel price volatility (diesel fallback)", ref: "MVL-2.1 · THR-014", active: true },
  { id: "t2", optionLetter: "A", type: "threat", name: "SWIS connection lead time", ref: "MVL-2.1 · THR-019", active: true },
  { id: "t3", optionLetter: "A", type: "threat", name: "Equipment procurement delays", ref: "MVL-2.1 · THR-007", active: true },
  { id: "p1", optionLetter: "A", type: "preventive", name: "Fuel hedging agreement", ref: "MVL-2.1 · CTL-019", active: true },
  { id: "p2", optionLetter: "A", type: "preventive", name: "Early contractor engagement", ref: "MVL-2.1 · CTL-023", active: true },
  { id: "e1", optionLetter: "A", type: "event", name: "Capital cost overrun", ref: "Primary risk", active: true },
  { id: "r1", optionLetter: "A", type: "recovery", name: "Contingency reserve drawdown", ref: "MVL-2.1 · CTL-031", active: true },
  { id: "r2", optionLetter: "A", type: "recovery", name: "Governance escalation trigger", ref: "MVL-2.1 · CTL-035", active: true },
  { id: "c1", optionLetter: "A", type: "consequence", name: "Project NPV reduction >15%", ref: "MVL-2.1 · CON-008", active: true },
  { id: "c2", optionLetter: "A", type: "consequence", name: "Schedule overrun → liquidated damages", ref: "MVL-2.1 · CON-012", active: true },
  { id: "c3", optionLetter: "A", type: "consequence", name: "Regulatory audit triggered", ref: "MVL-2.1 · CON-017", active: true },
  // Option B
  { id: "bt1", optionLetter: "B", type: "threat", name: "Battery degradation risk", ref: "MVL-2.1 · THR-031", active: true },
  { id: "bt2", optionLetter: "B", type: "threat", name: "Grid intermittency during peak load", ref: "MVL-2.1 · THR-028", active: true },
  { id: "bp1", optionLetter: "B", type: "preventive", name: "Battery management system contract", ref: "MVL-2.1 · CTL-041", active: true },
  { id: "be1", optionLetter: "B", type: "event", name: "Power supply interruption", ref: "Primary risk", active: true },
  { id: "br1", optionLetter: "B", type: "recovery", name: "Diesel backup activation protocol", ref: "MVL-2.1 · CTL-044", active: true },
  { id: "bc1", optionLetter: "B", type: "consequence", name: "Production downtime >48hrs", ref: "MVL-2.1 · CON-021", active: true },
  // Option C
  { id: "ct1", optionLetter: "C", type: "threat", name: "Fuel supply chain disruption", ref: "MVL-2.1 · THR-009", active: true },
  { id: "ct2", optionLetter: "C", type: "threat", name: "Carbon price escalation", ref: "MVL-2.1 · THR-022", active: true },
  { id: "cp1", optionLetter: "C", type: "preventive", name: "Long-term fuel supply contract", ref: "MVL-2.1 · CTL-012", active: true },
  { id: "ce1", optionLetter: "C", type: "event", name: "Operational cost overrun", ref: "Primary risk", active: true },
  { id: "cr1", optionLetter: "C", type: "recovery", name: "Emergency fuel reserve", ref: "MVL-2.1 · CTL-015", active: true },
  { id: "cc1", optionLetter: "C", type: "consequence", name: "Stranded asset risk if carbon >$50/t", ref: "MVL-2.1 · CON-031", active: true },
];

export const SEED_CPS: CPSRecord[] = [
  { name: "Fuel supply continuity agreement", sub: "Leading: Supplier contract renewal", breach: true, type: "Preventive", owner: "K. Nakamura", rag: "red", pct: 40 },
  { name: "Grid redundancy check", sub: "Leading: Redundancy level test", breach: true, type: "Preventive", owner: "J. Reynolds", rag: "red", pct: 55 },
  { name: "Contingency reserve allocation", sub: "Leading: Reserve ratio target 15%", breach: false, type: "Recovery", owner: "J. Reynolds", rag: "amber", pct: 72 },
  { name: "Procurement pre-qualification", sub: "Leading: Approved vendor list", breach: false, type: "Preventive", owner: "L. Okafor", rag: "green", pct: 88 },
  { name: "Governance escalation trigger", sub: "Leading: Threshold delta monitoring", breach: false, type: "Recovery", owner: "J. Reynolds", rag: "green", pct: 100 },
];

export const SEED_NOTIFICATIONS: Notification[] = [
  { id: 1, type: "alert", icon: "ShieldAlert", iconVariant: "red", tab: "alerts", title: "CPS breach — Grid redundancy check", body: "Leading indicator threshold breached for SES-2851. Immediate review required.", meta: "2 min ago · SES-2851", unread: true, navigateTo: "/sessions/SES-2851/m4" },
  { id: 2, type: "alert", icon: "ShieldAlert", iconVariant: "red", tab: "alerts", title: "CPS breach — Fuel supply continuity", body: "Supplier contract renewal overdue by 2 days. K. Nakamura has been notified.", meta: "1 hr ago · SES-2803", unread: true, navigateTo: "/sessions/SES-2851/m4" },
  { id: 3, type: "ai", icon: "Cpu", iconVariant: "amber", tab: "ai", title: "AI estimate ready — NPV baseline", body: "NPV range $42M–$74M ready for review in M2 Monte Carlo for SES-2851.", meta: "3 hrs ago · SES-2851", unread: true, navigateTo: "/sessions/SES-2851/m2" },
  { id: 4, type: "ai", icon: "Cpu", iconVariant: "amber", tab: "ai", title: "AI estimate ready — Capex range", body: "Capital cost $18M–$31M pre-populated from MVL-2.1 CostRisk-044.", meta: "3 hrs ago · SES-2851", unread: false, navigateTo: "/sessions/SES-2851/m2" },
  { id: 5, type: "alert", icon: "AlertTriangle", iconVariant: "amber", tab: "alerts", title: "Scoring anomaly detected — Option A", body: "Option A received maximum score 5 across 6 of 8 variables. Possible evaluator bias.", meta: "Yesterday · SES-2851", unread: false, navigateTo: "/sessions/SES-2851/m1" },
  { id: 6, type: "system", icon: "Award", iconVariant: "purple", tab: "system", title: "Decision Record committed — SES-2803", body: "Fleet Strategy Review FY26 decision record is now immutable.", meta: "2 days ago", unread: false, navigateTo: "/sessions/SES-2851/record" },
  { id: 7, type: "system", icon: "CheckCircle", iconVariant: "green", tab: "system", title: "Ledger verification passed", body: "Hash chain verified. All 8,431 entries intact. Next check: 16:00 UTC.", meta: "Today 16:00 UTC", unread: false, navigateTo: "/audit" },
];

export const SEED_AUDIT_ENTRIES: AuditEntry[] = [
  { id: 1, timestamp: "17 May · 16:42:01", timezone: "UTC", userInitials: "AI", userName: "Anomaly detection", userRole: "AI Agent", module: "M1", action: "Anomaly flagged", entityId: "SES-2851", entityName: "Score-A", diff: "Option A · 6/8 vars = 5", reason: "Threshold rule R-014 triggered: identical max scores across >75% of variables", aiGenerated: true, override: false },
  { id: 2, timestamp: "16 May · 14:32:00", timezone: "UTC+8", userInitials: "JR", userName: "J. Reynolds", userRole: "Risk Manager", module: "SYS", action: "Record committed", entityId: "SES-2851", entityName: "Decision Record", diff: "Status → DRAFT → COMMITTED", reason: "Governance approval from M. Caldwell (COO). PMO consensus. 2 AT_RISK overrides justified.", aiGenerated: false, override: false },
  { id: 3, timestamp: "16 May · 13:48:22", timezone: "UTC+8", userInitials: "MC", userName: "M. Caldwell", userRole: "Chief Operations Officer", module: "SYS", action: "Governance approval", entityId: "SES-2851", entityName: "Decision package", diff: "Status → PENDING → APPROVED", reason: "Aligns with FY26 capex envelope. AT_RISK controls accepted.", aiGenerated: false, override: false },
  { id: 4, timestamp: "14 May · 10:55:43", timezone: "UTC+8", userInitials: "JR", userName: "J. Reynolds", userRole: "Risk Manager", module: "M4", action: "AT_RISK override", entityId: "CPS-014", entityName: "Grid redundancy check", diff: "Gate → BLOCKED → BYPASSED", reason: "Backup pathway contracted with Western Power. Remediation plan SES-2851/REM-003.", aiGenerated: false, override: true },
  { id: 5, timestamp: "12 May · 09:18:07", timezone: "UTC+8", userInitials: "AI", userName: "Library suggestion", userRole: "AI Agent", module: "M2", action: "AI estimate generated", entityId: "SES-2851 · NPV", entityName: "NPV baseline range", diff: "Range → $42M / $58M / $74M", reason: "From MVL-2.1: 14 historical analogues, site similarity 0.84. Awaiting approval.", aiGenerated: true, override: false },
  { id: 6, timestamp: "10 May · 15:22:01", timezone: "UTC+8", userInitials: "JR", userName: "J. Reynolds", userRole: "Risk Manager", module: "M1", action: "Fatal flaw flagged", entityId: "SES-2851 · OPT-D", entityName: "Grid diesel hybrid", diff: "Status → ACTIVE → EXCLUDED", reason: "SWIS lead time exceeds window by 14 months. Dual infrastructure unacceptable.", aiGenerated: false, override: false },
  { id: 7, timestamp: "08 May · 11:03:45", timezone: "UTC+8", userInitials: "AI", userName: "Variable library", userRole: "AI Agent", module: "M1", action: "Variables suggested", entityId: "SES-2851", entityName: "Suggestion batch", diff: "5 vars → 2 accepted, 3 pending", reason: "Industry-matched from MVL-2.1, sector: Energy, jurisdiction: WA.", aiGenerated: true, override: false },
  { id: 8, timestamp: "07 May · 14:15:00", timezone: "UTC+8", userInitials: "JR", userName: "J. Reynolds", userRole: "Risk Manager", module: "SYS", action: "Session created", entityId: "SES-2851", entityName: "Remote Site Power", diff: "Status → NEW · Template: Energy decision", reason: "New session initialised. 4 options defined.", aiGenerated: false, override: false },
  { id: 9, timestamp: "07 May · 09:00:01", timezone: "UTC", userInitials: "SYS", userName: "Ledger verification", userRole: "System", module: "SYS", action: "Chain checkpoint", entityId: "LEDGER", entityName: "Hash chain", diff: "8,431 entries · SHA-256 a7f9...e2c4", reason: "Scheduled daily integrity check. No tampering detected.", aiGenerated: false, override: false },
];

export const SEED_HISTORICAL_INCIDENTS: HistoricalIncident[] = [
  { id: "hi-001", sector: "mining", year: 2019, title: "Roy Hill grid connection delay", outcome: "Cost overrun +34% · 11-month delay", outcomeType: "bad", description: "SWIS connection lead time underestimated. Triggered ASX disclosure and $22M remediation reserve.", ref: "MVL-2.1 · ANA-019" },
  { id: "hi-002", sector: "infrastructure", year: 2021, title: "Pilbara road infrastructure on-budget", outcome: "Within budget · On schedule", outcomeType: "good", description: "Early contractor engagement and fuel hedging contained overrun to 3% despite commodity volatility.", ref: "MVL-2.1 · ANA-034" },
  { id: "hi-003", sector: "energy", year: 2022, title: "Wheatbelt solar grid integration failure", outcome: "Partial recovery · 6-month delay", outcomeType: "partial", description: "SWIS intermittency during battery handover caused generation gap. Contingency drawdown month 4.", ref: "MVL-2.1 · ANA-041" },
  { id: "hi-004", sector: "mining", year: 2020, title: "Fortescue remote camp diesel cost spike", outcome: "Cost overrun +19% · No delay", outcomeType: "partial", description: "COVID-19 supply chain elevated diesel cost 19%. Long-term fuel contract partially insulated risk.", ref: "MVL-2.1 · ANA-027" },
];
