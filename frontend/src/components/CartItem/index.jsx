import React from 'react'
import { FaRupeeSign } from 'react-icons/fa'
import { HiOutlineMinusSm } from 'react-icons/hi'
import { BsPlus } from 'react-icons/bs'
import { useCart } from '../../context/CartContext'
import './index.css'

const CartItem = ({ cartItemDetails }) => {
  const { id, name, cost, quantity, imageUrl } = cartItemDetails
  const { incrementCartItemQuantity, decrementCartItemQuantity } = useCart()

  const onClickIncrement = () => {
    incrementCartItemQuantity(id)
  }

  const onClickDecrement = () => {
    decrementCartItemQuantity(id)
  }

  const itemTotalCost = cost * quantity

  return (
    <li
      testid="cartItem"
      data-testid="cartItem"
      className="cart-item-row"
    >
      <div className="cart-item-info-col">
        <img src={imageUrl} alt={name} className="cart-item-img" />
        <p className="cart-item-name">{name}</p>
      </div>

      <div className="cart-item-quantity-col">
        <button
          type="button"
          testid="decrement-quantity"
          data-testid="decrement-quantity"
          className="cart-qty-btn cart-decrement-btn"
          onClick={onClickDecrement}
          aria-label="Decrement quantity"
        >
          <HiOutlineMinusSm className="cart-qty-icon" />
        </button>
        <span
          testid="item-quantity"
          data-testid="item-quantity"
          className="cart-item-qty-text"
        >
          {quantity}
        </span>
        <button
          type="button"
          testid="increment-quantity"
          data-testid="increment-quantity"
          className="cart-qty-btn cart-increment-btn"
          onClick={onClickIncrement}
          aria-label="Increment quantity"
        >
          <BsPlus className="cart-qty-icon" />
        </button>
      </div>

      <div className="cart-item-price-col">
        <FaRupeeSign className="cart-rupee-icon" />
        <span className="cart-item-total-price">{itemTotalCost}.00</span>
      </div>
    </li>
  )
}

export default CartItem
