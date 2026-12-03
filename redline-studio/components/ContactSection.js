import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import { site } from "@/data/site";

export default function ContactSection() {
  const info = [
    [Mail, site.email, `mailto:${site.email}`],
    [Phone, site.phone, site.phoneHref],
    [MapPin, site.address],
  ];
  return (
    <section id="contact" className="brushed bg-ink border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">Let&apos;s talk about your project</h2>
          <p className="mt-4 text-lg text-steel">Share a few details and we&apos;ll reply within one business day.</p>
          <ul className="mt-10 space-y-5">
            {info.map(([Icon, text, href]) => (
              <li key={text} className="group flex items-center gap-4 text-steel">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition group-hover:border-crimson group-hover:bg-crimson group-hover:text-snow"><Icon className="h-5 w-5" /></span>
                {href ? <a href={href} className="transition hover:text-crimson">{text}</a> : text}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}><ContactForm /></Reveal>
      </div>
    </section>
  );
}
