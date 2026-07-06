// Seed data for Auxilium One Brain
export type Option = {
  letter: string;
  name: string;
  excluded: boolean;
  exclusionReason?: string;
};

export type Session = {
  id: string;
  name: string;
  brief?: string;
  sector: string;
  jurisdiction?: string;
  riskAppetite?: string;
  currentModule: number;
  status: "active" | "at-risk" | "review" | "complete";
  dueDate: string;
  owner: string;
  options?: Option[];
};

export type Variable = {
  id: string;
  name: string;
  src: string;
  weight: number;
  scores: number[];
  aiSuggested: boolean;
};

export type MCVariable = {
  name: string;
  min: string;
  mostLikely: string;
  max: string;
  ai: boolean;
  approved: boolean;
  unit?: string;
};

export type CPSRecord = {
  name: string;
  sub: string;
  breach: boolean;
  type: "Preventive" | "Recovery";
  owner: string;
  rag: "red" | "amber" | "green";
  pct: number;
};

export type Suggestion = {
  id: string;
  name: string;
  ref: string;
  desc: string;
};

export type Notification = {
  id: string;
  type: "alert-red" | "alert-amber" | "ai" | "system-purple" | "system-green";
  title: string;
  detail: string;
  unread: boolean;
  time: string;
  target: string;
  category: "alerts" | "ai" | "system";
};

export const seedSessions: Session[] = [
  {
    id: "SES-2851",
    name: "Remote Site Power — Kalgoorlie East",
    brief:
      "Select the most viable energy source option for the proposed remote mining site, balancing capital intensity, operational resilience, and regulatory footprint over a 15-year horizon.",
    sector: "Energy & utilities",
    jurisdiction: "Western Australia",
    riskAppetite: "Moderate",
    currentModule: 4,
    status: "at-risk",
    dueDate: "2026-05-28",
    owner: "J. Reynolds",
    options: [
      { letter: "A", name: "Grid connect", excluded: false },
      { letter: "B", name: "Solar + battery", excluded: false },
      { letter: "C", name: "Diesel gen", excluded: false },
      {
        letter: "D",
        name: "Grid diesel hybrid",
        excluded: true,
        exclusionReason: "SWIS grid extension lead time exceeds project window",
      },
    ],
  },
  {
    id: "SES-2803",
    name: "Fleet Strategy Review FY26",
    sector: "Mining & resources",
    currentModule: 4,
    status: "review",
    dueDate: "2026-06-12",
    owner: "M. Caldwell",
  },
  {
    id: "SES-2794",
    name: "Contractor Selection — Pit 7",
    sector: "Mining & resources",
    currentModule: 1,
    status: "active",
    dueDate: "2026-07-03",
    owner: "L. Okafor",
  },
];

export const seedVariables: Variable[] = [
  { id: "v1", name: "Capital Cost Intensity", src: "MVL-2.1 · CostRisk-044", weight: 25, scores: [5, 4, 3, 0], aiSuggested: true },
  { id: "v2", name: "Revenue / Production Potential", src: "MVL-2.1 · RevRisk-011", weight: 20, scores: [4, 3, 4, 0], aiSuggested: false },
  { id: "v3", name: "Regulatory Complexity", src: "MVL-2.1 · REG-006", weight: 15, scores: [3, 4, 2, 0], aiSuggested: true },
  { id: "v4", name: "Implementation Timeline", src: "MVL-2.1 · SCH-002", weight: 15, scores: [4, 3, 3, 0], aiSuggested: false },
  { id: "v5", name: "Environmental Footprint", src: "MVL-2.1 · ENV-018", weight: 10, scores: [3, 5, 2, 0], aiSuggested: false },
  { id: "v6", name: "Stakeholder Acceptance", src: "MVL-2.1 · STKE-003", weight: 10, scores: [4, 3, 3, 0], aiSuggested: false },
  { id: "v7", name: "Operational Complexity", src: "MVL-2.1 · OPS-009", weight: 5, scores: [3, 4, 3, 0], aiSuggested: false },
];

