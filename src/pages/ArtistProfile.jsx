import { useParams, Link } from 'react-router-dom'
import { artists } from '../data/artists.js'
import { artworks } from '../data/artworks.js'
import { timelineEvents, yearLabel } from '../data/timelineEvents.js'
import DetailHeader from '../components/DetailHeader.jsx'

const RFSA_STATUS = {
  recorded: 'Documented',
  partial: 'Partially documented',
  unknown: 'Not documented',
}

export default function ArtistProfile() {
  const { id } = useParams()
  const artist = artists.find((a) => a.id === id)

  if (!artist) {
    return (
      <div className="detail-page">
        <DetailHeader eyebrow="Not found" />
        <h1 className="detail-title">Artist not found</h1>
        <p className="detail-lead">This record does not exist in the archive.</p>
        <Link to="/" className="detail-back">← Back to the archive</Link>
      </div>
    )
  }

  const index = artists.findIndex((a) => a.id === id) + 1
  const works = artworks.filter((w) => w.artistId === artist.id)
  const rfsa = artist.rfsaConnection
  const relatedEvents = timelineEvents.filter((ev) =>
    (ev.relatedArtistIds || []).includes(artist.id)
  )

  return (
    <div className="detail-page">
      <DetailHeader eyebrow={`Artist / ${String(index).padStart(3, '0')}`} />

      <header className="detail-hero">
        <h1 className="detail-title">{artist.name}</h1>
        <p className="detail-dates">{artist.dates}</p>
      </header>

      {artist.portrait && (
        <figure className="detail-portrait">
          <img src={artist.portrait} alt={`Portrait of ${artist.name}`} />
        </figure>
      )}

      {artist.introduction ? (
        <p className="detail-lead">{artist.introduction}</p>
      ) : (
        <p className="detail-lead detail-lead--muted">
          Further information about this artist is currently unavailable.
        </p>
      )}

      {artist.biography && (
        <section className="detail-section">
          <h2>Biography</h2>
          <p>{artist.biography}</p>
        </section>
      )}

      <section className="detail-section rfsa">
        <span className="rfsa__label">Connection to The Royal Female School of Art</span>
        {rfsa?.text ? (
          <p>{rfsa.text}</p>
        ) : (
          <p className="muted">
            Her connection to the Royal Female School of Art is not currently documented.
          </p>
        )}
        {rfsa?.status && (
          <span className="rfsa__status">{RFSA_STATUS[rfsa.status] || rfsa.status}</span>
        )}
      </section>

      {artist.education?.length > 0 && (
        <section className="detail-section">
          <h2>Education</h2>
          <ul className="record-list">
            {artist.education.map((e, i) => (
              <li key={i}>
                <strong>{e.institution}</strong>
                {e.detail && <span> — {e.detail}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {artist.artisticPractice && (
        <section className="detail-section">
          <h2>Artistic Practice</h2>
          <p>{artist.artisticPractice}</p>
        </section>
      )}

      {artist.achievements.length > 0 && (
        <section className="detail-section">
          <h2>Achievements</h2>
          <ul className="achievement-list">
            {artist.achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="detail-section">
        <h2>Selected Works</h2>
        {works.length > 0 ? (
          <div className="gallery">
            {works.map((w) => (
              <Link key={w.id} to={`/artwork/${w.id}`} className="gallery-item">
                {w.image && <img src={w.image} alt={w.title} />}
                <span className="gallery-item__title">{w.title}</span>
                <span className="gallery-item__meta">
                  {w.dateDescription || (w.year ? String(w.year) : '')}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="muted">No artworks are currently documented in this archive.</p>
        )}
      </section>

      {artist.historicalFootprint && (
        <section className="detail-section">
          <h2>Historical Footprint</h2>
          <p>{artist.historicalFootprint}</p>
        </section>
      )}

      {artist.sources.length > 0 && (
        <section className="detail-section">
          <h2>References</h2>
          <ul className="source-list">
            {artist.sources.map((s, i) => (
              <li key={i}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                ) : (
                  <span>{s.title}</span>
                )}
                {s.institution && <span className="source-list__inst"> — {s.institution}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {relatedEvents.length > 0 && (
        <section className="detail-section">
          <h2>Wider History</h2>
          <ul className="record-list">
            {relatedEvents.map((ev) => (
              <li key={ev.id}>
                <Link to={`/history#${ev.id}`} className="history-link">
                  {yearLabel(ev)} — {ev.title} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Link to="/" className="detail-back">← Back to the archive</Link>
    </div>
  )
}
