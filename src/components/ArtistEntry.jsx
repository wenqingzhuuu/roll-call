import { Link } from 'react-router-dom'
import ArtworkImage from './ArtworkImage.jsx'

export default function ArtistEntry({ artist }) {
  const meta = [artist.artwork?.year, artist.artwork?.medium].filter(Boolean).join(' · ')

  return (
    <section className="artist" style={{ marginTop: artist.topOffset }}>
      <header>
        <Link to={`/artist/${artist.id}`} className="artist__name">
          {artist.name}
        </Link>
        <span className="artist__dates">{artist.dates}</span>
      </header>

      {artist.artwork && (
        <div className="artist__work">
          <span className="artist__work-title">{artist.artwork.title}</span>
          {meta && <span className="artist__work-meta">{meta}</span>}
        </div>
      )}

      {artist.notes.map((note, i) => (
        <p key={i} className="artist__note">
          {note}
        </p>
      ))}

      {artist.achievements.length > 0 && (
        <ul className="artist__achievements">
          {artist.achievements.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      )}

      {artist.image && (
        <ArtworkImage
          src={artist.image}
          alt={artist.artwork?.title ?? artist.name}
          aspect={artist.aspect}
          linkTo={`/artwork/${artist.selectedWorks[0] || artist.id}`}
        />
      )}
    </section>
  )
}
