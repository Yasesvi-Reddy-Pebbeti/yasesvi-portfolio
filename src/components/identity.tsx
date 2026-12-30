export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="56"
      height="32"
      viewBox="0 0 70 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 5l9 13 9-13M12 18v17M27 35V5h10c12 0 12 16 0 16H27m10 0 12 14M51 35V5h9c11 0 11 16 0 16h-9"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
