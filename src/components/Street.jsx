import { useRef } from 'react'
import { gsap, useGSAP, MOTION } from '../motion.js'
import { street } from '../content.js'
import Building from './Buildings.jsx'

export default function Street() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    // On wide screens the scroll walks you down the street. Elsewhere it is a plain swipe.
    mm.add(`${MOTION} and (min-width: 900px) and (min-height: 560px)`, () => {
      const el = root.current
      const track = el.querySelector('.street-track')
      const dist = () => track.scrollWidth - window.innerWidth
      el.classList.add('is-live')
      const size = () => { el.style.height = `${dist() + window.innerHeight}px` }
      size()
      const walk = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true, onRefreshInit: size },
      })
      gsap.to('.street-hills', { xPercent: -18, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4 } })
      el.querySelectorAll('.plot').forEach((plot, i) => {
        if (i === 0) return
        gsap.from(plot.querySelector('.rise'), {
          y: 420,
          ease: 'power2.out',
          scrollTrigger: { trigger: plot, containerAnimation: walk, start: 'left 96%', end: 'left 48%', scrub: true },
        })
      })
      return () => { el.classList.remove('is-live'); el.style.height = '' }
    })
  }, { scope: root })

  return (
    <section className="street" id="work" ref={root}>
      <div className="street-stage">
        <svg className="street-hills" viewBox="0 0 2400 300" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#e2b98a" d="M0 300V190C200 150 300 60 420 70S560 150 660 130 780 40 880 52 1080 170 1260 150 1500 70 1640 90 1900 180 2060 140 2300 90 2400 120V300Z" />
        </svg>
        <h2>What we build</h2>
        <div className="street-track" tabIndex="0" role="group" aria-label="Types of building, scrolls sideways">
          {street.map((s) => (
            <article className="plot" key={s.id}>
              <Building id={s.id} />
              <div className="plot-text">
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
