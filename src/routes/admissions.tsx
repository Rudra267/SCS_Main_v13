import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions 2026–27 — Sri Chaitanya Schools" },
      { name: "description", content: "Begin your child's journey at India's most trusted school network. Apply for the 2026–27 academic year." },
      { property: "og:title", content: "Admissions Open · 2026–27" },
      { property: "og:description", content: "A simple, transparent admission process across all our campuses." },
    ],
  }),
  component: Admissions,
});

const STEPS = [
  { n: "01", t: "Enquire", d: "Share basic details and the campus you'd like to explore." },
  { n: "02", t: "Campus Visit", d: "Meet our counsellors, see the facilities and meet the faculty." },
  { n: "03", t: "Application", d: "Complete the form, upload documents and pay the registration fee." },
  { n: "04", t: "Welcome", d: "Receive your offer letter and join the Sri Chaitanya family." },
];

function Admissions() {
  return (
    <PageShell
      eyebrow="Admissions · 2026–27"
      title={<>A bright future <em className="text-clay not-italic">starts</em> here.</>}
      intro="A simple four-step process to bring your child into India's most awarded school network."
    >
      <section className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div className="grid sm:grid-cols-2 gap-5">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-3xl border border-border bg-card p-7">
                <p className="font-display text-3xl text-clay">{s.n}</p>
                <h3 className="font-display text-xl mt-3">{s.t}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-border bg-cream/40 p-7">
            <h3 className="font-display text-2xl">What you'll need</h3>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
              {["Birth certificate","Previous school marksheet","Transfer certificate","Aadhaar / ID proof","Passport-size photographs","Address proof"].map((t) => (
                <li key={t} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-sage mt-0.5" /> {t}</li>
              ))}
            </ul>
          </div>
        </div>

        <form className="lg:col-span-5 rounded-3xl border border-border bg-card p-7 lg:p-8 h-fit space-y-4 ring-clay" onSubmit={(e) => e.preventDefault()}>
          <h3 className="font-display text-2xl">Begin your application</h3>
          <p className="text-sm text-muted-foreground">Our team will reach out within 24 hours.</p>
          {[
            { l: "Parent / Guardian Name", t: "text" },
            { l: "Student Name", t: "text" },
            { l: "Email", t: "email" },
            { l: "Phone", t: "tel" },
          ].map((f) => (
            <label key={f.l} className="block">
              <span className="block text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1.5">{f.l}</span>
              <input type={f.t} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-clay" />
            </label>
          ))}
          <label className="block">
            <span className="block text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1.5">Grade applying for</span>
            <select className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-clay">
              {["Pre-KG","KG","Grade 1–5","Grade 6–8","Grade 9–10","Grade 11–12"].map(g => <option key={g}>{g}</option>)}
            </select>
          </label>
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Submit Enquiry <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>
    </PageShell>
  );
}
