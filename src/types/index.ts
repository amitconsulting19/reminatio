// Canonical type definitions for Auxilium One Brain.
// Import from here rather than inferring off seed data.

export interface Option {
  letter: string;
  name: string;
  excluded: boolean;
  exclusionReason?: string;
}

export interface Session {
  id: string;
  name: string;
  brief: string;
  sector: string;
  jurisdiction: string;
  riskAppetite: "Conservative" | "Moderate" | "Aggressive";
  template?: string;
  options: Option[];
  stakeholders: string[];
  currentModule: 1 | 2 | 3 | 4;
  status: "active" | "complete" | "at-risk" | "review";
  dueDate: string;
  owner: string;
  createdAt: string;
  committedAt?: string;
}

export interface Variable {
  id: string;
  name: string;
  src: string;
  weight: number;
  scores: number[];
  aiSuggested: boolean;
}

export interface MCVariable {
  name: string;
  min: string;
  ml: string;
  max: string;
  ai: boolean;
  ok: boolean;
}

export interface CPSRecord {
  name: string;
  sub: string;
  breach: boolean;
  type: "Preventive" | "Recovery";
  owner: string;
  rag: "red" | "amber" | "green";
  pct: number;
}

export interface BTElement {
  id: string;
  optionLetter: string;
  type: "threat" | "preventive" | "recovery" | "consequence" | "event";
  name: string;
  ref: string;
  description?: string;
  classification?: string;
  riskLevel?: string;
  active: boolean;
}

export interface Scenario {
  id: string;
  name: string;
  sub: string;
  isBase: boolean;
  weights: number[];
  scores: number[][];
  createdAt: string;
  createdBy: string;
}

export interface Suggestion {
  id: string;
  name: string;
  ref: string;
  desc: string;
}

export interface Notification {
  id: number;
  type: "alert" | "ai" | "system";
  icon: string;
  iconVariant: "red" | "amber" | "green" | "purple";
  title: string;
  body: string;
  meta: string;
  unread: boolean;
  navigateTo: string;
  tab: "alerts" | "ai" | "system";
}

export interface AuditEntry {
  id: number;
  timestamp: string;
  timezone: string;
  userInitials: string;
  userName: string;
  userRole: string;
  module: "M1" | "M2" | "M3" | "M4" | "SYS";
  action: string;
  entityId: string;
  entityName: string;
  diff: string;
  reason: string;
  aiGenerated: boolean;
  override: boolean;
}

export interface HistoricalIncident {
  id: string;
  sector: "mining" | "infrastructure" | "energy";
  year: number;
  title: string;
  outcome: string;
  outcomeType: "bad" | "partial" | "good";
  description: string;
  ref?: string;
}

export interface User {
  name: string;
  initials: string;
  role: string;
  orgId: string;
}
