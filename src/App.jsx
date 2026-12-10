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
            <img className="welcome-image" src={`${import.meta.env.BASE_URL}Gemini_Generated_Image_2fyvfq2fyvfq2fyv.jpg`} alt="Tahir Masala shop" />
            <div className="welcome-content">
              <span>WELCOME TO</span>
              <strong>TAHIR MASALA</strong>
              <p>Pure Spices. Authentic Flavour.</p>
              <Link className="btn btn-light" to="/products" onClick={() => setShowWelcome(false)}>Explore Products</Link>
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

