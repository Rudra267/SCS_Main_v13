import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import hero from "@/assets/hero-students.jpg";
import campus from "@/assets/campus.jpg";
import lab from "@/assets/lab.jpg";
import portrait from "@/assets/student-portrait.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Sri Chaitanya Schools" },
      { name: "description", content: "Glimpses of life, learning and celebration across Sri Chaitanya campuses." },
      { property: "og:title", content: "Sri Chaitanya — Gallery" },
      { property: "og:description", content: "Moments from classrooms, labs, sports and cultural events." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const items = [
    { src: hero, span: "lg:col-span-2 lg:row-span-2", cap: "Classroom · Madhapur" },
    { src: campus, span: "", cap: "Main Campus" },
    { src: lab, span: "", cap: "Science Lab" },
    { src: portrait, span: "lg:row-span-2", cap: "Student Life" },
    { src: campus, span: "", cap: "Open Spaces" },
    { src: lab, span: "lg:col-span-2", cap: "Mentorship in action" },
  ];
  return (
    <PageShell
      eyebrow="Gallery"
      title={<>Moments that <em className="text-clay not-italic">define</em> us.</>}
      intro="Glimpses of classrooms, labs, sports days and cultural celebrations from across our campuses."
    >
      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[220px] gap-4">
          {items.map((it, i) => (
            <figure key={i} className={`relative overflow-hidden rounded-2xl group ${it.span}`}>
              <img src={it.src} alt={it.cap} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-bark/80 via-transparent to-transparent flex items-end p-4 text-cream text-xs uppercase tracking-[0.16em]">
                {it.cap}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
