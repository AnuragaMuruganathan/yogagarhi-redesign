// The gold spiral from the Yogagarhi logo, as a stroke that GSAP can draw.
function spiralPath(turns = 3.4, rMax = 46, c = 50) {
  const end = turns * Math.PI * 2;
  const pts: string[] = [];
  for (let t = 0.6; t <= end; t += 0.09) {
    const r = (rMax * t) / end;
    pts.push(`${(c + r * Math.cos(t)).toFixed(2)} ${(c + r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
}
const D = spiralPath();

export default function Spiral({ className, width = 1.6 }: { className?: string; width?: number }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path data-draw d={D} stroke="currentColor" strokeWidth={width} strokeLinecap="round" />
    </svg>
  );
}
