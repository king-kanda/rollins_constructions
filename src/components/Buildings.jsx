import { Acacia, Box, Car, Cypress, FRAME, Hedge, Rail, SHADE, Tank, Under, Win, range, receding } from './parts.jsx'

// Elevations with one receding side, in a 900x480 frame with the ground at y=480.
function House() {
  const q = receding(540, 640, 0.88)
  const g = receding(770, 812, 0.94)
  return (
    <>
      <Cypress x={846} h={150} /><Cypress x={878} h={118} /><Acacia x={112} s={1.15} />
      <polygon points={q(0, 214, 1, 480)} fill="url(#plasterShade)" />
      <polygon points={q(0.2, 262, 0.72, 332)} fill="url(#glassSide)" stroke={FRAME} strokeWidth="3" />
      <Box x={210} y={214} w={330} h={266} fill="url(#plaster)" />
      {/* Roof */}
      <polygon points="190,214 300,112 470,112 558,214" fill="url(#tiles)" />
      <polygon points="558,214 470,112 656,245" fill="url(#tiles)" />
      <polygon points="558,214 470,112 656,245" fill={SHADE} opacity=".34" />
      <path stroke="#d98468" strokeWidth="4" fill="none" d="M300 112H470L558 214" />
      <polygon points="190,213 558,213 558,223 190,223" fill="#f7efe0" />
      <polygon points="558,213 656,245 656,253 558,223" fill="#b9a587" />
      <Under x={210} y={223} w={330} h={20} />
      {/* Stone gable */}
      <Box x={210} y={222} w={140} h={258} fill="url(#stone)" />
      <polygon points="280,156 352,224 208,224" fill="url(#stone)" />
      <polygon points="280,142 376,232 360,232 280,158 200,232 184,232" fill="#f7efe0" />
      <path stroke={SHADE} opacity=".35" strokeWidth="5" fill="none" d="M204 235 280 164 356 235" />
      <circle cx="280" cy="198" r="10" fill={FRAME} /><path stroke="#8b9498" strokeWidth="1.5" d="M271 195h18M271 199h18M273 203h14" />
      <Box x={350} y={236} w={14} h={244} fill={SHADE} o={0.2} />
      <Win x={236} y={258} w={88} h={72} lit cols={3} />
      <Win x={232} y={378} w={96} h={72} cols={3} />
      {/* Balcony over the porch */}
      <Win x={388} y={252} w={130} h={86} cols={4} sill={false} />
      <Box x={362} y={352} w={178} h={128} fill="#d9c7a8" />
      <rect x="404" y="380" width="42" height="100" fill="url(#timber)" stroke={FRAME} strokeWidth="3" />
      <Box x={437} y={424} w={3} h={18} fill="#d9d9d4" />
      <Box x={450} y={380} w={12} h={100} fill="url(#glassLit)" />
      <Win x={476} y={392} w={42} h={56} lit />
      <Under x={362} y={352} w={178} h={40} />
      <Box x={358} y={339} w={192} h={13} fill="url(#slab)" />
      <Rail x={362} y={306} w={184} h={33} glass />
      {[364, 526].map((x) => <g key={x}><Box x={x} y={352} w={18} h={128} fill="url(#stone)" /><Box x={x + 12} y={352} w={6} h={128} fill={SHADE} o={0.3} /></g>)}
      <Box x={356} y={474} w={196} h={6} fill="#b9a587" />
      {/* Garage */}
      <polygon points={g(0, 356, 1, 480)} fill="url(#plasterShade)" />
      <Box x={590} y={356} w={180} h={124} fill="url(#plaster)" /><Under x={590} y={358} w={180} h={20} />
      <polygon points="782,344 826,351 826,361 782,357" fill="#b9a587" /><Box x={578} y={344} w={204} h={13} fill="url(#slab)" />
      <rect x="610" y="384" width="140" height="96" fill="url(#timber)" stroke={FRAME} strokeWidth="4" />
      <Under x={612} y={386} w={136} h={14} />
      <Box x={597} y={396} w={6} h={12} fill="#ffe2a0" /><Box x={757} y={396} w={6} h={12} fill="#ffe2a0" />
      <Car x={606} /><Hedge x={204} w={150} h={22} /><Hedge x={776} w={60} h={26} />
    </>
  )
}

