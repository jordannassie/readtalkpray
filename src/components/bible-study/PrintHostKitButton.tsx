"use client";

export function PrintHostKitButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white print:hidden"
    >
      Print / Save as PDF
    </button>
  );
}
