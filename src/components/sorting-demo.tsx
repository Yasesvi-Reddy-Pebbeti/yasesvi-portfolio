"use client";
import { useEffect, useState } from "react";
import { initialValues, mergeSortFrames } from "@/lib/sorting";
const frames = mergeSortFrames(initialValues);
export function SortingDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const frame = frames[step];
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () =>
        setStep((value) => {
          if (value >= frames.length - 1) {
            setRunning(false);
            return value;
          }
          return value + 1;
        }),
      650,
    );
    return () => window.clearInterval(timer);
  }, [running]);
  function run() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(frames.length - 1);
      return;
    }
    if (step === frames.length - 1) setStep(0);
    setRunning(true);
  }
  return (
    <figure className="sorting-demo diagram">
      <div className="diagram-top">
        <span className="mono">Divide / process / merge</span>
        <span className="diagram-index">n = 8</span>
      </div>
      <div
        className="sort-bars"
        aria-label={`Values: ${frame.values.join(", ")}`}
        role="img"
      >
        {frame.values.map((value, index) => (
          <div
            className={
              frame.active.includes(index)
                ? "sort-column active"
                : "sort-column"
            }
            key={index}
          >
            <span className="bar" style={{ height: `${value * 14}px` }} />
            <span>{value}</span>
          </div>
        ))}
      </div>
      <p className="sort-status mono" aria-live="polite">
        {frame.label}
      </p>
      <div className="sort-controls">
        <button onClick={run} disabled={running}>
          Run
        </button>
        <button onClick={() => setRunning(false)} disabled={!running}>
          Pause
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setStep(0);
          }}
        >
          Reset
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setStep((value) => Math.min(value + 1, frames.length - 1));
          }}
          disabled={step === frames.length - 1}
        >
          Step forward
        </button>
      </div>
      <figcaption>
        Merge sort illustration · sequential steps, not benchmark data
      </figcaption>
    </figure>
  );
}
