import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { API_ENDPOINTS } from '../../config/apiConfig'
import './index.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  // If already authenticated, redirect to home
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = (token) => {
    Cookies.set('jwt_token', token, { expires: 30, path: '/' })
    navigate('/', { replace: true })
  }

  const onSubmitFailure = (msg) => {
    setShowSubmitError(true)
    setErrorMsg(msg)
    setIsLoading(false)
  }

  const onSubmitForm = async (event) => {
    event.preventDefault()
    if (!username.trim() || !password.trim()) {
      setShowSubmitError(true)
      setErrorMsg('Please enter both username and password')
      return
    }

    setIsLoading(true)
    setShowSubmitError(false)
    const userDetails = { username, password }
    const url = API_ENDPOINTS.login
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg || 'Invalid Credentials')
      }
    } catch {
      onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="login-route-container">
      <div className="login-responsive-container">
        {/* Left Form Section */}
        <div className="login-form-container">
          <form className="login-card-form" onSubmit={onSubmitForm}>
            <div className="login-app-logo-container">
              <img
                src="https://res.cloudinary.com/dpnobkqmw/image/upload/v1634189323/Group_7420_p9exzb.png"
                alt="website logo"
                className="login-website-logo"
              />
              <h1 className="login-app-name">Tasty Kitchens</h1>
            </div>

            <h2 className="login-form-title">Login</h2>

            <div className="login-input-group">
              <label className="login-input-label" htmlFor="username">
                USERNAME
              </label>
              <input
                type="text"
                id="username"
                className="login-input-field"
                value={username}
                placeholder="Enter Username"
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="login-input-group">
              <label className="login-input-label" htmlFor="password">
                PASSWORD
              </label>
              <input
                type="password"
                id="password"
                className="login-input-field"
                value={password}
                placeholder="Enter Password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {showSubmitError && <p className="login-error-message">*{errorMsg}</p>}

            <button
              type="submit"
              className="login-submit-button"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>

        {/* Right Hero / Landing Image Section */}
        <div className="login-image-container">
          <img
            src="https://res.cloudinary.com/dpnobkqmw/image/upload/v1634137911/Rectangle_1456_nvq8gh.png"
            alt="website login"
            className="login-landing-image"
          />
        </div>
      </div>
    </div>
  )
}

export default Login
