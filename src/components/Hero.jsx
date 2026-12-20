import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MOTION } from '../motion.js'
import Skyline, { Foreground } from './Skyline.jsx'

// World coordinates match the logo file, so the building in the scene is the mark itself.
const PANE = { x: 472.5, y: 463 }
const HOOK = { x: 598, y: 336 }

// Where the camera stands before the scroll, for any screen shape.
// The crane has to clear the header on wide screens and the buttons on tall ones.
function wideShot(w, h, copyBottom, head) {
  const aspect = w / h
  if (aspect < 0.9) {
    const free = Math.max(200, h - copyBottom - 10)
    const vh = Math.max(640 / aspect, (695 * h) / free)
    const vw = vh * aspect
    return { w: vw, cx: vw > 700 ? Math.max(655, 1078 - vw / 2) : 655, cy: 895 - vh / 2 }
  }
  // The wall stands 45% across, which leaves the left side clear for the headline.
  const vw = Math.max(1280, ((695 * h) / (h - head)) * aspect)
  return { w: vw, cx: 383 + vw * 0.05, cy: 895 - vw / aspect / 2 }
}

export default function Hero() {
  const root = useRef(null)
  const scene = useRef(null)

  useGSAP(() => {
    const svg = scene.current
    const copy = root.current.querySelector('.hero-copy')
    const cam = { t: 0 }
    const bar = document.querySelector('header')
    const draw = () => {
      const W = svg.clientWidth
      const H = svg.clientHeight
      if (!W || !H) return
      const head = bar.offsetHeight
      const a = wideShot(W, H, copy.offsetTop + copy.offsetHeight, head)
      const end = 13 * Math.min(1, W / H)
      const w = a.w * (end / a.w) ** cam.t
      const k = (w - end) / (a.w - end)
      const h = (w * H) / W
      const cx = PANE.x + (a.cx - PANE.x) * k
      const cy = PANE.y + (a.cy - PANE.y) * k
      svg.setAttribute('viewBox', `${cx - w / 2} ${cy - h / 2} ${w} ${h}`)
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(svg)

    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      root.current.classList.add('is-live')
      // The mark goes up the way a building does: wall, roof, chimney, windows, ramp.
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.s-wall', { attr: { y: 780, height: 0 }, duration: 0.8 }, 0.1)
        .from('.s-load', { x: 760, duration: 1.15, ease: 'power2.inOut' }, 0.2)
        .from('.s-trolley', { x: 760, duration: 1.15, ease: 'power2.inOut' }, 0.2)
        .from('.s-load', { y: -30, duration: 0.4, ease: 'power2.in' }, 1.3)
        .from('.s-cable', { attr: { y2: 306 }, duration: 0.4, ease: 'power2.in' }, 1.3)
        .from('.s-hook', { y: -30, duration: 0.4, ease: 'power2.in' }, 1.3)
        .from('.s-chimney', { attr: { y: 432, height: 0 }, duration: 0.35 }, 1.75)
        .from('.s-pane', { opacity: 0, duration: 0.15, stagger: 0.09, ease: 'none' }, 2)
        .from('.s-ramp', { attr: { points: '602,622 755,622 755,622 602,622' }, duration: 0.7 }, 1.75)
        .to('.s-cable', { attr: { y2: 306 }, duration: 0.8, ease: 'power2.inOut' }, 2.3)
        .to('.s-hook', { y: -30, duration: 0.8, ease: 'power2.inOut' }, 2.3)
        .to('.s-trolley', { x: 210, duration: 1.8, ease: 'power1.inOut' }, 2.7)

      gsap.set('.hero-line', { autoAlpha: 0, y: 40 })
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
        .to('.hero-copy', { autoAlpha: 0, y: -60, duration: 0.14, ease: 'none' }, 0.02)
        .to(cam, { t: 1, duration: 0.68, ease: 'power1.inOut', onUpdate: draw }, 0)
        .to('.s-pane', { fill: '#b54c30', duration: 0.2, ease: 'none' }, 0.48)
        .to('.hero-line', { autoAlpha: 1, y: 0, duration: 0.12, ease: 'power2.out' }, 0.56)
        .to({}, { duration: 0.16 })

      return () => {
        root.current?.classList.remove('is-live')
        cam.t = 0
        draw()
      }
    })
    // The built page arrives before this script. Show the scene once the camera is set.
    document.documentElement.classList.remove('booting')
    document.fonts?.ready.then(() => { draw(); ScrollTrigger.refresh() })
    return () => ro.disconnect()
  }, { scope: root })

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-stage">
        <svg ref={scene} className="scene" viewBox="0 200 1250 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bfd3d3" />
              <stop offset=".5" stopColor="#e6ddc6" />
              <stop offset="1" stopColor="#f9d7a2" />
            </linearGradient>
            <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f8dcae" stopOpacity="0" />
              <stop offset="1" stopColor="#f8dcae" stopOpacity=".75" />
            </linearGradient>
            <linearGradient id="round">
              <stop offset="0" stopColor="#ffe6c0" stopOpacity=".35" />
              <stop offset=".35" stopColor="#ffe6c0" stopOpacity="0" />
              <stop offset="1" stopColor="#2b1710" stopOpacity=".5" />
            </linearGradient>
            <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#b98d5e" />
              <stop offset="1" stopColor="#8d6238" />
            </linearGradient>
            <linearGradient id="mark" gradientUnits="userSpaceOnUse" x1="383" y1="340" x2="800" y2="640">
              <stop offset="0" stopColor="#154a66" />
              <stop offset="1" stopColor="#0a2c3e" />
            </linearGradient>
            <radialGradient id="sun">
              <stop offset="0" stopColor="#fff6df" />
              <stop offset=".55" stopColor="#fdeccb" stopOpacity=".85" />
              <stop offset="1" stopColor="#fdeccb" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="-3000" y="-1400" width="8000" height="1500" fill="#bfd3d3" />
          <rect x="-3000" y="90" width="8000" height="710" fill="url(#sky)" />
          <circle cx="760" cy="520" r="330" fill="url(#sun)" />
          <path fill="#fff" opacity=".45" d="M1080 420q40-20 84-8 34-24 80-4 50-4 66 12ZM420 236q36-14 74-6 30-18 62-2 40-4 54 8Z" />
          <Skyline />
          {/* Crane */}
          <g stroke="#0e384e" fill="none" strokeWidth="5">
            <path d="M1012 817V262M1040 817V262" />
            <path strokeWidth="2.5" d={Array.from({ length: 19 }, (_, i) => `M1012 ${800 - i * 28}L1040 ${772 - i * 28}M1040 ${800 - i * 28}L1012 ${772 - i * 28}`).join('')} />
            <path d="M520 290H1170M560 270H1012M520 290 560 270" />
            <path strokeWidth="2.5" d={Array.from({ length: 22 }, (_, i) => `M${560 + i * 20} ${i % 2 ? 270 : 290}L${580 + i * 20} ${i % 2 ? 290 : 270}`).join('')} />
            <path strokeWidth="3" d="M1026 216 700 270M1026 216 1160 290M1012 262 1026 216 1040 262" />
          </g>
          <rect x="996" y="804" width="60" height="18" fill="#0e384e" />
          <rect x="1110" y="286" width="56" height="44" fill="#0e384e" />
          <rect x="1042" y="292" width="34" height="38" fill="#c85b3e" />
          {/* Ground: a level terrace, then the fall the ramp runs down */}
          <path fill="url(#soil)" d="M-3000 780H640L760 817H5000V920H-3000Z" />
          <rect x="-3000" y="919" width="8000" height="1700" fill="#8d6238" />
          <path fill="#7b5430" opacity=".35" d="M-3000 846H600L760 872H5000V920H-3000Z" />
          <path fill="#8f6640" opacity=".45" d="M383 780H529L700 832H560Z" />
          <Foreground />
          {/* The mark */}
          <g className="s-trolley">
            <rect x={HOOK.x - 16} y="288" width="32" height="10" fill="#0e384e" />
            <line className="s-cable" x1={HOOK.x} x2={HOOK.x} y1="296" y2={HOOK.y} stroke="#0e384e" strokeWidth="2.5" />
            <path className="s-hook" d={`M${HOOK.x - 7} ${HOOK.y - 8}h14l-7 12z`} fill="#0e384e" />
          </g>
          <rect className="s-wall" x="383" y="500" width="146" height="280" fill="url(#mark)" />
          <rect className="s-chimney" x="473" y="365" width="44" height="80" fill="#13435c" />
          <g className="s-load">
            <path fill="url(#mark)" d="M383 501 598 336 814 503 671 613H529L671 503H383Z" />
          </g>
          {[[464, 455, 17, 16], [490, 455, 16, 16], [464, 478, 17, 17], [490, 478, 16, 17]].map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} className="s-pane" x={x} y={y} width={w} height={h} fill="#c85b3e" />
          ))}
          <polygon className="s-ramp" points="602,622 755,622 919,817 743,817" fill="#c85b3e" />
        </svg>

        <div className="hero-copy">
          <h1>We build houses, apartments and offices in Kenya.</h1>
          <p>Rollins Construction also handles the drawings, the approvals and the finishes.</p>
          <div className="actions">
            <a className="btn" href="#contact">Book a site visit</a>
            <a className="btn btn-line" href="#plan">Get an estimate</a>
          </div>
        </div>

        <div className="hero-line">
          <p>Bring your drawings and we will price them. If you only have a plot, we start with the design.</p>
          <a className="btn btn-light" href="#contact">Book a site visit</a>
        </div>
      </div>
    </section>
  )
}
