import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ConnectWallet } from "@/components/ConnectWallet";
import { Button } from "@/components/ui/button";
import { PUMP_URL, SITE_SECTIONS, X_URL } from "@/lib/project";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header sticky top-0 z-40 border-b border-border/20 bg-card/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 md:px-6">
        <a href="#top" aria-label="AstroCat home" className="flex shrink-0 items-center gap-2 font-display text-lg sm:text-xl">
          <img src="/favicon.png?v=astrocoin" alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
          <span>ASTROCAT<span className="ml-1 text-primary">.</span></span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-medium lg:flex">
          <a href="#story" className="hover:text-primary">Story</a>
          <a href="#how-to-buy" className="hover:text-primary">How to buy</a>
          <a href="#chart" className="hover:text-primary">Chart</a>
          <a href="#memes" className="hover:text-primary">Memes</a>
        </nav>
        <div className="flex items-center gap-2">
          <ConnectWallet />
          <Button asChild size="sm" className="hidden h-10 rounded-full px-4 font-semibold sm:inline-flex"><a href={PUMP_URL} target="_blank" rel="noreferrer">Buy $ASTRO <ArrowUpRight /></a></Button>
          <Button variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && (
        <nav id="site-menu" aria-label="All sections" className="absolute inset-x-0 top-full border-b border-border/20 bg-card shadow-menu">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-4 py-5 sm:grid-cols-3">
            {SITE_SECTIONS.map((section) => <Button key={section.id} asChild variant="ghost" className="h-11 justify-start"><a href={`#${section.id}`} onClick={() => setOpen(false)}>{section.label}</a></Button>)}
            <Button asChild variant="ghost" className="h-11 justify-start"><a href={X_URL} target="_blank" rel="noreferrer">Official X <ArrowUpRight /></a></Button>
          </div>
        </nav>
      )}
    </header>
  );
}