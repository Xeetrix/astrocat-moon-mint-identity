export const CA = "H7M7UhFmngbV9Kb4XL2vtJpkhMHeNUqYqcUN1eR8moon";
export const CA_START = CA.slice(0, 4);
export const CA_END = CA.slice(-4);
export const X_URL = "https://x.com/AstroCatCoinSol";
export const PUMP_URL = `https://pump.fun/coin/${CA}`;
export const DEXSCREENER_URL = `https://dexscreener.com/solana/${CA}`;
export const SOLSCAN_URL = `https://solscan.io/token/${CA}`;
export const PHANTOM_URL = "https://phantom.app/";
export const SOLFLARE_URL = "https://solflare.com/";
export const SITE_URL = "https://astrocat-moon-mint-identity.lovable.app";

export const PRIMARY_NAV = [
  { id: "lives", label: "Nine Lives" },
  { id: "laws", label: "The Laws" },
  { id: "ritual", label: "The Ritual" },
  { id: "academy", label: "Academy" },
  { id: "roadmap", label: "Roadmap" },
  { id: "faq", label: "FAQ" },
] as const;

export const SITE_SECTIONS = [
  { id: "lives", label: "Nine Lives (The Lore)" },
  { id: "laws", label: "The Laws & Tokenomics" },
  { id: "ritual", label: "The Ritual (How To Buy)" },
  { id: "academy", label: "AstroCat Academy" },
  { id: "roadmap", label: "Roadmap" },
  { id: "faq", label: "FAQ" },
] as const;
