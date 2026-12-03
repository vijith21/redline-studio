import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "@/data/site";

export default function Services({ detailed = false }) {
  return (
    <section className="bg-snow text-ink">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading light title="What we do" text="Four disciplines, one team. Use one or all of them." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description, points }, i) => (
            <Reveal key={title} delay={i * 90}>
              <article className="group h-full rounded-2xl border border-black/10 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-crimson hover:shadow-[0_20px_40px_-15px_rgba(230,30,50,.45)]">
                <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-ink text-snow transition-all duration-300 group-hover:bg-crimson group-hover:rotate-6">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 text-neutral-600">{description}</p>
                {detailed && (
                  <ul className="mt-5 space-y-2 border-t border-black/10 pt-5 text-sm text-neutral-700">
                    {points.map((p) => <li key={p} className="flex gap-2"><span className="text-crimson">/</span>{p}</li>)}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
