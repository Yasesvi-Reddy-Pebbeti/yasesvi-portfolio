"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell error-page">
      <p className="eyebrow">Something went wrong</p>
      <h1>Let&apos;s try that again.</h1>
      <p>The page could not be displayed.</p>
      <button className="button primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
