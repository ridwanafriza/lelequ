interface RippleMarkProps {
  className?: string;
}

/** Motif cincin riak air — signature mark LELEQU. */
export default function RippleMark({ className = "w-7 h-7" }: RippleMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="14"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <circle
        cx="16"
        cy="16"
        r="9"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
    </svg>
  );
}
