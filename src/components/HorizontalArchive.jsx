import { useRef, useState, useEffect, useCallback } from 'react'
import ArchiveNavigation from './ArchiveNavigation.jsx'
import ProjectIntroduction from './ProjectIntroduction.jsx'
import ArtistEntry from './ArtistEntry.jsx'
import { artists } from '../data/artists.js'

const SCROLL_AMOUNT = 0.6 // fraction of viewport width per arrow click

export default function HorizontalArchive() {
  const scrollerRef = useRef(null)
  const dragState = useRef({ down: false, startX: 0, startScroll: 0, moved: false })
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const scrollBy = useCallback((dir) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * SCROLL_AMOUNT, behavior: 'smooth' })
  }, [])

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanLeft(el.scrollLeft > 1)
    setCanRight(el.scrollLeft < max - 1)
  }, [])

  useEffect(() => {
    updateArrows()
    const el = scrollerRef.current
    if (!el) return
    const onScroll = () => updateArrows()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [updateArrows])

  // Keyboard: left / right arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        scrollBy(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scrollBy(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [scrollBy])

  // Vertical wheel -> horizontal scroll (trackpad/mouse wheel)
  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        el.scrollLeft += e.deltaY
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  // Mouse drag-to-scroll (touch uses native pan-x)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = scrollerRef.current
    dragState.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false }
    el.classList.add('is-dragging')
  }
  const onPointerMove = (e) => {
    const s = dragState.current
    if (!s.down) return
    const dx = e.clientX - s.startX
    if (Math.abs(dx) > 3) s.moved = true
    scrollerRef.current.scrollLeft = s.startScroll - dx
  }
  const endDrag = () => {
    dragState.current.down = false
    if (scrollerRef.current) scrollerRef.current.classList.remove('is-dragging')
  }
  const onClickCapture = (e) => {
    if (dragState.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      dragState.current.moved = false
    }
  }

  return (
    <div className="archive">
      <div
        ref={scrollerRef}
        className="archive__scroller"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div className="archive__canvas">
          <ProjectIntroduction />
          {artists.map((artist) => (
            <ArtistEntry key={artist.id} artist={artist} />
          ))}
        </div>
      </div>

      <ArchiveNavigation
        onPrev={() => scrollBy(-1)}
        onNext={() => scrollBy(1)}
        canLeft={canLeft}
        canRight={canRight}
      />
    </div>
  )
}
