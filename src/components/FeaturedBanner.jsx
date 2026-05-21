import { Link } from 'react-router-dom';

const FeaturedBanner = () => {
  return (
    <section className="featured-banner">
      <div className="featured-banner__bg">
        <video 
          src="/assets/video_cosmos_1.mp4" 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45, filter: 'grayscale(0.3) contrast(1.2)' }} 
        />
      </div>
      <div className="featured-banner__content reveal">
        <div className="featured-banner__label">Private Concierge</div>
        <h2 className="featured-banner__title">Bespoke Appointments</h2>
        <p className="featured-banner__desc">Arrange a private viewing or collaborate with our studio to engineer a custom piece tailored exactly to your specifications.</p>
        <Link to="/concierge" className="btn-outline">Book a Consultation</Link>
      </div>
    </section>
  );
};

export default FeaturedBanner;
