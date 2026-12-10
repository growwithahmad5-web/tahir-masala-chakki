import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { X } from 'lucide-react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Cart from './pages/Cart.jsx'

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true)

  return (
    <>
      <ScrollToTop />
      <Header />
      {showWelcome && (
        <div className="welcome-overlay" role="dialog" aria-modal="true" aria-label="Welcome to Tahir Masala">
          <div className="welcome-pop">
            <button className="welcome-close" type="button" aria-label="Close welcome message" onClick={() => setShowWelcome(false)}><X size={20} /></button>
            <div className="welcome-content">
              <span>THE TASTE OF TRADITION</span>
              <strong>WELCOME TO<br />TAHIR MASALA</strong>
              <p>Discover the rich aroma, vibrant colours and authentic flavours that make every meal special.</p>
              <Link className="btn btn-light" to="/products" onClick={() => setShowWelcome(false)}>EXPLORE OUR PRODUCTS</Link>
              <small>PURE SPICES • AUTHENTIC TASTE • QUALITY YOU TRUST</small>
            </div>
          </div>
        </div>
      )}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<div className="wrap empty"><h1>Page not found</h1><Link className="btn" to="/">Back to Home</Link></div>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

