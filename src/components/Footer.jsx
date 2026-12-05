
import { Link } from 'react-router-dom'
import { Phone, MessageCircle, Mail, Instagram, Facebook, MapPin } from 'lucide-react'
import Logo from './Logo.jsx'
import { CONFIG } from '../config.js'
import { CONTENT } from '../content.js'

const whatsappNumbers = [
  { display: '0300-2612778', number: '923002612778' },
  { display: '0321-2335803', number: '923212335803' }
]

const branches = [
  {
    name: 'Aram Bagh Branch',
    address: 'V248+W7H, Amil Rd, Aram Bagh, Karachi, Pakistan'
  },
  {
    name: 'Liberty Chowk Branch',
    address: 'Liberty Chowk, Commercial Area, Near Rahat Bakery, Karachi, Pakistan'
  }
]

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
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul>
            <li>
              <a href={`tel:${CONFIG.phoneHref}`}>
                <Phone size={16} /> {CONFIG.phone}
              </a>
            </li>

            {whatsappNumbers.map((item) => (
              <li key={item.number}>
                <a
                  href={`https://wa.me/${item.number}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} /> WhatsApp {item.display}
                </a>
              </li>
            ))}

            {CONFIG.email && (
              <li>
                <a href={`mailto:${CONFIG.email}`}>
                  <Mail size={16} /> {CONFIG.email}
                </a>
              </li>
            )}

            <li>
              <a href={CONFIG.instagram} target="_blank" rel="noreferrer">
                <Instagram size={16} /> Instagram
              </a>
            </li>
            <li>
              <a href={CONFIG.facebook} target="_blank" rel="noreferrer">
                <Facebook size={16} /> Facebook
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3>Our Branches</h3>
          <ul>
            {branches.map((branch) => (
              <li className="footer-address" key={branch.name}>
                <MapPin size={16} />
                <span>
                  <strong>{branch.name}</strong>
                  <br />
                  {branch.address}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="copy">
        © {new Date().getFullYear()} Tahir Masala. All rights reserved.
      </div>
    </footer>
  )
}
