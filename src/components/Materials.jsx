// Shared gradients and textures. Rendered once per page, used by every drawing.
const Grad = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
    {stops.map(([o, c, a = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={a} />)}
  </linearGradient>
)

const STONES = [[0, 0, 21, '#bb9f79'], [22, 0, 15, '#a58761'], [38, 0, 22, '#c9b08c'], [0, 10, 13, '#a98c68'], [14, 10, 25, '#c2a781'], [40, 10, 20, '#98794f'], [0, 20, 26, '#cbb48f'], [27, 20, 17, '#ad9069'], [45, 20, 15, '#bda27c']]

export default function Materials() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <Grad id="plaster" stops={[[0, '#fbf4e6'], [1, '#e8d9bf']]} />
        <Grad id="plasterShade" stops={[[0, '#cdb899'], [1, '#b39c7c']]} />
        <Grad id="glass" x2={0.6} stops={[[0, '#b9d3da'], [0.42, '#6f97a6'], [0.43, '#557f90'], [1, '#274757']]} />
        <Grad id="glassLit" stops={[[0, '#ffe9bb'], [1, '#eeb061']]} />
        <Grad id="glassTall" x2={0.35} stops={[[0, '#c9dde0'], [0.35, '#86aab6'], [0.36, '#6c95a4'], [0.75, '#3f6a7c'], [1, '#2b4f60']]} />
        <Grad id="glassSide" stops={[[0, '#5a8292'], [1, '#1f3f4f']]} />
        <Grad id="under" stops={[[0, '#1c1208', 0.42], [1, '#1c1208', 0]]} />
        <Grad id="slab" stops={[[0, '#f7efe0'], [1, '#c9b698']]} />
        <Grad id="steel" x2={1} y2={0} stops={[[0, '#5c666b'], [0.4, '#aab4b8'], [1, '#3a4348']]} />
        <Grad id="tank" x2={1} y2={0} stops={[[0, '#2b3034'], [0.35, '#5b6368'], [1, '#15191c']]} />
        <Grad id="yellow" stops={[[0, '#f7c64a'], [1, '#d99a1f']]} />
        <Grad id="leaf" stops={[[0, '#7f9a55'], [1, '#3e5a35']]} />
        <Grad id="car" stops={[[0, '#f4f3ef'], [0.55, '#cfd2d1'], [1, '#8f9698']]} />
        <pattern id="tiles" width="12" height="9" patternUnits="userSpaceOnUse">
          <rect width="12" height="9" fill="#b4533a" />
          <path d="M0 0H12V2H0Z" fill="#7f3323" />
          <path d="M0 2V9M6 2V9" stroke="#97422d" strokeWidth="1.4" />
          <path d="M2 4V8M8 4V8" stroke="#cc6c4f" strokeWidth="1.6" />
        </pattern>
        <pattern id="mabati" width="8" height="40" patternUnits="userSpaceOnUse">
          <rect width="8" height="40" fill="#a3442f" />
          <path d="M1 0V40" stroke="#c86a50" strokeWidth="2" />
          <path d="M6 0V40" stroke="#7c3021" strokeWidth="2" />
        </pattern>
        <pattern id="stone" width="60" height="30" patternUnits="userSpaceOnUse">
          <rect width="60" height="30" fill="#82694c" />
          {STONES.map(([x, y, w, c]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height="9" fill={c} />)}
        </pattern>
        <pattern id="timber" width="120" height="9" patternUnits="userSpaceOnUse">
          <rect width="120" height="9" fill="#8a5a36" />
          <path d="M0 0H120V1.6H0Z" fill="#55341d" />
          <path d="M0 4.5H70M84 6.5H120" stroke="#a06e45" strokeWidth="1" />
        </pattern>
      </defs>
    </svg>
  )
}
