import { Link } from 'react-router-dom';

const TheAtelier = () => {
  return (
    <section className="heritage section-padding container">
      <div className="heritage__grid">
        <div className="heritage__image-wrap reveal">
          <video 
            src="/assets/video_cosmos_2.mp4" 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="heritage__img" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.2) contrast(1.1)' }} 
          />
          <div className="heritage__image-border"></div>
        </div>
        
        <div className="heritage__content reveal reveal-delay-2">
          <div className="heritage__label">The Studio</div>
          <h2 className="heritage__title">Innovative Design.<br/>Pure Material.</h2>
          <p className="heritage__text">
            At the Pattu Atelier, we redefine the boundaries of luxury silk. Our approach strips away the unnecessary, focusing purely on architectural drapes, structural integrity, and the raw, luminous beauty of 100% pure mulberry silk.
          </p>
          <p className="heritage__text">
            Each piece is engineered in our private studio with exacting precision, creating garments that are not just worn, but experienced. It is a commitment to minimalist design and maximum impact.
          </p>
          
          <div className="heritage__stats">
            <div>
              <div className="heritage__stat-number">100%</div>
              <div className="heritage__stat-label">Pure Mulberry Silk</div>
            </div>
            <div>
              <div className="heritage__stat-number">0</div>
              <div className="heritage__stat-label">Compromise</div>
            </div>
          </div>
          
          <div style={{marginTop: '40px'}}>
            <Link to="/the-atelier" className="btn-outline">Discover The Atelier</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheAtelier;
