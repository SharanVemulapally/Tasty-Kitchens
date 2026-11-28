import React, { useState, useEffect, useCallback } from 'react'
import Cookies from 'js-cookie'
import { BsFilterLeft, BsSearch } from 'react-icons/bs'
import { API_ENDPOINTS } from '../../config/apiConfig'
import { Oval } from '../Loader'
import RestaurantCard from '../RestaurantCard'
import Pagination from '../Pagination'
import './index.css'

const sortByOptions = [
  {
    id: '0',
    displayText: 'Lowest',
    value: 'Lowest',
  },
  {
    id: '1',
    displayText: 'Highest',
    value: 'Highest',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const LIMIT = 9

const PopularRestaurants = () => {
  const [restaurantsList, setRestaurantsList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [selectedSortByValue, setSelectedSortByValue] = useState(
    sortByOptions[0].value
  )
  const [searchInput, setSearchInput] = useState('')
  const [activePage, setActivePage] = useState(1)
  const [totalRestaurants, setTotalRestaurants] = useState(0)

  const getRestaurants = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const offset = (activePage - 1) * LIMIT
    let url = `${API_ENDPOINTS.restaurantsList}?offset=${offset}&limit=${LIMIT}&sort_by_rating=${selectedSortByValue}`
    if (searchInput.trim()) {
      url += `&search=${encodeURIComponent(searchInput.trim())}`
    }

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
        const updatedRestaurants = data.restaurants.map((each) => ({
          id: each.id,
          name: each.name,
          cuisine: each.cuisine,
          imageUrl: each.image_url,
          userRating: {
            rating: each.user_rating.rating,
            ratingColor: each.user_rating.rating_color,
            ratingText: each.user_rating.rating_text,
            totalReviews: each.user_rating.total_reviews,
          },
          costForTwo: each.cost_for_two,
          location: each.location,
        }))
        setRestaurantsList(updatedRestaurants)
        setTotalRestaurants(data.total || 0)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [activePage, selectedSortByValue, searchInput])

  useEffect(() => {
    getRestaurants()
  }, [getRestaurants])

  const onChangeSortBy = (event) => {
    setSelectedSortByValue(event.target.value)
    setActivePage(1)
  }

  const onChangeSearch = (event) => {
    setSearchInput(event.target.value)
    setActivePage(1)
  }

  const onPageChange = (newPage) => {
    setActivePage(newPage)
    window.scrollTo({ top: 350, behavior: 'smooth' })
  }

  const renderLoadingView = () => (
    <div
      testid="restaurants-list-loader"
      data-testid="restaurants-list-loader"
      className="restaurants-loader-container"
    >
      <Oval color="gold" height={40} width={50} ariaLabel="oval-loading" />
    </div>
  )

  const renderFailureView = () => (
    <div className="restaurants-error-view">
      <h2 className="restaurants-error-heading">Oops! Something Went Wrong</h2>
      <p className="restaurants-error-desc">
        We could not fetch the restaurants list. Please try again.
      </p>
      <button
        type="button"
        className="restaurants-retry-button"
        onClick={getRestaurants}
      >
        Retry
      </button>
    </div>
  )

  const totalPages = Math.max(1, Math.ceil(totalRestaurants / LIMIT))

  const renderSuccessView = () => {
    if (restaurantsList.length === 0) {
      return (
        <div className="no-restaurants-view">
          <h2 className="no-restaurants-heading">No Restaurants Found</h2>
          <p className="no-restaurants-desc">
            Try searching for a different keyword or change sort filter.
          </p>
        </div>
      )
    }

    return (
      <>
        <ul className="restaurants-grid-list">
          {restaurantsList.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurantData={restaurant}
            />
          ))}
        </ul>
        <Pagination
          activePage={activePage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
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
    <section className="popular-restaurants-section">
      <div className="popular-restaurants-container">
        {/* Header with Title and Filters */}
        <div className="popular-restaurants-header">
          <div className="popular-restaurants-title-group">
            <h1 className="popular-restaurants-heading">Popular Restaurants</h1>
            <p className="popular-restaurants-subheading">
              Select Your favourite restaurant number of top brands
            </p>
          </div>

          <div className="filters-control-group">
            {/* Search Input */}
            <div className="restaurant-search-box">
              <BsSearch className="search-icon" />
              <input
                type="search"
                className="search-input"
                placeholder="Search restaurants..."
                value={searchInput}
                onChange={onChangeSearch}
              />
            </div>

            {/* Sort Dropdown */}
            <div className="sort-by-container">
              <BsFilterLeft className="sort-by-icon" />
              <span className="sort-by-text">Sort by</span>
              <select
                className="sort-by-select"
                value={selectedSortByValue}
                onChange={onChangeSortBy}
              >
                {sortByOptions.map((eachOption) => (
                  <option
                    key={eachOption.id}
                    value={eachOption.value}
                    className="sort-option"
                  >
                    {eachOption.displayText}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <hr className="popular-restaurants-divider" />

        {/* Content list / loader / error */}
        {renderContent()}
      </div>
    </section>
  )
}

export default PopularRestaurants
