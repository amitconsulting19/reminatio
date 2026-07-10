import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CurrentUser = {
  name: string;
  initials: string;
  role: string;
  email: string;
};

type AppState = {
  isLoggedIn: boolean;
  sessionStarted: boolean;
  m1Done: boolean;
  m2Done: boolean;
  m3Done: boolean;
  m4Done: boolean;
  currentUser: CurrentUser;
  activeSessionId: string;

  setFlags: (partial: Partial<Omit<AppState, "setFlags" | "login" | "logout" | "reset">>) => void;
  login: (opts?: { flags?: Partial<AppState> }) => void;
  logout: () => void;
  reset: () => void;
  setM1Done: () => void;
  setM2Done: () => void;
  setM3Done: () => void;
  setM4Done: () => void;
  setSimulationRan: (v: boolean) => void;
  startNewSession: () => void;
};

const defaultUser: CurrentUser = {
  name: "J. Reynolds",
  initials: "JR",
  role: "Risk Manager",
  email: "j.reynolds@auxilium.co",
};

const initial = {
  isLoggedIn: false,
  sessionStarted: false,
  m1Done: false,
  m2Done: false,
  m3Done: false,
  m4Done: false,
  currentUser: defaultUser,
  activeSessionId: "SES-2851",
};

// Demo state applied on login — matches the supplementary spec's login() action:
// logged in, session started, M1–M3 done, M4 pending.
const DEMO_LOGIN_FLAGS = {
  isLoggedIn: true,
  sessionStarted: true,
  m1Done: true,
  m2Done: true,
  m3Done: true,
  m4Done: false,
} as const;

export const useAppStore = create<AppState & { simulationRan?: boolean }>()(
  persist(
    (set) => ({
      ...initial,
      simulationRan: false,
      setFlags: (partial) => set((s) => ({ ...s, ...partial })),
      login: (opts) =>
        set((s) => ({ ...s, ...DEMO_LOGIN_FLAGS, ...(opts?.flags ?? {}) })),
      logout: () => set(() => ({ ...initial, simulationRan: false })),
      reset: () => set(() => ({ ...initial, simulationRan: false })),
      setM1Done: () => set({ m1Done: true }),
      setM2Done: () => set({ m2Done: true }),
      setM3Done: () => set({ m3Done: true }),
      setM4Done: () => set({ m4Done: true }),
      setSimulationRan: (v) => set({ simulationRan: v }),
      startNewSession: () =>
        set({
          sessionStarted: true,
          m1Done: false,
          m2Done: false,
          m3Done: false,
          m4Done: false,
          simulationRan: false,
        }),
    }),
    {
      name: "auxilium-app",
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
