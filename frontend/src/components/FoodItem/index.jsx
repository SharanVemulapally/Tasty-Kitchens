import React from 'react'
import { FaRupeeSign, FaStar } from 'react-icons/fa'
import { HiOutlineMinusSm } from 'react-icons/hi'
import { BsPlus } from 'react-icons/bs'
import { useCart } from '../../context/CartContext'
import './index.css'

const FoodItem = ({ foodItemDetails }) => {
  const { id, name, cost, rating, imageUrl } = foodItemDetails
  const {
    addCartItem,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    getItemQuantity,
  } = useCart()

  const quantity = getItemQuantity(id)

  const onClickAdd = () => {
    addCartItem({
      id,
      name,
      cost,
      imageUrl,
      quantity: 1,
    })
  }

  const onClickIncrement = () => {
    incrementCartItemQuantity(id)
  }

  const onClickDecrement = () => {
    decrementCartItemQuantity(id)
  }

  return (
    <li
      testid="foodItem"
      data-testid="foodItem"
      className="food-item-card"
    >
      <div className="food-item-img-container">
        <img
          src={imageUrl}
          alt={name}
          className="food-item-image"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = 'https://assets.ccbp.in/frontend/react-js/tasty-kitchens/food-items-2/chicken-salad-16.jpg'
          }}
        />
      </div>
      <div className="food-item-info">
        <h3 className="food-item-name">{name}</h3>
        <div className="food-item-cost-container">
          <FaRupeeSign className="food-rupee-icon" />
          <span className="food-item-cost">{cost}.00</span>
        </div>
        {rating && (
          <div className="food-item-rating-container">
            <FaStar className="food-star-icon" />
            <span className="food-item-rating">{rating}</span>
          </div>
        )}
        <div className="food-item-action-container">
          {quantity === 0 ? (
            <button
              type="button"
              className="food-item-add-btn"
              onClick={onClickAdd}
            >
              ADD
            </button>
          ) : (
            <div className="food-quantity-controller">
              <button
                type="button"
                testid="decrement-count"
                data-testid="decrement-count"
                className="count-controller-btn decrement-btn"
                onClick={onClickDecrement}
                aria-label="Decrease quantity"
              >
                <HiOutlineMinusSm className="counter-icon" />
              </button>
              <span
                testid="active-count"
                data-testid="active-count"
                className="active-food-count"
              >
                {quantity}
              </span>
              <button
                type="button"
                testid="increment-count"
                data-testid="increment-count"
                className="count-controller-btn increment-btn"
                onClick={onClickIncrement}
                aria-label="Increase quantity"
              >
                <BsPlus className="counter-icon" />
              </button>
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

export default FoodItem
