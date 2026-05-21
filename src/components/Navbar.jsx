import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = ({ onMenuOpen, onCartOpen, cartCount }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar__hamburger" onClick={onMenuOpen}>
        <span></span>
        <span></span>
      </div>
      
      <Link to="/" className="navbar__logo">Pattu</Link>
      
      <ul className="navbar__links">
        <li><Link to="/collections" className="navbar__link">Collections</Link></li>
        <li><Link to="/the-atelier" className="navbar__link">The Atelier</Link></li>
        <li><Link to="/collections" className="navbar__link">Evening Wear</Link></li>
        <li><Link to="/concierge" className="navbar__link">Concierge</Link></li>
      </ul>
      
      <div className="navbar__icons">
        <svg className="navbar__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        <Link to="/concierge" style={{ display: 'flex' }}>
          <svg className="navbar__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
        </Link>
        <button onClick={onCartOpen} style={{ display: 'flex', position: 'relative', cursor: 'pointer' }} aria-label="Open Shopping Bag">
          <svg className="navbar__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          {cartCount > 0 && (
            <span className="navbar__cart-badge">{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
