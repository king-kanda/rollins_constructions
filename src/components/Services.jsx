import { useRef, useState } from 'react'
import { ScrollTrigger, useGSAP } from '../motion.js'
import { services } from '../content.js'
import Cutaway from './Cutaway.jsx'

export default function Services() {
  const root = useRef(null)
  const [active, setActive] = useState('design')

  useGSAP(() => {
    root.current.querySelectorAll('.service').forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 62%',
        end: 'bottom 62%',
        onToggle: (self) => self.isActive && setActive(el.dataset.id),
      })
    })
  }, { scope: root })

  return (
    <section className="services" id="services" ref={root}>
      <h2>Our services</h2>
      <div className="services-grid">
        <div className="services-drawing"><Cutaway active={active} /></div>
        <ul>
          {services.map((s) => (
            <li key={s.id} data-id={s.id} className={`service${active === s.id ? ' on' : ''}`} onMouseEnter={() => setActive(s.id)}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
