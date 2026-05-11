import { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export function PageShell({
  eyebrow, title, intro, children,
}: { eyebrow: string; title: ReactNode; intro?: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="mx-auto max-w-7xl px-5 lg:px-8 pt-16 lg:pt-24 pb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-clay font-semibold">{eyebrow}</p>
        <h1 className="font-display text-5xl lg:text-7xl mt-3 max-w-4xl text-balance">{title}</h1>
        {intro && <p className="text-lg text-muted-foreground mt-6 max-w-2xl">{intro}</p>}
      </section>
      {children}
      <Footer />
    </div>
  );
}
