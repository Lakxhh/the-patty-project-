import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, products } from '../data/products';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('craft'); // 'craft', 'details', 'shipping'
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const foundProduct = getProductById(id);
    if (foundProduct) {
      setProduct(foundProduct);
      setQuantity(1);
      window.scrollTo(0, 0);
    } else {
      // Graceful fallback: if id is invalid (e.g. legacy URLs), redirect to collections
      // or we can show a nice 404 in render
      setProduct(null);
    }
  }, [id]);

  if (!product) {
    return (
      <div style={{ paddingTop: '160px', background: 'var(--color-black)', minHeight: '100vh', textAlign: 'center' }}>
        <div className="container">
          <span className="section-header__label">Error 404</span>
          <h1 className="hero__title" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Piece Not Found</h1>
          <p className="section-header__desc" style={{ marginBottom: '40px' }}>
            The requested design does not exist in our current atelier records.
          </p>
          <Link to="/collections" className="btn-outline">
            Return To Collections
          </Link>
        </div>
      </div>
    );
  }

  // Get related products (exclude current)
  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div style={{ paddingTop: '80px', background: 'var(--color-dark)', minHeight: '100vh' }}>
      
      {/* Editorial Split Layout */}
      <div className="container" style={{ padding: '60px 0' }}>
        <div className="pdp-layout">
          
          {/* Left Column: Stacked High-Resolution Imagery (LV style) */}
          <div className="pdp-imagery">
            {product.gallery && product.gallery.map((imgUrl, index) => {
              const galleryStyle = product.galleryStyles && product.galleryStyles[index] 
                ? { ...product.galleryStyles[index], width: '100%', height: 'auto', display: 'block' }
                : { width: '100%', height: 'auto', display: 'block' };

              return (
                <div key={index} className="pdp-image-container">
                  <img 
                    src={imgUrl} 
                    alt={`${product.name} detail view ${index + 1}`} 
                    style={galleryStyle}
                    className="pdp-img" 
                  />
                  <div className="pdp-image-overlay"></div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Details Column (LV style) */}
          <div className="pdp-details">
            <div className="pdp-details__sticky">
              
              {/* Category */}
              <div className="pdp__category">{product.category}</div>
              
              {/* Product Name */}
              <h1 className="pdp__title">{product.name}</h1>
              
              {/* Price */}
              <div className="pdp__price">{product.price}</div>
              
              {/* Description */}
              <p className="pdp__description">{product.description}</p>
              
              {/* Purchase Actions */}
              <div className="pdp__action-box">
                {/* Quantity */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '24px' }}>
                  <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-light-gray)' }}>
                    Quantity:
                  </span>
                  <div className="qty-selector" style={{ background: 'var(--color-black)', border: '1px solid rgba(201,169,110,0.15)' }}>
                    <button 
                      className="qty-selector__btn" 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    >
                      —
                    </button>
                    <span className="qty-selector__val">{quantity}</span>
                    <button 
                      className="qty-selector__btn" 
                      onClick={() => setQuantity(q => q + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <button onClick={handleAdd} className="pdp__add-btn">
                    Add to Bag
                  </button>
                  <Link to="/concierge" className="pdp__concierge-btn">
                    Private Concierge
                  </Link>
                </div>
              </div>

              {/* Luxury Collapsible Accordions */}
              <div className="pdp-accordions">
                
                {/* Accordion 1: Craftsmanship */}
                <div className={`pdp-accordion ${activeTab === 'craft' ? 'open' : ''}`}>
                  <button 
                    className="pdp-accordion__header" 
                    onClick={() => setActiveTab(activeTab === 'craft' ? '' : 'craft')}
                  >
                    <span>Atelier Craftsmanship</span>
                    <svg className="pdp-accordion__icon" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className="pdp-accordion__content">
                    <p style={{ color: 'var(--color-light-gray)', fontSize: '0.85rem', lineHeight: '1.8', fontWeight: 300 }}>
                      {product.craftsmanship}
                    </p>
                  </div>
                </div>

                {/* Accordion 2: Materials & Specs */}
                <div className={`pdp-accordion ${activeTab === 'details' ? 'open' : ''}`}>
                  <button 
                    className="pdp-accordion__header" 
                    onClick={() => setActiveTab(activeTab === 'details' ? '' : 'details')}
                  >
                    <span>Details & Care</span>
                    <svg className="pdp-accordion__icon" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className="pdp-accordion__content">
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {product.details.map((d, idx) => (
                        <li key={idx} style={{ color: 'var(--color-light-gray)', fontSize: '0.85rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 300 }}>
                          <span style={{ color: 'var(--color-gold)' }}>•</span> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Accordion 3: Shipping */}
                <div className={`pdp-accordion ${activeTab === 'shipping' ? 'open' : ''}`}>
                  <button 
                    className="pdp-accordion__header" 
                    onClick={() => setActiveTab(activeTab === 'shipping' ? '' : 'shipping')}
                  >
                    <span>Shipping & Private Services</span>
                    <svg className="pdp-accordion__icon" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className="pdp-accordion__content">
                    <p style={{ color: 'var(--color-light-gray)', fontSize: '0.85rem', lineHeight: '1.8', fontWeight: 300 }}>
                      {product.shipping}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Recommended Section */}
      <div className="products" style={{ borderTop: '1px solid rgba(201,169,110,0.1)', padding: '80px 0 120px' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-header__label">Curated Suggestions</span>
            <h2 className="section-header__title" style={{ fontSize: '2rem' }}>You May Also Like</h2>
            <div className="section-header__line"></div>
          </div>
          
          <div className="products__grid">
            {relatedProducts.map((p) => (
              <Link to={`/product/${p.id}`} key={p.id} className="product-card">
                <div className="product-card__image-wrap">
                  {p.badge && <span className="product-card__badge">{p.badge}</span>}
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    style={p.imageStyle || {}}
                    className="product-card__img" 
                  />
                  <div className="product-card__quick">View Detail</div>
                </div>
                <div className="product-card__info">
                  <div className="product-card__category">{p.category}</div>
                  <h3 className="product-card__name">{p.name}</h3>
                  <div className="product-card__price">{p.price}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductDetail;
