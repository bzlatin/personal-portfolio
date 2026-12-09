export function Arrow({ dir = "right" }: { dir?: "right" | "up-right" | "down" }) {
  const rotate = dir === "up-right" ? -45 : dir === "down" ? 90 : 0;
  return (
    <svg
      className="arrow"
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
