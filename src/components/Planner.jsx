import { buildTypes, rates, stages } from '../content.js'
import { PlannedBuilding } from './Buildings.jsx'

const money = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(n < 1e7 ? 1 : 0)}M` : `${Math.round(n / 1e3)}K`)

export function estimate({ floors, area, finish }) {
  const r = rates[finish]
  return {
    low: money(r.low * area),
    high: money(r.high * area),
    weeks: Math.round(8 + 1.2 * Math.sqrt(area) + 3 * floors),
  }
}

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="choice">
        {options.map(([id, label]) => (
          <label key={id}>
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function Planner({ plan, setPlan }) {
  const t = buildTypes[plan.type]
  const e = estimate(plan)
  const set = (patch) => setPlan((p) => ({ ...p, ...patch }))

  return (
    <section className="plan" id="plan">
      <h2>Estimate your build</h2>
      <div className="plan-grid">
        <div className="plan-drawing">
          <dl className="result" aria-live="polite">
            <div><dt>Estimated cost</dt><dd>KES {e.low} to {e.high}</dd></div>
            <div><dt>Time on site</dt><dd>{e.weeks} weeks</dd></div>
          </dl>
          <PlannedBuilding type={plan.type} floors={plan.floors} perFloor={plan.area / plan.floors} finish={plan.finish} />
        </div>
        <div className="plan-form">
          <Choice legend="Building" name="type" value={plan.type} options={Object.entries(buildTypes).map(([k, v]) => [k, v.name])}
            onChange={(type) => set({ type, area: buildTypes[type].start, floors: buildTypes[type].floors })} />
          <Choice legend="Floors" name="floors" value={plan.floors} options={Array.from({ length: t.maxFloors }, (_, i) => [i + 1, String(i + 1)])}
            onChange={(floors) => set({ floors })} />
          <div className="field">
            <label htmlFor="area">Total floor area <output htmlFor="area">{plan.area.toLocaleString('en-KE')} m²</output></label>
            <input id="area" type="range" min={t.area[0]} max={t.area[1]} step="20" value={plan.area} onChange={(ev) => set({ area: +ev.target.value })} />
          </div>
          <div>
          <Choice legend="Finish" name="finish" value={plan.finish} options={Object.entries(rates).map(([k, v]) => [k, v.name])} onChange={(finish) => set({ finish })} />
          <p className="hint">{rates[plan.finish].text}</p>
          </div>
          <a className="btn" href="#contact">Send this estimate</a>
          <p className="hint">This is a guide based on market rates, not a quote. It leaves out land, approvals and professional fees.</p>
        </div>
      </div>

      <div className="programme">
        <h3>Construction schedule</h3>
        <p className="lead">Design and approvals usually take one to three months before work starts on site.</p>
        <ol>
          {stages.map((s) => {
            const from = Math.round(s.span[0] * e.weeks) + 1
            const to = Math.round((s.span[0] + s.span[1]) * e.weeks)
            return (
              <li key={s.name}>
                <div><h4>{s.name}</h4><p>{s.text}</p></div>
                <div className="bar">
                  <i style={{ left: `${s.span[0] * 100}%`, width: `${s.span[1] * 100}%` }} />
                  <span style={s.span[0] + s.span[1] > 0.7 ? { right: `${(1 - s.span[0]) * 100}%` } : { left: `${(s.span[0] + s.span[1]) * 100}%` }}>Weeks {from} to {to}</span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
