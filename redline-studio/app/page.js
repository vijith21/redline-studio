import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { stats, testimonials } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-ink border-b border-white/10">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 md:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label}>
              <dt className="font-display text-4xl md:text-5xl font-extrabold text-crimson">{s.value}</dt>
              <dd className="mt-1 text-steel">{s.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>
      <Services />
      <Portfolio limit={6} />
      <section className="bg-snow text-ink">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading light title="What clients say" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <figure className="h-full rounded-2xl bg-ink p-8 text-snow transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(230,30,50,.5)]">
                  <blockquote className="text-lg">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 text-sm text-steel"><span className="font-semibold text-snow">{t.name}</span>, {t.company}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
