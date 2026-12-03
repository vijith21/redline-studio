"use client";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const initial = { name: "", email: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address, like name@company.com.";
  if (v.message.trim().length < 10) e.message = "Tell us a bit more (at least 10 characters).";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) { setSent(true); setValues(initial); } // hook up an API route or email service here
  };

  if (sent) {
    return (
      <div className="grid place-items-center rounded-2xl border border-crimson/50 bg-white/5 p-12 text-center">
        <CheckCircle2 className="h-14 w-14 text-crimson" />
        <h3 className="mt-4 font-display text-2xl font-bold">Message sent</h3>
        <p className="mt-2 text-steel">Thanks for reaching out. We reply within one business day.</p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm text-crimson underline">Send another message</button>
      </div>
    );
  }

  const field = "peer w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-snow placeholder-steel/60 outline-none transition focus:border-crimson focus:bg-white/10";
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {[["name", "Name", "text"], ["email", "Email", "email"]].map(([k, label, type]) => (
        <div key={k}>
          <label htmlFor={k} className="mb-2 block text-sm font-medium">{label}</label>
          <input id={k} name={k} type={type} value={values[k]} onChange={change} className={field} placeholder={k === "name" ? "Your full name" : "you@company.com"} aria-invalid={!!errors[k]} />
          {errors[k] && <p className="mt-1.5 text-sm text-crimson" role="alert">{errors[k]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={change} className={field} placeholder="What are you building?" aria-invalid={!!errors.message} />
        {errors.message && <p className="mt-1.5 text-sm text-crimson" role="alert">{errors.message}</p>}
      </div>
      <button type="submit" className="group inline-flex items-center gap-2 rounded-full bg-crimson px-8 py-3.5 font-display font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-snow hover:text-ink">
        Send message <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </button>
    </form>
  );
}
