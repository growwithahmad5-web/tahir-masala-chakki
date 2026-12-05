import { useState } from 'react'
import { Phone, MessageCircle, Mail, MapPin, Instagram, Facebook } from 'lucide-react'
import PageHead from '../components/PageHead.jsx'
import { CONFIG, waLink } from '../config.js'

const map = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`
const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [branch, setBranch] = useState(0)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const text = `Assalam o Alaikum, I am contacting Tahir Masala.\nName: ${f.name}\nPhone: ${f.phone}${f.email ? `\nEmail: ${f.email}` : ''}\nSubject: ${f.subject}\n\n${f.message}`
    window.open(waLink(text), '_blank', 'noopener')
  }
  return (
    <>
      <PageHead title="Contact Us">Message us on WhatsApp, call, or visit one of our two Karachi branches.</PageHead>
      <section className="wrap section contact">
        <div>
          <ul className="clist">
            {CONFIG.whatsappNumbers.map((w) => (
              <li key={w.number}><MessageCircle size={20} /><a href={waLink('', w.number)} target="_blank" rel="noreferrer">WhatsApp {w.display}</a></li>
            ))}
            <li><Phone size={20} /><a href={`tel:${CONFIG.phoneHref}`}>{CONFIG.phone}</a></li>
            <li><Mail size={20} />{CONFIG.email ? <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> : <span className="placeholder">[Email address to be added]</span>}</li>
            {CONFIG.branches.map((b) => (
              <li key={b.name}><MapPin size={20} /><span><strong>{b.name}</strong><br />{b.address}<br /><a href={mapLink(b.mapQuery)} target="_blank" rel="noreferrer">Open in Google Maps</a></span></li>
            ))}
            <li><Instagram size={20} /><a href={CONFIG.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><Facebook size={20} /><a href={CONFIG.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
          </ul>
          <div className="row">
            {CONFIG.whatsappNumbers.map((w) => (
              <a key={w.number} className="btn" href={waLink('Assalam o Alaikum', w.number)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Chat {w.display}</a>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="form">
          <h2>Send us a message</h2>
          <label>Customer name<input required value={f.name} onChange={set('name')} /></label>
          <label>Phone number<input required type="tel" value={f.phone} onChange={set('phone')} /></label>
          <label>Email<input type="email" value={f.email} onChange={set('email')} /></label>
          <label>Subject<input required value={f.subject} onChange={set('subject')} /></label>
          <label>Message<textarea required rows={5} value={f.message} onChange={set('message')} /></label>
          <button className="btn" type="submit">Submit</button>
          <p className="muted small">Submitting opens WhatsApp with your message ready to send.</p>
        </form>
      </section>
      <section className="wrap section">
        <div className="chips">{CONFIG.branches.map((b, i) => <button key={b.name} className={`chip ${branch === i ? 'on' : ''}`} onClick={() => setBranch(i)}>{b.name}</button>)}</div>
        <iframe className="map" title={`Map: ${CONFIG.branches[branch].name}`} src={map(CONFIG.branches[branch].mapQuery)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  )
}

