import { useState } from 'react'
import { buildTypes, contact, rates } from '../content.js'
import { estimate } from './Planner.jsx'

const describe = (p) => {
  const e = estimate(p)
  return `${buildTypes[p.type].name}, ${p.floors} ${p.floors === 1 ? 'floor' : 'floors'}, ${p.area} m², ${rates[p.finish].name.toLowerCase()} finish (guide: KES ${e.low} to ${e.high})`
}

const rules = {
  name: (v) => (v.trim() ? '' : 'Add your name so we know who to ask for.'),
  phone: (v) => (v.replace(/\D/g, '').length >= 9 ? '' : 'Add a phone number with at least 9 digits.'),
}

export default function Contact({ plan }) {
  const guide = estimate(plan)
  const [form, setForm] = useState({ name: '', phone: '', place: '', note: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)

  const change = (ev) => {
    const { name, value } = ev.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((x) => ({ ...x, [name]: '' }))
    setSent(null)
  }
  const blur = (ev) => {
    const { name, value } = ev.target
    if (value && rules[name]) setErrors((x) => ({ ...x, [name]: rules[name](value) }))
  }
  const submit = (ev) => {
    ev.preventDefault()
    const found = { name: rules.name(form.name), phone: rules.phone(form.phone) }
    setErrors(found)
    const bad = Object.keys(found).find((k) => found[k])
    if (bad) return document.getElementById(`c-${bad}`).focus()
    const text = [
      'Hello Rollins, I would like to book a site visit.',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.place.trim() && `Plot location: ${form.place.trim()}`,
      `Plan: ${describe(plan)}`,
      form.note.trim() && `Notes: ${form.note.trim()}`,
    ].filter(Boolean).join('\n')
    if (!contact.whatsapp) return setSent(text)
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  const field = (id, label, extra = {}) => {
    const Tag = extra.rows ? 'textarea' : 'input'
    return (
      <div className="field">
        <label htmlFor={`c-${id}`}>{label}</label>
        <Tag id={`c-${id}`} name={id} value={form[id]} onChange={change} onBlur={blur}
          aria-invalid={errors[id] ? true : undefined} aria-describedby={errors[id] ? `e-${id}` : undefined} {...extra} />
        {errors[id] && <p className="error" id={`e-${id}`}>{errors[id]}</p>}
      </div>
    )
  }

  const details = [
    ['Phone', contact.phone, contact.phone && `tel:${contact.phone.replace(/\s/g, '')}`],
    ['Email', contact.email, contact.email && `mailto:${contact.email}`],
    ['Office', contact.office],
    ['NCA registration', contact.nca],
  ].filter(([, value]) => value)

  return (
    <section className="contact" id="contact">
        <div className="contact-grid">
          <div>
            <h2>Book a site visit</h2>
            <p className="lead">Tell us where the plot is and what you want to build. We will call you to agree a date.</p>
            <h3>Your estimate</h3>
            <dl>
              <div><dt>Building</dt><dd>{buildTypes[plan.type].name}, {plan.floors} {plan.floors === 1 ? 'floor' : 'floors'}</dd></div>
              <div><dt>Size</dt><dd>{plan.area.toLocaleString('en-KE')} m², {rates[plan.finish].name.toLowerCase()} finish</dd></div>
              <div><dt>Guide cost</dt><dd>KES {guide.low} to {guide.high}</dd></div>
            </dl>
            <p className="change"><a href="#plan">Change the estimate</a></p>
            {details.length > 0 && <dl>
              {details.map(([k, v, href]) => (
                <div key={k}><dt>{k}</dt><dd>{href ? <a href={href}>{v}</a> : v}</dd></div>
              ))}
            </dl>}
          </div>
          <form onSubmit={submit} noValidate>
            {field('name', 'Your name', { autoComplete: 'name' })}
            {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
            {field('place', 'Plot location (optional)')}
            {field('note', 'Anything else (optional)', { rows: 3 })}
            <button className="btn" type="submit">{contact.whatsapp ? 'Send on WhatsApp' : 'Send enquiry'}</button>
            <p className="hint">We use these details to answer your enquiry. Read the <a href="/privacy.html">privacy policy</a>.</p>
            {sent && (
              <div className="sent" role="status">
                <p>This message was not sent, because the site has no WhatsApp number yet.</p>
                <pre>{sent}</pre>
              </div>
            )}
          </form>
        </div>
    </section>
  )
}