function Flats() {
  const q = receding(600, 704, 0.9)
  return (
    <>
      <Acacia x={100} s={1.02} />
      {/* Roof */}
      <Box x={362} y={34} w={70} h={36} fill="url(#plaster)" /><Box x={356} y={30} w={82} h={6} fill="url(#slab)" />
      {[214, 254, 500].map((x) => <g key={x}><path stroke={FRAME} strokeWidth="3" d={`M${x + 4} 68V58M${x + 30} 68V58M${x} 58H${x + 34}`} /><Tank x={x} y={24} /></g>)}
      <polygon points="548,64 590,64 582,46 556,46" fill="url(#glass)" stroke={FRAME} />
      <polygon points={q(0, 64, 1, 480)} fill="url(#plasterShade)" />
      <Box x={180} y={64} w={420} h={416} fill="url(#plaster)" />
      {/* Stair core */}
      <Box x={350} y={64} w={82} h={360} fill="url(#stone)" /><Box x={420} y={64} w={12} h={360} fill={SHADE} o={0.22} />
      <Box x={376} y={78} w={30} h={340} fill="url(#glassTall)" />
      <path stroke={FRAME} strokeWidth="2" fill="none" d={'M376 78H406V418H376ZM391 78V418' + range(16).map((i) => `M376 ${98 + i * 20}H406`).join('')} />
      {range(6).map((f) => {
        const y = 366 - 58 * f
        return (
          <g key={f}>
            <polygon points={q(0, y + 52, 1, y + 57)} fill="#e0cfb1" />
            <polygon points={q(0.14, y + 12, 0.4, y + 44)} fill={f % 3 === 1 ? '#e2a85c' : 'url(#glassSide)'} stroke={FRAME} strokeWidth="2" />
            <polygon points={q(0.6, y + 12, 0.86, y + 44)} fill="url(#glassSide)" stroke={FRAME} strokeWidth="2" />
            {[200, 450].map((x, s) => (
              <g key={x}>
                <Box x={x} y={y + 2} w={130} h={50} fill="#a8937a" /><Box x={x} y={y + 2} w={12} h={50} fill={SHADE} o={0.28} />
                <Win x={x + 24} y={y + 10} w={62} h={42} lit={(f * 5 + s * 2) % 4 === 0} cols={3} sill={false} />
                <Box x={x + 100} y={y + 16} w={16} h={20} fill={(f + s) % 3 === 0 ? '#ffd98f' : '#3d5c69'} />
                <Under x={x} y={y + 2} w={130} h={16} />
                {(f * 3 + s) % 4 === 1 && <path fill="url(#leaf)" d={`M${x + 106} ${y + 50}q-10-18-4-22 4 2 6 10 2-14 8-14 2 10-4 26Z`} />}
                <Rail x={x - 4} y={y + 30} w={138} h={22} glass={f % 2 === 0} />
                <Box x={x - 8} y={y + 52} w={146} h={7} fill="url(#slab)" />
              </g>
            ))}
            <Box x={338} y={y + 2} w={8} h={50} fill="#b4533a" /><Box x={434} y={y + 2} w={8} h={50} fill="#b4533a" />
          </g>
        )
      })}
      <Box x={174} y={58} w={432} h={9} fill="url(#slab)" /><polygon points={q(0, 58, 1.04, 67)} fill="#a8937a" />
      {/* Shops */}
      <Box x={180} y={424} w={420} h={56} fill="#cdbb9d" />
      <Win x={200} y={438} w={130} h={42} lit cols={4} sill={false} /><Win x={452} y={438} w={130} h={42} lit cols={4} sill={false} />
      <Win x={368} y={434} w={46} h={46} sill={false} />
      <Under x={180} y={430} w={420} h={22} />
      <Box x={172} y={420} w={436} h={11} fill="#0e384e" /><Box x={172} y={420} w={436} h={2.5} fill="#41697d" />
      <Car x={446} fill="#a63c27" /><Hedge x={612} w={84} h={22} /><Acacia x={798} s={1.05} />
    </>
  )
}

