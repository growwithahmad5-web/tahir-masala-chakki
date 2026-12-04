import { useState } from 'react'
import { Link } from 'react-router-dom'

// Uses the official PNG at /public/logo.png, shown as-is (contain, no recolor/crop).
// If the file is missing the brand name is shown as plain text until the logo is added.
export default function Logo({ height = 52 }) {
  const [failed, setFailed] = useState(false)
  return (
    <Link to="/" className="logo" aria-label="Tahir Masala home">
      {failed ? (
        <span className="logo-text">Tahir Masala</span>
      ) : (
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Tahir Masala" style={{ height, width: 'auto', objectFit: 'contain' }} onError={() => setFailed(true)} />
      )}
    </Link>
  )
}
