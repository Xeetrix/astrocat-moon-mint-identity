import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CA, X_URL, PUMP_URL } from "@/lib/project";


type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

const faqs: FaqItem[] = [
  {
    q: "What is AstroCat Coin?",
    a: "$ASTRO is a cat-astronaut meme coin on Solana, launched on pump.fun. The project brings together gold coin artwork, community memes, and a crew of AstroCat fans.",
  },
  {
    q: "Where can I buy $ASTRO?",
    a: "Straight from the $ASTRO page on pump.fun, or from any Solana wallet you already use: paste the contract address into Phantom or Solflare and swap SOL for $ASTRO.",
    link: { href: PUMP_URL, label: "Open $ASTRO on pump.fun ↗" },
  },
  {
    q: "What is the contract address?",
    a: `${CA} — verify the full address against this site and the official X account before trading.`,
    link: { href: X_URL, label: "Official 𝕏 account ↗" },
  },
  {
    q: "Is there a buy or sell tax?",
    a: "The token is advertised with 0% token transfer tax. Network fees, trading platform fees, price impact and slippage can still apply. Review the quoted total in your wallet before confirming a trade.",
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

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <div data-reveal="words" className="text-center">
        <p className="font-display text-lg uppercase tracking-widest text-primary">Flight manual</p>
        <h2 className="mt-2 font-display text-5xl md:text-7xl">
          Frequently asked questions.
        </h2>
      </div>

      <Accordion type="single" collapsible defaultValue="faq-0" className="mt-10">
        {faqs.map((f, i) => <AccordionItem key={f.q} value={`faq-${i}`} className="border-border/20">
          <AccordionTrigger className="gap-4 py-5 text-base font-medium">{f.q}</AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">
            <p className="break-words">{f.a}</p>
            {f.link && <a href={f.link.href} target="_blank" rel="noreferrer" className="mt-3 inline-block font-medium text-primary underline underline-offset-4">{f.link.label}</a>}
          </AccordionContent>
        </AccordionItem>)}
      </Accordion>
    </section>
  );
}
