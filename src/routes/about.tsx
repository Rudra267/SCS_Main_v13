import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import campus from "@/assets/campus.jpg";
import lab from "@/assets/lab.jpg";
import { Award, Heart, Compass, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sri Chaitanya Schools" },
      { name: "description", content: "38 years of mentorship-first education shaping India's brightest minds." },
      { property: "og:title", content: "About Sri Chaitanya Schools" },
      { property: "og:description", content: "Our story, mission and the people behind India's largest school network." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell
      eyebrow="Our Story"
      title={<>A legacy <em className="text-clay not-italic">written</em> by scholars.</>}
      intro="From a single classroom in 1986 to India's largest school network — Sri Chaitanya has been shaped by one belief: every child deserves a mentor."
    >
      <section className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <img src={campus} alt="Sri Chaitanya campus" loading="lazy" className="rounded-3xl w-full h-[480px] object-cover" />
        <div className="space-y-5">
          <h2 className="font-display text-3xl lg:text-4xl">Built on care. Powered by mentorship.</h2>
          <p className="text-muted-foreground leading-relaxed">
            What began with founders Dr. B.S. Rao and Smt. Jhansi Rao in Vijayawada has grown into
            a movement: 700+ campuses, 8 lakh+ students, and an unbroken record of academic excellence.
            Yet what defines us isn't scale — it's the personal mentorship every student receives.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We blend a globally benchmarked curriculum with India's most awarded faculty, contemporary
            pedagogy, and equal focus on intellectual, physical and personality development.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-24 grid md:grid-cols-3 gap-5">
        {[
          { i: Heart, t: "Our Mission", d: "Holistic development of every child through extensive curriculum and dynamic teaching." },
          { i: Compass, t: "Our Vision", d: "To empower every learner to lead with knowledge, character and confidence." },
          { i: Sparkles, t: "Our Values", d: "Integrity. Excellence. Care. Curiosity. Service." },
        ].map((b) => (
          <div key={b.t} className="rounded-3xl border border-border bg-card p-7">
            <b.i className="h-6 w-6 text-clay" />
            <h3 className="font-display text-2xl mt-5">{b.t}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{b.d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-24 grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5 order-2 lg:order-1">
          <p className="text-xs uppercase tracking-[0.18em] text-clay font-semibold">Recognition</p>
          <h2 className="font-display text-3xl lg:text-4xl">Records that inspire generations.</h2>
          <ul className="space-y-4">
            {[
              "World Record at NASA — student-led space education achievement",
              "12,000+ IIT-JEE & NEET ranks across the past decade",
              "Recognised by Education World as India's #1 K-12 chain (multi-year)",
              "Pioneer of the Techno Curriculum across India",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-sm">
                <Award className="h-5 w-5 text-clay shrink-0 mt-0.5" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <img src={lab} alt="Faculty mentoring students" loading="lazy" className="rounded-3xl w-full h-[480px] object-cover order-1 lg:order-2" />
      </section>
    </PageShell>
  );
}
