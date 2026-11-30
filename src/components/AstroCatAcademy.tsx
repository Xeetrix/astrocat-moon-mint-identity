import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import academyScene from "@/assets/images/astrocat_academy_scene_1795968868206.jpg";
import { InteractiveCard } from "@/components/InteractiveCard";
import { Button } from "@/components/ui/button";
import { CA_END, CA_START } from "@/lib/project";

type AcademyTab = "checklist" | "quiz" | "slang";
type SlangCategory = "All" | "Basics" | "Trading" | "Security" | "Solana";

interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
}

interface QuizQuestion {
  id: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface SlangEntry {
  term: string;
  category: Exclude<SlangCategory, "All">;
  summary: string;
  example: string;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "verify-ca",
    title: "Verify the contract address character-by-character",
    detail: `Always check both the first 4 characters (${CA_START}) and last 4 characters (${CA_END}) against this official site before swapping.`,
  },
  {
    id: "never-seed",
    title: "Never share your 12- or 24-word recovery phrase",
    detail:
      "No real project, support agent, wallet team, or airdrop claim will ever ask you to type or paste your seed phrase.",
  },
  {
    id: "ignore-dms",
    title: "Treat unsolicited DMs as scams by default",
    detail:
      "Fake support accounts on X and Telegram monitor replies and DM newcomers with wallet-drainer links. Never click links from strangers.",
  },
  {
    id: "bookmark-urls",
    title: "Bookmark official URLs instead of trusting search ads",
    detail:
      "Lookalike domains often buy sponsored search ads. Verify the domain spelling every time before opening a DEX or launchpad.",
  },
  {
    id: "review-simulation",
    title: "Read the wallet transaction preview before clicking Approve",
    detail:
      "Modern Solana wallets like Phantom and Solflare simulate token outflows. Cancel immediately if a swap asks for unexpected permissions.",
  },
  {
    id: "fun-budget",
    title: "Only spend an entertainment amount you can afford to lose",
    detail:
      "Memecoins are volatile community experiments with zero guaranteed return. Never borrow funds or risk essential savings.",
  },
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    scenario:
      "You ask a question in a public thread and someone named 'AstroCat_Support_Team' immediately DMs you a link to 'sync your wallet' for a bonus.",
    options: [
      "Click the link and connect your main wallet quickly before it expires",
      "Ignore, block, and report the account — real admins never DM first",
      "Send them a screenshot of your recovery phrase so they can check it",
    ],
    correctIndex: 1,
    explanation:
      "Unsolicited 'wallet sync' or 'claim bonus' DMs are classic wallet drainers. Official community admins will never DM you first or ask you to validate a wallet.",
  },
  {
    id: "q2",
    scenario:
      "Two tokens named 'ASTROCAT' appear when you search on a Solana DEX. How should you identify the real $ASTRO?",
    options: [
      "Pick whichever token currently shows the highest green percentage",
      `Paste the verified full contract address (${CA_START}…${CA_END}) from the official portal`,
      "Choose the one with the newest creation timestamp",
    ],
    correctIndex: 1,
    explanation:
      "Anyone can launch a copycat ticker or logo on Solana in seconds. Only the exact contract address uniquely identifies a token on-chain.",
  },
  {
    id: "q3",
    scenario:
      "Does reading AstroCat Academy, checking the live chart, or creating a meme require connecting your Solana wallet?",
    options: [
      "No — educational pages, charts, and meme tools never require a wallet",
      "Yes — you must sign a message before viewing the glossary",
      "Yes — you must deposit 0.1 SOL first to unlock learning mode",
    ],
    correctIndex: 0,
    explanation:
      "Safe Web3 portals never force wallet connections or signatures just to browse information, view charts, or use creative tools.",
  },
  {
    id: "q4",
    scenario:
      "You are about to swap SOL for a memecoin and your wallet simulation shows your entire SOL balance plus unrelated NFTs leaving with nothing coming back.",
    options: [
      "Approve anyway — simulations are sometimes weird during high traffic",
      "Reject immediately, close the site, and double-check the URL",
      "Increase slippage to 50% and submit again",
    ],
    correctIndex: 1,
    explanation:
      "A simulation showing unexpected asset outflows is a major red flag for a malicious drainer contract. Always reject and verify the site URL.",
  },
  {
    id: "q5",
    scenario: "What does '0% buy & sell tax' mean when trading a Solana token on a DEX?",
    options: [
      "Trades are completely free with zero network fees or price movement",
      "The token contract takes no extra cut, though Solana network fees and slippage still apply",
      "The token price is locked and cannot drop",
    ],
    correctIndex: 1,
    explanation:
      "0% token tax means the token itself deducts nothing extra on transfers, but normal Solana priority fees, DEX swap fees, and slippage still apply.",
  },
];

