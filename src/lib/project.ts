export const CA = "Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump";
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
  { id: "story", label: "Story" },
  { id: "chart", label: "Chart" },
  { id: "academy", label: "Academy" },
  { id: "memes", label: "Studio" },
  { id: "faq", label: "FAQ" },
] as const;

export const SITE_SECTIONS = [
  { id: "stats", label: "Live market" },
  { id: "story", label: "Origin & tokenomics" },
  { id: "how-to-buy", label: "How to buy" },
  { id: "chart", label: "Live chart" },
  { id: "academy", label: "AstroCat Academy" },
  { id: "memes", label: "Meme maker" },
  { id: "wall", label: "Meme wall" },
  { id: "captions", label: "Caption studio" },
  { id: "roadmap", label: "Roadmap" },
  { id: "faq", label: "FAQ" },
] as const;