function Office() {
  const q = receding(650, 762, 0.9)
  const lit = range(26).filter((i) => i % 3 === 0).map((i) => [(i * 7) % 10, (i * 5 + 3) % 11])
  const floorLine = (i) => { const [a, b] = q(0, 80 + i * 38.5, 1, 480).split(' '); return `M${a}L${b}` }
  const mullion = (i) => { const p = q((i + 1) / 7, 40, 1, 462).split(' '); return `M${p[0]}L${p[3]}` }
  return (
    <>
      <Acacia x={86} s={0.9} />
      {/* Podium */}
      <Box x={150} y={322} w={214} h={158} fill="url(#stone)" /><Box x={142} y={312} w={222} h={11} fill="url(#slab)" /><Under x={150} y={323} w={214} h={14} />
      <Win x={166} y={346} w={190} h={30} cols={7} sill={false} />
      <Win x={166} y={400} w={190} h={80} lit cols={5} sill={false} />
      <Box x={158} y={388} w={206} h={8} fill={FRAME} /><Under x={166} y={396} w={190} h={18} />
      {/* Plant on the roof */}
      <path stroke={FRAME} strokeWidth="3" d="M600 30V0M470 26V6" /><Box x={420} y={14} w={150} h={18} fill="#8f9a9d" />
      <path stroke="#68757a" strokeWidth="2" d={range(18).map((i) => `M${424 + i * 8} 16V30`).join('')} />
      {/* Side */}
      <polygon points={q(0, 40, 1, 480)} fill="url(#glassSide)" />
      <path stroke="#16303d" strokeWidth="2" fill="none" opacity=".75" d={range(10).map(floorLine).join('')} />
      <path stroke="#8fb0bb" strokeWidth="1" opacity=".45" fill="none" d={range(6).map(mullion).join('')} />
      {/* Curtain wall, with sky and neighbours reflected in it */}
      <Box x={364} y={40} w={286} h={440} fill="url(#glassTall)" />
      <path fill="#fff" opacity=".16" d="M388 250 470 40H540L420 350H388ZM560 40H590L440 424H410Z" />
      <path fill="#23404e" opacity=".28" d="M388 424V300H430V270H476V318H520V292H560V340H626V424Z" />
      {lit.map(([f, c]) => <Box key={`${f}-${c}`} x={389 + c * 21.5} y={50 + f * 38.5} w={20} h={27} fill="#ffdd9c" o={0.85} />)}
      <path stroke="#e8f1f2" opacity=".55" strokeWidth="1.2" d={range(12).map((i) => `M${388 + i * 21.5} 40V424`).join('')} />
      {range(10).map((i) => <g key={i}><Box x={388} y={77 + i * 38.5} w={238} h={8} fill="#2e5363" /><Box x={388} y={77 + i * 38.5} w={238} h={1.6} fill="#b9d3da" o={0.7} /></g>)}
      <Box x={364} y={40} w={24} h={440} fill="#f1e6d2" /><Box x={382} y={40} w={6} h={440} fill={SHADE} o={0.25} />
      <Box x={626} y={40} w={24} h={440} fill="#b4533a" /><Box x={626} y={40} w={5} h={440} fill="#d27a5c" />
      <Box x={356} y={30} w={300} h={12} fill="url(#slab)" /><polygon points={q(0, 30, 1.03, 42)} fill="#a8937a" />
      {/* Lobby */}
      <Box x={388} y={424} w={238} h={56} fill="#33474f" /><Win x={398} y={432} w={218} h={48} lit cols={8} sill={false} />
      <path stroke={FRAME} strokeWidth="4" d="M480 432V480M534 432V480" />
      <Box x={446} y={420} w={122} h={9} fill="url(#steel)" /><Under x={450} y={429} w={114} h={18} />
      <path stroke="#c8cfd1" strokeWidth="4" d="M454 429V480M560 429V480" />
      <Hedge x={652} w={112} h={20} /><Car x={196} fill="#35566a" /><Acacia x={812} s={0.92} />
    </>
  )
}

const Classroom = ({ x, y, h, lit }) => (
  <g>
    <Win x={x + 10} y={y + 18} w={42} h={h * 0.46} cols={3} rows={3} lit={lit} />
    <Win x={x + 104} y={y + 18} w={42} h={h * 0.46} cols={3} rows={3} lit={lit} />
    <rect x={x + 62} y={y + 14} width="32" height={h - 14} fill="#0e384e" stroke="#f1e6d2" strokeWidth="2.5" />
    <path stroke="#34617a" strokeWidth="1.5" fill="none" d={`M${x + 67} ${y + 20}h22v${h * 0.3}h-22ZM${x + 67} ${y + 26 + h * 0.3}h22v${h * 0.34}h-22Z`} />
  </g>
)

