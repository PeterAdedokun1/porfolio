// Oniko-style adire: tie-dye rings bound in a loose, hand-tied grid, like
// indigo cloth from Abeokuta. Rendered as static SVG so it ships in the HTML;
// the bloom-in is a CSS animation (see .adire-motif in globals.css).

const COLUMNS = 4;
const ROWS = 6;
const CELL = 120;

// Fixed offsets keep the grid hand-tied rather than machine-perfect, and keep
// server and client output identical.
const JITTER = [
  [6, -4], [-8, 5], [3, 9], [-5, -7], [9, 2], [-3, -9],
  [7, 6], [-9, 1], [2, -6], [-6, 8], [8, -3], [-2, 7],
  [5, 4], [-7, -5], [1, -8], [-4, 3], [9, -7], [-8, -2],
  [4, 8], [-1, -4], [6, 3], [-5, 6], [2, -2], [-7, 4],
];

const SIZES = [
  1.08, 0.7, 0.94, 0.62, 1.12, 0.84, 0.66, 1.0, 0.78, 1.1, 0.64, 0.92,
  0.88, 0.6, 1.05, 0.8, 0.98, 0.68, 1.1, 0.74, 0.9, 1.04, 0.62, 0.86,
];

const Motif = ({ cx, cy, scale }: { cx: number; cy: number; scale: number }) => (
  <>
    <circle cx={cx} cy={cy} r={50 * scale} strokeOpacity={0.18} strokeWidth={12} />
    <circle className="adire-ring" cx={cx} cy={cy} r={39 * scale} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="1.5 5" strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={27 * scale} strokeOpacity={0.32} strokeWidth={7} />
    <circle className="adire-ring adire-ring-reverse" cx={cx} cy={cy} r={15 * scale} strokeOpacity={0.6} strokeWidth={1.2} strokeDasharray="1 4" strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={5 * scale} fill="currentColor" fillOpacity={0.55} stroke="none" />
  </>
);

// Four small dots where the binding thread crossed between motifs.
const Stitch = ({ cx, cy }: { cx: number; cy: number }) => (
  <g fill="currentColor" fillOpacity={0.4} stroke="none">
    <circle cx={cx - 5} cy={cy} r={1.6} />
    <circle cx={cx + 5} cy={cy} r={1.6} />
    <circle cx={cx} cy={cy - 5} r={1.6} />
    <circle cx={cx} cy={cy + 5} r={1.6} />
  </g>
);

export default function AdirePattern({ className }: { className?: string }) {
  const cells = Array.from({ length: COLUMNS * ROWS }, (_, index) => {
    const column = index % COLUMNS;
    const row = Math.floor(index / COLUMNS);
    const [dx, dy] = JITTER[index];
    const rowShift = row % 2 === 1 ? CELL / 2 : 0;
    return {
      cx: column * CELL + CELL / 2 + rowShift + dx - CELL / 4,
      cy: row * (CELL * 0.86) + CELL / 2 + dy - 20,
      scale: SIZES[index],
      delay: (column + row) * 80,
    };
  });

  return (
    <svg
      viewBox={`0 0 ${COLUMNS * CELL} ${ROWS * CELL * 0.86}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className={className}
    >
      {cells.map(({ cx, cy, scale, delay }) => (
        <g
          key={`${cx}-${cy}`}
          className="adire-motif"
          style={{ "--delay": `${delay}ms` } as React.CSSProperties}
          fill="none"
          stroke="currentColor"
        >
          <Motif cx={cx} cy={cy} scale={scale} />
          <Stitch cx={cx + CELL / 2} cy={cy + CELL * 0.43} />
        </g>
      ))}
    </svg>
  );
}
