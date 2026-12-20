import { links } from '../links.js'
import { LogoRow } from './Logo.jsx'

export default function Footer({ home = '' }) {
  return (
    <footer>
      <a href={`${home}#top`} aria-label="Rollins Construction, home"><LogoRow /></a>
      <ul>
        {links.map(([href, label]) => <li key={href}><a href={`${home}${href}`}>{label}</a></li>)}
        <li><a href={`${home}#contact`}>Book a site visit</a></li>
        <li><a href="/privacy.html">Privacy policy</a></li>
      </ul>
      <p>Designed and built by <a href="https://okandasteven.me/" rel="noopener">okanda_steven</a> © 2026</p>
    </footer>
  )
}