const Flag = () => (
  <g transform="translate(57 126)">
    <Box x={0} y={0} w={62} h={40} fill="#fff" />
    <Box x={0} y={0} w={62} h={11.5} fill="#161616" /><Box x={0} y={14} w={62} h={12} fill="#b3261e" /><Box x={0} y={28.5} w={62} h={11.5} fill="#1d6b35" />
    <path stroke="#fff" strokeWidth="1.6" d="M21 6 41 34M41 6 21 34" /><ellipse cx="31" cy="20" rx="6.5" ry="13" fill="#b3261e" />
    <path fill="#161616" d="M24.5 20q0-6 2-9 2 9 0 18-2-3-2-9ZM37.5 20q0-6-2-9-2 9 0 18 2-3 2-9Z" /><ellipse cx="31" cy="20" rx="1.8" ry="4" fill="#fff" />
  </g>
)

function School() {
  const q = receding(760, 812, 0.93)
  return (
    <>
      <Acacia x={818} s={0.85} />
      <polygon points={q(0, 236, 1, 480)} fill="url(#plasterShade)" />
      <Box x={120} y={236} w={640} h={244} fill="url(#plaster)" />
      <Box x={120} y={312} w={640} h={28} fill="#9c4631" /><Box x={120} y={438} w={640} h={32} fill="#9c4631" />
      {range(4).map((i) => <g key={i}><Classroom x={122 + i * 160} y={246} h={94} lit={i === 1} /><Classroom x={122 + i * 160} y={358} h={112} lit={i === 2} /></g>)}
      {/* Both corridors sit in shade */}
      <Under x={120} y={244} w={640} h={46} /><Under x={120} y={354} w={640} h={50} /><Box x={120} y={244} w={640} h={226} fill={SHADE} o={0.1} />
      <Rail x={122} y={306} w={636} h={34} />
      <Box x={112} y={340} w={656} h={14} fill="url(#slab)" /><Box x={104} y={470} w={672} h={10} fill="url(#slab)" />
      {range(9).map((i) => <g key={i}><Box x={118 + i * 79} y={244} w={11} h={226} fill="#f7efe0" /><Box x={126 + i * 79} y={244} w={4} h={226} fill="#b39c7c" /></g>)}
      <polygon points="92,238 136,168 744,168 790,238" fill="url(#mabati)" /><polygon points="790,238 744,168 832,250" fill="#74301f" />
      <path stroke="#d98468" strokeWidth="4" d="M136 168H744" />
      <Box x={90} y={236} w={702} h={8} fill="#f7efe0" /><polygon points="792,236 834,249 834,256 792,244" fill="#b9a587" />
      <Box x={52} y={120} w={5} h={360} fill="url(#steel)" /><circle cx="54.5" cy="117" r="4" fill="#d9a93a" /><Flag />
      <Hedge x={28} w={56} h={16} /><Hedge x={776} w={112} h={18} />
    </>
  )
}

const Home = ({ x, y, w, lit, h = 80 }) => (
  <g>
    <Box x={x + 14} y={y + 46} w={w - 28} h={h} fill="url(#plaster)" />
    <Win x={x + w * 0.2} y={y + 62} w={30} h={26} lit={lit} /><Win x={x + w * 0.6} y={y + 62} w={30} h={26} />
    <polygon points={`${x},${y + 48} ${x + w * 0.28},${y} ${x + w * 0.72},${y} ${x + w},${y + 48}`} fill="url(#tiles)" />
    <Box x={x} y={y + 46} w={w} h={6} fill="#f7efe0" /><Under x={x + 14} y={y + 52} w={w - 28} h={14} />
  </g>
)
const Wall = ({ x, w }) => (
  <g>
    <Box x={x} y={368} w={w} h={86} fill="url(#stone)" />
    {range(Math.ceil(w / 92)).map((i) => <g key={i}><Box x={x + i * 92} y={360} w={16} h={94} fill="#eadcc2" /><Box x={x + i * 92 + 11} y={360} w={5} h={94} fill="#b39c7c" /></g>)}
    <Box x={x} y={360} w={w} h={9} fill="url(#slab)" /><Under x={x} y={369} w={w} h={10} />
  </g>
)
const Excavator = () => (
  <g>
    <ellipse cx="798" cy="475" rx="82" ry="4" fill={SHADE} opacity=".4" />
    <rect x="736" y="446" width="124" height="28" rx="14" fill="#23282b" />
    {range(6).map((i) => <circle key={i} cx={752 + i * 18.4} cy="460" r="7.5" fill="#59646a" />)}
    <Box x={770} y={436} w={56} h={12} fill="#33393d" />
    <path fill="url(#yellow)" d="M748 436V404H786V392H848Q862 392 862 406V436Z" /><path fill="#b57b12" d="M748 428H862V436H748Z" />
    <path stroke="#8b5d0c" strokeWidth="2" d="M806 402h44M806 409h44M806 416h44" />
    <path fill="#2a3338" d="M748 404 754 352H792V404Z" /><path fill="url(#glass)" d="M753 400 758 358H774V400ZM778 358H788V400H778Z" />
    <path fill="url(#yellow)" d="M752 420 742 404 706 322 690 318 688 332 728 420Z" />
    <path fill="#c98a17" d="M690 318 704 324 684 408 670 406Z" />
    <path fill="#33393d" d="M668 402 688 408 690 428Q674 446 654 440L652 424Q662 424 668 402Z" />
    <path stroke="#c8cfd1" strokeWidth="4" d="M748 410 718 366M706 342 692 384" />
  </g>
)

