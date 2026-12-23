import { contact, telLink } from '../content.js'

export default function ContactUs() {
  const ways = [
    contact.phone && { name: 'Phone', value: contact.phone, href: telLink(contact.phone) },
    contact.email && { name: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    contact.office && { name: 'Office', value: contact.office },
    contact.nca && { name: 'NCA registration', value: contact.nca },
  ].filter(Boolean)
  if (!ways.length) return null

  return (
    <section className="reach" id="contact-us">
      <h2>Contact us</h2>
      <ul>
        {ways.map((w) => (
          <li key={w.name}>
            <h3>{w.name}</h3>
            {w.href ? <a href={w.href}>{w.value}</a> : <p>{w.value}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}
