import { useParams, Link } from 'react-router-dom'
import { artworks } from '../data/artworks.js'
import { artists } from '../data/artists.js'
import DetailHeader from '../components/DetailHeader.jsx'

const RFSA_STATUS = {
  recorded: 'Documented',
  partial: 'Partially documented',
  unknown: 'Not documented',
}

export default function ArtworkDetail() {
  const { id } = useParams()
  const artwork = artworks.find((w) => w.id === id)

  if (!artwork) {
    return (
      <div className="detail-page">
        <DetailHeader eyebrow="Not found" />
        <h1 className="detail-title">Artwork not found</h1>
        <p className="detail-lead">This record does not exist in the archive.</p>
        <Link to="/" className="detail-back">← Back to the archive</Link>
      </div>
    )
  }

  const artist = artists.find((a) => a.id === artwork.artistId)
  const index = artworks.findIndex((w) => w.id === id) + 1
  const meta = [
    artwork.dateDescription || (artwork.year ? String(artwork.year) : ''),
    artwork.medium,
    artwork.dimensions,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <div className="detail-page">
      <DetailHeader eyebrow={`Artwork / ${String(index).padStart(3, '0')}`} />

      <header className="detail-hero">
        <h1 className="detail-title">{artwork.title}</h1>
        {artist && (
          <Link to={`/artist/${artist.id}`} className="detail-artist">
            {artist.name}
          </Link>
        )}
        {meta && <p className="detail-meta">{meta}</p>}
        {artwork.location && (
          <p className="detail-meta" style={{ marginTop: '0.4rem' }}>{artwork.location}</p>
        )}
      </header>

      {artwork.image && (
        <figure className="detail-image">
          <img src={artwork.image} alt={artwork.title} />
        </figure>
      )}

      <section className="detail-section">
        <h2>About the Artwork</h2>
        {artwork.shortDescription || artwork.fullDescription ? (
          <>
            {artwork.shortDescription && <p>{artwork.shortDescription}</p>}
            {artwork.fullDescription && <p>{artwork.fullDescription}</p>}
          </>
        ) : (
          <p className="muted">Further information is currently unavailable.</p>
        )}
      </section>

      {artwork.visualAnalysis && (
        <section className="detail-section">
          <h2>Looking Closer</h2>
          <p>{artwork.visualAnalysis}</p>
        </section>
      )}

      {artist && (
        <section className="detail-section">
          <h2>About the Artist</h2>
          <Link to={`/artist/${artist.id}`} className="artist-mini">
            {artist.portrait && <img src={artist.portrait} alt={artist.name} />}
            <span className="artist-mini__name">{artist.name}</span>
            <span className="artist-mini__dates">{artist.dates}</span>
          </Link>
          {artist.introduction ? (
            <p>{artist.introduction}</p>
          ) : (
            <p className="muted">Further information is currently unavailable.</p>
          )}
        </section>
      )}

      {artist && (
        <section className="detail-section rfsa">
          <span className="rfsa__label">Connection to The Royal Female School of Art</span>
          {artist.rfsaConnection?.text ? (
            <p>{artist.rfsaConnection.text}</p>
          ) : (
            <p className="muted">
              Her connection to the Royal Female School of Art is not currently documented.
            </p>
          )}
          {artist.rfsaConnection?.status && (
            <span className="rfsa__status">
              {RFSA_STATUS[artist.rfsaConnection.status] || artist.rfsaConnection.status}
            </span>
          )}
        </section>
      )}

      {artwork.historicalContext && (
        <section className="detail-section">
          <h2>Historical Context</h2>
          <p>{artwork.historicalContext}</p>
        </section>
      )}

      {artwork.significance && (
        <section className="detail-section">
          <h2>Why It Matters</h2>
          <p>{artwork.significance}</p>
        </section>
      )}

      {artwork.sources.length > 0 && (
        <section className="detail-section">
          <h2>Sources & Further Reading</h2>
          <ul className="source-list">
            {artwork.sources.map((s, i) => (
              <li key={i}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                ) : (
                  <span>{s.title}</span>
                )}
                {s.institution && <span className="source-list__inst"> — {s.institution}</span>}
                {s.note && <span className="source-list__inst"> · {s.note}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <Link to="/" className="detail-back">← Back to the archive</Link>
    </div>
  )
}
