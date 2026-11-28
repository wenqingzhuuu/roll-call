import { Link } from 'react-router-dom'

export default function DetailHeader({ eyebrow }) {
  return (
    <header className="detail-header">
      <Link to="/" className="detail-header__wordmark">ROLL CALL</Link>
      {eyebrow && <span className="detail-header__eyebrow">{eyebrow}</span>}
      <Link to="/" className="detail-header__back">Back to Archive</Link>
    </header>
  )
}
