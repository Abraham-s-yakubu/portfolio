import { useState } from 'react'
import { CircleCheck, CircleX, RotateCcw } from 'lucide-react'

// All three messages are made up for this demo.
const messages = [
  {
    from: '+234 800 000 0000',
    text: 'Dear customer, your account will be BLOCKED today. Verify your BVN now: bank-verify.example/login',
    scam: true,
    why: 'A deadline, a threat and a link that asks for your BVN. Banks don’t collect it this way.',
  },
  {
    from: 'Ada',
    text: 'Running ten minutes late. Please order for me, I’ll pay you back when I get there.',
    scam: false,
    why: 'No link, no code, no pressure to send money to a new account.',
  },
  {
    from: 'Unknown number',
    text: 'Hello, I sent a 6 digit code to your phone by mistake. Kindly send it back to me.',
    scam: true,
    why: 'That code is the key to your account. Someone is trying to sign in as you.',
  },
]

export default function ScamToy() {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const message = messages[index]
  const done = index === messages.length

  const pick = (isScam) => {
    setAnswer(isScam)
    if (isScam === message.scam) setScore((n) => n + 1)
  }
  const next = () => {
    setIndex((i) => i + 1)
    setAnswer(null)
  }
  const restart = () => {
    setIndex(0)
    setAnswer(null)
    setScore(0)
  }

  if (done) {
    return (
      <div className="toy">
        <h3>
          You got {score} of {messages.length}
        </h3>
        <p className="note">The full app has lessons for calls, emails and fake websites too.</p>
        <button type="button" className="btn btn-ink" onClick={restart}>
          <RotateCcw size={18} aria-hidden="true" /> Play again
        </button>
      </div>
    )
  }

  const right = answer === message.scam

  return (
    <div className="toy">
      <h3>Scam or genuine?</h3>
      <figure className="bubble" key={index}>
        <figcaption>{message.from}</figcaption>
        <blockquote>{message.text}</blockquote>
      </figure>
      {answer === null ? (
        <div className="actions">
          <button type="button" className="btn btn-ink" onClick={() => pick(true)}>
            Scam
          </button>
          <button type="button" className="btn btn-outline" onClick={() => pick(false)}>
            Genuine
          </button>
        </div>
      ) : (
        <>
          <div className={`result is-${right ? 'good' : 'bad'}`} role="status">
            {right ? <CircleCheck size={28} aria-hidden="true" /> : <CircleX size={28} aria-hidden="true" />}
            <div>
              <strong>
                {right ? 'Correct.' : 'Not quite.'} It’s {message.scam ? 'a scam' : 'genuine'}.
              </strong>
              <p>{message.why}</p>
            </div>
          </div>
          <button type="button" className="btn btn-ink" onClick={next}>
            {index === messages.length - 1 ? 'See my score' : 'Next message'}
          </button>
        </>
      )}
    </div>
  )
}
