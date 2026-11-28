import React, { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import Cookies from 'js-cookie'
import { API_ENDPOINTS } from '../../config/apiConfig'
import { Oval } from '../Loader'
import { FaStar, FaRupeeSign } from 'react-icons/fa'
import Header from '../Header'
import FoodItem from '../FoodItem'
import Footer from '../Footer'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const RestaurantDetails = () => {
  const { id } = useParams()
  const [restaurantData, setRestaurantData] = useState(null)
  const [foodItemsList, setFoodItemsList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getRestaurantDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = API_ENDPOINTS.restaurantDetails(id)
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const formattedRestaurantData = {
          id: data.id,
          name: data.name,
          cuisine: data.cuisine,
          imageUrl: data.image_url,
          rating: data.rating,
          reviewsCount: data.reviews_count,
          costForTwo: data.cost_for_two,
          location: data.location,
        }

        const formattedFoodItems = data.food_items.map((item) => ({
          id: item.id,
          name: item.name,
          cost: item.cost,
          rating: item.rating,
          foodType: item.food_type,
          imageUrl: item.image_url,
        }))

        setRestaurantData(formattedRestaurantData)
        setFoodItemsList(formattedFoodItems)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [id])

  useEffect(() => {
    getRestaurantDetails()
  }, [getRestaurantDetails])

  const renderLoadingView = () => (
    <div
      testid="restaurant-details-loader"
      data-testid="restaurant-details-loader"
      className="restaurant-details-loader-container"
    >
      <Oval color="gold" height={40} width={50} ariaLabel="oval-loading" />
    </div>
  )

  const renderFailureView = () => (
    <div className="restaurant-details-error-view">
      <h2 className="restaurant-details-error-heading">
        Oops! Something Went Wrong
      </h2>
      <p className="restaurant-details-error-desc">
        We could not load the restaurant details. Please try again.
      </p>
      <button
        type="button"
        className="restaurant-details-retry-button"
        onClick={getRestaurantDetails}
      >
        Retry
      </button>
    </div>
  )

  const renderSuccessView = () => {
    if (!restaurantData) return null

    const {
      name,
      cuisine,
      imageUrl,
      rating,
      reviewsCount,
      costForTwo,
      location,
    } = restaurantData

    return (
      <>
        {/* Restaurant Banner */}
        <div className="restaurant-banner-section">
          <div className="restaurant-banner-content">
            <div className="restaurant-banner-img-box">
              <img
                src={imageUrl}
                alt="restaurant"
                className="restaurant-banner-image"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = 'https://assets.ccbp.in/frontend/react-js/tasty-kitchens/restaurants/street-food-avenue-2200001.webp'
                }}
              />
            </div>
            <div className="restaurant-banner-details">
              <h1 className="restaurant-banner-name">{name}</h1>
              <p className="restaurant-banner-cuisine">{cuisine}</p>
              <p className="restaurant-banner-location">{location}</p>

              <div className="restaurant-banner-stats-row">
                <div className="banner-stat-item">
                  <div className="banner-rating-pill">
                    <FaStar className="banner-star-icon" />
                    <span className="banner-rating-val">{rating}</span>
                  </div>
                  <span className="banner-stat-label">
                    {reviewsCount}+ Ratings
                  </span>
                </div>

                <div className="banner-stats-divider" />

                <div className="banner-stat-item">
                  <div className="banner-cost-pill">
                    <FaRupeeSign className="banner-rupee-icon" />
                    <span className="banner-cost-val">{costForTwo}</span>
                  </div>
                  <span className="banner-stat-label">Cost for two</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Food Items Section */}
        <div className="food-items-section">
          <div className="food-items-container">
            <ul className="food-items-grid">
              {foodItemsList.map((eachItem) => (
                <FoodItem key={eachItem.id} foodItemDetails={eachItem} />
              ))}
            </ul>
          </div>
        </div>
      </>
    )
  }

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="restaurant-details-route-container">
      <Header />
      <main className="restaurant-details-main">{renderContent()}</main>
      <Footer />
    </div>
  )
}

export default RestaurantDetails
