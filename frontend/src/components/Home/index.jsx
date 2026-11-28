import React from 'react'
import Header from '../Header'
import OffersCarousel from '../OffersCarousel'
import PopularRestaurants from '../PopularRestaurants'
import Footer from '../Footer'
import './index.css'

const Home = () => {
  return (
    <div className="home-route-container">
      <Header />
      <main className="home-main-content">
        <OffersCarousel />
        <PopularRestaurants />
      </main>
      <Footer />
    </div>
  )
}

export default Home
