import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { MapPin, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/campuses")({
  head: () => ({
    meta: [
      { title: "Campuses — Sri Chaitanya Schools" },
      { name: "description", content: "700+ campuses across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, Maharashtra and Delhi NCR." },
      { property: "og:title", content: "Find a Sri Chaitanya campus near you" },
      { property: "og:description", content: "Explore campuses across India's leading cities." },
    ],
  }),
  component: Campuses,
});

const REGIONS = [
  { state: "Telangana", cities: ["Hyderabad","Warangal","Karimnagar","Khammam","Nizamabad"] },
  { state: "Andhra Pradesh", cities: ["Vijayawada","Visakhapatnam","Guntur","Tirupati","Nellore","Kurnool"] },
  { state: "Karnataka", cities: ["Bengaluru","Mysuru","Hubballi","Mangaluru"] },
  { state: "Tamil Nadu", cities: ["Chennai","Coimbatore","Madurai","Tiruchirappalli"] },
  { state: "Maharashtra", cities: ["Mumbai","Pune","Nagpur","Nashik"] },
  { state: "Delhi NCR", cities: ["New Delhi","Noida","Gurugram","Faridabad"] },
];

function Campuses() {
  return (
    <PageShell
      eyebrow="Campuses"
      title={<>Where India <em className="text-clay not-italic">learns</em>.</>}
      intro="700+ thoughtfully-designed campuses across 8 states and 250+ cities — each one a place where students belong."
    >
      <section className="mx-auto max-w-7xl px-5 lg:px-8 space-y-12">
        {REGIONS.map((r) => (
          <div key={r.state} className="grid md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-[0.18em] text-clay font-semibold">State</p>
              <h2 className="font-display text-3xl mt-1">{r.state}</h2>
            </div>
            <div className="md:col-span-9 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {r.cities.map((c) => (
                <a key={c} href="#" className="group rounded-2xl border border-border bg-card p-5 hover:bg-muted transition">
                  <div className="flex items-start justify-between">
                    <MapPin className="h-5 w-5 text-clay" />
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-clay transition" />
                  </div>
                  <p className="font-display text-xl mt-4">{c}</p>
                  <p className="text-xs text-muted-foreground mt-1">Multiple campuses available</p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
