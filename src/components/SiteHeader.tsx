import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ConnectWallet } from "@/components/ConnectWallet";
import { Button } from "@/components/ui/button";
import { PRIMARY_NAV, PUMP_URL, SITE_SECTIONS, SOLSCAN_URL, X_URL } from "@/lib/project";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          aria-label="ASTROCAT home"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-gold"
        >
          <img
            src="/favicon.png?v=astrocoin"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-full border border-gold/40 object-cover"
          />
          <span>ASTROCAT</span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex"
        >
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 whitespace-nowrap underline-offset-8 transition-colors hover:text-foreground hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            asChild
            className="btn-shimmer hidden h-10 shrink-0 whitespace-nowrap rounded-lg bg-gold px-4 text-sm font-semibold text-gold-foreground hover:bg-gold/90 md:inline-flex"
          >
            <a href={PUMP_URL} target="_blank" rel="noreferrer">
              Buy $ASTRO <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((prev) => !prev)}
            className="h-10 w-10 text-foreground hover:bg-accent md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="site-menu"
          aria-label="Mobile sections"
          className="border-t border-border bg-card shadow-menu md:hidden"
        >
          <div className="mx-auto max-w-6xl space-y-4 px-6 py-5">
            <div className="grid grid-cols-2 gap-1.5">
              {SITE_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  {section.label}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <ConnectWallet />
              <a
                href={X_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Official X <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SOLSCAN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Solscan <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
