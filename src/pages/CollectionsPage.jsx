import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const CollectionsPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let result = [...products];

    // Filter
    if (activeFilter !== 'All') {
      result = result.filter(p => p.category === activeFilter);
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.priceNumber - b.priceNumber);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.priceNumber - a.priceNumber);
    }

    setFilteredProducts(result);
  }, [activeFilter, sortBy]);

  const categories = ['All', 'The Atelier Edit', 'Architectural Pleats', 'Fluid Sculptures', 'The Indian Edit', 'Silk Essentials'];

  return (
    <div style={{ paddingTop: '80px', background: 'var(--color-black)', minHeight: '100vh' }}>
      
      {/* Editorial Header */}
      <div className="section-padding container" style={{ paddingBottom: '30px', textAlign: 'center' }}>
        <span className="section-header__label" style={{ marginBottom: '12px' }}>Pattu Studio</span>
        <h1 className="hero__title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '16px', letterSpacing: '0.2em' }}>
          The Collections
        </h1>
        <p className="section-header__desc" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '0.9rem' }}>
          Explore our complete range of architectural silk silhouettes, engineered in our private studio with uncompromising quality.
        </p>
      </div>

      {/* Filter & Sort Bar */}
      <div className="container" style={{ borderBottom: '1px solid rgba(201,169,110,0.15)', paddingBottom: '20px', marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          
          {/* Category Tabs */}
          <div className="filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="sort-container">
            <label htmlFor="sort" className="sort-label">Sort By</label>
            <div className="sort-select-wrap">
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <svg className="sort-select-arrow" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* Product Grid */}
      <div className="container" style={{ paddingBottom: '100px' }}>
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-gray)' }}>
            <p>No products found matching your selection.</p>
          </div>
        ) : (
          <div className="products__grid">
            {filteredProducts.map((product, idx) => (
              <Link 
                to={`/product/${product.id}`} 
                key={product.id} 
                className="product-card reveal visible"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="product-card__image-wrap">
                  {product.badge && <span className="product-card__badge">{product.badge}</span>}
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    style={product.imageStyle || {}}
                    className="product-card__img" 
                  />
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
        )}
      </div>

    </div>
  );
};

export default CollectionsPage;
