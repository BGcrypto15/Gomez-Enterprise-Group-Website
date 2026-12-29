import { useEffect, useState } from 'react'
import { Reveal, Scramble, useInView } from './Reveal.jsx'
import { Arrow } from './Icons.jsx'

const INCLUDES = [
  'Custom website build or upgrade',
  'Professional logo',
  'QR code for your business',
  'Written business plan, reviewed with you',
]

export default function Offer() {
  const [ref, seen] = useInView({ threshold: 0.4 })
  // Starts complete so the built page lists everything as included, then resets to animate in.
  const [on, setOn] = useState(INCLUDES.length)
  useEffect(() => setOn(0), [])

  useEffect(() => {
    if (!seen) return
    const timers = INCLUDES.map((_, i) => setTimeout(() => setOn(i + 1), 350 + i * 260))
    return () => timers.forEach(clearTimeout)
  }, [seen])

  return (
    <section className="offer" id="starter">
      <div className="wrap offer-grid">
        <div className="offer-copy">
          <span className="eyebrow">New year bundle</span>
          <Scramble as="h2" parts={[{ t: 'Business Bundle', hl: false }]} />
          <div className="offer-ticket" role="note" aria-label="Through December 31. Normally starts at $1,000.">
            <span className="ticket-pill">Through Dec 31</span>
            <span>Normally starting at <s>$1,000</s></span>
          </div>
          <div className="offer-price">
            <span className="offer-amount">$750</span>
            <span className="offer-one">One price</span>
          </div>
          <p>Starting fresh, or already in business and ready to look the part? We'll build it or rebrand it.</p>
          <p className="offer-bonus"><strong>December bonus:</strong> a free one-hour, one-on-one AI coaching session, a $75 value. Use AI in your personal life, your career or your business.</p>
          <p className="offer-fine">Website live in as little as 24 hours after your content and photos are ready. Want us hands-on for 90 days? See the Launch Package below.</p>
          <a href="#contact" className="btn btn-light">Claim the $750 bundle <Arrow /></a>
        </div>
        <Reveal className="glow-card offer-card">
          <div ref={ref}>
            <div className="oc-head">
              <span>Business bundle</span>
              <span>{on} of {INCLUDES.length} included</span>
            </div>
            <ul className="includes">
              {INCLUDES.map((t, i) => (
                <li key={t} className={i < on ? 'is-on' : ''}>
                  <span className="inc-check" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" /></svg>
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
      <div className="wrap">
        <p className="offer-referral">
          Know someone who needs this? Earn <strong>$100 cash</strong> for every client you refer,
          paid once their project is paid in full.
        </p>
      </div>
    </section>
  )
}
