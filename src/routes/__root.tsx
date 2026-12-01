import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="cosmos-bg flex min-h-screen items-center justify-center px-4 text-foreground">
      <div className="cate-card-gold max-w-md rounded-3xl p-8 text-center">
        <h1 className="gold-gradient-text font-display text-7xl font-bold">404</h1>
        <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
          Lost in deep orbit.
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you looked for drifted beyond the lunar horizon.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="cate-btn-gold inline-flex items-center justify-center rounded-2xl px-6 py-3 font-display text-base font-bold"
          >
            Return to ASTROCAT
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="cosmos-bg flex min-h-screen items-center justify-center px-4 text-foreground">
      <div className="cate-card max-w-md rounded-3xl p-8 text-center">
        <h1 className="font-display text-2xl font-bold text-ember">Orbit glitch detected</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something tripped on our end. Try again or return to the main mission page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="cate-btn-gold inline-flex items-center justify-center rounded-2xl px-5 py-2.5 font-display text-sm font-bold"
          >
            Try again
          </button>
          <a
            href="/"
            className="cate-btn-outline inline-flex items-center justify-center rounded-2xl px-5 py-2.5 font-display text-sm font-bold"
          >
            Go home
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
      { title: "ASTROCAT ($ASTRO) — One Coin. One Space Cat. No Promises." },
      {
        name: "description",
        content:
          "ASTROCAT ($ASTRO) on Solana — Nine Lives lore, The 4 Laws, 0% tax, 1B fixed supply, The Ritual buying guide, and AstroCat Academy.",
      },
      { name: "author", content: "ASTROCAT Community" },
      {
        property: "og:title",
        content: "ASTROCAT ($ASTRO) — One Coin. One Space Cat. No Promises.",
      },
      {
        property: "og:description",
        content:
          "Fair-born Solana cat memecoin. Verify the official CA, read the Nine Lives, and follow The Ritual.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@AstroCatCoinSol" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png?v=astrocoin", type: "image/png" },
      { rel: "icon", href: "/favicon.ico?v=astrocoin", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/favicon.png?v=astrocoin" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-gold selection:text-obsidian">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
