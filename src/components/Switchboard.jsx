import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, CodeXml, ExternalLink } from 'lucide-react'
import { projects } from '../data/projects.js'

const SNAP = 60
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The hero: drag the cable (or tap a port) to bring a project up on the phone.
export default function Switchboard() {
  const [active, setActive] = useState(null)
  const [shown, setShown] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [hover, setHover] = useState(null)

  const rig = useRef(null)
  const jack = useRef(null)
  const sockets = useRef([])
  const plug = useRef(null)
  const cable = useRef(null)
  const sheath = useRef(null)
  // Physics lives in a ref so dragging never waits for a React render.
  const sim = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, frame: 0, active: null, touched: false, drag: false })

  const centre = (el) => {
    const a = el.getBoundingClientRect()
    const b = rig.current.getBoundingClientRect()
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 }
  }

  // Where the plug rests when it is not in a port.
  const rest = () => {
    const j = centre(jack.current)
    return { x: Math.min(j.x + 110, rig.current.clientWidth - 30), y: j.y + 52 }
  }

  const draw = useCallback(() => {
    const s = sim.current
    if (!jack.current) return
    const j = centre(jack.current)
    const start = { x: j.x, y: j.y + 14 }
    const end = { x: s.x, y: s.y - 38 }
    const slack = Math.max(46, Math.hypot(end.x - start.x, end.y - start.y) * 0.32)
    const d = `M${start.x} ${start.y} C${start.x} ${start.y + slack} ${end.x} ${end.y - slack} ${end.x} ${end.y}`
    cable.current.setAttribute('d', d)
    sheath.current.setAttribute('d', d)
    plug.current.style.transform = `translate(${s.x}px, ${s.y}px)`
  }, [])

  const run = useCallback(() => {
    const s = sim.current
    cancelAnimationFrame(s.frame)
    if (reducedMotion() || s.drag) {
      Object.assign(s, { x: s.tx, y: s.ty, vx: 0, vy: 0 })
      draw()
      return
    }
    let last = performance.now()
    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      s.vx += ((s.tx - s.x) * 190 - s.vx * 19) * dt
      s.vy += ((s.ty - s.y) * 190 - s.vy * 19) * dt
      s.x += s.vx * dt
      s.y += s.vy * dt
      draw()
      if (Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 0.6) {
        s.frame = requestAnimationFrame(step)
      } else {
        Object.assign(s, { x: s.tx, y: s.ty })
        draw()
      }
    }
    s.frame = requestAnimationFrame(step)
  }, [draw])

  const aim = useCallback(
    (index) => {
      const s = sim.current
      const p = index === null ? rest() : centre(sockets.current[index])
      s.tx = p.x
      s.ty = p.y
      s.active = index
      setActive(index)
      if (index !== null) setShown(index)
      run()
    },
    [run],
  )

  useLayoutEffect(() => {
    const s = sim.current
    const p = rest()
    Object.assign(s, { x: p.x, y: p.y, tx: p.x, ty: p.y })
    draw()
    const observer = new ResizeObserver(() => {
      const target = s.active === null ? rest() : centre(sockets.current[s.active])
      Object.assign(s, { x: target.x, y: target.y, tx: target.x, ty: target.y })
      draw()
    })
    observer.observe(rig.current)
    return () => observer.disconnect()
  }, [draw])

  // Plug in by itself once, so visitors see what the cable is for.
  useEffect(() => {
    const s = sim.current
    const timer = setTimeout(() => !s.touched && aim(0), 800)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(s.frame)
    }
  }, [aim])

  const nearest = (x, y) => {
    let best = null
    let distance = SNAP
    sockets.current.forEach((el, i) => {
      const c = centre(el)
      const d = Math.hypot(c.x - x, c.y - y)
      if (d < distance) [best, distance] = [i, d]
    })
    return best
  }

  const point = (e) => {
    const b = rig.current.getBoundingClientRect()
    return {
      x: Math.max(18, Math.min(b.width - 18, e.clientX - b.left)),
      y: Math.max(40, Math.min(b.height - 10, e.clientY - b.top)),
    }
  }

  const onPointerDown = (e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    const s = sim.current
    const p = point(e)
    Object.assign(s, { touched: true, drag: true, active: null, grabX: s.x - p.x, grabY: s.y - p.y })
    setActive(null)
    setDragging(true)
  }

  const onPointerMove = (e) => {
    const s = sim.current
    if (!s.drag) return
    const p = point(e)
    s.tx = p.x + s.grabX
    s.ty = p.y + s.grabY
    setHover(nearest(s.tx, s.ty))
    run()
  }

  const onPointerUp = () => {
    const s = sim.current
    if (!s.drag) return
    s.drag = false
    setDragging(false)
    setHover(null)
    const index = nearest(s.x, s.y)
    if (index !== null) return aim(index)
    // Dropped in mid air: the cable stays where you left it.
    s.active = null
  }

  const choose = (index) => {
    sim.current.touched = true
    aim(index)
  }

  const project = projects[shown]
  const linked = active !== null

  return (
    <header className="hero" id="top">
      <div className="hero-inner">
        <div className="intro">
          <h1>I build apps that help people stay safe online.</h1>
          <p>
            I’m Abraham S. Yakubu, a Python developer moving into network security. Drag the cable into a port, or tap one.
          </p>
        </div>

        <div className="rig" ref={rig}>
          <div className="jack" ref={jack}>
            <span>You</span>
            <i aria-hidden="true" />
          </div>
          <div className="switch" role="group" aria-label="Choose a project">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={`port${active === i ? ' is-linked' : ''}${hover === i ? ' is-near' : ''}`}
                style={{ '--accent': p.accent }}
                aria-pressed={active === i}
                onClick={() => choose(i)}
              >
                <span className="led" aria-hidden="true" />
                <span className="socket" ref={(el) => (sockets.current[i] = el)} aria-hidden="true" />
                <span className="port-name">{p.name}</span>
              </button>
            ))}
          </div>
          <svg className="wire" aria-hidden="true">
            <path ref={sheath} className="sheath" />
            <path ref={cable} className="core" />
          </svg>
          <div
            ref={plug}
            className={`plug${dragging ? ' is-dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            aria-hidden="true"
          >
            <span />
          </div>
        </div>

        <div className="readout" aria-live="polite">
          {linked ? (
            <>
              <h2>{project.name}</h2>
              <p>{project.line}</p>
              <div className="actions">
                <a className="btn btn-yellow" href={`#${project.id}`}>
                  <ArrowDown size={18} aria-hidden="true" /> Try it here
                </a>
                {project.live && (
                  <a className="btn btn-line" href={project.live} target="_blank" rel="noreferrer">
                    <ExternalLink size={18} aria-hidden="true" /> Open the app
                  </a>
                )}
                <a className="btn btn-line" href={project.code} target="_blank" rel="noreferrer">
                  <CodeXml size={18} aria-hidden="true" /> Code
                </a>
              </div>
            </>
          ) : (
            <>
              <h2>Not connected</h2>
              <p>Drop the plug into one of the four ports.</p>
            </>
          )}
        </div>

        <div className={`phone${linked ? '' : ' is-off'}`} style={{ '--accent': project.accent }}>
          <div className="screen">
            <img key={project.id} src={project.shot} alt={linked ? project.alt : ''} width="600" height="1200" />
          </div>
        </div>
      </div>
    </header>
  )
}
