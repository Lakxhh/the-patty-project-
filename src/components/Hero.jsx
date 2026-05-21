import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__bg">
        <video 
          src="/assets/silk_quality.mp4" 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div className="hero__overlay"></div>
      
      <div className="hero__content">
        <div className="hero__subtitle">The Modern Silk Studio</div>
        <h1 className="hero__title">Modern<br/>Elegance</h1>
        <div className="hero__tagline">Engineered for the contemporary wardrobe.</div>
        <Link to="/collections" className="hero__cta">Explore Collection</Link>
      </div>
      
      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
