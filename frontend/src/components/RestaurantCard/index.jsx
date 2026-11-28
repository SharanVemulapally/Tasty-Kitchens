import React from 'react'
import { Link } from 'react-router-dom'
import { FaStar } from 'react-icons/fa'
import './index.css'

const RestaurantCard = ({ restaurantData }) => {
  const { id, name, cuisine, imageUrl, userRating } = restaurantData
  const { rating, totalReviews, ratingColor } = userRating

  return (
    <li
      testid="restaurant-item"
      data-testid="restaurant-item"
      className="restaurant-card-item"
    >
      <Link to={`/restaurant/${id}`} className="restaurant-card-link">
        <div className="restaurant-img-wrapper">
          <img
            src={imageUrl}
            alt="restaurant"
            className="restaurant-card-image"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = 'https://assets.ccbp.in/frontend/react-js/tasty-kitchens/restaurants/street-food-avenue-2200001.webp'
            }}
          />
        </div>
        <div className="restaurant-card-info">
          <h2 className="restaurant-card-name">{name}</h2>
          <p className="restaurant-card-cuisine">{cuisine}</p>
          <div className="restaurant-rating-container">
            <div
              className="rating-badge"
              style={{ backgroundColor: `#${ratingColor || '5BA829'}` }}
            >
              <FaStar className="rating-star-icon" />
              <span className="rating-number">{rating}</span>
            </div>
            <span className="rating-reviews-count">({totalReviews} ratings)</span>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default RestaurantCard