const SLANG_GLOSSARY: SlangEntry[] = [
  {
    term: "CA (Contract Address)",
    category: "Basics",
    summary: "The unique on-chain ID string that identifies an exact token on Solana.",
    example: `Always copy the CA (${CA_START}…${CA_END}) instead of searching by ticker name alone.`,
  },
  {
    term: "Seed Phrase",
    category: "Security",
    summary: "The 12 or 24 secret words that act as the master key to your entire wallet.",
    example: "Write it offline on paper. Anyone with these words controls every asset inside.",
  },
  {
    term: "Slippage",
    category: "Trading",
    summary:
      "The maximum price movement percentage you accept between clicking swap and execution.",
    example: "Setting slippage too high exposes your trade to worse fill prices or sandwich bots.",
  },
  {
    term: "Liquidity Pool (LP)",
    category: "Trading",
    summary:
      "A shared pair of tokens (such as $ASTRO + SOL) locked in a smart contract so people can trade.",
    example: "Deeper liquidity means larger buys and sells move the price less dramatically.",
  },
  {
    term: "Mint Revoked",
    category: "Security",
    summary:
      "The creator permanently gave up the ability to print new tokens beyond the fixed supply.",
    example: "With mint authority revoked, total supply stays capped at 1,000,000,000.",
  },
  {
    term: "Fair Launch",
    category: "Basics",
    summary:
      "A token launch with no private VC round or discounted presale before public trading opens.",
    example: "Everyone buys from the same public bonding curve or liquidity pool from block one.",
  },
  {
    term: "Bonding Curve",
    category: "Solana",
    summary:
      "An automated pricing formula used on launchpads like pump.fun before graduating to an AMM DEX.",
    example: "As demand buys along the curve, price adjusts programmatically until graduation.",
  },
  {
    term: "Wallet Drainer",
    category: "Security",
    summary:
      "A malicious website that tricks you into signing a transaction transferring your funds to a scammer.",
    example: "Always inspect your wallet's transaction preview before signing anything.",
  },
  {
    term: "Priority Fee",
    category: "Solana",
    summary:
      "A tiny optional SOL tip paid to Solana validators so your transaction lands faster during congestion.",
    example: "Keep a small SOL buffer (like 0.02 SOL) in your wallet for network fees.",
  },
  {
    term: "DEX (Decentralized Exchange)",
    category: "Trading",
    summary:
      "A peer-to-pool trading venue that executes swaps directly from your self-custody wallet.",
    example: "You trade directly on-chain without depositing funds into a centralized exchange.",
  },
  {
    term: "Rug Pull",
    category: "Security",
    summary: "A scam where developers abruptly drain liquidity or dump hidden supply on buyers.",
    example:
      "Check LP status, holder distribution, and verified contract addresses before trading.",
  },
  {
    term: "DYOR",
    category: "Basics",
    summary:
      "Short for 'Do Your Own Research' — verify claims on-chain rather than trusting hype posts.",
    example: "Use Solscan and DEX Screener to inspect contract details yourself.",
  },
];

const SLANG_CATEGORIES: SlangCategory[] = ["All", "Basics", "Trading", "Security", "Solana"];