function Road() {
  return (
    <>
      <Acacia x={250} y={400} s={0.9} /><Home x={24} y={250} w={190} lit /><Box x={412} y={424} w={200} h={30} fill="#8f8a80" /><Home x={470} y={262} w={170} h={122} /><Home x={680} y={246} w={200} lit />
      <Cypress x={454} h={150} /><Cypress x={664} h={170} />
      <Wall x={0} w={300} /><Wall x={628} w={272} />
      {/* Gatehouse and barrier */}
      <Box x={300} y={300} w={112} h={154} fill="url(#plaster)" /><Box x={300} y={400} w={112} h={54} fill="url(#stone)" /><Box x={402} y={300} w={10} h={154} fill={SHADE} o={0.25} />
      <Win x={318} y={330} w={72} h={48} lit cols={3} />
      <Box x={610} y={300} w={24} h={154} fill="url(#stone)" /><Box x={626} y={300} w={8} h={154} fill={SHADE} o={0.3} />
      <Under x={412} y={302} w={198} h={26} />
      <Box x={282} y={284} w={370} h={18} fill="#0e384e" /><Box x={282} y={284} w={370} h={3} fill="#41697d" />
      <Rail x={424} y={372} w={78} h={82} /><Box x={424} y={410} w={80} h={4} fill={FRAME} />
      <Box x={508} y={402} w={14} h={52} fill="#d99a1f" />
      <g transform="rotate(-24 515 408)">{range(6).map((i) => <Box key={i} x={515 + i * 17} y={404} w={17} h={7} fill={i % 2 ? '#fff' : '#b3261e'} />)}</g>
      <path stroke="#59646a" strokeWidth="5" fill="none" d="M150 456V214Q150 200 166 198H196" /><path fill="#ffe9b5" d="M180 196h28l-4 8h-20Z" />
      <Box x={0} y={452} w={900} h={6} fill="#d8cdb8" /><Box x={0} y={458} w={900} h={22} fill="#474b4d" />
      <path stroke="#eee6d2" strokeWidth="2.5" strokeDasharray="34 22" d="M0 470H900" />
      <Excavator />
    </>
  )
}
const ALL = { house: House, flats: Flats, office: Office, school: School, road: Road }

export default function Building({ id }) {
  const Draw = ALL[id]
  return (
    <svg className="building" viewBox="0 0 900 480" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g className="rise"><Draw /></g></svg>
  )
}

function Bay({ x, y, fh, door, type, finish, lit, balcony }) {
  const big = type === 'office' || finish === 'high'
  if (door) {
    return (
      <g>
        <rect x={x + 16} y={y + 16} width="30" height={fh - 16} fill="url(#timber)" stroke={FRAME} strokeWidth="2.6" />
        <Box x={x + 49} y={y + 16} w={8} h={fh - 16} fill="url(#glassLit)" />
        <Box x={x + 6} y={y + 8} w={58} h={6} fill="url(#slab)" /><Under x={x + 8} y={y + 14} w={54} h={14} />
      </g>
    )
  }
  return (
    <g>
      <Win x={x + (big ? 9 : 17)} y={y + 17} w={big ? 52 : 36} h={big ? 40 : 32} cols={big ? 3 : 2} lit={lit} sill={!balcony} />
      {balcony && <><Rail x={x + 5} y={y + 42} w={60} h={22} glass={finish === 'high'} /><Box x={x + 2} y={y + 64} w={66} h={6} fill="url(#slab)" /></>}
    </g>
  )
}

