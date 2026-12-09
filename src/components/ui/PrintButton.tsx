'use client';

/** Opens the browser's print dialog, where "Save as PDF" turns the CV page into a file. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 items-center gap-2 rounded-md bg-fg px-5 text-small font-medium text-bg transition-opacity transition-quick hover:opacity-85 print:hidden"
    >
      Save as PDF
    </button>
  );
}
