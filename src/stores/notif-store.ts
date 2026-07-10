import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { seedNotifications, type Notification } from "@/lib/seed";

type NotifState = {
  notifications: Notification[];
  panelOpen: boolean;
  activeTab: "all" | "alerts" | "ai" | "system";
  markRead: (id: string) => void;
  markAllRead: () => void;
  setTab: (t: NotifState["activeTab"]) => void;
  setPanelOpen: (o: boolean) => void;
  togglePanel: () => void;
  closePanel: () => void;
};

export const useNotifStore = create<NotifState>()(
  persist(
    (set) => ({
      notifications: seedNotifications,
      panelOpen: false,
      activeTab: "all",
      markRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)),
        })),
      markAllRead: () =>
        set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, unread: false })) })),
      setTab: (activeTab) => set({ activeTab }),
      setPanelOpen: (panelOpen) => set({ panelOpen }),
      togglePanel: () => set((s) => ({ panelOpen: !s.panelOpen })),
      closePanel: () => set({ panelOpen: false }),
    }),
    {
      name: "auxilium-notif",
      storage: createJSONStorage(() =>
        typeof window !== "undefined"
          ? window.sessionStorage
          : ({
              getItem: () => null,
              setItem: () => undefined,
              removeItem: () => undefined,
            } as unknown as Storage),
      ),
      partialize: (s) => ({ notifications: s.notifications }),
      skipHydration: true,
    },
  ),
);

export const unreadCount = (list: Notification[]) => list.filter((n) => n.unread).length;
