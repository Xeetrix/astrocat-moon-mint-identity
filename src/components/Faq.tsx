import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/SectionHeading";
import { CA, CA_END, CA_START, PUMP_URL, SOLSCAN_URL, X_URL } from "@/lib/project";

type FaqItem = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

const FAQS: FaqItem[] = [
  {
    q: "What is ASTROCAT ($ASTRO)?",
    a: "ASTROCAT is a fair-born Solana cat memecoin built on one clear ethos: one coin, one space cat, no promises. Zero corporate fluff — just transparent on-chain rules and pure internet culture.",
  },
  {
    q: "What is the official Contract Address (CA)?",
    a: `${CA} — always verify character-by-character that it starts with ${CA_START} and ends with ${CA_END} before swapping so you never interact with a copycat token.`,
    link: { href: SOLSCAN_URL, label: "Verify on Solscan" },
  },
  {
    q: "Where can I buy $ASTRO?",
    a: "You can swap SOL for $ASTRO directly on pump.fun, or paste our official contract address into Phantom or Solflare wallet.",
    link: { href: PUMP_URL, label: "Open $ASTRO on pump.fun" },
  },
  {
    q: "Is there any buy or sell tax?",
    a: "Zero. Law 04 means 0% buy tax and 0% sell tax. Only normal fractional Solana network gas fees apply when executing a swap.",
  },
  {
    q: "Where does the ASTROCAT community gather?",
    a: "Follow @AstroCatCoinSol on X and track live launches on pump.fun and DEX Screener for memes, updates, and community milestones.",
    link: { href: X_URL, label: "Follow @AstroCatCoinSol on X" },
  },
  {
    q: "Is $ASTRO financial advice or a guaranteed return?",
    a: "No. $ASTRO is a memecoin created strictly for entertainment and internet culture with no intrinsic value or expectation of financial return. Only participate with funds you can afford to lose.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-28">
      <SectionHeading
        kicker="QUESTIONS • PLAIN ANSWERS"
        title="Frequently Asked"
        accentWord="Questions"
        underlineColor="#F2B92E"
        subtitle="Straightforward answers before you step into orbit."
      />

      <Accordion type="single" collapsible defaultValue="faq-0" className="mt-10 space-y-3.5">
        {FAQS.map((item, i) => (
          <motion.div
            key={item.q}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 250, damping: 22, delay: i * 0.04 }}
          >
            <AccordionItem
              value={`faq-${i}`}
              className="cate-card rounded-2xl px-5 transition-colors data-[state=open]:border-gold/40"
            >
              <AccordionTrigger className="gap-4 py-5 text-left font-display text-lg font-bold text-ivory hover:text-gold hover:no-underline sm:text-xl">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                <p className="break-words">{item.a}</p>
                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="cate-btn-gold mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-display text-sm font-bold"
                  >
                    {item.link.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </section>
  );
}
