import { useState } from 'react'
import { CodeXml, Network } from 'lucide-react'
import { profile, skills } from '../data/profile.js'
import { projects } from '../data/projects.js'

// A link to the project already in the address would not fire "hashchange", so send it by hand.
const reopen = (id) => {
  if (window.location.hash === `#${id}`) window.dispatchEvent(new HashChangeEvent('hashchange'))
}

export default function SkillExplorer() {
  const [selected, setSelected] = useState('React')

  return (
    <div className="skills">
      <p>Tap a skill to see where it shows up.</p>
      {skills.map(({ group, items }) => {
        const skill = items.find((s) => s.name === selected)
        return (
          <div key={group}>
            <h3>{group}</h3>
            <div className="skill-row">
              {items.map((s) => (
                <button key={s.name} type="button" className="skill" aria-pressed={selected === s.name} onClick={() => setSelected(s.name)}>
                  {s.name}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {skill && (
                <div className="proof">
                  <p>
                    <strong>{skill.name}.</strong> {skill.note}
                  </p>
                  {(skill.apps || skill.repos || skill.lab) && (
                    <ul>
                      {skill.apps?.map((id) => {
                        const app = projects.find((p) => p.id === id)
                        return (
                          <li key={id}>
                            <a href={`#${id}`} style={{ '--accent': app.accent }} onClick={() => reopen(id)}>
                              <i aria-hidden="true" />
                              {app.name}
                            </a>
                          </li>
                        )
                      })}
                      {skill.repos?.map((name) => (
                        <li key={name}>
                          <a href={`${profile.github}/${name}`} target="_blank" rel="noreferrer">
                            <CodeXml size={16} aria-hidden="true" />
                            {name}
                          </a>
                        </li>
                      ))}
                      {skill.lab && (
                        <li>
                          <a href="#lab">
                            <Network size={16} aria-hidden="true" />
                            See the lab plan
                          </a>
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