// The estimator's drawing: floors, width and finish all follow the inputs.
export function PlannedBuilding({ type, floors, perFloor, finish }) {
  const bays = Math.max(2, Math.min(6, Math.round(Math.sqrt(perFloor) / 3.6)))
  const bw = 70, fh = 72, sw = 58
  const w = bays * bw
  const x = (640 - w - sw) / 2
  const r = x + w // right edge of the front
  const top = 500 - floors * fh
  const q = receding(r, r + sw, 0.9, 484)
  const drop = (484 - top) * 0.1
  // The view pulls back as the building gets bigger.
  const zoom = Math.min(1.45, 460 / (w + sw), 400 / (floors * fh + 130))
  const doorBay = Math.floor(bays / 2)
  const rise = Math.min(96, w * 0.3)
  const hip = `${r + 16},2 ${x + w * 0.76},${-rise} ${r + sw + 14},${drop + 2}`
  return (
    <svg className="planned" viewBox="0 80 640 480" preserveAspectRatio="xMidYMax meet" role="img" aria-label={`Drawing of a ${floors}-floor building, ${bays} bays wide`}>
      <circle cx="450" cy="320" r="125" fill="#fdeccb" />
      <path fill="#dcbc92" d="M-2000 510V380C-1500 320-900 430-500 350C-300 320-120 440 0 400C70 370 130 330 200 350C270 370 300 420 380 410C460 400 500 340 560 350C680 370 760 430 900 400C1100 350 1500 330 2640 390V510Z" />
      <path fill="#a98257" d="M-2000 500H2640V560H-2000Z" /><path fill="#c8b596" d="M-2000 500H2640V507H-2000Z" />
      <g className="zoom" style={{ transform: `translate(320px, 500px) scale(${zoom}) translate(-320px, -500px)` }}>
        {finish !== 'basic' && <Acacia x={r + sw + 40} y={500} s={0.72} />}
        {finish === 'high' && <Acacia x={x - 34} y={500} s={0.66} />}
        {range(floors).map((f) => {
          const y = 500 - (f + 1) * fh
          const last = f === floors - 1
          return (
            <g key={f} className="floor">
              <polygon points={q(0, y, 1, y + fh)} fill="url(#plasterShade)" />
              <polygon points={q(0.22, y + 18, 0.76, y + 50)} fill={f % 2 ? '#e2a85c' : 'url(#glassSide)'} stroke={FRAME} strokeWidth="2.4" />
              <Box x={x} y={y} w={w} h={fh} fill="url(#plaster)" />
              {finish !== 'basic' && <Box x={x + doorBay * bw} y={y} w={bw} h={fh} fill="url(#stone)" />}
              {range(bays).map((b) => (
                <Bay key={b} x={x + b * bw} y={y} fh={fh} type={type} finish={finish} door={f === 0 && b === doorBay} lit={(f * 2 + b) % 3 === 0}
                  balcony={type === 'flats' && f > 0 && finish !== 'basic' && b !== doorBay} />
              ))}
              {!last && <Box x={x - 3} y={y - 2} w={w + 3} h={5} fill="url(#slab)" />}
              <Under x={x} y={y + (last ? 0 : 3)} w={w} h={12} />
            </g>
          )
        })}
        <g className="cap" style={{ transform: `translateY(${top}px)` }}>
          {type === 'home' ? (
            <>
              <polygon points={`${x - 20},2 ${x + w * 0.28},${-rise} ${x + w * 0.76},${-rise} ${r + 16},2`} fill="url(#tiles)" />
              <polygon points={hip} fill="url(#tiles)" /><polygon points={hip} fill={SHADE} opacity=".34" />
              <Box x={x - 20} y={0} w={w + 36} h={7} fill="#f7efe0" />
              <polygon points={`${r + 16},0 ${r + sw + 14},${drop} ${r + sw + 14},${drop + 7} ${r + 16},7`} fill="#b9a587" />
            </>
          ) : (
            <>
              {type === 'flats' ? <><Tank x={x + 20} y={-44} /><Tank x={x + 60} y={-44} /></> : <Box x={r - 92} y={-34} w={72} h={26} fill="#8f9a9d" />}
              <polygon points={`${r + 6},-10 ${r + sw + 6},${drop - 9} ${r + sw + 6},${drop + 3} ${r + 6},4`} fill="#a8937a" />
              <Box x={x - 7} y={-10} w={w + 13} h={14} fill="url(#slab)" />
            </>
          )}
        </g>
      </g>
    </svg>
  )
}
