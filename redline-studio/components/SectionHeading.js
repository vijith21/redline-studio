export default function SectionHeading({ title, text, light = false }) {
  return (
    <div className="max-w-2xl mb-12">
      <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight ${light ? "text-ink" : "text-snow"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-neutral-600" : "text-steel"}`}>{text}</p>}
    </div>
  );
}
