import { useEffect } from 'react';
import TheAtelier from '../components/TheAtelier';

const AtelierPage = () => {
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
    <div style={{ paddingTop: '80px' }}>
      <div className="section-padding container" style={{ paddingBottom: '0', textAlign: 'center' }}>
        <h1 className="hero__title" style={{ fontSize: '3rem', marginBottom: '20px' }}>The Atelier</h1>
        <p className="section-header__desc" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Where architectural design meets pure material. Step inside the PATTU studio and discover how we engineer modern luxury.
        </p>
      </div>
      
      <TheAtelier />
      
      <div className="container section-padding">
         <video 
           src="/assets/video_whatsapp_short.mp4" 
           autoPlay 
           muted 
           loop 
           playsInline 
           style={{ width: '100%', height: '500px', objectFit: 'cover', filter: 'grayscale(0.3) contrast(1.1)' }} 
           className="reveal" 
         />
      </div>
    </div>
  );
};

export default AtelierPage;
