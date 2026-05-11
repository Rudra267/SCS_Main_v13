import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { BookOpen, GraduationCap, Microscope, Star, ShieldCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics — Sri Chaitanya Schools" },
      { name: "description", content: "CBSE, ICSE, IIT/NEET foundation, Olympiads and the Techno Curriculum — designed for every learner." },
      { property: "og:title", content: "Academics at Sri Chaitanya" },
      { property: "og:description", content: "Programs and pedagogy that build scholars and leaders." },
    ],
  }),
  component: Academics,
});

const PROGRAMS = [
  { i: BookOpen, t: "CBSE", g: "Pre-K – 12", d: "A globally recognised curriculum balancing academics, life skills, arts and athletics." },
  { i: BookOpen, t: "ICSE", g: "Pre-K – 12", d: "Rigorous, English-medium pedagogy with deep emphasis on language and analytical thinking." },
  { i: Microscope, t: "IIT Foundation", g: "Grade 6 – 12", d: "JEE Main + Advanced track with India's most experienced faculty and adaptive practice." },
  { i: GraduationCap, t: "NEET Foundation", g: "Grade 6 – 12", d: "Concept clarity, NCERT mastery and exam strategy for medical aspirants." },
  { i: Star, t: "Olympiad Track", g: "Grade 4 – 12", d: "Mentorship for IMO, IPhO, IChO, INO and informatics olympiads." },
  { i: ShieldCheck, t: "UPSC Foundation", g: "Grade 9 – 12", d: "Early grounding in current affairs, essay writing and analytical reasoning." },
];

function Academics() {
  return (
    <PageShell
      eyebrow="Academics"
      title={<>Pathways for every <em className="text-clay not-italic">ambition</em>.</>}
      intro="Whether your child dreams of IIT, AIIMS, art school or athletics — there is a program shaped to take them there."
    >
      <section className="mx-auto max-w-7xl px-5 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROGRAMS.map((p, i) => (
          <article key={p.t} className="rounded-3xl border border-border bg-card p-7 hover:border-clay/40 transition group relative">
            <div className="h-12 w-12 rounded-2xl bg-clay/10 text-clay flex items-center justify-center">
              <p.i className="h-5 w-5" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-5">{p.g}</p>
            <h3 className="font-display text-2xl mt-1">{p.t}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.d}</p>
            <span className="absolute top-5 right-5 font-display text-muted-foreground/40">0{i+1}</span>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-24">
        <div className="rounded-[2rem] gradient-warm text-primary-foreground p-10 lg:p-14">
          <Sparkles className="h-7 w-7 text-cream" />
          <h2 className="font-display text-3xl lg:text-5xl mt-4 max-w-3xl text-balance">
            The Techno Curriculum — hands-on learning, future-ready scholars.
          </h2>
          <p className="text-cream/85 mt-5 max-w-2xl">
            India's first integrated K–12 curriculum that fuses competitive exam preparation, digital
            literacy and creative thinking into the daily classroom.
          </p>
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {[
              { k: "12,000+", l: "Top JEE/NEET ranks" },
              { k: "1:18", l: "Teacher–student ratio" },
              { k: "100%", l: "Curriculum aligned" },
            ].map((s) => (
              <div key={s.l} className="border-l border-cream/20 pl-5">
                <p className="font-display text-3xl">{s.k}</p>
                <p className="text-xs uppercase tracking-wider text-cream/70 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
