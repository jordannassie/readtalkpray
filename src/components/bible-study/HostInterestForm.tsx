"use client";

import { FormEvent, useState } from "react";
import { trackHostFormSubmit } from "@/lib/analytics";
import { GROUP_FORMATS } from "@/lib/bible-study/types";

const fieldClass =
  "mt-1.5 h-11 w-full rounded-2xl border border-[#d5deea] bg-[#f8fafc] px-3.5 text-sm text-[#142033] outline-none transition focus:border-[#1976F3] focus:bg-white";

type Props = {
  city?: string;
  state?: string;
  country?: string;
  regionLabel?: string;
  formId?: string;
  /** Homepage-style: name, email, city, region, message — hides phone & group type. */
  compact?: boolean;
};

export function HostInterestForm({
  city = "",
  state = "",
  country = "",
  regionLabel = "State",
  formId = "bible-study-host",
  compact = false,
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  const regionDefault = state || country;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams();
    for (const [key, value] of data.entries()) {
      if (typeof value === "string") body.append(key, value);
    }
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error("The message could not be sent.");
      trackHostFormSubmit({
        city: String(data.get("city") || city || ""),
        state: String(data.get("state") || state || ""),
        country: String(data.get("country") || country || ""),
        group_type: String(data.get("groupType") || ""),
      });
      setStatus("ok");
      form.reset();
    } catch (caught) {
      setStatus("error");
      setError(caught instanceof Error ? caught.message : "The message could not be sent.");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-[28px] border border-[#cfe8d8] bg-[#f3fbf6] p-6 text-[#142033]">
        <p className="text-lg font-semibold tracking-tight">Thank you — Jordan got your note.</p>
        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
          He will follow up soon to help you host night one. You can also start a group yourself anytime.
        </p>
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-[#1976F3] hover:underline"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form name={formId} onSubmit={onSubmit} className="space-y-3" noValidate>
      <input type="hidden" name="form-name" value={formId} />
      <input type="hidden" name="subject" value="New Bible study host interest from %{formName}" />
      <input type="hidden" name="country" value={country || "United States"} />
      <p className="hidden" aria-hidden>
        <label>
          Don’t fill this out if you&apos;re human
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[#142033]">
          Name
          <input name="name" required autoComplete="name" className={fieldClass} placeholder="Your name" />
        </label>
        <label className="block text-sm font-medium text-[#142033]">
          Email
          <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@email.com" />
        </label>
      </div>
      {compact ? null : (
        <label className="block text-sm font-medium text-[#142033]">
          Phone <span className="font-normal text-[#667085]">(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" className={fieldClass} placeholder="(555) 555-5555" />
        </label>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[#142033]">
          City
          <input
            name="city"
            required
            defaultValue={city}
            className={fieldClass}
            placeholder={compact ? "Your city" : "City"}
          />
        </label>
        <label className="block text-sm font-medium text-[#142033]">
          {compact ? "State / region" : regionLabel}
          <input
            name="state"
            required
            defaultValue={regionDefault}
            className={fieldClass}
            placeholder={compact ? "State or country" : regionLabel}
          />
        </label>
      </div>
      {compact ? null : (
        <label className="block text-sm font-medium text-[#142033]">
          Group type <span className="font-normal text-[#667085]">(optional)</span>
          <select name="groupType" className={fieldClass} defaultValue="">
            <option value="">Choose one</option>
            {GROUP_FORMATS.map((format) => (
              <option key={format} value={format}>
                {format}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="block text-sm font-medium text-[#142033]">
        Message {compact ? null : <span className="font-normal text-[#667085]">(optional)</span>}
        <textarea
          name="message"
          rows={3}
          required={compact}
          className="mt-1.5 w-full rounded-2xl border border-[#d5deea] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#142033] outline-none transition focus:border-[#1976F3] focus:bg-white"
          placeholder="Tell Jordan a little about the friends you hope to gather."
        />
      </label>
      {status === "error" ? <p className="text-sm text-[#c2410c]">{error || "Something went wrong. Please try again."}</p> : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Ask Jordan for help"}
      </button>
      <p className="text-xs leading-relaxed text-[#667085]">
        Messages go to Jordan at Read Talk Pray so he can personally help you start. No spam—just a real reply.
      </p>
    </form>
  );
}
