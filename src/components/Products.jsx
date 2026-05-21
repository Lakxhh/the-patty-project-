import { Link } from 'react-router-dom';
import { products } from '../data/products';

const Products = () => {
  return (
    <section className="products section-padding container">
      <div className="section-header reveal">
        <span className="section-header__label">New Arrivals</span>
        <h2 className="section-header__title">Latest Additions</h2>
        <div className="section-header__line"></div>
      </div>
      
      <div className="products__grid">
        {products
          .filter(p => ["atelier-drape", "sculpted-pleat-gown", "fluid-silk-sculpture", "silk-western-dress"].includes(p.id))
          .map((product, idx) => (
            <Link 
              to={`/product/${product.id}`} 
              key={product.id} 
              className={`product-card reveal reveal-delay-${(idx % 4) + 1}`}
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
  );
};

export default Products;
