import React from 'react'
import { Link } from 'react-router-dom'
import './index.css'

const EmptyCart = () => {
  return (
    <div className="empty-cart-view-container">
      <div className="empty-cart-card">
        <img
          src="https://res.cloudinary.com/dpnobkqmw/image/upload/v1634289365/Layer_2_jt1ls9.png"
          alt="empty cart"
          className="empty-cart-image"
        />
        <h2 className="empty-cart-heading">No Order Yet!</h2>
        <p className="empty-cart-desc">
          Your cart is empty. Add something from the menu.
        </p>
        <Link to="/">
          <button type="button" className="empty-cart-order-btn">
            Order Now
          </button>
        </Link>
      </div>
    </div>
  )
}

export default EmptyCart
