// One plot drawn in section. Each group is a trade; the active one fills with colour.
export default function Cutaway({ active }) {
  const g = (id) => ({ className: `part${active === id ? ' on' : ''}` })
  return (
    <svg className="cutaway" viewBox="0 0 760 600" role="img" aria-label="Cutaway drawing of a house and its plot, highlighting the selected service">
      <path className="soil" d="M-3000 470H3000V600H-3000Z" />

      <g {...g('civil')}>
        <path className="solid" d="M580 470H3000V492H580Z" />
        <path d="M580 492H3000M598 508H3000M610 481H638M666 481H694M722 481H750" />
        <circle className="solid" cx="612" cy="530" r="17" />
        <circle cx="612" cy="530" r="10" />
      </g>

      <g {...g('build')}>
        <path className="solid" d="M130 470H420V484H130ZM120 520H170V534H120ZM250 520H300V534H250ZM380 520H430V534H380ZM138 484H152V520H138ZM268 484H282V520H268ZM398 484H412V520H398Z" />
        <path className="solid" d="M130 210H142V470H130ZM408 210H420V470H408ZM142 336H408V348H142ZM130 206H420V218H130ZM268 218H278V336H268Z" />
      </g>

      <g {...g('roof')}>
        <path className="solid" d="M100 206 275 84 450 206H424L275 102 126 206Z" />
        <path d="M150 206 275 118 400 206M275 118V206M212 162 240 206M338 162 310 206" />
        <path className="solid" d="M338 92H364V146L338 128Z" />
      </g>

      <g {...g('interior')}>
        <path className="solid" d="M300 424H400V468H300ZM300 372H356V396H300Z" />
        <path d="M325 424V468M350 424V468M375 424V468" />
        <path className="solid" d="M156 312H244V334H156ZM156 296H166V334H156Z" />
        <path className="solid" d="M356 250H398V334H356Z" />
        <path d="M377 250V334M166 468V440H196V468M182 440V420M176 420H188" />
        <path d="M204 468V450H222V432H240V414H258V396H276V378H290V348" />
      </g>

      <g {...g('mep')}>
        <path className="pipe" d="M402 60V196M402 240V330M402 356V500H520V530M300 300H402M330 412H402" />
        <path className="solid" d="M376 24H428V66H376Z" />
        <path className="pipe" d="M148 458V228H262M205 228V242M148 358H340V370M222 358V372" />
        <path className="solid" d="M196 242H214L210 252H200ZM213 372H231L227 382H217ZM494 530H546V570H494Z" />
      </g>

      <g {...g('extend')}>
        <path d="M420 326 540 350V470H420" />
        <path className="solid" d="M414 314 556 342V354L414 326Z" />
        <path className="solid" d="M528 352H540V470H528Z" />
        <path d="M446 372H504V470M446 372V470M475 372V470M446 420H504" />
      </g>

      <g {...g('external')}>
        <path className="solid" d="M24 392H40V470H24ZM18 384H46V392H18ZM562 392H578V470H562ZM556 384H584V392H556Z" />
        <path d="M40 404H92V470M50 404V470M60 404V470M70 404V470M80 404V470" />
        <path className="solid" d="M46 470H128V478H46Z" />
        <path d="M106 470V420" />
        <circle className="solid" cx="106" cy="404" r="20" />
      </g>

      <g {...g('design')}>
        <path d="M130 552H420M130 543V561M420 543V561" />
        <path d="M66 84V470M56 84H76M56 470H76M60 206H72M60 342H72" />
        <path strokeDasharray="10 6 2 6" d="M136 70V572M414 70V572M275 70V572" />
        <circle className="solid" cx="136" cy="585" r="12" />
        <circle className="solid" cx="275" cy="585" r="12" />
        <circle className="solid" cx="414" cy="585" r="12" />
      </g>
    </svg>
  )
}
