import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { buildTypes, checks, projects } from './content.js'
import Materials from './components/Materials.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Street from './components/Street.jsx'
import Planner from './components/Planner.jsx'
import Contact from './components/Contact.jsx'
import ContactUs from './components/ContactUs.jsx'

export default function App() {
  const [plan, setPlan] = useState({ type: 'home', floors: buildTypes.home.floors, area: buildTypes.home.start, finish: 'mid' })

  // Coming from another page with a #section in the address: go there once it exists.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.fonts.ready.then(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })))
  }, [])

  return (
    <>
      <Materials />
      <Header />
      <main>
        <Hero />
        <Services />
        <Street />
        {projects.length > 0 && (
          <section className="projects" id="projects">
            <h2>Recent projects</h2>
            <ul>
              {projects.map((p) => (
                <li key={p.name}>
                  <img src={p.photo} alt={`${p.name}, ${p.place}`} loading="lazy" />
                  <h3>{p.name}</h3>
                  <p>{[p.type, p.place, p.year, p.status].filter(Boolean).join(', ')}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        <Planner plan={plan} setPlan={setPlan} />
        <section className="checks" id="checks">
          <h2>What to ask a contractor before you sign</h2>
          <ul>
            {checks.map((c) => <li key={c.name}><h3>{c.name}</h3><p>{c.text}</p></li>)}
          </ul>
        </section>
        <Contact plan={plan} />
        <ContactUs />
      </main>
      <Footer />
    </>
  )
}
