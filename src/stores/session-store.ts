import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  seedSessions,
  seedVariables,
  seedMCVars,
  seedCPS,
  seedSuggestions,
  type Variable,
  type MCVariable,
  type CPSRecord,
  type Suggestion,
} from "@/lib/seed";

type SessionState = {
  activeSessionId: string;
  sessions: typeof seedSessions;
  variables: Variable[];
  mcVars: MCVariable[];
  cpsData: CPSRecord[];
  suggestions: Suggestion[];
  simulationRan: boolean;

  setActive: (id: string) => void;
  setVariableWeight: (id: string, weight: number) => void;
  setVariableScore: (id: string, optionIdx: number, score: number) => void;
  addVariableFromSuggestion: (id: string) => void;
  dismissSuggestion: (id: string) => void;
  autoBalanceWeights: () => void;
  excludeOption: (sessionId: string, letter: string, reason: string) => void;

  setMcVar: (name: string, field: "min" | "mostLikely" | "max", value: string) => void;
  approveMc: (name: string) => void;
  setSimulationRan: (v: boolean) => void;

  resolveCPS: (name: string) => void;
  overrideCPS: (name: string, reason: string) => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      activeSessionId: "SES-2851",
      sessions: seedSessions,
      variables: seedVariables,
      mcVars: seedMCVars,
      cpsData: seedCPS,
      suggestions: seedSuggestions,
      simulationRan: false,

      setActive: (id) => set({ activeSessionId: id }),

      setVariableWeight: (id, weight) =>
        set((s) => ({
          variables: s.variables.map((v) =>
            v.id === id ? { ...v, weight: Math.max(0, Math.min(100, Math.round(weight))) } : v,
          ),
        })),

      setVariableScore: (id, optionIdx, score) =>
        set((s) => ({
          variables: s.variables.map((v) => {
            if (v.id !== id) return v;
            const next = [...v.scores];
            next[optionIdx] = score;
            return { ...v, scores: next };
          }),
        })),

      addVariableFromSuggestion: (id) =>
        set((s) => {
          const sug = s.suggestions.find((x) => x.id === id);
          if (!sug) return s;
          const newVar: Variable = {
            id: `v_${Date.now()}`,
            name: sug.name,
            src: sug.ref,
            weight: 5,
            scores: [3, 3, 3, 0],
            aiSuggested: true,
          };
          return {
            variables: [...s.variables, newVar],
            suggestions: s.suggestions.filter((x) => x.id !== id),
          };
        }),

      dismissSuggestion: (id) =>
        set((s) => ({ suggestions: s.suggestions.filter((x) => x.id !== id) })),

      autoBalanceWeights: () =>
        set((s) => {
          const n = s.variables.length;
          if (n === 0) return s;
          const each = Math.floor(100 / n);
          const remainder = 100 - each * n;
          return {
            variables: s.variables.map((v, i) => ({
              ...v,
              weight: Math.min(40, each + (i === 0 ? remainder : 0)),
            })),
          };
        }),

      excludeOption: (sessionId, letter, reason) =>
        set((s) => ({
          sessions: s.sessions.map((sess) =>
            sess.id === sessionId
              ? {
                  ...sess,
                  options: sess.options?.map((o) =>
                    o.letter === letter ? { ...o, excluded: true, exclusionReason: reason } : o,
                  ),
                }
              : sess,
          ),
        })),

      setMcVar: (name, field, value) =>
        set((s) => ({
          mcVars: s.mcVars.map((v) => (v.name === name ? { ...v, [field]: value } : v)),
        })),
      approveMc: (name) =>
        set((s) => ({
          mcVars: s.mcVars.map((v) => (v.name === name ? { ...v, approved: true } : v)),
        })),
      setSimulationRan: (simulationRan) => set({ simulationRan }),

      resolveCPS: (name) =>
        set((s) => ({
          cpsData: s.cpsData.map((c) =>
            c.name === name ? { ...c, breach: false, rag: "green", pct: 100 } : c,
          ),
        })),
      overrideCPS: (name, _reason) =>
        set((s) => ({
          cpsData: s.cpsData.map((c) =>
            c.name === name ? { ...c, breach: false, rag: "amber", pct: Math.max(c.pct, 70) } : c,
          ),
        })),
    }),
    {
      name: "auxilium-session",
      storage: createJSONStorage(() =>
        typeof window !== "undefined"
          ? window.sessionStorage
          : ({
              getItem: () => null,
              setItem: () => undefined,
              removeItem: () => undefined,
            } as unknown as Storage),
      ),
      skipHydration: true,
    },
  ),
);
