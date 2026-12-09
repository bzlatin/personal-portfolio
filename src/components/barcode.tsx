/** A strip of bars that encodes `text` at eight bits per character. */
export function Barcode({ text, className }: { text: string; className?: string }) {
  const bits = Array.from(text).flatMap((char) =>
    char.charCodeAt(0).toString(2).padStart(8, "0").split("").map(Number),
  );
  return (
    <svg
      className={className}
      viewBox={`0 0 ${bits.length} 10`}
      preserveAspectRatio="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {bits.map((bit, i) =>
        bit ? <rect key={i} x={i} y={0} width={0.72} height={10} fill="currentColor" /> : null,
      )}
    </svg>
  );
}
