import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sri Chaitanya Schools" },
      { name: "description", content: "Speak to our admissions team or visit our headquarters in Madhapur, Hyderabad." },
      { property: "og:title", content: "Contact Sri Chaitanya Schools" },
      { property: "og:description", content: "We'd love to hear from you." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <PageShell
      eyebrow="Get in Touch"
      title={<>We'd love to <em className="text-clay not-italic">hear</em> from you.</>}
      intro="Whether you're exploring admissions or need assistance, our team is here to help."
    >
      <section className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          {[
            { i: MapPin, t: "Headquarters", d: "Plot No. 38, Madhapur, Hyderabad — 500081, Telangana" },
            { i: Phone, t: "Call us", d: "040 2354 0025 · 1800 599 4555 (toll-free)" },
            { i: Mail, t: "Email", d: "admissions@srichaitanya.net · info@srichaitanya.net" },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-border bg-card p-6 flex gap-4">
              <div className="h-11 w-11 rounded-xl bg-clay/10 text-clay flex items-center justify-center shrink-0">
                <b.i className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{b.t}</p>
                <p className="font-display text-lg mt-1">{b.d}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl overflow-hidden border border-border h-72">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Madhapur,+Hyderabad&output=embed"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <form className="lg:col-span-7 rounded-3xl border border-border bg-card p-7 lg:p-10 space-y-5 h-fit" onSubmit={(e) => e.preventDefault()}>
          <h2 className="font-display text-3xl">Send us a message</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { l: "First name", t: "text" },
              { l: "Last name", t: "text" },
              { l: "Email", t: "email" },
              { l: "Phone", t: "tel" },
            ].map((f) => (
              <label key={f.l} className="block">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1.5">{f.l}</span>
                <input type={f.t} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-clay" />
              </label>
            ))}
          </div>
          <label className="block">
            <span className="block text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1.5">How can we help?</span>
            <textarea rows={5} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-clay resize-none" />
          </label>
          <button className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground">
            Send message <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>
    </PageShell>
  );
}
