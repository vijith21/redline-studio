import Link from "next/link";
import { nav, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">Redline<span className="text-crimson">.</span></p>
          <p className="mt-3 max-w-xs text-steel">{site.tagline}</p>
        </div>
        <div>
          <p className="font-display font-semibold mb-3">Pages</p>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-steel transition hover:text-crimson hover:pl-1">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-semibold mb-3">Get in touch</p>
          <ul className="space-y-2 text-steel">
            <li><a href={`mailto:${site.email}`} className="hover:text-crimson transition">{site.email}</a></li>
            <li><a href={site.phoneHref} className="hover:text-crimson transition">{site.phone}</a></li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm text-steel">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
