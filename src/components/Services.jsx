import { useState } from 'react'
import { GlossIcon } from './Icons.jsx'
import { Scramble } from './Reveal.jsx'

const SERVICES = [
  {
    id: 'launch', icon: 'launch', price: 'Starting at $1,000', label: 'Launch Package',
    hook: "For the idea that's been sitting in your notes app too long.",
    impact: 'The full build-out, plus 90 days of hands-on partnership. We stay involved to plan it, launch it, and grow it with you. Just need the essentials and a written plan? Start with the $750 Business Bundle.',
    items: [
      'Brand identity: logo, colors, voice',
      'Website build, live and mobile-ready',
      'Social media setup and starter content',
      'Business registration guidance (EIN, structure)',
      '90 days of direct access: we plan and execute together',
    ],
    example: 'a hobby that turns into a storefront, or a side project that finally gets a real name and a real home online.',
  },
  {
    id: 'growth', icon: 'growth', price: 'Starting at $500', label: 'Growth Advisory',
    hook: 'For businesses that are running, but not running efficiently.',
    impact: 'Brings structure, accountability, and a clear plan to businesses that have outgrown guesswork.',
    items: [
      'Performance and partner audits',
      '90-day growth roadmaps',
      'Monthly advisory and check-ins',
      'Training and accountability systems',
    ],
    example: 'a multi-location business that needs its numbers reviewed and a real plan to fix what’s slipping.',
  },
  {
    id: 'systems', icon: 'apps', price: 'Starting at $500', label: 'Build-to-Own Systems',
    hook: 'Why rent software when you can own it outright.',
    impact: 'Custom-built tools and systems, designed around exactly how you work, for markets bigger companies never bother building for, no subscription required.',
    items: [
      'Custom tracking and management systems',
      'Workflow and reporting automation',
      'WiFi, network, and camera system setup',
      'Delivered Built For You, Built With You, or Built By You',
    ],
    example: [
      'Inventory trackers and restock alerts sent to your phone',
      'Digital signage software that rotates your ads and promos',
      'Giveaway and sweepstakes platforms',
      'Tech setup and support for WiFi, cameras, and devices',
    ],
    exampleClose: 'Built to your spec and yours to keep.',
  },
  {
    id: 'fractional', icon: 'leader', price: 'Starting at $1,500/month', label: 'Fractional Executive Partner',
    hook: 'Senior operational leadership, without the executive salary.',
    impact: "Embedded performance and operations support for businesses of any size that need more structure than a consultant, but aren't ready for a full-time hire.",
    items: [
      'Weekly leadership syncs',
      'KPI dashboard build and maintenance',
      'Monthly automation sprints',
      'Quarterly partner and performance reviews',
    ],
    example: 'a business of any size, from a solo operator to an established company, that needs someone owning performance and operations, on a fractional basis.',
  },
]

export default function Services() {
  const [active, setActive] = useState('launch')

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Explore our services</span>
          <Scramble as="h2" parts={[{ t: 'Pick the path that ', hl: false }, { t: 'fits.', hl: true }]} />
        </div>

        <div className="tabs" role="tablist" aria-label="Services">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              id={`tab-${s.id}`}
              role="tab"
              aria-controls={`panel-${s.id}`}
              aria-selected={active === s.id}
              className={`tab-btn ${active === s.id ? 'active' : ''}`}
              onClick={() => setActive(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Every service stays in the page so crawlers can read all four, not only the open tab. */}
        {SERVICES.map((current) => (
          <div
            className="tab-card glow-card"
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            hidden={active !== current.id}
            key={current.id}
          >
            <div className="tc-top">
              <GlossIcon name={current.icon} size={72} />
              <div>
                <span className="price-tag">{current.price}</span>
                <h3>{current.label}</h3>
              </div>
            </div>
            <p className="hook">{current.hook}</p>
            <p className="impact">{current.impact}</p>
            <ul className="chip-list">
              {current.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {Array.isArray(current.example) ? (
              <div className="example">
                <strong>The type of work</strong>
                <ul className="example-list">
                  {current.example.map((ex) => (<li key={ex}>{ex}</li>))}
                </ul>
                {current.exampleClose && <p className="example-close">{current.exampleClose}</p>}
              </div>
            ) : (
              <p className="example"><strong>The type of work</strong> {current.example}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
