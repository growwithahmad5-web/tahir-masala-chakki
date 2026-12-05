import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ShoppingBag, Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { useCart } from '../context/CartContext.jsx'

const links = [
  ['/', 'Home'], ['/products', 'Products'], ['/our-story', 'Our Story'], ['/about', 'About Us'], ['/contact', 'Contact Us'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  return (
    <header className="header">
      <div className="wrap header-in">
        <Logo height={56} withName />
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Link to="/cart" className="cart-btn" aria-label={`Shopping cart, ${count} items`}>
            <ShoppingBag size={22} />
            <span className="badge" key={count}>{count}</span>
          </Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  )
}
