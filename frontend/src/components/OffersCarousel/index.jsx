import React, { useState, useEffect, useCallback } from 'react'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import { API_ENDPOINTS } from '../../config/apiConfig'
import { Oval } from '../Loader'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const OffersCarousel = () => {
  const [offersList, setOffersList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getOffers = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = API_ENDPOINTS.offers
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
        const updatedOffers = data.offers.map((offer) => ({
          id: offer.id,
          imageUrl: offer.image_url,
        }))
        setOffersList(updatedOffers)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [])

  useEffect(() => {
    getOffers()
  }, [getOffers])

  const renderLoadingView = () => (
    <div
      testid="restaurants-offers-loader"
      data-testid="restaurants-offers-loader"
      className="offers-loader-container"
    >
      <Oval color="gold" height={40} width={50} ariaLabel="oval-loading" />
    </div>
  )

  const renderSuccessView = () => {
    const settings = {
      dots: true,
      infinite: true,
      speed: 800,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: false,
      pauseOnHover: true,
    }

    const SliderComponent = Slider && Slider.default ? Slider.default : Slider

    return (
      <div className="carousel-wrapper">
        <SliderComponent {...settings}>
          {offersList.map((eachOffer) => (
            <div key={eachOffer.id} className="carousel-slide-item">
              <img
                src={eachOffer.imageUrl}
                alt="offer"
                className="carousel-banner-image"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = 'https://assets.ccbp.in/frontend/react-js/restaurants-app-project/carousel-images-jammu-special.jpg'
                }}
              />
            </div>
          ))}
        </SliderComponent>
      </div>
    )
  }

  const renderFailureView = () => (
    <div className="offers-failure-container">
      <p className="offers-failure-text">Failed to load special offers.</p>
      <button type="button" className="offers-retry-btn" onClick={getOffers}>
        Retry
      </button>
    </div>
  )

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

export default OffersCarousel
