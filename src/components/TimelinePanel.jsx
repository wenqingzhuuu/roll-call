import { Link } from 'react-router-dom'
import { artists } from '../data/artists.js'
import { CATEGORIES, VERIFICATION, yearLabel } from '../data/timelineEvents.js'

export default function TimelinePanel({ event, onClose }) {
  if (!event) return null

  const cat = CATEGORIES[event.category]
  const related = (event.relatedArtistIds || [])
    .map((id) => artists.find((a) => a.id === id))
    .filter(Boolean)

  const flagged = event.verificationStatus && event.verificationStatus !== 'verified'

  return (
    <div className="tl-panel">
      <div className="tl-panel__backdrop" onClick={onClose} />
      <aside
        className="tl-panel__drawer"
        role="dialog"
        aria-modal="true"
        aria-label={event.title}
      >
        <div className="tl-panel__head">
          <span className="tl-panel__cat">
            <span className={`tl-card__mark tl-card__mark--${event.category}`} aria-hidden="true" />
            {cat.label}
          </span>
          <button className="tl-panel__close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="tl-panel__body">
          <div className="tl-panel__year">{yearLabel(event)}</div>
          <h2 className="tl-panel__title">{event.title}</h2>

          {event.image && (
            <img className="tl-panel__image" src={event.image} alt={event.title} />
          )}

          <p className="tl-panel__desc">{event.fullDescription || event.description}</p>

          {flagged && (
            <p className="tl-panel__flag">
              <strong>{VERIFICATION[event.verificationStatus]}</strong>
              {event.verificationNote ? ` — ${event.verificationNote}` : ' — this entry requires further research.'}
            </p>
          )}

          {related.length > 0 && (
            <div className="tl-panel__section">
              <h3>Related Artists</h3>
              <ul className="tl-panel__artists">
                {related.map((a) => (
                  <li key={a.id}>
                    <Link to={`/artist/${a.id}`} onClick={onClose}>
                      {a.name}
                    </Link>
                    <span>{a.dates}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {event.sources && event.sources.length > 0 && (
            <div className="tl-panel__section">
              <h3>Sources &amp; Further Reading</h3>
              <ul className="tl-panel__sources">
                {event.sources.map((s, i) => (
                  <li key={i}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noreferrer">
                        {s.title}
                      </a>
                    ) : (
                      <span>{s.title}</span>
                    )}
                    {s.institution && <span className="source-list__inst"> — {s.institution}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}
