export default function PageHeader({ title, text }) {
  return (
    <section className="brushed relative overflow-hidden border-b border-white/10">
      <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-crimson/30 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight animate-rise">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-steel animate-rise" style={{ animationDelay: "150ms" }}>{text}</p>
      </div>
    </section>
  );
}
