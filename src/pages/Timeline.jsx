import { useEffect, useState } from 'react'
import DetailHeader from '../components/DetailHeader.jsx'
import TimelineCanvas from '../components/TimelineCanvas.jsx'
import TimelinePanel from '../components/TimelinePanel.jsx'
import TimelineNode from '../components/TimelineNode.jsx'
import TimelineExpandedCard from '../components/TimelineExpandedCard.jsx'
import { timelineEvents, orderedTimelineEvents } from '../data/timelineEvents.js'

export default function Timeline() {
  // expandedId = the node whose editorial card is open (only one at a time).
  // activeId = the full-detail side panel (opened via "Read more").
  const [expandedId, setExpandedId] = useState(null)
  const [activeId, setActiveId] = useState(null)
  const active = activeId ? timelineEvents.find((e) => e.id === activeId) : null
  const ordered = orderedTimelineEvents()

  const toggle = (id) => setExpandedId((cur) => (cur === id ? null : id))
  const readMore = (id) => setActiveId(id)

  // Deep-link support: /history#<event-id> scrolls to and expands that event.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash.length < 2) return
    const id = hash.slice(1)
    setExpandedId(id)
    const t = setTimeout(() => {
      const desktop = document.getElementById(id)
      const mobile = document.getElementById(`${id}-mobile`)
      const el = [desktop, mobile].find((e) => e && e.offsetParent !== null)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 120)
    return () => clearTimeout(t)
  }, [])

  // Close the panel with Escape.
  useEffect(() => {
    if (!activeId) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeId])

  return (
    <div className="timeline-page">
      <div className="timeline-page__inner">
        <DetailHeader eyebrow="The Wider History" />
        <header className="timeline-hero">
          <h1 className="timeline-hero__title">The Wider History</h1>
          <p className="timeline-hero__subtitle">A Timeline of Women, Art &amp; Education</p>
        </header>

        <section className="timeline-intro">
          <p>
            The women of the Royal Female School of Art did not work in isolation. Their
            careers unfolded across a century of change — in the legal standing of women, in
            access to education, and in the place of women within the arts. This timeline
            gathers some of those wider events, from the reform of the franchise to the
            school’s own foundation and closure, so that the lives recorded in this archive
            can be read against the history that shaped them.
          </p>
        </section>
      </div>

      <TimelineCanvas expandedId={expandedId} onToggle={toggle} onReadMore={readMore} />

      <div className="timeline-mobile" aria-label="Timeline events">
        <div className="timeline-mobile__line" aria-hidden="true" />
        {ordered.map((item, i) => {
          if (item.type === 'gap') {
            return (
              <div key={i} className="tl-gap tl-gap--mobile">
                <span className="tl-gap__label">Archival Gap</span>
                <span className="tl-gap__years">
                  {item.fromYear} – {item.toYear}
                </span>
              </div>
            )
          }
          const isExpanded = item.id === expandedId
          return (
            <div key={i} id={`${item.id}-mobile`} className="tl-mobile-item">
              <div className="tl-mobile-item__node">
                <TimelineNode event={item} expanded={isExpanded} onClick={() => toggle(item.id)} />
              </div>
              {isExpanded && (
                <div className="tl-ecard-enter">
                  <TimelineExpandedCard event={item} onReadMore={() => readMore(item.id)} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="timeline-page__inner">
        <section className="timeline-ending">
          <h2 className="timeline-ending__title">The History Behind the Archive</h2>
          <p>
            The history of the Royal Female School of Art is part of a larger story about who
            is remembered and who is not. Its students trained, exhibited and built careers
            at a time when women were still fighting for the vote, for the right to hold
            property and for the right to be educated as professionals. The gaps in this
            timeline are part of the record too: they mark where histories were not kept, and
            where further research is still needed. This archive exists to restore some of
            those hidden histories — one name, one work, at a time.
          </p>
        </section>
      </div>

      <TimelinePanel event={active} onClose={() => setActiveId(null)} />
    </div>
  )
}
