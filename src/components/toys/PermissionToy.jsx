import { useState } from 'react'
import { Check, OctagonAlert, ShieldCheck, Hand, TriangleAlert } from 'lucide-react'
import { permissions, verdict } from '../../lib/permissions.js'

const icons = { idle: Hand, good: ShieldCheck, warn: TriangleAlert, bad: OctagonAlert }

export default function PermissionToy() {
  const [selected, setSelected] = useState([])
  const result = verdict(selected)
  const Icon = icons[result.tone]
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  return (
    <div className="toy">
      <h3>A loan app wants permission. Which ones?</h3>
      <div className="chips">
        {permissions.map((p) => (
          <button key={p.id} type="button" className="chip" aria-pressed={selected.includes(p.id)} onClick={() => toggle(p.id)}>
            {selected.includes(p.id) && <Check size={16} aria-hidden="true" />}
            {p.label}
          </button>
        ))}
      </div>
      <div className={`result is-${result.tone}`} role="status">
        <Icon size={28} aria-hidden="true" />
        <div>
          <strong>{result.title}</strong>
          <p>{result.text}</p>
        </div>
      </div>
    </div>
  )
}
