import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { orderedTimelineEvents } from '../data/timelineEvents.js'
import TimelineNode from './TimelineNode.jsx'
import TimelineExpandedCard from './TimelineExpandedCard.jsx'

// Vertical winding canvas. The pink curve travels top → bottom while sweeping
// left and right across almost the full viewport width. Nodes (circular
// archival images) sit on the curve; clicking one reveals an editorial card to
// its side. The curve, nodes and cards all share the same pixel coordinate
// system, and the geometry is recalculated whenever the viewport resizes.

const CIRCLE_R = 48 // circle radius (px); diameter = 96
const CARD_W = 300 // expanded card width (px)
const GAP = 30 // gap between the circle edge and the card's inner edge
const CARD_PAD = 16 // viewport padding so cards never clip the sides
const STEP = 230 // vertical distance between consecutive nodes
const PAD_Y = 260 // top/bottom padding of the canvas
const WAVES = 2.5 // number of left↔right sweeps across the full height
const AMP_RATIO = 0.38 // curve reaches ~12%..88% of the viewport width

// Convert node points into smooth cubic-Bezier segments (Catmull-Rom).
function smoothSegments(nodes) {
  const segs = []
  const n = nodes.length
  for (let i = 0; i < n - 1; i++) {
    const p0 = nodes[i - 1] || nodes[i]
    const p1 = nodes[i]
    const p2 = nodes[i + 1]
    const p3 = nodes[i + 2] || p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    segs.push({
      d: `M ${p1.x} ${p1.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`,
      from: i,
      to: i + 1,
    })
  }
  return segs
}

export default function TimelineCanvas({ expandedId, onToggle, onReadMore }) {
  const items = useMemo(() => orderedTimelineEvents(), [])
  const canvasRef = useRef(null)
  const [layout, setLayout] = useState(null)

  useLayoutEffect(() => {
    const el = canvasRef.current
    if (!el) return

    const compute = () => {
      const W = el.clientWidth
      if (!W) return

      const total = items.length
      const H = PAD_Y * 2 + (total - 1) * STEP
      const centerX = W / 2
      const amp = W * AMP_RATIO
      const innerOffset = CIRCLE_R + GAP

      let evIndex = 0
      const nodes = items.map((item, i) => {
        const t = total > 1 ? i / (total - 1) : 0
        const x = centerX + amp * Math.sin(t * Math.PI * 2 * WAVES)
        const y = PAD_Y + i * STEP

        if (item.type === 'gap') return { item, x, y, gap: true }

        // Alternate left/right, flipping to the other side when the card
        // would otherwise clip the viewport.
        let side = evIndex % 2 === 0 ? 'left' : 'right'
        evIndex += 1
        if (side === 'left' && x - innerOffset - CARD_W < CARD_PAD) side = 'right'
        if (side === 'right' && x + innerOffset + CARD_W > W - CARD_PAD) side = 'left'

        const cardLeft = side === 'left' ? x - innerOffset - CARD_W : x + innerOffset
        return { item, x, y, gap: false, side, cardLeft }
      })

      const segments = smoothSegments(nodes).map((s) => ({
        ...s,
        gap: nodes[s.from].gap || nodes[s.to].gap,
      }))

      setLayout({ W, H, nodes, segments })
    }

    compute()
    const ro = new ResizeObserver(compute)
    ro.observe(el)
    return () => ro.disconnect()
  }, [items])

  const expandedNode = layout
    ? layout.nodes.find((n) => !n.gap && n.item.id === expandedId)
    : null

  return (
    <div ref={canvasRef} className="tl-canvas" style={{ height: layout ? layout.H : undefined }}>
      {layout && (
        <>
          <svg
            className="tl-svg"
            width={layout.W}
            height={layout.H}
            viewBox={`0 0 ${layout.W} ${layout.H}`}
            aria-hidden="true"
            focusable="false"
          >
            {layout.segments.map((seg, i) => (
              <path
                key={i}
                d={seg.d}
                fill="none"
                className={seg.gap ? 'tl-curve tl-curve--gap' : 'tl-curve'}
              />
            ))}

            {expandedNode && (
              <line
                x1={expandedNode.x + (expandedNode.side === 'right' ? CIRCLE_R : -CIRCLE_R)}
                y1={expandedNode.y}
                x2={expandedNode.side === 'right' ? expandedNode.cardLeft : expandedNode.cardLeft + CARD_W}
                y2={expandedNode.y}
                className="tl-connect"
              />
            )}
          </svg>

          {layout.nodes.map((n, i) => {
            if (n.gap) {
              return (
                <div key={i} className="tl-gap" style={{ left: n.x, top: n.y - 56 }}>
                  <span className="tl-gap__label">Archival Gap</span>
                  <span className="tl-gap__years">
                    {n.item.fromYear} – {n.item.toYear}
                  </span>
                </div>
              )
            }
            const isExpanded = n.item.id === expandedId
            return (
              <div
                key={i}
                id={n.item.id}
                className="tl-node-wrap"
                style={{ left: n.x - CIRCLE_R, top: n.y - CIRCLE_R }}
              >
                <TimelineNode
                  event={n.item}
                  expanded={isExpanded}
                  onClick={() => onToggle(n.item.id)}
                />
              </div>
            )
          })}

          {expandedNode && (
            <div
              className="tl-card-pos"
              style={{ left: expandedNode.cardLeft, top: expandedNode.y }}
            >
              <div className="tl-ecard-enter">
                <TimelineExpandedCard
                  event={expandedNode.item}
                  onReadMore={() => onReadMore(expandedNode.item.id)}
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
