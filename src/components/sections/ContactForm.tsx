"use client";

import { useRef, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Loader2, Mail } from "lucide-react";
import { contactOptions } from "@/data/content";
import { buttonClasses } from "@/components/ui/Button";
import { cn, isDev } from "@/lib/utils";

type FieldName = "name" | "email" | "projectType" | "budget" | "details";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent" }
  | { kind: "mailto" }
  | { kind: "error"; message: string };

const initialValues: Values = { name: "", email: "", projectType: "", budget: "", details: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500; // Submissions faster than this are treated as bots.

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.projectType) errors.projectType = "Please choose a project type.";
  if (values.details.trim().length < 20) errors.details = "Please share a few details (at least 20 characters).";
  return errors;
}

const fieldClasses =
  "w-full rounded-lg border bg-ink px-4 py-3.5 text-base text-fg placeholder:text-muted/60 transition-colors duration-300 focus:border-lime focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-lime/25";

interface ContactFormProps {
  email: string;
  endpoint: string;
}

export function ContactForm({ email, endpoint }: ContactFormProps) {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef<number>(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const configured = Boolean(endpoint || email);

  const update = (field: FieldName) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Spam protection: hidden field filled or form completed implausibly fast.
    if (honeypot || Date.now() - mountedAt.current < MIN_FILL_MS) return;

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      projectType: values.projectType,
      budget: values.budget || "Not specified",
      details: values.details.trim(),
    };

    if (endpoint) {
      setStatus({ kind: "submitting" });
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed with ${res.status}`);
        setStatus({ kind: "sent" });
        setValues(initialValues);
      } catch {
        setStatus({
          kind: "error",
          message: email
            ? `Your message couldn't be sent. Please try again, or email ${email} directly.`
            : "Your message couldn't be sent. Please try again, or reach out on LinkedIn or Behance.",
        });
      }
      return;
    }

    if (email) {
      const subject = `Project inquiry — ${payload.projectType}`;
      const body = [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Project type: ${payload.projectType}`,
        `Budget: ${payload.budget}`,
        "",
        payload.details,
      ].join("\n");
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "mailto" });
      return;
    }

    setStatus({
      kind: "error",
      message: "The contact form isn't connected yet. Please reach out on LinkedIn or Behance in the meantime.",
    });
  };

  const describedBy = (field: FieldName) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-describedby="form-status"
      className="relative rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur-sm sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={cn(fieldClasses, errors.name ? "border-red-400/70" : "border-line-strong")}
            placeholder="Your name"
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={cn(fieldClasses, errors.email ? "border-red-400/70" : "border-line-strong")}
            placeholder="you@company.com"
          />
        </Field>

        <Field label="Project type" htmlFor="projectType" error={errors.projectType}>
          <div className="relative">
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={update("projectType")}
            aria-invalid={!!errors.projectType}
            aria-describedby={describedBy("projectType")}
            className={cn(fieldClasses, "appearance-none pr-10", errors.projectType ? "border-red-400/70" : "border-line-strong", !values.projectType && "text-muted/80")}
          >
            <option value="" disabled>
              Select a project type
            </option>
            {contactOptions.projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          </div>
        </Field>

        <Field label="Budget range" optional htmlFor="budget">
          <div className="relative">
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={update("budget")}
            className={cn(fieldClasses, "appearance-none pr-10 border-line-strong", !values.budget && "text-muted/80")}
          >
            <option value="">Select a range</option>
            {contactOptions.budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          </div>
        </Field>

        <Field label="Project details" htmlFor="details" error={errors.details} className="sm:col-span-2">
          <textarea
            id="details"
            name="details"
            rows={5}
            value={values.details}
            onChange={update("details")}
            aria-invalid={!!errors.details}
            aria-describedby={describedBy("details")}
            className={cn(fieldClasses, "resize-y", errors.details ? "border-red-400/70" : "border-line-strong")}
            placeholder="Tell me about the project — goals, platforms, timeline and any references."
          />
        </Field>

        {/* Honeypot: hidden from people, tempting for bots. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status.kind === "submitting"}
          className={buttonClasses("primary", "w-full sm:w-auto")}
        >
          {status.kind === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              {endpoint ? "Send Message" : email ? "Send via Email" : "Send Message"}
              {endpoint || !email ? (
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              ) : (
                <Mail className="size-4" aria-hidden="true" />
              )}
            </>
          )}
        </button>
        {!endpoint && email ? (
          <p className="text-xs text-muted">Opens your email app with your message ready to send.</p>
        ) : null}
      </div>

      <div id="form-status" aria-live="polite" className="empty:hidden">
        {status.kind === "sent" ? (
          <StatusMessage tone="success">Thanks — your message has been sent. I&apos;ll get back to you soon.</StatusMessage>
        ) : null}
        {status.kind === "mailto" ? (
          <StatusMessage tone="success">
            Your email app should now be open with the message ready — just press send. If nothing opened, email{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-2">
              {email}
            </a>{" "}
            directly.
          </StatusMessage>
        ) : null}
        {status.kind === "error" ? <StatusMessage tone="error">{status.message}</StatusMessage> : null}
      </div>

      {!configured && isDev ? (
        <p className="mt-6 rounded-md border border-dashed border-lime/40 bg-lime/5 px-3 py-2 font-mono text-[11px] leading-relaxed text-lime/90">
          Setup: set NEXT_PUBLIC_CONTACT_EMAIL (mailto fallback) or NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree
          endpoint) in .env.local to make this form deliver messages.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between text-sm font-medium text-fg">
        {label}
        {optional ? <span className="font-mono text-[11px] font-normal text-muted">Optional</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-red-300">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

function StatusMessage({ tone, children }: { tone: "success" | "error"; children: React.ReactNode }) {
  const Icon = tone === "success" ? CheckCircle2 : AlertCircle;
  return (
    <p
      className={cn(
        "mt-6 flex items-start gap-3 rounded-lg border px-4 py-3 text-sm leading-relaxed",
        tone === "success" ? "border-lime/40 bg-lime/10 text-fg" : "border-red-400/40 bg-red-400/10 text-red-100",
      )}
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", tone === "success" ? "text-lime" : "text-red-300")} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
