import React from 'react';
import { Link } from 'react-router-dom';

const ShoppingDrawer = ({ isOpen, onClose, cart, updateQuantity, removeFromCart }) => {
  const calculateSubtotal = () => {
    return cart.reduce((total, item) => {
      const priceNum = item.product.priceNumber;
      return total + priceNum * item.quantity;
    }, 0);
  };

  const formatPrice = (amount) => {
    return `$${amount.toLocaleString()} USD`;
  };

  return (
    <>
      {/* Overlay Backdrop */}
      <div 
        className={`drawer-overlay ${isOpen ? 'open' : ''}`} 
        onClick={onClose}
      />

      {/* Slide-out Drawer */}
      <div className={`shopping-drawer ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="drawer__header">
          <h2 className="drawer__title">Your Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h2>
          <button className="drawer__close-btn" onClick={onClose} aria-label="Close Shopping Bag">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Content Area */}
        <div className="drawer__content">
          {cart.length === 0 ? (
            <div className="drawer__empty-state">
              <p className="drawer__empty-text">Your bag is empty.</p>
              <Link to="/collections" className="drawer__empty-cta" onClick={onClose}>
                Explore The Collections
              </Link>
            </div>
          ) : (
            <div className="drawer__items-list">
              {cart.map((item) => (
                <div key={item.product.id} className="drawer-item">
                  <div className="drawer-item__image-wrap">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      style={item.product.imageStyle || {}}
                      className="drawer-item__img" 
                    />
                  </div>
                  <div className="drawer-item__info">
                    <div className="drawer-item__category">{item.product.category}</div>
                    <h3 className="drawer-item__name">{item.product.name}</h3>
                    <div className="drawer-item__price">{item.product.price}</div>
                    
                    {/* Controls Row */}
                    <div className="drawer-item__controls">
                      <div className="qty-selector">
                        <button 
                          className="qty-selector__btn" 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          —
                        </button>
                        <span className="qty-selector__val">{item.quantity}</span>
                        <button 
                          className="qty-selector__btn" 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="drawer-item__remove" 
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Area */}
        {cart.length > 0 && (
          <div className="drawer__footer">
            <div className="drawer__subtotal-row">
              <span className="drawer__subtotal-label">Subtotal</span>
              <span className="drawer__subtotal-value">{formatPrice(calculateSubtotal())}</span>
            </div>
            
            <p className="drawer__policy-text">
              Complimentary shipping & returns on all orders. Duties and taxes calculated at checkout.
            </p>

            <button 
              className="drawer__checkout-btn" 
              onClick={() => alert("Thank you for your order. This is a mockup of the checkout process.")}
            >
              Proceed to Checkout
            </button>
            
            <button className="drawer__continue-shopping" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ShoppingDrawer;
