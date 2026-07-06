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
  login: (opts: { flags: Partial<AppState> }) => void;
  logout: () => void;
  reset: () => void;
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

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initial,
      setFlags: (partial) => set((s) => ({ ...s, ...partial })),
      login: ({ flags }) =>
        set((s) => ({ ...s, isLoggedIn: true, ...flags })),
      logout: () => set(() => ({ ...initial })),
      reset: () => set(() => ({ ...initial })),
    }),
    {
      name: "auxilium-app",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.sessionStorage : (undefined as unknown as Storage),
      ),
    },
  ),
);