export function AstroCatAcademy() {
  const [activeTab, setActiveTab] = useState<AcademyTab>("checklist");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  // Quiz state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  // Glossary state
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<SlangCategory>("All");

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const currentAnswer = currentQuestion ? selectedAnswers[currentQuestion.id] : undefined;

  const score = useMemo(
    () =>
      QUIZ_QUESTIONS.reduce((total, q) => {
        return total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0),
    [selectedAnswers],
  );

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || currentAnswer !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleNextQuestion = () => {
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuestionIndex(0);
    setSelectedAnswers({});
    setQuizFinished(false);
  };

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SLANG_GLOSSARY.filter((entry) => {
      const matchesCategory = categoryFilter === "All" || entry.category === categoryFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, categoryFilter]);

  const checklistProgress = Math.round((checkedIds.length / CHECKLIST_ITEMS.length) * 100);

  return (
    <section id="academy" className="border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Top split banner: editorial introduction + custom observatory scene */}
        <div data-reveal="" className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 md:p-8">
            <div>
              <p className="text-sm font-medium text-gold">
                AstroCat Academy · Zero wallet required
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
                Stay sharp before you swap
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Inspired by the open safety ethos of cate.meme, AstroCat Academy gives newcomers
                plain-English tools to verify contracts, spot wallet drainers, and decode Solana
                terminology — without ever asking you to connect a wallet.
              </p>
            </div>

            <div className="mt-6 flex items-start gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p>
                Golden rule: learning is always free and read-only. If any page asks you to sign a
                transaction just to read a guide or claim a surprise reward, close it immediately.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border bg-space">
            <img
              src={academyScene}
              alt="AstroCat tabby astronaut studying a glowing golden star chart inside a dark spacecraft observatory"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full min-h-[240px] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-space/90 via-space/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xs font-medium text-gold">Cadet safety briefing</p>
              <p className="mt-1 font-display text-lg font-semibold text-space-foreground">
                Verify first. Click second. Protect your keys always.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive segmented tab switcher */}
        <div
          role="tablist"
          aria-label="AstroCat Academy modules"
          className="mt-10 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-background/80 p-1.5"
        >
          {[
            { id: "checklist" as const, label: "Safety Checklist", icon: ShieldCheck },
            { id: "quiz" as const, label: "Scam-Spotter Quiz", icon: AlertTriangle },
            { id: "slang" as const, label: "Crypto Slang", icon: BookOpen },
          ].map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className={`inline-flex h-11 flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-medium transition-colors sm:flex-none ${
                  active
                    ? "bg-gold text-gold-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Safety Checklist */}
        {activeTab === "checklist" && (
          <div
            role="tabpanel"
            className="panel-enter mt-6 rounded-xl border border-border bg-card p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Pre-Swap Wallet Hygiene Checklist
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Check off every habit you follow before trading any Solana memecoin.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-mono-tabular text-sm font-semibold text-gold">
                    {checkedIds.length} / {CHECKLIST_ITEMS.length} verified ({checklistProgress}%)
                  </p>
                  <div className="mt-1.5 h-1.5 w-36 overflow-hidden rounded-full bg-background">
                    <div
                      className="h-full bg-gold transition-transform duration-200"
                      style={{
                        transform: `scaleX(${checkedIds.length / CHECKLIST_ITEMS.length})`,
                        transformOrigin: "left",
                      }}
                    />
                  </div>
                </div>
                {checkedIds.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCheckedIds([])}
                    className="h-9 rounded-lg border-border bg-background px-3 text-xs hover:bg-accent"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                )}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {CHECKLIST_ITEMS.map((item, idx) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isChecked}
                    onClick={() => toggleChecklist(item.id)}
                    className={`flex items-start gap-4 rounded-xl border p-5 text-left transition-colors ${
                      isChecked
                        ? "border-gold/50 bg-gold/10"
                        : "border-border bg-background/60 hover:border-foreground/25"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors ${
                        isChecked
                          ? "border-gold bg-gold text-gold-foreground"
                          : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      {isChecked ? <Check className="h-4 w-4" /> : `0${idx + 1}`}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-base font-semibold text-foreground">
                        {item.title}
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                        {item.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Scam-Spotter Quiz */}
        {activeTab === "quiz" && (
          <div
            role="tabpanel"
            className="panel-enter mt-6 rounded-xl border border-border bg-card p-6 md:p-8"
          >
            {quizFinished ? (
              <div className="panel-enter mx-auto max-w-xl py-6 text-center">
                <p className="text-sm font-medium text-gold">Quiz complete</p>
                <h3 className="mt-2 font-display text-3xl font-bold text-foreground">
                  You scored{" "}
                  <span className="font-mono-tabular text-gold">
                    {score} / {QUIZ_QUESTIONS.length}
                  </span>
                </h3>
                <p className="mt-3 text-base text-muted-foreground">
                  {score === QUIZ_QUESTIONS.length
                    ? "Spotless radar. You caught every phishing trap and contract trick like a seasoned cadet."
                    : score >= 3
                      ? "Solid instincts. Review any missed scenarios so scammers never catch you off guard."
                      : "Great time to practice before putting real SOL on-chain. Retake the quiz until every red flag feels automatic."}
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <Button
                    onClick={resetQuiz}
                    className="btn-shimmer h-11 rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Retake quiz
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab("slang")}
                    className="h-11 rounded-lg border-border bg-background px-5 text-sm hover:bg-accent"
                  >
                    Browse crypto slang
                  </Button>
                </div>
              </div>
            ) : (
              currentQuestion && (
                <div className="mx-auto max-w-3xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="font-mono-tabular font-semibold text-gold">
                      Scenario {questionIndex + 1} of {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="font-mono-tabular">Current score: {score}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-foreground md:text-2xl">
                    {currentQuestion.scenario}
                  </h3>

                  <div className="mt-6 space-y-3">
                    {currentQuestion.options.map((option, optIdx) => {
                      const isAnswered = currentAnswer !== undefined;
                      const isChosen = currentAnswer === optIdx;
                      const isCorrect = optIdx === currentQuestion.correctIndex;

                      let stateClass =
                        "border-border bg-background/60 text-foreground hover:border-gold/50 hover:bg-accent/50";
                      if (isAnswered && isCorrect) {
                        stateClass = "border-pump/60 bg-pump/10 text-foreground";
                      } else if (isAnswered && isChosen && !isCorrect) {
                        stateClass = "border-destructive/60 bg-destructive/10 text-foreground";
                      } else if (isAnswered) {
                        stateClass = "border-border bg-background/30 text-muted-foreground";
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(optIdx)}
                          className={`flex w-full items-start justify-between gap-4 rounded-xl border px-5 py-4 text-left text-sm font-medium transition-colors md:text-base ${stateClass}`}
                        >
                          <span>{option}</span>
                          {isAnswered && isCorrect && (
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-pump">
                              <CheckCircle2 className="h-4 w-4" /> Safe choice
                            </span>
                          )}
                          {isAnswered && isChosen && !isCorrect && (
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-destructive">
                              <XCircle className="h-4 w-4" /> Risky
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {currentAnswer !== undefined && (
                    <div className="panel-enter mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-background/80 p-5 sm:flex-row sm:items-center">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        <strong className="font-semibold text-foreground">Why: </strong>
                        {currentQuestion.explanation}
                      </p>
                      <Button
                        onClick={handleNextQuestion}
                        className="btn-shimmer h-10 shrink-0 whitespace-nowrap rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
                      >
                        {questionIndex < QUIZ_QUESTIONS.length - 1
                          ? "Next scenario"
                          : "See final score"}
                      </Button>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        )}

        {/* Tab 3: Crypto Slang Dictionary */}
        {activeTab === "slang" && (
          <div
            role="tabpanel"
            className="panel-enter mt-6 rounded-xl border border-border bg-card p-6 md:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-center">
              <div className="relative flex-1 md:max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search CA, slippage, seed phrase, bonding curve…"
                  aria-label="Search crypto slang terms"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {SLANG_CATEGORIES.map((category) => {
                  const active = categoryFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setCategoryFilter(category)}
                      className={`h-9 shrink-0 whitespace-nowrap rounded-lg px-3.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-gold text-gold-foreground"
                          : "border border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredGlossary.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-xl font-semibold text-foreground">
                  No matching terms found
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try another keyword or reset the category filter.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setCategoryFilter("All");
                  }}
                  className="mt-4 h-10 rounded-lg border-border bg-background px-4 text-sm hover:bg-accent"
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGlossary.map((entry) => (
                  <InteractiveCard
                    key={entry.term}
                    as="article"
                    maxTilt={2.5}
                    className="flex flex-col rounded-xl border border-border bg-background/60 p-5"
                  >
                    <p className="text-xs font-medium text-gold">{entry.category}</p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-foreground">
                      {entry.term}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {entry.summary}
                    </p>
                    <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">In practice: </span>
                      {entry.example}
                    </p>
                  </InteractiveCard>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
