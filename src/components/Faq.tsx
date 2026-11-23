import { useState, type CSSProperties } from "react";

const CA = "CiK6YjKq2FEVMJaiiK5EY7kwNug3qcNsA36sPLfnpump";
const X_URL = "https://x.com/AstroCatCoinSol";
const PUMP_URL = `https://pump.fun/coin/${CA}`;

type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

const faqs: FaqItem[] = [
  {
    q: "What is AstroCat Coin?",
    a: "$ASTRO is a meme coin — a cat in a helmet on a gold coin, launched fair on pump.fun. No presale, no team allocation, no VC money. It exists because it's fun, and because a crew of cadets decided to row together.",
  },
  {
    q: "Where can I buy $ASTRO?",
    a: "Straight from the $ASTRO page on pump.fun, or from any Solana wallet you already use: paste the contract address into Phantom or Solflare and swap SOL for $ASTRO.",
    link: { href: PUMP_URL, label: "Open $ASTRO on pump.fun ↗" },
  },
  {
    q: "What is the contract address?",
    a: `CiK6YjKq2FEVMJaiiK5EY7kwNug3qcNsA36sPLfnpump — always copy it from this site or the official X account. Anyone who sends you a different address is trying to scam you.`,
    link: { href: X_URL, label: "Official 𝕏 account ↗" },
  },
  {
    q: "Is there a buy or sell tax?",
    a: "No. 0% tax on buys and sells. What you send is what you get, minus the normal network fee Solana charges.",
  },
  {
    q: "Can I sell whenever I want?",
    a: "Yes. $ASTRO trades on the open market through pump.fun and Solana DEXes, so you can swap back to SOL any time there's liquidity in the pool.",
  },
  {
    q: "Is $ASTRO a good investment?",
    a: "Honestly? No one can promise that. It's a meme coin with no intrinsic value and no expectation of financial return. Only spend what you'd be fine losing while having a laugh.",
  },
  {
    q: "How do I help the mission?",
    a: "Make a meme in the maker above, post it and tag @AstroCatCoinSol, answer questions from new cadets, and keep the contract address honest wherever it's posted.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <div data-reveal="words" className="text-center">
        <p className="font-display text-lg uppercase tracking-widest text-primary">Flight manual</p>
        <h2 className="mt-2 font-display text-5xl md:text-7xl">
          <span className="words">
            {["Frequently", "asked", "questions."].map((w, i) => (
              <span key={i} style={{ ["--i" as string]: i } as CSSProperties}>
                {w}&nbsp;
              </span>
            ))}
          </span>
        </h2>
      </div>

      <div className="mt-10 flex flex-col gap-4">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} data-reveal="" style={{ ["--d" as string]: `${i * 0.06}s` }} className="ink rounded-2xl bg-card">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg md:text-xl"
              >
                <span>{f.q}</span>
                <span
                  aria-hidden
                  className={`ink-sm flex h-8 w-8 flex-none items-center justify-center rounded-full bg-sun font-display text-xl transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-muted-foreground">{f.a}</p>
                  {f.link && (
                    <p className="px-5 pb-5">
                      <a
                        href={f.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="ink-sm pop inline-block rounded-full bg-background px-4 py-1.5 font-display text-sm"
                      >
                        {f.link.label}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
