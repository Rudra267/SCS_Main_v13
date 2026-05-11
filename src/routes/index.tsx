import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, Sparkles, GraduationCap,
  Users, Building2, MapPin, Quote, Calendar, Star, ShieldCheck, Microscope,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import hero from "@/assets/hero-students.jpg";
import campus from "@/assets/campus.jpg";
import portrait from "@/assets/student-portrait.jpg";
import lab from "@/assets/lab.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sri Chaitanya Schools — Building Bright Futures Since 1986" },
      { name: "description", content: "India's largest school network — CBSE, ICSE, IIT & NEET foundation across Hyderabad, Bengaluru, Chennai, Mumbai and Delhi. Apply for 2026–27." },
      { property: "og:title", content: "Sri Chaitanya Schools — Building Bright Futures" },
      { property: "og:description", content: "Mentorship-first education across India's leading campuses." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const STATES = ["Telangana", "Andhra Pradesh", "Karnataka", "Tamil Nadu", "Maharashtra", "Delhi NCR"];
const CITIES = ["Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Delhi", "Vijayawada"];

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.floor(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [end]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-60 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-12 lg:pt-20 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-7 reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-clay/30 bg-clay/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-clay">
              <Sparkles className="h-3.5 w-3.5" /> Admissions 2026–27 Open
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-balance">
              Building <em className="text-clay not-italic">bright</em> futures, <br />
              one scholar at a time.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              India's most trusted school network — pairing rigorous academics with mentorship,
              creativity and care across 700+ campuses.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground ring-clay hover:translate-y-[-1px] transition">
                Begin Application <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/academics" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold hover:border-clay">
                Explore Programs
              </Link>
            </div>
            <dl className="grid grid-cols-3 gap-6 pt-6 max-w-lg">
              {[
                { k: "700+", v: "Campuses" },
                { k: "38 Yrs", v: "Of Excellence" },
                { k: "6 L+", v: "Alumni" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-3xl text-clay">{s.k}</dt>
                  <dd className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 relative reveal">
            <div className="relative rounded-3xl overflow-hidden ring-clay">
              <img src={hero} alt="Sri Chaitanya students" width={1600} height={1100} className="w-full h-[520px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-bark/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-4 lg:-left-10 bg-card border border-border rounded-2xl p-4 shadow-xl flex items-center gap-3 max-w-[260px]">
              <div className="h-10 w-10 rounded-full bg-sage/20 flex items-center justify-center">
                <Award className="h-5 w-5 text-sage" />
              </div>
              <div>
                <p className="text-sm font-semibold">World Record at NASA</p>
                <p className="text-xs text-muted-foreground">By our students, again.</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-2 lg:-right-6 bg-card border border-border rounded-2xl px-4 py-3 shadow-xl">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">CBSE Result 2025</p>
              <p className="font-display text-2xl text-clay">99.6%</p>
            </div>
          </div>
        </div>
      </section>

      {/* FIND-A-SCHOOL STRIP */}
      <section className="relative -mt-4">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="rounded-3xl bg-card border border-border p-6 lg:p-8 shadow-xl grid md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Find your campus</p>
              <h3 className="font-display text-2xl mt-1">Search a school near you</h3>
            </div>
            <Field label="Board">
              <select className="w-full bg-transparent outline-none text-sm">
                <option>CBSE</option><option>ICSE</option><option>State Board</option>
              </select>
            </Field>
            <Field label="State">
              <select className="w-full bg-transparent outline-none text-sm">{STATES.map(s => <option key={s}>{s}</option>)}</select>
            </Field>
            <Field label="City">
              <select className="w-full bg-transparent outline-none text-sm">{CITIES.map(s => <option key={s}>{s}</option>)}</select>
            </Field>
            <div className="md:col-span-2">
              <button className="w-full rounded-xl bg-primary text-primary-foreground py-3 text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90">
                Find School <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="mt-3 px-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Popular:</span>
            {CITIES.slice(0,5).map(c => <a key={c} href="#" className="hover:text-clay">{c}</a>)}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 pt-28">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-clay font-semibold">Programs</p>
            <h2 className="font-display text-4xl lg:text-5xl mt-2 max-w-xl text-balance">Pathways shaped for every ambition.</h2>
          </div>
          <Link to="/academics" className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-clay hover:gap-3 transition-all">
            View all programs <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Microscope, title: "IIT Foundation", desc: "Building problem-solving depth from Class VI for JEE Main & Advanced.", tag: "Grade 6–12" },
            { icon: GraduationCap, title: "NEET Foundation", desc: "Concept clarity, rigorous practice and exam strategy for medical aspirants.", tag: "Grade 6–12" },
            { icon: BookOpen, title: "CBSE & ICSE", desc: "Holistic curriculum balancing academics, arts, sports and character.", tag: "Pre-K–12" },
            { icon: Star, title: "Olympiad Track", desc: "Mentorship for international olympiads in math, science, and informatics.", tag: "Grade 4–12" },
            { icon: ShieldCheck, title: "UPSC Foundation", desc: "Early grounding in civil services aptitude and analytical thinking.", tag: "Grade 9–12" },
            { icon: Sparkles, title: "Techno Curriculum", desc: "Lovable hands-on learning blended with India's most awarded faculty.", tag: "All grades" },
          ].map((p, i) => (
            <article key={p.title} className="group relative rounded-3xl border border-border bg-card p-7 hover:border-clay/40 transition">
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-2xl bg-clay/10 text-clay flex items-center justify-center">
                  <p.icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{p.tag}</span>
              </div>
              <h3 className="font-display text-2xl mt-6">{p.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.desc}</p>
              <Link to="/academics" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-clay">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="absolute top-4 right-4 text-xs text-muted-foreground/50 font-display">0{i+1}</span>
            </article>
          ))}
        </div>
      </section>

      {/* STATS BAND */}
      <section className="mt-28 bg-bark text-cream py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.18em] text-accent">By the Numbers</p>
              <h2 className="font-display text-4xl lg:text-5xl mt-3 text-cream text-balance">
                A scale of impact that speaks for itself.
              </h2>
              <p className="text-cream/70 mt-5 max-w-md">
                Three decades of nurturing scholars, leaders and changemakers across India.
              </p>
            </div>
            <dl className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-12">
              {[
                { n: 8, s: "", l: "States" },
                { n: 250, s: "+", l: "Cities" },
                { n: 38, s: "", l: "Years" },
                { n: 700, s: "+", l: "Schools" },
                { n: 45000, s: "+", l: "Faculty" },
                { n: 800000, s: "+", l: "Students" },
              ].map((s) => (
                <div key={s.l} className="border-l border-cream/15 pl-5">
                  <dt className="font-display text-4xl lg:text-5xl text-accent">
                    <Counter end={s.n} suffix={s.s} />
                  </dt>
                  <dd className="text-xs uppercase tracking-[0.18em] text-cream/60 mt-2">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative">
            <img src={lab} alt="Mentor with students" width={1400} height={900} loading="lazy" className="w-full h-[520px] object-cover rounded-3xl" />
            <div className="absolute -bottom-6 -right-4 bg-cream border border-border rounded-2xl p-5 max-w-[260px] shadow-xl">
              <Quote className="h-5 w-5 text-clay" />
              <p className="text-sm mt-2 leading-relaxed text-bark">
                "Mentorship at Sri Chaitanya isn't a program — it's a way of life."
              </p>
              <p className="text-xs text-muted-foreground mt-3">— Dr. B.S. Rao, Founder</p>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-clay font-semibold">Who We Are</p>
            <h2 className="font-display text-4xl lg:text-5xl text-balance">
              World-class curriculum, deeply personal mentorship.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              At Sri Chaitanya, we blend a globally benchmarked curriculum with contemporary
              teaching methods and equal focus on intellectual, physical and personality
              development — shaping future leaders ready to take on the world.
            </p>
            <ul className="space-y-3">
              {[
                "Mentorship-first classroom culture",
                "Award-winning faculty across India",
                "Outcome-focused, never one-size-fits-all",
                "Care for every learner, every day",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-clay" /> {t}
                </li>
              ))}
            </ul>
            <Link to="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-clay">
              Read our story <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TOP RANKERS */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.18em] text-clay font-semibold">Top Rankers</p>
          <h2 className="font-display text-4xl lg:text-5xl mt-3 text-balance">Celebrating our highest achievers</h2>
          <p className="text-muted-foreground mt-4">Spotlighting the students who set the benchmark with outstanding scores and dedication.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Aarav Reddy", track: "CBSE XII Science", score: "98.1%", tag: "School Topper", rank: "Rank 1" },
            { name: "Ananya Sharma", track: "CBSE XII Biology", score: "97.4%", tag: "State Rank", rank: "Rank 2" },
            { name: "Vivek Iyer", track: "CBSE XII Maths", score: "96.2%", tag: "District Topper", rank: "Rank 3" },
          ].map((r, i) => (
            <article key={r.name} className="group relative rounded-3xl overflow-hidden border border-border bg-card">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={portrait} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-bark/90 via-bark/10 to-transparent" />
              </div>
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-semibold text-bark">
                <Star className="h-3 w-3 text-clay" /> {r.rank} · 2024–25
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                <p className="text-xs uppercase tracking-[0.16em] text-cream/70">{r.track}</p>
                <h3 className="font-display text-2xl mt-1">{r.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-display text-3xl text-accent">{r.score}</span>
                  <span className="text-xs rounded-full border border-cream/30 px-3 py-1">{r.tag}</span>
                </div>
              </div>
              <span className="absolute top-4 right-4 font-display text-cream/60 text-sm">0{i+1}</span>
            </article>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-28">
        <div className="rounded-[2rem] gradient-warm text-primary-foreground p-10 lg:p-16 relative overflow-hidden">
          <Quote className="absolute top-8 right-8 h-24 w-24 text-cream/15" />
          <p className="text-xs uppercase tracking-[0.2em] text-cream/80 font-semibold">Parent Voices</p>
          <p className="font-display text-3xl lg:text-5xl mt-6 max-w-4xl leading-tight text-balance">
            "Sri Chaitanya didn't just prepare my daughter for exams — they prepared her
            for life. The mentorship is unmatched."
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-cream/20 flex items-center justify-center font-display text-lg">PR</div>
            <div>
              <p className="font-semibold">Priya Rajagopal</p>
              <p className="text-sm text-cream/80">Parent, Madhapur Campus</p>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPUSES */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-28">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-clay font-semibold">Campuses</p>
            <h2 className="font-display text-4xl lg:text-5xl mt-2 text-balance">Where India learns.</h2>
          </div>
          <Link to="/campuses" className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-clay">
            All locations <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { city: "Hyderabad", count: "120+ campuses", area: "Madhapur · Gachibowli · Kukatpally" },
            { city: "Bengaluru", count: "65+ campuses", area: "Whitefield · HSR · Hebbal" },
            { city: "Chennai", count: "40+ campuses", area: "T. Nagar · Velachery · OMR" },
            { city: "Mumbai", count: "25+ campuses", area: "Andheri · Powai · Thane" },
            { city: "Vijayawada", count: "55+ campuses", area: "Benz Circle · Auto Nagar" },
            { city: "Delhi NCR", count: "30+ campuses", area: "Dwarka · Noida · Gurugram" },
          ].map((c, i) => (
            <Link to="/campuses" key={c.city} className="group rounded-3xl border border-border bg-card p-6 hover:bg-muted transition relative overflow-hidden">
              {i === 0 && <img src={campus} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition" />}
              <div className="relative">
                <div className="flex items-start justify-between">
                  <MapPin className="h-5 w-5 text-clay" />
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-clay group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
                </div>
                <h3 className="font-display text-2xl mt-6">{c.city}</h3>
                <p className="text-sm text-muted-foreground mt-1">{c.area}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-clay mt-4 font-semibold">{c.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWS */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-28">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-clay font-semibold">Stay Updated</p>
            <h2 className="font-display text-4xl lg:text-5xl mt-2">News &amp; Announcements</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { tag: "Academics", date: "Aug 31, 2026", title: "CBSE Class X State-wise Top Results", img: hero },
            { tag: "Academics", date: "Aug 31, 2026", title: "NEET 2025 All India Top 100 Ranks", img: lab },
            { tag: "Events", date: "Jul 15, 2026", title: "Annual Sports Day 2026 Highlights", img: campus },
          ].map((n) => (
            <article key={n.title} className="group rounded-3xl border border-border bg-card overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={n.img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="rounded-full bg-sage/15 text-sage px-2.5 py-1 font-medium">{n.tag}</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {n.date}</span>
                </div>
                <h3 className="font-display text-xl mt-4">{n.title}</h3>
                <a href="#" className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-clay">Read more <ArrowRight className="h-3.5 w-3.5" /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-card border border-border p-10 lg:p-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-clay font-semibold">Admissions Open · 2026–27</p>
            <h2 className="font-display text-4xl lg:text-6xl text-balance">
              Join thousands transforming dreams into reality.
            </h2>
            <p className="text-muted-foreground max-w-xl">
              From foundational years to board-leading classrooms — your child's bright future
              begins with a single step.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground">
                Apply Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-semibold hover:border-clay">
                Talk to a counsellor
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { i: Users, k: "1:18", l: "Teacher–student ratio" },
              { i: Building2, k: "700+", l: "Modern campuses" },
              { i: Award, k: "12,000+", l: "IIT/NEET ranks" },
              { i: ShieldCheck, k: "100%", l: "Safe & nurturing" },
            ].map(({ i: Icon, k, l }) => (
              <div key={l} className="rounded-2xl border border-border p-5 bg-cream/40">
                <Icon className="h-5 w-5 text-clay" />
                <p className="font-display text-2xl mt-3">{k}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="md:col-span-2 block rounded-xl border border-border bg-cream/40 px-4 py-3">
      <span className="block text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-1">{label}</span>
      {children}
    </label>
  );
}
