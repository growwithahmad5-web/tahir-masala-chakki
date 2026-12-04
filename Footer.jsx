import { Link } from 'react-router-dom'
import { Phone, MessageCircle, Mail, Instagram, Facebook } from 'lucide-react'
import Logo from './Logo.jsx'
import { CONFIG, waLink } from '../config.js'
import { CONTENT } from '../content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo height={56} />
          <p className="muted">{CONTENT.intro}</p>
        </div>
        <div>
          <h3>Quick links</h3>
          <ul>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/our-story">Our Story</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li><a href={`tel:${CONFIG.phoneHref}`}><Phone size={16} /> {CONFIG.phone}</a></li>
            <li><a href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp {CONFIG.whatsappDisplay}</a></li>
            {CONFIG.email && <li><a href={`mailto:${CONFIG.email}`}><Mail size={16} /> {CONFIG.email}</a></li>}
            <li><a href={CONFIG.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /> Instagram</a></li>
            <li><a href={CONFIG.facebook} target="_blank" rel="noreferrer"><Facebook size={16} /> Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} Tahir Masala. All rights reserved.</div>
    </footer>
  )
}
