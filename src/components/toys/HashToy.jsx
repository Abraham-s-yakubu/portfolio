import { useEffect, useState } from 'react'
import { sha1Hex } from '../../lib/hash.js'

export default function HashToy() {
  const [text, setText] = useState('sunshine123')
  const [hash, setHash] = useState('')

  useEffect(() => {
    let current = true
    if (!text || !globalThis.crypto?.subtle) setHash('')
    else sha1Hex(text).then((h) => current && setHash(h))
    return () => (current = false)
  }, [text])

  const chars = hash || '·'.repeat(40)

  return (
    <div className="toy">
      <h3>See what leaves your device</h3>
      <label htmlFor="hash-input">Type a made-up password</label>
      <input id="hash-input" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" spellCheck="false" maxLength={64} />
      <p className="sr-only" aria-live="polite">
        {hash ? `Only ${hash.slice(0, 5)} would be sent.` : ''}
      </p>
      <div className="hash" aria-hidden="true">
        <span className="sent">
          {[...chars.slice(0, 5)].map((c, i) => (
            <b key={i}>{c}</b>
          ))}
        </span>
        {[...chars.slice(5)].map((c, i) => (
          <b key={i}>{c}</b>
        ))}
      </div>
      <p className="note">
        The 5 boxed characters are all BreachCheck sends. The other 35 are compared on your phone. This demo sends nothing.
      </p>
    </div>
  )
}
