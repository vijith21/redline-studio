import Button from "./Button";

export default function CTA() {
  return (
    <section className="bg-crimson text-snow">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold max-w-xl">Have an idea? Let&apos;s make it real.</h2>
        <a href="/contact" className="rounded-full bg-ink px-8 py-3.5 font-display font-semibold transition hover:-translate-y-0.5 hover:bg-snow hover:text-ink">Start a project</a>
      </div>
    </section>
  );
}
