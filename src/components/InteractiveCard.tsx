import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "li" | "article";
  reveal?: boolean;
  maxTilt?: number;
}

/**
 * Desktop-only 60fps radial gold spotlight + micro 3D tilt wrapper.
 * Mutates CSS variables directly inside requestAnimationFrame (zero React re-renders per pixel)
 * and automatically bypasses touch devices and prefers-reduced-motion.
 */
export function InteractiveCard({
  children,
  className = "",
  style,
  as = "div",
  reveal = false,
  maxTilt = 3.5,
}: InteractiveCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number>(0);
  const lastCoords = useRef<{ x: number; y: number } | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    lastCoords.current = { x: e.clientX, y: e.clientY };
    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = ref.current;
      const coords = lastCoords.current;
      if (!el || !coords) return;

      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = (coords.x - rect.left) / rect.width;
      const py = (coords.y - rect.top) / rect.height;
      const rx = (0.5 - py) * (maxTilt * 2);
      const ry = (px - 0.5) * (maxTilt * 2);

      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--spot-opacity", "1");
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--spot-opacity", "0");
  };

  const commonProps = {
    ref: (node: HTMLElement | null) => {
      ref.current = node;
    },
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    className: `cosmic-card ${className}`,
    style,
    ...(reveal ? { "data-reveal": "" } : {}),
  };

  if (as === "li") {
    return <li {...commonProps}>{children}</li>;
  }
  if (as === "article") {
    return <article {...commonProps}>{children}</article>;
  }
  return <div {...commonProps}>{children}</div>;
}
