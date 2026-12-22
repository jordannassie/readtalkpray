"use client";

import { useState } from "react";

export function CopyInviteButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex h-10 items-center justify-center rounded-full border border-black bg-white px-4 text-sm font-semibold text-black print:hidden"
    >
      {copied ? "Copied!" : "Copy text"}
    </button>
  );
}
