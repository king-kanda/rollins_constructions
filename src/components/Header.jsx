import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { links } from '../links.js'
import { LogoRow } from './Logo.jsx'

// Which section the reader is in, so the bar can mark it.
function useCurrent(enabled) {
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    if (!enabled) return
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const href = `#${e.target.id}`
        setCurrent((now) => (e.isIntersecting ? href : now === href ? null : now))
      })
    }, { rootMargin: '-45% 0px -54% 0px' })
    document.querySelectorAll('main > section[id]').forEach((s) => seen.observe(s))
    return () => seen.disconnect()
  }, [enabled])
  return current
}

// `home` is '' on the main page and '/' on other pages, so section links still work there.
export default function Header({ home = '' }) {
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(null)
  const current = useCurrent(home === '')
  const list = useRef(null)
  const marker = useRef(null)
  const target = hover ?? current

  // The marker is the leg of the R. It slides to the link in use.
  useLayoutEffect(() => {
    const place = () => {
      const link = target && list.current.querySelector(`[data-to="${target}"]`)
      marker.current.style.opacity = link ? 1 : 0
      if (!link) return
      marker.current.style.width = `${link.offsetWidth}px`
      marker.current.style.transform = `translateX(${link.offsetLeft}px) skewX(24deg)`
    }
    place()
    document.fonts?.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [target])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 1100px)')
    const close = () => setOpen(false)
    window.addEventListener('keydown', esc)
    wide.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', esc)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className={open ? 'open' : ''}>
      <a className="home" href={`${home}#top`} aria-label="Rollins Construction, home"><LogoRow /></a>
      <button className="menu" type="button" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <i /><i />
      </button>
      <nav id="nav" aria-label="Main" onClick={(e) => e.target.closest('a') && setOpen(false)}>
        <div className="links" ref={list} onMouseLeave={() => setHover(null)}>
          <span className="marker" ref={marker} aria-hidden="true" />
          {links.map(([href, label]) => (
            <a key={href} data-to={href} href={`${home}${href}`} aria-current={current === href ? 'true' : undefined} onMouseEnter={() => setHover(href)}>{label}</a>
          ))}
        </div>
        <a className="book" href={`${home}#contact`}>Book a site visit</a>
      </nav>
    </header>
  )
}
