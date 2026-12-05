import { useState } from 'react'
import { Link } from 'react-router-dom'

// Official PNG at /public/logo.png, shown as-is (contain, never recoloured or cropped).
// With withName, the brand name sits beside it. If the file fails to load, the name is shown as plain text.
export default function Logo({ height = 52, withName = false }) {
  const [failed, setFailed] = useState(false)
  return (
    <Link to="/" className="logo" aria-label="Tahir Masala home">
      {!failed && (
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Tahir Masala logo" style={{ height, width: 'auto', objectFit: 'contain' }} onError={() => setFailed(true)} />
      )}
      {(withName || failed) && <span className="logo-name">Tahir Masala</span>}
    </Link>
  )
}

