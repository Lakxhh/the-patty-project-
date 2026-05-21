import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Collections from '../components/Collections';
import Products from '../components/Products';
import TheAtelier from '../components/TheAtelier';
import FeaturedBanner from '../components/FeaturedBanner';
import Newsletter from '../components/Newsletter';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Hero />
      <Marquee />
      <Collections />
      <Products />
      
      {/* Mid-Page Luxury Cinematic Loop Showcase */}
      <section className="mid-video-banner reveal" style={{ position: 'relative', height: '65vh', overflow: 'hidden', margin: '40px 0' }}>
        <video 
          src="/assets/video_whatsapp_new.mp4" 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.95)' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(18,15,13,0.15) 0%, rgba(18,15,13,0.3) 100%)',
          zIndex: 1
        }}></div>
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', color: '#ffffff', padding: '20px'
        }}>
          <span style={{ 
            fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: '600', 
            letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)',
            marginBottom: '15px'
          }}>
            Motion & Form
          </span>
          <h2 style={{ 
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '300', 
            letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0,
            textShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            The Architecture of Movement
          </h2>
        </div>
      </section>

      {/* Indian Heritage Saree Section */}
      <section className="saree-collection section-padding container reveal" style={{ paddingBottom: '80px' }}>
        <div className="section-header">
          <span className="section-header__label">Traditional Masterpieces</span>
          <h2 className="section-header__title">The Indian Heritage Edit</h2>
          <div className="section-header__line"></div>
          <p className="section-header__desc">Exquisite hand-woven pure silk sarees in classical styles, boasting pure zari gold borders and master artisan embroidery.</p>
        </div>
        
        <div className="products__grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', margin: '0 auto' }}>
          {products
            .filter(p => ["saree-new-1", "saree-new-2", "saree-new-3", "saree-new-4"].includes(p.id))
            .map((product, idx) => (
              <Link 
                to={`/product/${product.id}`} 
                key={product.id} 
                className={`product-card reveal reveal-delay-${idx + 1} visible`}
              >
                <div className="product-card__image-wrap">
                  {product.badge && <span className="product-card__badge">{product.badge}</span>}
                  <img src={product.image} alt={product.name} className="product-card__img" />
                  <div className="product-card__quick">View Detail</div>
                </div>
                <div className="product-card__info">
                  <div className="product-card__category">{product.category}</div>
                  <h3 className="product-card__name">{product.name}</h3>
                  <div className="product-card__price">{product.price}</div>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* Silk Accessories Section */}
      <section className="accessories-collection section-padding container reveal" style={{ paddingBottom: '80px' }}>
        <div className="section-header">
          <span className="section-header__label">Luxe Accessories</span>
          <h2 className="section-header__title">Silk Essentials</h2>
          <div className="section-header__line"></div>
          <p className="section-header__desc">Elevate your daily ritual with pure mulberry silk sleep essentials and luxury hair accessories.</p>
        </div>

        {/* Horizontal Video Banner - silk styling */}
        <div className="collections__video-wrap reveal" style={{ 
          width: '100%', 
          height: '400px', 
          overflow: 'hidden', 
          borderRadius: '2px', 
          marginBottom: '45px',
          position: 'relative'
        }}>
          <video 
            src="/assets/silk_styling.mp4" 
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
        
        <div className="products__grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', margin: '0 auto' }}>
          {products
            .filter(p => ["accessory-pillow-cover", "accessory-head-band", "accessory-eye-mask", "accessory-scrunchie"].includes(p.id))
            .map((product, idx) => (
              <Link 
                to={`/product/${product.id}`} 
                key={product.id} 
                className={`product-card reveal reveal-delay-${idx + 1} visible`}
              >
                <div className="product-card__image-wrap">
                  {product.badge && <span className="product-card__badge">{product.badge}</span>}
                  <img src={product.image} alt={product.name} className="product-card__img" />
                  <div className="product-card__quick">View Detail</div>
                </div>
                <div className="product-card__info">
                  <div className="product-card__category">{product.category}</div>
                  <h3 className="product-card__name">{product.name}</h3>
                  <div className="product-card__price">{product.price}</div>
                </div>
              </Link>
            ))}
        </div>
      </section>

      <TheAtelier />
      <FeaturedBanner />
      <Newsletter />
    </>
  );
};

export default Home;
