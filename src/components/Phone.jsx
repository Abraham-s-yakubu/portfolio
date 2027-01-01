import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Real screens from the plugged-in app. Swipe, use the arrows, or the keyboard.
export default function Phone({ project, linked }) {
  const [page, setPage] = useState(0)
  const reel = useRef(null)
  const { screens } = project

  const go = (next) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    reel.current.scrollTo({ left: next * reel.current.clientWidth, behavior: reduced ? 'auto' : 'smooth' })
  }
  const onScroll = () => setPage(Math.round(reel.current.scrollLeft / reel.current.clientWidth))

  return (
    <div className="device">
      <div className={`phone${linked ? '' : ' is-off'}`}>
        <div className="screen">
          <div className="reel" ref={reel} onScroll={onScroll} tabIndex={linked ? 0 : -1} role="group" aria-label={`${project.name} screens`}>
            {screens.map((screen) => (
              <img key={screen.label} src={screen.src} alt={linked ? screen.alt : ''} width="600" height="1200" />
            ))}
          </div>
        </div>
      </div>
      <div className="screen-nav">
        <button type="button" onClick={() => go(page - 1)} disabled={!linked || page === 0} aria-label="Previous screen">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <p>
          {screens[page].label}
          <small>
            Screen {page + 1} of {screens.length}
          </small>
        </p>
        <button type="button" onClick={() => go(page + 1)} disabled={!linked || page === screens.length - 1} aria-label="Next screen">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
