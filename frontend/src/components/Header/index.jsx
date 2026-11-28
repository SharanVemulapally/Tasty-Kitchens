import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { FiMenu, FiX } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import './index.css'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { cartList } = useCart()

  const totalCartCount = cartList.reduce((acc, item) => acc + item.quantity, 0)

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prevState) => !prevState)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="navbar-header">
      <div className="navbar-content">
        {/* Logo & Title */}
        <Link to="/" className="navbar-logo-container" onClick={closeMobileMenu}>
          <img
            src="https://res.cloudinary.com/dpnobkqmw/image/upload/v1634189323/Group_7420_p9exzb.png"
            alt="website logo"
            className="navbar-logo-img"
          />
          <h1 className="navbar-logo-title">Tasty Kitchens</h1>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="desktop-nav-menu">
          <ul className="nav-items-list">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? 'nav-link active-nav-link' : 'nav-link'
                }
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive ? 'nav-link active-nav-link' : 'nav-link'
                }
              >
                Cart
                {totalCartCount > 0 && (
                  <span className="cart-badge-count">{totalCartCount}</span>
                )}
              </NavLink>
            </li>
          </ul>
          <button
            type="button"
            className="logout-desktop-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="mobile-menu-toggle-container">
          <button
            type="button"
            className="hamburger-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <FiX className="menu-icon" />
            ) : (
              <FiMenu className="menu-icon" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-drawer fade-in">
          <ul className="mobile-nav-items-list">
            <li className="mobile-nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? 'mobile-nav-link active-nav-link'
                    : 'mobile-nav-link'
                }
                onClick={closeMobileMenu}
              >
                Home
              </NavLink>
            </li>
            <li className="mobile-nav-item">
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive
                    ? 'mobile-nav-link active-nav-link'
                    : 'mobile-nav-link'
                }
                onClick={closeMobileMenu}
              >
                Cart
                {totalCartCount > 0 && (
                  <span className="cart-badge-count">{totalCartCount}</span>
                )}
              </NavLink>
            </li>
          </ul>
          <button
            type="button"
            className="logout-mobile-btn"
            onClick={() => {
              closeMobileMenu()
              onClickLogout()
            }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}

export default Header
