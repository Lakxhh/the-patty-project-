import { Link } from 'react-router-dom';

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
      <div className="mobile-menu__close" onClick={onClose}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </div>
      <Link to="/collections" className="mobile-menu__link" onClick={onClose}>Collections</Link>
      <Link to="/the-atelier" className="mobile-menu__link" onClick={onClose}>The Atelier</Link>
      <Link to="/collections" className="mobile-menu__link" onClick={onClose}>Evening Wear</Link>
      <Link to="/concierge" className="mobile-menu__link" onClick={onClose}>Concierge</Link>
    </div>
  );
};

export default MobileMenu;
