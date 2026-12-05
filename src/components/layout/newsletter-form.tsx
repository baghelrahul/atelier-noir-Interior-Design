"use client";

import { useState } from "react";
import { submitForm } from "@/lib/forms";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type NewsletterFormProps = {
  formName?: string;
  variant?: "dark" | "light";
  buttonLabel?: string;
  placeholder?: string;
  inputId: string;
};

export function NewsletterForm({
  formName = "newsletter",
  variant = "dark",
  buttonLabel = "Join",
  placeholder = "Your email address",
  inputId,
}: NewsletterFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");
    const { ok } = await submitForm({
      form: formName,
      fields: { email },
    }).catch(() => ({ ok: false }));
    setStatus(ok ? "success" : "error");
  }

  if (status === "success") {
    return (
      <p
        className={cn(
          "font-body text-xs py-2",
          variant === "dark" ? "text-warm-beige" : "text-accent-dark"
        )}
      >
        Thank you for subscribing to the {site.name} dispatch.
      </p>
    );
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex border w-full",
          variant === "dark"
            ? "border-warm-beige/40"
            : "border-sand bg-surface-white"
        )}
      >
        <label htmlFor={inputId} className="sr-only">
          Email address for newsletter
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full bg-transparent border-0 px-4 py-2.5 font-body text-xs focus:outline-none",
            variant === "dark"
              ? "text-on-surface-dark placeholder:text-on-surface-dark-muted"
              : "text-on-surface placeholder:text-on-surface-variant"
          )}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cn(
            "px-5 py-2.5 font-label text-[11px] font-medium uppercase tracking-[0.15em] transition-colors shrink-0 disabled:opacity-60",
            variant === "dark"
              ? "bg-surface text-on-surface hover:bg-warm-beige"
              : "bg-primary text-primary-foreground hover:bg-accent-dark"
          )}
        >
          {status === "submitting" ? "..." : buttonLabel}
        </button>
      </form>
      {status === "error" && (
        <p className="mt-2 font-body text-xs text-destructive">
          Something went wrong — please email us at {site.email}.
        </p>
      )}
    </div>
  );
}
