import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import SectionHeading from "@/components/SectionHeading";
import { stats, team } from "@/data/site";

export const metadata = { title: "About", description: "Meet the team behind Redline Studio." };

const values = [
  ["Clarity first", "If it isn't clear, it isn't finished. We cut until the message is obvious."],
  ["Craft over speed", "We sweat the details: spacing, motion, and the code under the surface."],
  ["Honest partnership", "Plain talk, fixed scopes and no surprises on the invoice."],
];

export default function About() {
  return (
    <>
      <PageHeader title="About us" text="Redline Studio is a small team of designers and engineers helping ambitious companies look and work their best." />
      <section className="mx-auto max-w-6xl px-6 py-24 grid gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold">Our story</h2>
          <p className="mt-4 text-steel">We started in 2018 with one belief: good design should be useful, not just pretty. Eight years on, we have worked with start-ups, retailers and banks to launch brands and products people enjoy using.</p>
        </Reveal>
        <Reveal delay={120}>
          <dl className="grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 p-6 transition hover:border-crimson">
                <dt className="font-display text-4xl font-extrabold text-crimson">{s.value}</dt>
                <dd className="text-steel">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
      <section className="bg-snow text-ink">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading light title="How we work" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full border-l-4 border-crimson bg-neutral-100 p-6 transition hover:bg-ink hover:text-snow"><h3 className="font-display text-xl font-bold">{t}</h3><p className="mt-2 opacity-70">{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading title="The team" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 80}>
              <div className="group text-center">
                <div className="mx-auto grid aspect-square w-full place-items-center rounded-2xl brushed bg-neutral-900 font-display text-5xl font-extrabold text-steel transition-all duration-500 group-hover:bg-crimson group-hover:text-snow group-hover:rounded-[2.5rem]">
                  {m.name.split(" ").map((w) => w[0]).join("")}
                </div>
                <h3 className="mt-4 font-display font-bold">{m.name}</h3>
                <p className="text-sm text-steel">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
