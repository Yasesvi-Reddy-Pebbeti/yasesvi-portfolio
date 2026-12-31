"use client";
export function PrintButton() {
  return (
    <button className="button print-button" onClick={() => window.print()}>
      Print resume <span aria-hidden="true">↗</span>
    </button>
  );
}
