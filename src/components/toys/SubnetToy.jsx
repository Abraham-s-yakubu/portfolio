import { useState } from 'react'
import { subnet } from '../../lib/net.js'

const ADDRESS = '192.168.10.77'

export default function SubnetToy() {
  const [prefix, setPrefix] = useState(24)
  const s = subnet(ADDRESS, prefix)

  return (
    <div className="toy">
      <h3>
        Slice {ADDRESS} /{prefix}
      </h3>
      <label htmlFor="prefix">Drag to move the line between network and host</label>
      <input id="prefix" type="range" min="8" max="30" value={prefix} onChange={(e) => setPrefix(Number(e.target.value))} />
      <div className="bits" aria-hidden="true">
        {[0, 8, 16, 24].map((start) => (
          <span key={start}>
            {[...s.bits.slice(start, start + 8)].map((bit, i) => (
              <b key={i} className={start + i < prefix ? 'net' : ''}>
                {bit}
              </b>
            ))}
          </span>
        ))}
      </div>
      <dl>
        <div>
          <dt>Mask</dt>
          <dd>{s.mask}</dd>
        </div>
        <div>
          <dt>Network</dt>
          <dd>{s.network}</dd>
        </div>
        <div>
          <dt>Broadcast</dt>
          <dd>{s.broadcast}</dd>
        </div>
        <div>
          <dt>Usable hosts</dt>
          <dd>{s.hosts.toLocaleString('en')}</dd>
        </div>
      </dl>
    </div>
  )
}
