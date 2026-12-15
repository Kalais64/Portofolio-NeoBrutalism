// Voxel cat mascot: 14×12 pixel art with a darker extrusion layer behind it.
const ART = [
  '.KK........KK.',
  'KOOK......KOOK',
  'KOPOK....KOPOK',
  'KOOOOKKKKOOOOK',
  'KODOOODDOOODOK',
  'KOOOOOOOOOOOOK',
  'KOWWOOOOOOWWOK',
  'KOWEOOOOOOWEOK',
  'KOOOOOPPOOOOOK',
  'KOOOOKOOKOOOOK',
  '.KOOOOKKOOOOK.',
  '..KKKKKKKKKK..',
];
const COLORS = { K: '#1d2b53', O: '#ffb03b', D: '#e8762a', P: '#ff7eb6', W: '#ffffff', E: '#1d2b53' };
const EYE_ROWS = [6, 7];

const pixels = [];
ART.forEach((row, y) =>
  [...row].forEach((c, x) => {
    if (c !== '.') pixels.push({ x, y, c });
  })
);

export default function PixelCat({ size = 30, className = '' }) {
  return (
    <svg
      className={`pixel-cat ${className}`}
      width={size}
      height={(size * 13) / 15}
      viewBox="0 0 15 13"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* extrusion (voxel depth) */}
      <g transform="translate(1 1)" fill="#a8461f">
        {pixels.map((p) => (
          <rect key={`s${p.x}-${p.y}`} x={p.x} y={p.y} width="1" height="1" />
        ))}
      </g>
      <g>
        {pixels
          .filter((p) => !EYE_ROWS.includes(p.y) || !'WE'.includes(p.c))
          .map((p) => (
            <rect key={`f${p.x}-${p.y}`} x={p.x} y={p.y} width="1" height="1" fill={COLORS[p.c]} />
          ))}
      </g>
      <g className="pixel-cat-eyes">
        {pixels
          .filter((p) => EYE_ROWS.includes(p.y) && 'WE'.includes(p.c))
          .map((p) => (
            <rect key={`e${p.x}-${p.y}`} x={p.x} y={p.y} width="1" height="1" fill={COLORS[p.c]} />
          ))}
      </g>
    </svg>
  );
}
