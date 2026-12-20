import { Acacia, range } from './parts.jsx'

// Nairobi across the plain, in logo coordinates with the ground at y=780.
// The landmark towers are drawn from photographs, then hazed by distance.
const BLOCKS = range(74).map((i) => {
  const r = (n) => (((Math.sin(i * 12.9 + n * 78.2) * 43758.5) % 1) + 1) % 1
  const x = -1150 + i * 48 + r(1) * 18
  return { x, w: 26 + r(2) * 30, h: 34 + r(3) * 82, c: ['#cfae8a', '#c7a98b', '#d6b994', '#bfa68f'][Math.floor(r(4) * 4)], k: r(5) }
})

const Block = ({ x, w, h, c, k }) => (
  <g>
    <rect x={x} y={780 - h} width={w} height={h} fill={c} />
    <rect x={x + w * 0.72} y={780 - h} width={w * 0.28} height={h} fill="#8d7663" opacity=".3" />
    <path stroke={k > 0.5 ? '#f3dfbd' : '#97806b'} strokeWidth={k > 0.5 ? 2 : 3} strokeDasharray={k > 0.5 ? '3 3' : undefined} opacity=".55"
      d={range(Math.max(1, Math.floor(h / 9) - 1)).map((i) => `M${x + 4} ${788 - h + i * 9}H${x + w * 0.7}`).join('')} />
    {k > 0.75 && <path stroke="#97806b" strokeWidth="1.5" d={`M${x + w / 2} ${780 - h}v-14`} />}
  </g>
)

const Prism = () => (
  <g>
    <path fill="#93a6a4" d="M192 780 188 742 196 716 189 690 195 664H216L222 690 215 716 222 742 218 780Z" />
    <path fill="#6f8788" opacity=".6" d="M206 780 210 742 203 716 210 690 206 664H216L222 690 215 716 222 742 218 780Z" />
    <path stroke="#c4cdc6" strokeWidth="1" opacity=".7" d={range(12).map((i) => `M191 ${672 + i * 9}H219`).join('')} />
  </g>
)

const UapTower = () => (
  <g>
    <path fill="#a7a498" d="M240 780V630H262V622H276V780Z" /><path fill="#7c7f79" d="M264 622H276V780H264Z" />
    <path stroke="#e9dcc2" strokeWidth="1.6" opacity=".8" d="M245 634V778M250 634V778M255 634V778M260 634V778" />
    <path stroke="#7c7f79" strokeWidth="2" d="M258 630V600" />
  </g>
)

const BritamTower = () => (
  <g>
    <path fill="#8b9c9d" d="M294 780 314 582H336L356 780Z" /><path fill="#647b80" d="M327 780 328 582H336L356 780Z" />
    <path stroke="#d9d8c8" strokeWidth="1.2" opacity=".7" d={range(19).map((i) => `M${313 - i} ${592 + i * 10}H${337 + i}`).join('')} />
    <path fill="#647b80" d="M314 582 325 566 336 582Z" />
    <path stroke="#647b80" strokeWidth="2.6" d="M325 568V524" /><path stroke="#647b80" strokeWidth="1.4" d="M325 524V506" />
  </g>
)

// Banded cylinder, flared crown, and the tent-shaped hall beside it.
const Kicc = () => (
  <g>
    <rect x="852" y="476" width="58" height="310" fill="#6b4438" />
    {range(28).map((i) => {
      const y = 484 + i * 10.6
      return <path key={i} fill="#b9795f" d={`M851 ${y}Q881 ${y + 3} 911 ${y}V${y + 6}Q881 ${y + 9} 851 ${y + 6}Z`} />
    })}
    <rect x="852" y="476" width="58" height="310" fill="url(#round)" />
    <path fill="#8a5646" d="M852 482 836 446Q881 434 926 446L910 482Q881 487 852 482Z" />
    <path stroke="#5a382e" strokeWidth="1.5" d="M858 482 846 445M866 483 858 442M874 484 870 441M882 484V440M890 484 894 441M898 483 906 442M904 482 918 445" />
    <path fill="#a46a55" d="M836 446Q881 434 926 446 881 453 836 446Z" />
    <path stroke="#6b4438" strokeWidth="2" d="M881 440V412" />
    <path fill="#7b5b48" d="M918 748H1000L976 786H942Z" /><path fill="#a3826a" d="M912 748Q948 728 956 694L962 694Q970 728 1006 748Z" />
    <path stroke="#6b4c3b" strokeWidth="1.2" fill="none" d="M957 696Q952 730 934 748M959 696V748M961 696Q966 730 984 748" />
  </g>
)

const SlabTower = () => (
  <g>
    <path fill="#a9b0aa" d="M1096 780V582L1116 566V780Z" /><path fill="#7d9196" d="M1116 780V566L1140 588V780Z" />
    <path stroke="#dfdccb" strokeWidth="1.3" opacity=".7" d={range(19).map((i) => `M1098 ${592 + i * 10}H1138`).join('')} />
    <path stroke="#7d9196" strokeWidth="2" d="M1116 568V536" />
  </g>
)

export default function Skyline() {
  return (
    <g>
      <path fill="#d9c3a2" d="M-3000 790V708C-1200 690-700 704-420 690C-340 668-300 690-240 676C-180 654-140 684-80 672C-20 656 20 682 90 680C220 690 420 676 640 682C900 690 1100 660 1240 668C1380 640 1500 676 1640 668C2400 690 4000 690 5000 690V790Z" />
      {BLOCKS.map((b) => <Block key={b.x} {...b} />)}
      <Prism /><UapTower /><BritamTower /><Kicc /><SlabTower />
      <rect x="-3000" y="640" width="8000" height="150" fill="url(#haze)" />
      <rect x="-3000" y="780" width="8000" height="45" fill="#75814f" />
      {/* Tree belt */}
      <path fill="#8c9468" d={`M-1200 825V772${range(100).map((i) => `q13 ${-8 - ((i * 5) % 4) * 4} 26 0`).join('')}V825Z`} />
      <path fill="#75814f" d={`M-1210 825V779${range(86).map((i) => `q15 ${-6 - ((i * 3) % 4) * 3} 30 0`).join('')}V825Z`} />
    </g>
  )
}

export const Foreground = () => (
  <g>
    <Acacia x={-150} y={784} s={0.62} /><Acacia x={1250} y={822} s={1} />
    {/* Building blocks stacked on site */}
    {range(3).flatMap((r) => range(5 - r).map((c) => (
      <g key={`${r}-${c}`}>
        <rect x={262 + r * 9 + c * 18} y={770 - r * 10} width="17" height="9.4" fill="#b7a68e" />
        <rect x={262 + r * 9 + c * 18} y={777 - r * 10} width="17" height="2.4" fill="#8d7c66" />
      </g>
    )))}
  </g>
)
