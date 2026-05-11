import { Link } from "@tanstack/react-router";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-warm text-primary-foreground font-display text-xl shadow-md">
        SC
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-secondary ring-2 ring-background" />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg ${light ? "text-cream" : "text-foreground"}`}>
          Sri Chaitanya
        </span>
        <span className={`block text-[11px] uppercase tracking-[0.18em] ${light ? "text-cream/70" : "text-muted-foreground"}`}>
          Schools · Est. 1986
        </span>
      </span>
    </Link>
  );
}
