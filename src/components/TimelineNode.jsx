import { yearLabel } from '../data/timelineEvents.js'

// A collapsed timeline node: a circular archival image + its year + a click
// indicator. The circle sits directly on the winding curve.
export default function TimelineNode({ event, expanded, onClick }) {
  return (
    <button
      type="button"
      className={`tl-node${expanded ? ' tl-node--active' : ''}`}
      onClick={onClick}
      aria-expanded={expanded}
      aria-label={`${yearLabel(event)} — ${event.title}`}
    >
      <span className={`tl-node__circle${event.solidCircle ? ' tl-node__circle--solid' : ''}`}>
        {!event.solidCircle && (
          <img
            src={event.image || (import.meta.env.BASE_URL + 'images/emblem-placeholder.png')}
            alt=""
            className="tl-node__img"
            draggable={false}
          />
        )}
        <span className="tl-node__badge" aria-hidden="true">+</span>
      </span>
      <span
        className={`tl-node__year${event.contentColour === 'pink' ? ' tl-node__year--pink' : ''}`}
      >
        {yearLabel(event)}
      </span>
    </button>
  )
}