export const seedMCVars: MCVariable[] = [
  { name: "NPV baseline", min: "42", mostLikely: "58", max: "74", ai: true, approved: false, unit: "$M" },
  { name: "Capex estimate", min: "18", mostLikely: "24", max: "31", ai: true, approved: false, unit: "$M" },
  { name: "Opex annual", min: "3.2", mostLikely: "4.1", max: "5.8", ai: false, approved: true, unit: "$M" },
  { name: "Rate of return", min: "9", mostLikely: "14", max: "19", ai: false, approved: true, unit: "%" },
  { name: "Project duration", min: "18", mostLikely: "24", max: "32", ai: false, approved: true, unit: "mo" },
];

export const seedCPS: CPSRecord[] = [
  { name: "Fuel supply continuity agreement", sub: "Leading: Supplier contract renewal", breach: true, type: "Preventive", owner: "K. Nakamura", rag: "red", pct: 40 },
  { name: "Grid redundancy check", sub: "Leading: Redundancy level test", breach: true, type: "Preventive", owner: "J. Reynolds", rag: "red", pct: 55 },
  { name: "Contingency reserve allocation", sub: "Leading: Reserve ratio target 15%", breach: false, type: "Recovery", owner: "J. Reynolds", rag: "amber", pct: 72 },
  { name: "Procurement pre-qualification", sub: "Leading: Approved vendor list current", breach: false, type: "Preventive", owner: "L. Okafor", rag: "green", pct: 88 },
  { name: "Governance escalation trigger", sub: "Leading: Threshold delta monitoring", breach: false, type: "Recovery", owner: "J. Reynolds", rag: "green", pct: 100 },
];

export const seedSuggestions: Suggestion[] = [
  { id: "sug1", name: "Water availability index", ref: "MVL-2.1 · ENV-031", desc: "Seasonal water access risk for remote site operations." },
  { id: "sug2", name: "Grid connection cost", ref: "MVL-2.1 · INFRA-018", desc: "SWIS / off-grid capital connection penalty estimate per km." },
  { id: "sug3", name: "Carbon accounting burden", ref: "MVL-2.1 · REG-009", desc: "Safeguard Mechanism reporting and offset obligation estimate." },
  { id: "sug4", name: "Supply chain resilience", ref: "MVL-2.1 · OPS-022", desc: "Component sourcing and lead time exposure during peak demand." },
  { id: "sug5", name: "Infrastructure fibre delay", ref: "MVL-2.1 · INFRA-041", desc: "Fibre delay correlates with SWIS grid connection risk (0.7 confidence)." },
];

export const seedNotifications: Notification[] = [
  { id: "n1", type: "alert-red", title: "CPS breach — Grid redundancy check", detail: "SES-2851 · Preventive control at 55%", unread: true, time: "12m", target: "/sessions/SES-2851/m4", category: "alerts" },
  { id: "n2", type: "alert-red", title: "CPS breach — Fuel supply continuity", detail: "SES-2851 · Preventive control at 40%", unread: true, time: "38m", target: "/sessions/SES-2851/m4", category: "alerts" },
  { id: "n3", type: "ai", title: "AI estimate ready — NPV baseline", detail: "SES-2851 · Awaiting approval", unread: true, time: "1h", target: "/sessions/SES-2851/m2", category: "ai" },
  { id: "n4", type: "ai", title: "AI estimate ready — Capex range", detail: "SES-2851 · Awaiting approval", unread: false, time: "3h", target: "/sessions/SES-2851/m2", category: "ai" },
  { id: "n5", type: "alert-amber", title: "Scoring anomaly detected — Option A", detail: "SES-2851 · M1 review recommended", unread: false, time: "6h", target: "/sessions/SES-2851/m1", category: "alerts" },
  { id: "n6", type: "system-purple", title: "Decision Record committed — SES-2803", detail: "Fleet Strategy Review FY26", unread: false, time: "1d", target: "/sessions/SES-2803/record", category: "system" },
  { id: "n7", type: "system-green", title: "Ledger verification passed", detail: "SHA-256 chain verified · 1,284 entries", unread: false, time: "2d", target: "/audit", category: "system" },
];
