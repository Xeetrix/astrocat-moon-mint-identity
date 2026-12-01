import type { CSSProperties } from "react";

const FLOATING_ITEMS = [
  { kind: "star", left: "6%", top: "14%", size: 22, dur: "4.6s", delay: "0s", color: "#F2B92E" },
  { kind: "paw", left: "90%", top: "16%", size: 32, dur: "8.2s", delay: "-1.5s", color: "#F2B92E" },
  { kind: "star", left: "14%", top: "40%", size: 18, dur: "5.2s", delay: "-2s", color: "#FF5A2A" },
  { kind: "coin", left: "86%", top: "48%", size: 30, dur: "10s", delay: "-0.8s", color: "#F2B92E" },
  { kind: "paw", left: "7%", top: "68%", size: 28, dur: "9s", delay: "-2.4s", color: "#FF5A2A" },
  {
    kind: "star",
    left: "92%",
    top: "76%",
    size: 22,
    dur: "4.2s",
    delay: "-1.2s",
    color: "#F4EDE0",
  },
  { kind: "coin", left: "11%", top: "88%", size: 26, dur: "11s", delay: "-3.1s", color: "#F2B92E" },
  {
    kind: "star",
    left: "48%",
    top: "24%",
    size: 14,
    dur: "3.8s",
    delay: "-0.7s",
    color: "#F2B92E",
  },
] as const;

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle gold & ember cosmic atmosphere halos */}
      <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-gold/8 blur-[120px]" />
      <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-ember/8 blur-[130px]" />
      <div className="absolute bottom-12 left-1/3 h-80 w-80 rounded-full bg-gold/6 blur-[130px]" />

      {/* GPU-animated drifting paws, gold coins, and stars */}
      {FLOATING_ITEMS.map((item, index) => {
        const style = {
          left: item.left,
          top: item.top,
          "--dur": item.dur,
          "--delay": item.delay,
          "--dx": index % 2 === 0 ? "14px" : "-14px",
          "--dy": index % 3 === 0 ? "-22px" : "18px",
          "--rot-a": index % 2 === 0 ? "-10deg" : "8deg",
          "--rot-b": index % 2 === 0 ? "12deg" : "-12deg",
        } as CSSProperties;

        if (item.kind === "paw") {
          return (
            <div key={index} style={style} className="ambient-float absolute opacity-20">
              <svg width={item.size} height={item.size} viewBox="0 0 40 40" fill="none">
                <ellipse cx="20" cy="25" rx="9" ry="7.5" fill={item.color} />
                <circle cx="10" cy="15" r="4" fill={item.color} />
                <circle cx="17" cy="10" r="4" fill={item.color} />
                <circle cx="24" cy="10" r="4" fill={item.color} />
                <circle cx="31" cy="15" r="4" fill={item.color} />
              </svg>
            </div>
          );
        }

        if (item.kind === "coin") {
          return (
            <div key={index} style={style} className="ambient-float absolute opacity-22">
              <div className="ambient-spin" style={{ "--dur": "18s" } as CSSProperties}>
                <svg width={item.size} height={item.size} viewBox="0 0 48 48" fill="none">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill={item.color}
                    stroke="#07060a"
                    strokeWidth="3"
                  />
                  <circle cx="24" cy="24" r="14" stroke="#07060a" strokeWidth="2" />
                  <text
                    x="24"
                    y="29"
                    textAnchor="middle"
                    fill="#07060a"
                    fontSize="16"
                    fontWeight="800"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    $
                  </text>
                </svg>
              </div>
            </div>
          );
        }

        return (
          <div key={index} style={style} className="ambient-twinkle absolute opacity-40">
            <svg width={item.size} height={item.size} viewBox="0 0 28 28" fill="none">
              <path
                d="M14 1L17.2 10.8L27 14L17.2 17.2L14 27L10.8 17.2L1 14L10.8 10.8L14 1Z"
                fill={item.color}
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
