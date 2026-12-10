"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, TriangleAlert } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { useForm } from "react-hook-form";
import { sendContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/types";
import { contactSchema, type ContactErrorCode, type ContactInput } from "@/lib/contact/schema";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

const fieldClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-foreground placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring aria-[invalid=true]:border-red-500";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({ t }: { t: Dictionary["contact"]["form"] }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  const message = (code?: string) => (code ? t.errors[code as ContactErrorCode] ?? t.errors.generic : undefined);

  async function onSubmit(values: ContactInput) {
    setStatus({ kind: "idle" });
    try {
      const result = await sendContact(values);
      if (result.ok) {
        reset();
        setStatus({ kind: "success" });
        return;
      }
      if (result.error === "validation") {
        result.fields?.forEach((field) => setError(field, { message: field }));
        return;
      }
      setStatus({ kind: "error", message: t.errors[result.error] });
    } catch {
      setStatus({ kind: "error", message: t.errors.generic });
    }
  }

  const aria = (name: ContactErrorCode): ComponentProps<"input"> => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-border bg-surface/50 p-6 md:p-8"
      data-testid="contact-form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label={t.name} error={message(errors.name?.message)}>
          <input id="contact-name" autoComplete="name" className={fieldClass} {...aria("name")} {...register("name")} />
        </Field>
        <Field id="contact-email" label={t.email} error={message(errors.email?.message)}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className={fieldClass}
            {...aria("email")}
            {...register("email")}
          />
        </Field>
      </div>

      <Field id="contact-message" label={t.message} error={message(errors.message?.message)}>
        <textarea
          id="contact-message"
          rows={6}
          className={cn(fieldClass, "resize-y")}
          {...(aria("message") as ComponentProps<"textarea">)}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: invisible to people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={isSubmitting}>
          <Send /> {isSubmitting ? t.sending : t.submit}
        </Button>

        <p role="status" aria-live="polite" className="text-sm">
          {status.kind === "success" ? (
            <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="size-4" aria-hidden="true" /> {t.success}
            </span>
          ) : status.kind === "error" ? (
            <span className="inline-flex items-center gap-2 text-red-600 dark:text-red-400">
              <TriangleAlert className="size-4" aria-hidden="true" /> {status.message}
            </span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
