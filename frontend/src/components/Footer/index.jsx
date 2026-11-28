import React from 'react'
import {
  FaPinterestSquare,
  FaInstagram,
  FaTwitter,
  FaFacebookSquare,
} from 'react-icons/fa'
import './index.css'

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-logo-container">
          <img
            src="https://res.cloudinary.com/dpnobkqmw/image/upload/v1634365426/Frame_275_nyzym3.png"
            alt="website-footer-logo"
            className="footer-logo-image"
          />
          <h1 className="footer-heading">Tasty Kitchens</h1>
        </div>
        <p className="footer-description">
          The only thing we are serious about is food. Contact us on
        </p>
        <div className="social-icons-container">
          <button
            type="button"
            className="social-icon-button"
            aria-label="Pinterest"
            testid="pintrest-social-icon"
            data-testid="pintrest-social-icon"
          >
            <FaPinterestSquare className="social-icon" />
          </button>
          <button
            type="button"
            className="social-icon-button"
            aria-label="Instagram"
            testid="instagram-social-icon"
            data-testid="instagram-social-icon"
          >
            <FaInstagram className="social-icon" />
          </button>
          <button
            type="button"
            className="social-icon-button"
            aria-label="Twitter"
            testid="twitter-social-icon"
            data-testid="twitter-social-icon"
          >
            <FaTwitter className="social-icon" />
          </button>
          <button
            type="button"
            className="social-icon-button"
            aria-label="Facebook"
            testid="facebook-social-icon"
            data-testid="facebook-social-icon"
          >
            <FaFacebookSquare className="social-icon" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
