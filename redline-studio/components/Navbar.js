"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          Redline<span className="text-crimson">.</span>
          <span className="sr-only"> {site.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}
              className="link-line pb-1 text-sm font-medium text-steel hover:text-snow aria-[current=page]:text-snow transition-colors">
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="rounded-full bg-crimson px-5 py-2 text-sm font-semibold transition hover:bg-snow hover:text-ink">Start a project</Link>
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className={`md:hidden grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav className="overflow-hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1 px-6 pb-6">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                className={`py-3 text-lg font-display border-b border-white/10 ${pathname === n.href ? "text-crimson" : "text-snow"}`}>
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
