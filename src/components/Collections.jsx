import { Link } from 'react-router-dom';

const Collections = () => {
  return (
    <section className="collections section-padding container">
      <div className="section-header reveal">
        <span className="section-header__label">Curated Edits</span>
        <h2 className="section-header__title">The Modern Classics</h2>
        <div className="section-header__line"></div>
        <p className="section-header__desc">Discover our highly structured silk pieces, engineered for impeccable drape and contemporary elegance.</p>
      </div>
      
      {/* Horizontal Video Banner - silk qu */}
      <div className="collections__video-wrap reveal" style={{ 
        width: '100%', 
        height: '450px', 
        overflow: 'hidden', 
        borderRadius: '2px', 
        marginBottom: '45px',
        position: 'relative'
      }}>
        <video 
          src="/assets/silk_qu.mp4" 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(18,15,13,0.3) 0%, rgba(18,15,13,0) 100%)',
          pointerEvents: 'none'
        }}></div>
      </div>
      
      <div className="collections__grid">
        <Link to="/collections" className="collection-card reveal reveal-delay-1">
          <img src="/assets/img_pattu_1.jpeg" alt="The Atelier Edit" className="collection-card__img" />
          <div className="collection-card__overlay"></div>
          <div className="collection-card__content">
            <h3 className="collection-card__name">The Atelier Edit</h3>
            <span className="collection-card__count">Explore</span>
          </div>
          <div className="collection-card__arrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </Link>
        
        <Link to="/collections" className="collection-card reveal reveal-delay-2">
          <img src="/assets/img_pattu_2.jpeg" alt="Architectural Pleats" className="collection-card__img" />
          <div className="collection-card__overlay"></div>
          <div className="collection-card__content">
            <h3 className="collection-card__name">Architectural Pleats</h3>
            <span className="collection-card__count">Explore</span>
          </div>
          <div className="collection-card__arrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </Link>
        
        <Link to="/collections" className="collection-card reveal reveal-delay-3">
          <img src="/assets/img_pattu_3.jpeg" alt="Fluid Sculptures" className="collection-card__img" />
          <div className="collection-card__overlay"></div>
          <div className="collection-card__content">
            <h3 className="collection-card__name">Fluid Sculptures</h3>
            <span className="collection-card__count">Explore</span>
          </div>
          <div className="collection-card__arrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default Collections;
