import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

interface TrailItem {
  id: number;
  x: number;
  y: number;
  kind: "paw" | "sparkle";
  color: string;
  rotation: number;
}

interface BurstStar {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
}

const TRAIL_COLORS = ["#F2B92E", "#FF5A2A", "#F4EDE0"] as const;

export function CatPawCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [trails, setTrails] = useState<TrailItem[]>([]);
  const [bursts, setBursts] = useState<BurstStar[]>([]);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);

  // Bouncy spring physics for cat-paw follow
  const smoothX = useSpring(rawX, { stiffness: 360, damping: 24, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 360, damping: 24, mass: 0.6 });

  const lastTrailPos = useRef({ x: 0, y: 0, time: 0 });
  const nextId = useRef(1);
  const clickTimer = useRef<number | null>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const active = pointerQuery.matches && !motionQuery.matches;
      setEnabled(active);
      document.body.classList.toggle("paw-cursor-active", active);
    };

    updateEnabled();
    pointerQuery.addEventListener("change", updateEnabled);
    motionQuery.addEventListener("change", updateEnabled);

    return () => {
      pointerQuery.removeEventListener("change", updateEnabled);
      motionQuery.removeEventListener("change", updateEnabled);
      document.body.classList.remove("paw-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, summary, [data-paw-interactive="true"]';

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as Element | null;
      setIsHovering(Boolean(target?.closest(interactiveSelector)));

      const now = performance.now();
      const dist = Math.hypot(
        e.clientX - lastTrailPos.current.x,
        e.clientY - lastTrailPos.current.y,
      );

      if (dist > 34 && now - lastTrailPos.current.time > 48) {
        lastTrailPos.current = { x: e.clientX, y: e.clientY, time: now };
        const id = nextId.current++;
        const item: TrailItem = {
          id,
          x: e.clientX,
          y: e.clientY,
          kind: id % 3 === 0 ? "paw" : "sparkle",
          color: TRAIL_COLORS[id % TRAIL_COLORS.length] ?? "#F2B92E",
          rotation: Math.round((Math.random() - 0.5) * 44),
        };
        setTrails((prev) => [...prev.slice(-11), item]);
        window.setTimeout(() => {
          setTrails((prev) => prev.filter((t) => t.id !== id));
        }, 620);
      }
    };

    const onDown = (e: MouseEvent) => {
      setIsClicking(true);
      if (clickTimer.current) window.clearTimeout(clickTimer.current);
      clickTimer.current = window.setTimeout(() => setIsClicking(false), 180);

      const count = 7;
      const newStars: BurstStar[] = Array.from({ length: count }, (_, idx) => {
        const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.4;
        const radius = 32 + Math.random() * 28;
        return {
          id: nextId.current++,
          x: e.clientX,
          y: e.clientY,
          dx: Math.cos(angle) * radius,
          dy: Math.sin(angle) * radius,
          color: TRAIL_COLORS[idx % TRAIL_COLORS.length] ?? "#F2B92E",
          size: 11 + Math.round(Math.random() * 6),
        };
      });

      setBursts((prev) => [...prev.slice(-14), ...newStars]);
      const ids = new Set(newStars.map((s) => s.id));
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => !ids.has(b.id)));
      }, 540);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseleave", onLeave);
      if (clickTimer.current) window.clearTimeout(clickTimer.current);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Fading sparkle + mini paw trail */}
      <AnimatePresence>
        {trails.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0.85, scale: 0.9, rotate: item.rotation }}
            animate={{ opacity: 0, scale: 0.2, y: -10 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.58, ease: "easeOut" }}
            style={{ left: item.x, top: item.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            {item.kind === "paw" ? (
              <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                <ellipse cx="16" cy="20" rx="7" ry="6" fill={item.color} />
                <circle cx="9" cy="12" r="3" fill={item.color} />
                <circle cx="14" cy="9" r="3" fill={item.color} />
                <circle cx="19" cy="9" r="3" fill={item.color} />
                <circle cx="24" cy="12" r="3" fill={item.color} />
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
                  fill={item.color}
                />
              </svg>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Click star burst */}
      <AnimatePresence>
        {bursts.map((star) => (
          <motion.div
            key={star.id}
            initial={{ opacity: 1, scale: 0.5, x: 0, y: 0, rotate: 0 }}
            animate={{ opacity: 0, scale: 1.25, x: star.dx, y: star.dy, rotate: 140 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: "easeOut" }}
            style={{ left: star.x, top: star.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9L12 1Z"
                fill={star.color}
                stroke="#07060a"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Spring-Physics Gold & Ember Cat Paw Cursor */}
      <motion.div
        style={{ x: smoothX, y: smoothY, opacity: visible ? 1 : 0 }}
        className="fixed left-0 top-0 -translate-x-1/3 -translate-y-1/3"
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.78 : isHovering ? 1.24 : 1,
            scaleX: isClicking ? 1.22 : isHovering ? 1.12 : 1,
            scaleY: isClicking ? 0.72 : isHovering ? 0.92 : 1,
            rotate: isClicking ? -18 : isHovering ? -8 : 0,
          }}
          transition={{ type: "spring", stiffness: 520, damping: 20 }}
          className="relative"
        >
          {/* "CLICK!" Gold Pill Bubble on Hover */}
          <AnimatePresence>
            {isHovering && (
              <motion.span
                initial={{ opacity: 0, scale: 0.4, y: 8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, y: -6, rotate: 5 }}
                exit={{ opacity: 0, scale: 0.4, y: 4 }}
                transition={{ type: "spring", stiffness: 520, damping: 18 }}
                className="absolute -right-12 -top-6 whitespace-nowrap rounded-full border border-obsidian bg-gold px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wider text-obsidian shadow-[0_6px_16px_rgba(242,185,46,0.45)]"
              >
                CLICK!
              </motion.span>
            )}
          </AnimatePresence>

          {/* Gold & Ember Cat Paw SVG */}
          <svg
            width="42"
            height="42"
            viewBox="0 0 64 64"
            fill="none"
            className="drop-shadow-[0_4px_12px_rgba(242,185,46,0.42)]"
          >
            {/* Outer warm gold paw silhouette */}
            <path
              d="M32 58C45 58 54 49 54 37C54 27 48 16 32 16C16 16 10 27 10 37C10 49 19 58 32 58Z"
              fill="#F2B92E"
              stroke="#07060a"
              strokeWidth="4"
            />
            {/* Top 4 toes */}
            <circle cx="15" cy="24" r="8" fill="#F2B92E" stroke="#07060a" strokeWidth="3.5" />
            <circle cx="26" cy="14" r="8.5" fill="#F2B92E" stroke="#07060a" strokeWidth="3.5" />
            <circle cx="38" cy="14" r="8.5" fill="#F2B92E" stroke="#07060a" strokeWidth="3.5" />
            <circle cx="49" cy="24" r="8" fill="#F2B92E" stroke="#07060a" strokeWidth="3.5" />

            {/* Ember toe beans */}
            <ellipse cx="15.5" cy="24" rx="4" ry="4.6" fill="#FF5A2A" />
            <ellipse cx="26" cy="14.5" rx="4.2" ry="5" fill="#FF5A2A" />
            <ellipse cx="38" cy="14.5" rx="4.2" ry="5" fill="#FF5A2A" />
            <ellipse cx="48.5" cy="24" rx="4" ry="4.6" fill="#FF5A2A" />

            {/* Center heart palm pad */}
            <path
              d="M32 31C26 31 20.5 36.5 21 43C21.4 48.2 26.2 50 32 49C37.8 50 42.6 48.2 43 43C43.5 36.5 38 31 32 31Z"
              fill="#FF5A2A"
              stroke="#07060a"
              strokeWidth="2.4"
            />
            {/* Subtle highlight */}
            <ellipse cx="27" cy="37" rx="2.8" ry="1.8" fill="#F4EDE0" opacity="0.65" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
