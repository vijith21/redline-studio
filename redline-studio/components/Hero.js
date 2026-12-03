import { ArrowRight } from "lucide-react";
import SymbioteButton from "./SymbioteButton";
import ParticleField from "./ParticleField";
import { site, services } from "@/data/site";

const lines = ["We build", "brands that", "people remember."];

export default function Hero() {
  const items = [...services.map((s) => s.title), "Brand Strategy", "Product Design"];
  return (
    <section className="relative overflow-hidden brushed">
      <div aria-hidden className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-crimson/40 blur-[140px] animate-glow" />
      <ParticleField />
      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
        <h1 className="font-display font-extrabold leading-[1.02] tracking-tight text-5xl sm:text-7xl md:text-8xl">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-2">
              <span className={`block animate-rise ${i === 2 ? "text-crimson" : ""}`} style={{ animationDelay: `${i * 140}ms` }}>{l}</span>
            </span>
          ))}
        </h1>
        <p className="mt-8 max-w-xl text-lg text-steel animate-rise" style={{ animationDelay: "600ms" }}>{site.tagline} Branding, design and development under one roof.</p>
        <div className="mt-10 flex flex-wrap gap-5 animate-rise" style={{ animationDelay: "750ms" }}>
          <SymbioteButton href="/work">View our work <ArrowRight className="h-4 w-4" /></SymbioteButton>
          <SymbioteButton href="/contact" tone="white">Start a project</SymbioteButton>
        </div>
      </div>
      <div className="relative border-y border-white/10 bg-ink/60 py-4 overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 font-display text-xl text-steel">
          {[...items, ...items, ...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap">{t}<span className="text-crimson">/</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
