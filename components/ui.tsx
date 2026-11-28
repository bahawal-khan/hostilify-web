"use client";

import Link from "next/link";
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Star } from "lucide-react";
import { BRAND } from "@/lib/brand";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* ---------------- Logo ---------------- */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="48" y2="48">
          <stop stopColor="#0f9f77" />
          <stop offset="1" stopColor="#075e46" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#lg1)" />
      <path d="M12 23.5 24 13l12 10.5V35a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V23.5Z" fill="#fff" fillOpacity=".95" />
      <path d="m18.5 27.5 4 4 7.5-8.5" stroke="#0b7a5c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="12" r="4.2" fill="#f5a524" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cx("flex items-center gap-2.5", className)} aria-label={`${BRAND.name} home`}>
      <LogoMark />
      <span className="font-display text-[1.35rem] font-extrabold tracking-tight">
        Host<span className="text-brand">ilify</span>
      </span>
    </Link>
  );
}

/* ---------------- Buttons ---------------- */
type Variant = "primary" | "accent" | "outline" | "ghost" | "soft";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-on-brand shadow-[0_8px_24px_-8px_var(--brand)] hover:brightness-110",
  accent: "bg-accent text-[#2b1a00] shadow-[0_8px_24px_-8px_var(--accent)] hover:brightness-105",
  outline: "border border-line bg-surface text-ink hover:border-brand hover:text-brand",
  ghost: "text-ink hover:bg-surface-2",
  soft: "bg-brand-50 text-brand hover:bg-brand-100",
};
const sizes = { sm: "h-9 px-3.5 text-sm", md: "h-11 px-5 text-[0.95rem]", lg: "h-13 px-7 text-base" };

interface BtnProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  variant?: Variant;
  size?: keyof typeof sizes;
  href?: string;
  className?: string;
  children: ReactNode;
}

export function Btn({ variant = "primary", size = "md", href, className, children, ...rest }: BtnProps) {
  const cls = cx(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

/* ---------------- Reveal on scroll ---------------- */
export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Typewriter ---------------- */
export function Typewriter({
  phrases,
  speed = 65,
  deleteSpeed = 32,
  pause = 1700,
  className,
}: {
  phrases: string[];
  speed?: number;
  deleteSpeed?: number;
  pause?: number;
  className?: string;
}) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[idx % phrases.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === full) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === "") {
      t = setTimeout(() => {
        setDeleting(false);
        setIdx((i) => i + 1);
      }, 250);
    } else {
      t = setTimeout(() => setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)), deleting ? deleteSpeed : speed);
    }
    return () => clearTimeout(t);
  }, [text, deleting, idx, phrases, speed, deleteSpeed, pause]);

  return (
    <span className={cx("caret", className)}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden>{text}</span>
    </span>
  );
}

/** Types a string once when it scrolls into view. */
export function TypeOnView({ text, speed = 22, className, start = true }: { text: string; speed?: number; className?: string; start?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !start) return;
    if (n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(t);
  }, [inView, start, n, text, speed]);
  return (
    <span ref={ref} className={cx("relative block", className)}>
      <span className="sr-only">{text}</span>
      {/* invisible copy reserves the final size so the text never jumps and the element is always observable */}
      <span aria-hidden className="invisible block">{text}</span>
      <span aria-hidden className={cx("absolute inset-0 block", n < text.length && inView ? "caret" : "")}>
        {text.slice(0, n)}
      </span>
    </span>
  );
}

/* ---------------- Count up ---------------- */
export function CountUp({ to, prefix = "", suffix = "", duration = 1.8, decimals = 0 }: { to: number; prefix?: string; suffix?: string; duration?: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: "easeOut", onUpdate: (x) => setV(x) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {v.toLocaleString("en-PK", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ---------------- Tilt card ---------------- */
export function TiltCard({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 20 });
  const sy = useSpring(my, { stiffness: 220, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const glowX = useTransform(sx, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(sy, [-0.5, 0.5], ["20%", "80%"]);

  return (
    <motion.div
      ref={ref}
      className={cx("relative [transform-style:preserve-3d]", className)}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [div:hover>&]:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--gx) var(--gy), rgba(255,255,255,0.16), transparent 60%)", ["--gx" as string]: glowX, ["--gy" as string]: glowY }}
      />
    </motion.div>
  );
}

/* ---------------- Small bits ---------------- */
export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(value) ? "fill-accent text-accent" : "text-line"} />
      ))}
    </span>
  );
}

export function SectionHead({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: ReactNode; sub?: ReactNode; center?: boolean }) {
  return (
    <div className={cx("mb-12 max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl font-extrabold leading-[1.1] sm:text-4xl md:text-[2.85rem]">{title}</h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
    </div>
  );
}

export function Pill({ children, tone = "brand", className }: { children: ReactNode; tone?: "brand" | "accent" | "neutral" | "danger"; className?: string }) {
  const tones = {
    brand: "bg-brand-50 text-brand",
    accent: "bg-accent-50 text-accent-ink",
    neutral: "bg-surface-2 text-muted",
    danger: "bg-danger/10 text-danger",
  };
  return <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold", tones[tone], className)}>{children}</span>;
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: ReactNode; sub?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-32 pb-14 sm:pt-36">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -top-24 right-0 -z-10 h-80 w-80 rounded-full bg-brand/15 blur-3xl animate-drift" />
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {eyebrow}
          </div>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-5xl">{title}</h1>
          {sub && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{sub}</p>}
          {children}
        </motion.div>
      </Container>
    </section>
  );
}
