import { create } from "zustand";

export type ToastKind = "success" | "error" | "info" | "gate";

export type Toast = {
  id: string;
  kind: ToastKind;
  message: string;
};

type ToastState = {
  toasts: Toast[];
  push: (t: Omit<Toast, "id">) => void;
  remove: (id: string) => void;
};

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (t) => {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ toasts: [...s.toasts, { ...t, id }] }));
    const dismiss = t.kind === "gate" ? 3200 : 3000;
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }));
    }, dismiss);
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
}));

export const toast = {
  success: (m: string) => useToastStore.getState().push({ kind: "success", message: m }),
  error: (m: string) => useToastStore.getState().push({ kind: "error", message: m }),
  info: (m: string) => useToastStore.getState().push({ kind: "info", message: m }),
  gate: (m: string) => useToastStore.getState().push({ kind: "gate", message: m }),
};
