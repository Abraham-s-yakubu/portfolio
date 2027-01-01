import { useState } from 'react'
import { Cable, CodeXml, LayoutGrid, Link2, Mail, UserRound, MessageCircle, ExternalLink } from 'lucide-react'
import Switchboard from './components/Switchboard.jsx'
import HashToy from './components/toys/HashToy.jsx'
import PermissionToy from './components/toys/PermissionToy.jsx'
import SubnetToy from './components/toys/SubnetToy.jsx'
import ScamToy from './components/toys/ScamToy.jsx'
import { projects } from './data/projects.js'
import { indexOfHash } from './lib/route.js'
import { profile, skills, nextUp } from './data/profile.js'

const toys = { breachcheck: HashToy, loancheck: PermissionToy, netlab: SubnetToy, scambuster: ScamToy }

const links = [
  { href: '#projects', label: 'Projects', icon: LayoutGrid },
  { href: '#about', label: 'About', icon: UserRound },
  { href: '#contact', label: 'Contact', icon: MessageCircle },
]

export default function App() {
  // Which project is plugged in. Phones show only that one below the switch.
  const [shown, setShown] = useState(() => indexOfHash(window.location.hash, projects) ?? 0)

  return (
    <>
      <nav aria-label="Main">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <div className="tabs">
          {links.map(({ href, label, icon: Icon }) => (
            <a key={href} href={href}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </nav>

      <Switchboard shown={shown} onShow={setShown} />

      <main>
        <div id="projects">
          {projects.map((p, i) => {
            const Toy = toys[p.id]
            return (
              <section key={p.id} id={p.id} className={`band band-${p.id}${i === shown ? ' is-current' : ''}`} aria-labelledby={`${p.id}-title`}>
                <div className="band-inner">
                  <div className="story">
                    <h2 id={`${p.id}-title`}>{p.name}</h2>
                    <p className="lead">{p.about}</p>
                    <ul>
                      {p.facts.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <div className="actions">
                      {p.live && (
                        <a className="btn btn-ink" href={p.live} target="_blank" rel="noreferrer">
                          <ExternalLink size={18} aria-hidden="true" /> Open {p.name}
                        </a>
                      )}
                      <a className="btn btn-outline" href={p.code} target="_blank" rel="noreferrer">
                        <CodeXml size={18} aria-hidden="true" /> Read the code
                      </a>
                    </div>
                  </div>
                  <Toy />
                  <a className="btn btn-outline swap" href="#switch">
                    <Cable size={18} aria-hidden="true" /> Plug in another project
                  </a>
                </div>
              </section>
            )
          })}
        </div>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-inner">
            <div>
              <h2 id="about-title">From Python back ends to network security</h2>
              <p className="lead">
                I’ve built back ends with Django, FastAPI and Flask. Now I’m putting my time into networking, firewalls and
                network defence, and studying towards CCNA, Security+ and Fortinet.
              </p>
              <h3>Next on my lab bench</h3>
              <ul className="bench">
                {nextUp.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <dl className="skills">
              {skills.map(({ group, items }) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>
                    {items.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact">
        <h2>Let’s connect</h2>
        <p>Have a project, a role or a network lab to talk about? Find me here.</p>
        <div className="actions">
          <a className="btn btn-yellow" href={profile.github} target="_blank" rel="noreferrer">
            <CodeXml size={18} aria-hidden="true" /> GitHub
          </a>
          {profile.email && (
            <a className="btn btn-line" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" /> Email me
            </a>
          )}
          {profile.linkedin && (
            <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Link2 size={18} aria-hidden="true" /> LinkedIn
            </a>
          )}
        </div>
      </footer>
    </>
  )
}
