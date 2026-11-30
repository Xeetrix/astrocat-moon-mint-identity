import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CA, CA_END, CA_START, PUMP_URL, SOLSCAN_URL, X_URL } from "@/lib/project";

type FaqItem = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

const FAQS: FaqItem[] = [
  {
    q: "What is ASTROCAT ($ASTRO)?",
    a: "$ASTRO is a community-driven astronaut cat memecoin on Solana, fair launched on pump.fun. This portal brings together verified contract tools, live DEX Screener data, AstroCat Academy safety lessons, and community meme creation.",
  },
  {
    q: "What is the official Solana contract address?",
    a: `${CA} — always verify the first four characters (${CA_START}) and last four characters (${CA_END}) against this site and @AstroCatCoinSol before executing any swap.`,
    link: { href: SOLSCAN_URL, label: "Verify on Solscan" },
  },
  {
    q: "Where can I buy or trade $ASTRO?",
    a: "Trade directly on the official $ASTRO page on pump.fun, or paste the verified contract address into Phantom or Solflare to swap SOL for $ASTRO.",
    link: { href: PUMP_URL, label: "Open $ASTRO on pump.fun" },
  },
  {
    q: "Do I need to connect my wallet to use AstroCat Academy or the Meme Maker?",
    a: "Never. AstroCat Academy, the live chart, the Meme Maker, and the Community Meme Wall are 100% accessible without connecting a wallet. The optional Connect Wallet button uses Wallet Standard in read-only mode and never requests signatures or transactions.",
  },
  {
    q: "Is there any buy or sell tax?",
    a: "$ASTRO has 0% token transfer tax. Standard Solana network fees, launchpad or DEX swap fees, price impact, and slippage still apply — always review your wallet simulation before confirming.",
  },
  {
    q: "Is $ASTRO a financial investment?",
    a: "No. $ASTRO is a pure internet memecoin with no intrinsic value and no expectation of financial return. Only participate with an entertainment budget you are completely comfortable losing.",
  },
  {
    q: "How can I contribute to the ASTROCAT community?",
    a: "Create original artwork in the Meme Maker, publish it to the Community Meme Wall, tag @AstroCatCoinSol on X, and share the Academy safety checklist with newcomers.",
    link: { href: X_URL, label: "Follow @AstroCatCoinSol on X" },
  },
];

export function Faq() {
  return (
    <section id="faq" className="cv-section mx-auto max-w-4xl px-6 py-20 md:py-28">
      <div data-reveal="" className="max-w-2xl">
        <p className="text-sm font-medium text-gold">Flight manual</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
          Frequently asked questions
        </h2>
      </div>

      <Accordion type="single" collapsible defaultValue="faq-0" className="mt-10">
        {FAQS.map((item, i) => (
          <AccordionItem key={item.q} value={`faq-${i}`} className="border-b border-border">
            <AccordionTrigger className="gap-4 py-5 text-left font-display text-base font-semibold text-foreground hover:text-gold hover:no-underline md:text-lg">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground md:text-base">
              <p className="break-words">{item.a}</p>
              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-medium text-gold underline-offset-4 hover:underline"
                >
                  {item.link.label} <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
