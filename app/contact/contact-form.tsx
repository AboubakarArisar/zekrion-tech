"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const PROJECTS = [
  "Landing Page",
  "MVP Launch",
  "Growth Retainer",
  "Mobile App",
  "AI / Automation",
  "Something else",
];

export default function ContactForm({ defaultPlan }: { defaultPlan?: string }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    project: PROJECTS.includes(defaultPlan ?? "") ? defaultPlan! : PROJECTS[1],
    budget: "",
    message: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      `Project: ${form.project}`,
      form.budget && `Budget: ${form.budget}`,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:zekriontechnologies@gmail.com?subject=${encodeURIComponent(
      `New project enquiry — ${form.project}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "w-full rounded-xl border bg-background/60 px-4 py-2.5 text-sm outline-none transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20";

  if (sent) {
    return (
      <div className="interactive-card p-10 text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
          <Check className="size-7" />
        </div>
        <h3 className="text-xl font-semibold">Your email is ready to send</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          We opened your mail app with the details pre-filled. Prefer to reach us directly?{" "}
          <a href="mailto:zekriontechnologies@gmail.com" className="text-emerald-600 hover:underline">
            zekriontechnologies@gmail.com
          </a>
        </p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm font-medium text-emerald-600 hover:underline">
          ← Edit details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="interactive-card p-6 md:p-8 grid gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Name</label>
          <input required value={form.name} onChange={set("name")} className={field} placeholder="Jane Doe" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Email</label>
          <input required type="email" value={form.email} onChange={set("email")} className={field} placeholder="jane@company.com" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Company <span className="text-muted-foreground">(optional)</span></label>
          <input value={form.company} onChange={set("company")} className={field} placeholder="Acme Inc." />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Project type</label>
          <select value={form.project} onChange={set("project")} className={field}>
            {PROJECTS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Budget <span className="text-muted-foreground">(optional)</span></label>
        <input value={form.budget} onChange={set("budget")} className={field} placeholder="e.g. under $1,000" />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Tell us about your project</label>
        <textarea required value={form.message} onChange={set("message")} rows={5} className={field} placeholder="What are you building, and what's your timeline?" />
      </div>

      <button
        type="submit"
        className="shimmer-btn group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.02] hover:bg-emerald-600"
      >
        Send enquiry
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
