import { useState } from 'react'
import { Activity, Building2, CodeXml, ExternalLink, Globe, Network, ScanSearch, Server, ShieldHalf } from 'lucide-react'
import { labCables, labNodes } from '../data/profile.js'

const icons = {
  internet: Globe,
  firewall: ShieldHalf,
  dmz: Server,
  branch: Building2,
  switch: Network,
  wazuh: Activity,
  capture: ScanSearch,
  scripts: CodeXml,
}
const at = (id) => labNodes.find((n) => n.id === id)

// Tap a device to light the route traffic takes from the internet to reach it.
export default function LabMap() {
  const [selected, setSelected] = useState('firewall')
  const node = at(selected)

  return (
    <div className="lab" id="lab">
      <h3>The lab I’m building</h3>
      <p>A plan, not a finished network. Tap a device to see what it’s for.</p>
      <div className="map" role="group" aria-label="Lab network map">
        <svg aria-hidden="true">
          {labCables.map(({ id, from, to }) => {
            const a = at(from)
            const b = at(to)
            const line = { x1: `${a.x}%`, y1: `${a.y}%`, x2: `${b.x}%`, y2: `${b.y}%` }
            const on = node.path.includes(id)
            return (
              <g key={id}>
                <line {...line} className={`cable${id === 'vpn' ? ' is-vpn' : ''}${on ? ' is-on' : ''}`} />
                {on && <line {...line} className="flow" />}
              </g>
            )
          })}
        </svg>
        {labNodes.map((n) => {
          const Icon = icons[n.id]
          return (
            <button
              key={n.id}
              type="button"
              className={`node${n.built ? ' is-built' : ''}`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              aria-pressed={selected === n.id}
              onClick={() => setSelected(n.id)}
            >
              <Icon size={22} aria-hidden="true" />
              {n.name}
            </button>
          )
        })}
      </div>
      <div className="node-info" aria-live="polite">
        <h4>
          {node.name}
          {node.id !== 'internet' && <span className={`status${node.built ? ' is-built' : ''}`}>{node.built ? 'Built' : 'Planned'}</span>}
        </h4>
        <p>{node.text}</p>
        {node.link && (
          <a href={node.link} target="_blank" rel="noreferrer">
            <ExternalLink size={18} aria-hidden="true" /> Read the write-up
          </a>
        )}
      </div>
    </div>
  )
}
