import React, { useState } from 'react'
import Cookies from 'js-cookie'
import { API_ENDPOINTS } from '../../config/apiConfig'
import { FaRupeeSign } from 'react-icons/fa'
import Header from '../Header'
import CartItem from '../CartItem'
import EmptyCart from '../EmptyCart'
import PaymentSuccess from '../PaymentSuccess'
import Footer from '../Footer'
import { useCart } from '../../context/CartContext'
import './index.css'

const Cart = () => {
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)
  const { cartList, clearCart } = useCart()

  const onClickPlaceOrder = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const totalCost = calculateTotalOrderCost()
    try {
      await fetch(API_ENDPOINTS.orders, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
        body: JSON.stringify({
          total_cost: totalCost,
          items: cartList.map((item) => ({
            name: item.name,
            cost: item.cost,
            quantity: item.quantity,
          })),
        }),
      })
    } catch (e) {
      console.error('Error placing order:', e)
    }
    setIsOrderPlaced(true)
    clearCart()
  }

  const calculateTotalOrderCost = () => {
    return cartList.reduce((acc, item) => acc + item.cost * item.quantity, 0)
  }

  const renderCartView = () => {
    if (isOrderPlaced) {
      return <PaymentSuccess />
    }

    if (cartList.length === 0) {
      return <EmptyCart />
    }

    const totalCost = calculateTotalOrderCost()

    return (
      <div className="cart-content-wrapper">
        <div className="cart-card-container">
          {/* Cart Table Header for Desktop */}
          <div className="cart-table-header">
            <h2 className="cart-header-title item-header">Item</h2>
            <h2 className="cart-header-title quantity-header">Quantity</h2>
            <h2 className="cart-header-title price-header">Price</h2>
          </div>

          {/* Cart Items List */}
          <ul className="cart-items-list">
            {cartList.map((eachCartItem) => (
              <CartItem
                key={eachCartItem.id}
                cartItemDetails={eachCartItem}
              />
            ))}
          </ul>

          <hr className="cart-divider" />

          {/* Order Summary & Place Order */}
          <div className="order-summary-container">
            <div className="order-total-row">
              <h2 className="order-total-label">Order Total:</h2>
              <div className="order-total-price-box">
                <FaRupeeSign className="order-total-rupee" />
                <span
                  testid="total-price"
                  data-testid="total-price"
                  className="order-total-number"
                >
                  {totalCost}
                </span>
                <span className="order-total-number">.00</span>
              </div>
            </div>
            <button
              type="button"
              className="place-order-btn"
              onClick={onClickPlaceOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-route-container">
      <Header />
      <main className="cart-main-container">{renderCartView()}</main>
      <Footer />
    </div>
  )
}

export default Cart
