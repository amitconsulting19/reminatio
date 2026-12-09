import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/Toaster";
import { supabase } from '@/integrations/supabase/client';

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-cream" style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}>404</h1>
        <h2 className="mt-4 text-xl text-g900" style={{ fontFamily: "var(--font-display)" }}>Page not found</h2>
        <p className="mt-2 text-sm text-g600">
          The path you're looking for does not exist in the decision ledger.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-p800 px-6 py-2 text-[0.72rem] uppercase text-cream tracking-[0.14em] hover:bg-p700 transition-colors"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl text-cream" style={{ fontFamily: "var(--font-display)" }}>
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-g600">
          Something went wrong. Try again or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-p800 px-6 py-2 text-[0.72rem] uppercase text-cream tracking-[0.14em] hover:bg-p700 transition-colors"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-bd-strong px-6 py-2 text-[0.72rem] uppercase text-g700 tracking-[0.14em] hover:bg-p50 transition-colors"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Reminatio — Decision Intelligence Platform" },
      {
        name: "description",
        content:
          "Cryptographically sealed decision ledger for mining, energy, and infrastructure organisations.",
      },
      { name: "author", content: "Auxilium" },
      { property: "og:title", content: "Reminatio — Decision Intelligence Platform" },
      {
        property: "og:description",
        content:
          "Cryptographically sealed decision ledger for mining, energy, and infrastructure organisations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Reminatio — Decision Intelligence Platform" },
      { name: "twitter:description", content: "Cryptographically sealed decision ledger for mining, energy, and infrastructure organisations." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Barlow:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== 'SIGNED_IN' && event !== 'SIGNED_OUT' && event !== 'USER_UPDATED') return;
      void router.invalidate();
      if (event !== 'SIGNED_OUT') void queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  useEffect(() => {
    // Rehydrate persisted zustand stores on the client only — skipHydration
    // is set on each store to avoid the SSR getServerSnapshot infinite loop.
    void import("@/stores/app-store").then((m) => m.useAppStore.persist?.rehydrate());
    void import("@/stores/session-store").then((m) => m.useSessionStore.persist?.rehydrate());
    void import("@/stores/notif-store").then((m) => m.useNotifStore.persist?.rehydrate());
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Outlet />
      <Toaster />
    </QueryClientProvider>
  );
}
