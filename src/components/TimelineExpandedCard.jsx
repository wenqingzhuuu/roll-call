import { CATEGORIES } from '../data/timelineEvents.js'

// The editorial card revealed when a node is clicked: a larger image, category,
// title, short description and a READ MORE action (which opens the full detail
// panel). School-history titles are tinted pink to match their content colour.
export default function TimelineExpandedCard({ event, onReadMore }) {
  const cat = CATEGORIES[event.category]

  return (
    <div className="tl-ecard">
      <div className="tl-ecard__meta">
        <span className={`tl-card__mark tl-card__mark--${event.category}`} aria-hidden="true" />
        <span className="tl-ecard__cat">{cat.label}</span>
      </div>
      <h3 className={`tl-ecard__title${event.contentColour === 'pink' ? ' tl-ecard__title--pink' : ''}`}>
        {event.title}
      </h3>
      <p className="tl-ecard__desc">{event.description}</p>
      <button type="button" className="tl-ecard__more" onClick={onReadMore}>
        Read more →
      </button>
    </div>
  )
}
