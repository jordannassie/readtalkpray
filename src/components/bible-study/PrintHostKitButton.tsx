"use client";

/**
 * Opens the browser print dialog (Save as PDF on desktop Chrome and iOS Safari).
 * Print layout for all 4 weeks lives in host-kit.css (@media print).
 */
export function PrintHostKitButton() {
  return (
    <button
      type="button"
      onClick={() => {
        // Ensure layout has settled before Safari builds the print tree (esp. after images).
        requestAnimationFrame(() => {
          window.print();
        });
      }}
      className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white print:hidden"
    >
      Print / Save as PDF
    </button>
  );
}
