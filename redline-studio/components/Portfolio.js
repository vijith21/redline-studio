"use client";
import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects, categories } from "@/data/site";

export default function Portfolio({ limit, filterable = false }) {
  const [active, setActive] = useState("All");
  const list = projects.filter((p) => active === "All" || p.category === active).slice(0, limit || projects.length);
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading title="Selected work" text="A few recent projects for brands we're proud to work with." />
        {filterable && (
          <div className="mb-10 flex flex-wrap gap-3" role="tablist" aria-label="Filter projects">
            {categories.map((c) => (
              <button key={c} onClick={() => setActive(c)} role="tab" aria-selected={active === c}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${active === c ? "border-crimson bg-crimson text-snow" : "border-white/20 text-steel hover:border-crimson hover:text-snow"}`}>
                {c}
              </button>
            ))}
          </div>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <article className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl">
                <div className="absolute inset-0" style={{ background: p.bg }} />
                <Image src={`/work/${p.slug}.svg`} alt={`${p.title}: ${p.category} project preview`} fill unoptimized
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 translate-y-6 bg-gradient-to-t from-black via-black/80 to-transparent p-6 pt-20 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="text-sm text-crimson font-semibold">{p.category}, {p.year}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-snow">{p.title}</h3>
                  <span className="mt-4 block h-0.5 w-0 bg-crimson transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
