import React from 'react'
import { Link } from 'react-router-dom'
import './index.css'

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
          alt="not found"
          className="not-found-image"
        />
        <h1 className="not-found-heading">Page Not Found</h1>
        <p className="not-found-desc">
          we are sorry, the page you requested could not be found <br />
          Please go back to the homepage
        </p>
        <Link to="/">
          <button type="button" className="not-found-home-btn">
            Home Page
          </button>
        </Link>
      </div>
    </div>
  )
}

export default NotFound
