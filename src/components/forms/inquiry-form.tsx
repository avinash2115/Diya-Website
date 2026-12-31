"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { budgetRanges, interestAreas, projectTypes, timelines } from "@/data/forms";
import { cn } from "@/lib/utils";

type InquiryFormProps = {
  variant?: "contact" | "consultation";
};

const empty = {
  name: "",
  company: "",
  email: "",
  phone: "",
  interest: "",
  projectType: "",
  timeline: "",
  budget: "",
  message: "",
};

export function InquiryForm({ variant = "contact" }: InquiryFormProps) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  function update(name: keyof typeof empty, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!values.name.trim()) nextErrors.name = "Name is required.";
    if (!values.company.trim()) nextErrors.company = "Company is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid work email.";
    }
    if (!values.interest) nextErrors.interest = "Select an area of interest.";
    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = "Tell us a little more about the work.";
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/site-api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: variant }),
      });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(payload.message || "Unable to send the inquiry.");
      }
      setStatus("success");
      setServerMessage(payload.message || "Thank you. We received your inquiry.");
      setValues(empty);
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-8" role="status">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-success">Received</p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
          Thank you. We have the conversation started.
        </h3>
        <p className="mt-3 text-sm leading-6 text-ink-muted">{serverMessage}</p>
        <button
          type="button"
          className="mt-6 text-sm text-brand-bright hover:text-ink"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-white p-5 shadow-[0_16px_40px_rgba(16,40,80,0.06)] sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <input
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={fieldClass(errors.name)}
          />
        </Field>
        <Field label="Company" error={errors.company}>
          <input
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            className={fieldClass(errors.company)}
          />
        </Field>
        <Field label="Work email" error={errors.email}>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={fieldClass(errors.email)}
          />
        </Field>
        <Field label="Phone" optional>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={fieldClass()}
          />
        </Field>
        <Field label="Service / area of interest" error={errors.interest}>
          <select
            name="interest"
            value={values.interest}
            onChange={(event) => update("interest", event.target.value)}
            className={fieldClass(errors.interest)}
          >
            <option value="">Select…</option>
            {interestAreas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project type" optional>
          <select
            name="projectType"
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
            className={fieldClass()}
          >
            <option value="">Select…</option>
            {projectTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Estimated timeline" optional>
          <select
            name="timeline"
            value={values.timeline}
            onChange={(event) => update("timeline", event.target.value)}
            className={fieldClass()}
          >
            <option value="">Select…</option>
            {timelines.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Budget range" optional>
          <select
            name="budget"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            className={fieldClass()}
          >
            <option value="">Select…</option>
            {budgetRanges.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Message" error={errors.message} className="mt-4">
        <textarea
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={cn(fieldClass(errors.message), "resize-y")}
          placeholder={
            variant === "consultation"
              ? "What are you trying to build, modernize, or operate?"
              : "Tell us what you are building."
          }
        />
      </Field>
      {status === "error" ? (
        <p className="mt-4 text-sm text-danger" role="alert">
          {serverMessage}
        </p>
      ) : null}
      <div className="mt-6">
        <Button type="submit" size="lg" disabled={status === "submitting"} arrow>
          {status === "submitting" ? "Sending…" : "Start the Conversation"}
        </Button>
        <p className="mt-3 text-xs leading-5 text-ink-subtle">
          We validate every submission on the server and email it to the Diya Softac team.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  optional,
  children,
  className,
}: {
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm text-ink-muted">
        {label}
        {optional ? <span className="text-ink-subtle"> (optional)</span> : null}
      </span>
      {children}
      {error ? (
        <span className="mt-1 block text-xs text-danger" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function fieldClass(error?: string) {
  return cn(
    "w-full rounded-md border bg-white px-3 py-2.5 text-sm text-ink outline-none transition",
    "placeholder:text-ink-subtle focus:border-brand",
    error ? "border-danger/60" : "border-line",
  );
}
