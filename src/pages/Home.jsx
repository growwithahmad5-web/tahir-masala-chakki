import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, MapPin, ListChecks, Store, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'
import { waLink } from '../config.js'
import { CONTENT } from '../content.js'

const packetMasalas = products.filter((p) => p.category === 'Packet Masala')
const looseMasalas = products.filter((p) => p.category === 'Masala')
const mosaic = products.filter((p) => p.category === 'Masala').slice(0, 24)

const orderMessage = 'Assalam o Alaikum, I would like to order from Tahir Masala.'
const whatsappNumbers = [
  { label: '0300-2612778', number: '923002612778' },
  { label: '0321-2335803', number: '923212335803' }
]

export default function Home() {
  const [packetIndex, setPacketIndex] = useState(0)
  const [masalaIndex, setMasalaIndex] = useState(0)
  const activePacket = packetMasalas[packetIndex]
  const activeMasala = looseMasalas[masalaIndex]

  return (
    <>
      <section className="brand-marquee top-marquee" aria-label="Pure spices, authentic flavour, premium quality">
        <div className="brand-marquee-track">
          {[0, 1].map((copy) => (
            <div className="brand-marquee-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
              <span>PURE SPICES</span><i>✦</i><span>AUTHENTIC FLAVOUR</span><i>✦</i><span>PREMIUM QUALITY</span><i>✦</i><span>TAHIR MASALA CHAKKI</span><i>✦</i>
            </div>
          ))}
        </div>
      </section>

      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <div className="hero-title">
              <div className="hero-logo">
                <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Tahir Masala logo" />
              </div>
              <h1>Tahir Masala — A Trusted Name for Pure Quality &amp; Authentic Flavour.</h1>
            </div>
            <p>Bringing you the rich taste of authentic Delhi-style recipes. Explore our collection of {products.length} whole spices, ground spices and ready masalas.</p>
            <div className="row">
              <Link className="btn btn-light" to="/products">Shop Now</Link>
              <a className="btn btn-outline" href={waLink()} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> WhatsApp us
              </a>
            </div>
          </div>
          <div className="mosaic" aria-hidden="true">
            {mosaic.map((p, i) => (
              <span key={p.id} className="urdu" lang="ur" style={{ animationDelay: `${i * 40}ms` }}>
                {p.urdu}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-marquee" aria-label="Pure spices, authentic flavour, premium quality">
        <div className="brand-marquee-track">
          {[0, 1].map((copy) => (
            <div className="brand-marquee-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
              <span>PURE SPICES</span><i>✦</i>
              <span>AUTHENTIC FLAVOUR</span><i>✦</i>
              <span>PREMIUM QUALITY</span><i>✦</i>
              <span>TAHIR MASALA CHAKKI</span><i>✦</i>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap packet-featured">
        <div className="sec-head">
          <h2>Our Masalas</h2>
          <Link to="/products">See all masalas</Link>
        </div>
        <div className="packet-slider compact-slider">
          <button className="packet-arrow" aria-label="Previous masala" onClick={() => setMasalaIndex((i) => (i - 1 + looseMasalas.length) % looseMasalas.length)}><ChevronLeft size={20} /></button>
          <div className="packet-slide compact-slide" key={activeMasala.id}>
            <ProductCard product={activeMasala} />
          </div>
          <button className="packet-arrow" aria-label="Next masala" onClick={() => setMasalaIndex((i) => (i + 1) % looseMasalas.length)}><ChevronRight size={20} /></button>
        </div>
        <p className="packet-count">{masalaIndex + 1} / {looseMasalas.length}</p>
      </section>

      <section className="section wrap packet-featured">
        <div className="sec-head">
          <h2>Our Packet Masalas</h2>
          <Link to="/products">See all packet masalas</Link>
        </div>
        <div className="packet-slider compact-slider">
          <button className="packet-arrow" aria-label="Previous packet masala" onClick={() => setPacketIndex((i) => (i - 1 + packetMasalas.length) % packetMasalas.length)}><ChevronLeft size={20} /></button>
          <div className="packet-slide compact-slide" key={activePacket.id}>
            <ProductCard product={activePacket} />
          </div>
          <button className="packet-arrow" aria-label="Next packet masala" onClick={() => setPacketIndex((i) => (i + 1) % packetMasalas.length)}><ChevronRight size={20} /></button>
        </div>
        <p className="packet-count">{packetIndex + 1} / {packetMasalas.length}</p>
      </section>

      <section className="section soft">
        <div className="wrap split about-shop-layout">
          <div className="about-shop-copy">
            <h2>About Tahir Masala</h2>
            <p>{CONTENT.intro}</p>
            <Link className="btn btn-ghost" to="/about">About Us</Link>
          </div>
          <figure className="about-shop-photo">
            <img
              src={`${import.meta.env.BASE_URL}Gemini_Generated_Image_2fyvfq2fyvfq2fyv.jpg`}
              alt="Tahir Masala shop front in Karachi"
              loading="lazy"
            />
            <figcaption><Store size={15} /> Our shop in Karachi</figcaption>
          </figure>
        </div>
      </section>

      <section className="section wrap">
        <h2>Why choose Tahir Masala</h2>
        <div className="why">
          <div>
            <Store size={26} />
            <h3>Two branches in Karachi</h3>
            <p>Visit us in Aram Bagh or Liberty Chowk.</p>
          </div>
          <div>
            <ListChecks size={26} />
            <h3>{products.length} products</h3>
            <p>Whole and ground spices, plus ready masalas for popular dishes.</p>
          </div>
          <div>
            <MessageCircle size={26} />
            <h3>Order on WhatsApp</h3>
            <p>Build your list on the site and send it in one message.</p>
          </div>
          <div>
            <MapPin size={26} />
            <h3>Easy to find</h3>
            <p>Addresses and maps are on the Contact page.</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>Ready to order? Message us on WhatsApp.</h2>
          <div className="row">
            {whatsappNumbers.map((item) => (
              <a
                key={item.number}
                className="btn btn-light"
                href={`https://wa.me/${item.number}?text=${encodeURIComponent(orderMessage)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} />
                Order on WhatsApp {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
