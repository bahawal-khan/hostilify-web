// Decorative, deterministic QR-style pattern for the demo move-in pass (not a real QR code).
export function QR({ value, size = 160 }: { value: string; size?: number }) {
  const N = 25;
  let seed = 0;
  for (const ch of value) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const cells: boolean[][] = Array.from({ length: N }, () => Array.from({ length: N }, () => rnd() > 0.52));
  const finder = (x: number, y: number) => {
    for (let i = -1; i <= 7; i++)
      for (let j = -1; j <= 7; j++) {
        const xx = x + i, yy = y + j;
        if (xx < 0 || yy < 0 || xx >= N || yy >= N) continue;
        const edge = i === 0 || i === 6 || j === 0 || j === 6;
        const core = i >= 2 && i <= 4 && j >= 2 && j <= 4;
        cells[yy][xx] = i >= 0 && i <= 6 && j >= 0 && j <= 6 && (edge || core);
      }
  };
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
  const s = size / N;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Move-in pass code" className="rounded-xl bg-white p-2">
      <g transform={`scale(${0.94}) translate(${size * 0.03} ${size * 0.03})`}>
        {cells.map((row, y) => row.map((on, x) => on && <rect key={`${x}-${y}`} x={x * s} y={y * s} width={s + 0.4} height={s + 0.4} fill="#0f172a" rx={s * 0.15} />))}
      </g>
    </svg>
  );
}
