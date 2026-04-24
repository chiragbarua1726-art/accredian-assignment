"use client";

import { FormEvent, useState, useTransition } from "react";
import { ArrowRightIcon } from "@/components/icons";

type FormValues = {
  company: string;
  fullName: string;
  goals: string;
  teamSize: string;
  workEmail: string;
};

type FormStatus =
  | { message: string; tone: "error" | "success" }
  | null;

const initialValues: FormValues = {
  company: "",
  fullName: "",
  goals: "",
  teamSize: "",
  workEmail: "",
};

export function LeadForm() {
  const [formValues, setFormValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<FormStatus>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    startTransition(async () => {
      try {
        const response = await fetch("/api/leads", {
          body: JSON.stringify(formValues),
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
        });

        const payload = (await response.json()) as { message?: string };

        if (!response.ok) {
          setStatus({
            message: payload.message ?? "We could not submit your request. Please try again.",
            tone: "error",
          });
          return;
        }

        setFormValues(initialValues);
        setStatus({
          message: payload.message ?? "Thanks! Our advisor will reach out soon.",
          tone: "success",
        });
      } catch {
        setStatus({
          message: "Network issue while submitting the form. Please try again.",
          tone: "error",
        });
      }
    });
  };

  return (
    <div className="rounded-[1.9rem] border border-white/10 bg-white p-6 text-slate-950 shadow-[0_24px_90px_rgba(8,17,35,0.25)] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">Lead Capture Form</p>
          <h3 className="mt-3 text-2xl font-semibold">Book an enterprise consultation</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Powered by a mock Next.js API route with temporary JSON storage. In production, this would connect to a
            CRM or database.
          </p>
        </div>
        <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
          Demo API
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Full name
          <input
            required
            value={formValues.fullName}
            onChange={(event) => setFormValues((current) => ({ ...current, fullName: event.target.value }))}
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[var(--brand)] focus:bg-white"
            placeholder="Jane Smith"
            name="fullName"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Work email
          <input
            required
            type="email"
            value={formValues.workEmail}
            onChange={(event) => setFormValues((current) => ({ ...current, workEmail: event.target.value }))}
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[var(--brand)] focus:bg-white"
            placeholder="jane@company.com"
            name="workEmail"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Company
          <input
            required
            value={formValues.company}
            onChange={(event) => setFormValues((current) => ({ ...current, company: event.target.value }))}
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[var(--brand)] focus:bg-white"
            placeholder="Acme Corp"
            name="company"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Team size
          <select
            required
            value={formValues.teamSize}
            onChange={(event) => setFormValues((current) => ({ ...current, teamSize: event.target.value }))}
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[var(--brand)] focus:bg-white"
            name="teamSize"
          >
            <option value="">Select a range</option>
            <option value="1-25">1 - 25 learners</option>
            <option value="26-100">26 - 100 learners</option>
            <option value="101-500">101 - 500 learners</option>
            <option value="500+">500+ learners</option>
          </select>
        </label>
        <label className="sm:col-span-2 grid gap-2 text-sm font-medium text-slate-700">
          What outcomes are you targeting?
          <textarea
            required
            rows={5}
            value={formValues.goals}
            onChange={(event) => setFormValues((current) => ({ ...current, goals: event.target.value }))}
            className="rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[var(--brand)] focus:bg-white"
            placeholder="Example: GenAI adoption for product teams, leadership readiness, or data upskilling for managers."
            name="goals"
          />
        </label>

        <div className="sm:col-span-2 flex flex-col gap-4 border-t border-slate-200 pt-5">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? "Submitting..." : "Submit enquiry"}
            <ArrowRightIcon className="h-4 w-4" />
          </button>
          <p className="text-xs leading-6 text-slate-500">
            This demo stores leads in a temporary JSON file so you can validate the integration flow locally.
          </p>
          {status ? (
            <p
              aria-live="polite"
              className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                status.tone === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {status.message}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
