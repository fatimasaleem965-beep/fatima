/** A book with a bite out of the corner. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} aria-hidden="true" focusable="false">
      <path
        d="M7 3h15.2a5.2 5.2 0 0 0 4.5 6.6 5.2 5.2 0 0 0 5.8 6.6A5 5 0 0 0 36 19.4V36H9a3.5 3.5 0 0 0 0 5h27v1.5H8.5A5.5 5.5 0 0 1 3 37V7a4 4 0 0 1 4-4Z"
        fill="currentColor"
      />
      <path d="M9.5 6v27" stroke="var(--ground)" strokeWidth="1.3" />
      <path d="M9 38.5h27" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      <circle cx="31.5" cy="5.5" r="1.2" fill="currentColor" />
      <circle cx="35.4" cy="10.2" r="0.8" fill="currentColor" />
    </svg>
  );
}
