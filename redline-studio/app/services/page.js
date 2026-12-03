import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { process } from "@/data/site";

export const metadata = { title: "Services", description: "UI/UX design, web development, branding and digital marketing." };

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" text="Everything you need to launch and grow a brand online, from first sketch to final campaign." />
      <Services detailed />
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-12">Our process</h2>
        <ol className="grid gap-6 md:grid-cols-4">
          {process.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <li className="h-full rounded-2xl border border-white/10 p-6 transition hover:border-crimson hover:-translate-y-1">
                <span className="font-display text-4xl font-extrabold text-crimson">{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-steel">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
      <CTA />
    </>
  );
}
