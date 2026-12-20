// Pieces the building drawings share: windows, railings, planting, cars.
// Light comes from the left. Ground is y=480 unless a piece says otherwise.
export const FRAME = '#2a3338'
export const SHADE = '#1c1208'
export const range = (n) => Array.from({ length: n }, (_, i) => i)

// The receding side wall: give it fractions across (0 to 1) and real heights,
// get back a polygon in perspective.
export const receding = (x0, x1, k, hz = 462) => (u0, y0, u1, y1) => {
  const p = (u, y) => `${(x0 + (x1 - x0) * u).toFixed(1)},${(hz + (y - hz) * (1 - (1 - k) * u)).toFixed(1)}`
  return `${p(u0, y0)} ${p(u1, y0)} ${p(u1, y1)} ${p(u0, y1)}`
}

export const Box = ({ x, y, w, h, fill, o }) => <rect x={x} y={y} width={w} height={h} fill={fill} opacity={o} />
export const Under = ({ x, y, w, h = 16 }) => <Box x={x} y={y} w={w} h={h} fill="url(#under)" />

export function Win({ x, y, w, h, lit, cols = 2, rows = 1, sill = true }) {
  const bars = range(cols - 1).map((i) => `M${x + (w * (i + 1)) / cols} ${y}v${h}`).join('')
    + range(rows - 1).map((i) => `M${x} ${y + (h * (i + 1)) / rows}h${w}`).join('')
  return (
    <g>
      <Box x={x - 3} y={y - 3} w={w + 6} h={h + 6} fill={FRAME} />
      <Box x={x} y={y} w={w} h={h} fill={lit ? 'url(#glassLit)' : 'url(#glass)'} />
      {lit
        ? <path fill="#fff6df" opacity=".7" d={`M${x} ${y}h${w * 0.16}q-2 ${h * 0.5} 2 ${h}H${x}ZM${x + w} ${y}h${-w * 0.16}q2 ${h * 0.5}-2 ${h}H${x + w}Z`} />
        : <path fill="#fff" opacity=".2" d={`M${x + w * 0.3} ${y}h${w * 0.22}L${x + w * 0.18} ${y + h}H${x}V${y + h * 0.9}Z`} />}
      <path stroke={FRAME} strokeWidth="2.4" fill="none" d={bars} />
      <Under x={x} y={y} w={w} h={h * 0.22} />
      {sill && <><Box x={x - 7} y={y + h + 3} w={w + 14} h={5} fill="url(#slab)" /><Under x={x - 5} y={y + h + 8} w={w + 10} h={7} /></>}
    </g>
  )
}

export const Rail = ({ x, y, w, h, glass }) => (
  <g>
    {glass
      ? <><Box x={x} y={y} w={w} h={h} fill="#cfe3e6" o={0.45} /><path fill="#fff" opacity=".35" d={`M${x + w * 0.3} ${y}h${w * 0.14}l${-h} ${h}h${-w * 0.14}Z`} /></>
      : <path stroke={FRAME} strokeWidth="1.6" d={range(Math.floor(w / 6) + 1).map((i) => `M${x + i * 6} ${y}v${h}`).join('')} />}
    <Box x={x - 1} y={y - 2} w={w + 2} h={3.4} fill={FRAME} />
  </g>
)

export const Acacia = ({ x, y = 480, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path fill="#4b3524" d="M-6 0C-3-34-5-60-9-76L-40-112-37-115-5-86C-3-98-6-112-12-128L-8-129C-1-114 2-100 3-88L34-120 38-117 8-74C4-52 6-26 8 0Z" />
    <path fill="#33492c" d="M-92-112C-84-130-50-128-40-138-20-152 22-150 36-138 62-140 90-126 92-110 60-102 30-108 0-104-34-100-66-102-92-112Z" />
    <path fill="url(#leaf)" d="M-88-116C-78-134-50-134-40-143-20-157 20-155 34-143 60-145 84-132 86-118 60-114 40-122 18-117-10-124-44-112-88-116Z" />
    <path fill="#a3b673" opacity=".7" d="M-62-128C-48-140-30-140-20-146-6-152 14-151 24-145 4-146-12-138-28-136-42-134-50-130-62-128ZM40-138C54-140 68-134 74-128 60-132 50-132 40-138Z" />
  </g>
)

export function Hedge({ x, w, h = 18 }) {
  const tops = (n) => range(n).map((i) => `q7 ${-h * (0.35 + ((i * 7) % 3) * 0.12)} 14 0`).join('')
  const n = Math.round(w / 14)
  return (
    <g>
      <path fill="#33492c" d={`M${x} 480V${480 - h * 0.7}${tops(n)}V480Z`} />
      <path fill="url(#leaf)" opacity=".85" d={`M${x + 3} 474V${482 - h * 0.7}${tops(n - 1)}V474Z`} />
    </g>
  )
}

export const Cypress = ({ x, h = 130 }) => (
  <g>
    <Box x={x - 3} y={468} w={6} h={12} fill="#4b3524" />
    <path fill="#33492c" d={`M${x} ${480 - h}C${x + 22} ${480 - h * 0.6} ${x + 22} 474 ${x} 474S${x - 22} ${480 - h * 0.6} ${x} ${480 - h}Z`} />
    <path fill="#6d8a4c" opacity=".7" d={`M${x - 2} ${488 - h}C${x - 20} ${480 - h * 0.55} ${x - 17} 464 ${x - 5} 470 ${x - 9} 440 ${x - 8} ${480 - h * 0.6} ${x - 2} ${488 - h}Z`} />
  </g>
)

export const Car = ({ x, fill = 'url(#car)' }) => (
  <g transform={`translate(${x} 480)`}>
    <ellipse cx="66" cy="-1" rx="70" ry="3" fill={SHADE} opacity=".35" />
    <path fill={fill} d="M2-12C0-24 4-30 16-32L32-34C44-48 52-52 70-52H86C98-52 106-46 114-34 126-32 132-28 132-12Z" />
    <path fill="url(#glass)" d="M38-34C47-45 54-48 66-48V-34ZM70-48H84C94-48 100-43 107-34H70Z" />
    <path stroke={SHADE} strokeOpacity=".35" strokeWidth="1" fill="none" d="M68-34V-13M34-33V-13M108-33V-13M6-22H130" />
    <Box x={2} y={-27} w={9} h={5} fill="#fff3cf" /><Box x={124} y={-28} w={7} h={5} fill="#a5301e" />
    {[30, 104].map((c) => <g key={c}><circle cx={c} cy="-11" r="11.5" fill="#1b1f22" /><circle cx={c} cy="-11" r="6" fill="#9aa3a6" /><circle cx={c} cy="-11" r="2" fill="#3a4348" /></g>)}
  </g>
)

export const Tank = ({ x, y }) => (
  <g>
    <rect x={x} y={y} width="34" height="34" rx="4" fill="url(#tank)" />
    <path fill="#15191c" d={`M${x + 8} ${y}l3-5h12l3 5Z`} />
    <path stroke="#15191c" opacity=".6" d={`M${x} ${y + 9}h34M${x} ${y + 17}h34M${x} ${y + 25}h34`} />
  </g>
)
