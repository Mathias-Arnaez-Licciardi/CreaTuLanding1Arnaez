import React, { useState } from 'react';
import './CartWidget.css';

const CartWidget = () => {
  const [cartCount, setCartCount] = useState(0);

  const handleCartClick = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <button
      className="cart-widget"
      onClick={handleCartClick}
      aria-label={`Carrito de compras, ${cartCount} items`}
      title="Ver carrito"
    >
      <svg
        className="cart-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="3" y1="6" x2="21" y2="6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 10a4 4 0 01-8 0"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {cartCount > 0 && (
        <span className="cart-badge">
          {cartCount > 99 ? '99+' : cartCount}
        </span>
      )}
    </button>
  );
};

export default CartWidget;
