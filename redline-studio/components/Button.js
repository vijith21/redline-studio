import Link from "next/link";

const styles = {
  primary: "bg-crimson text-snow hover:bg-snow hover:text-ink",
  outline: "border border-steel/50 text-snow hover:border-crimson hover:text-crimson",
};

export default function Button({ href, children, variant = "primary", ...props }) {
  const cls = `group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]}`;
  if (href) return <Link href={href} className={cls} {...props}>{children}</Link>;
  return <button className={cls} {...props}>{children}</button>;
}
