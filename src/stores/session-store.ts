import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { seedSessions, seedVariables, seedMCVars, seedCPS, seedSuggestions } from "@/lib/seed";

type SessionState = {
  activeSessionId: string;
  sessions: typeof seedSessions;
  variables: typeof seedVariables;
  mcVars: typeof seedMCVars;
  cpsData: typeof seedCPS;
  suggestions: typeof seedSuggestions;
  simulationRan: boolean;
  setActive: (id: string) => void;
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
    }),
    {
      name: "auxilium-session",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.sessionStorage : (undefined as unknown as Storage),
      ),
      partialize: (s) => ({ activeSessionId: s.activeSessionId, simulationRan: s.simulationRan }),
    },
  ),
);
