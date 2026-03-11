import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { RouterNav } from '../Nav/RouterNav'
import './Home.css'

export const Home = () => {
  const location = useLocation()
  const showHero = location.pathname === '/'

  return (
    <div className="home-layout">
      <RouterNav />

      {showHero && (
        <section className="home-hero">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=80"
            alt="Fresh groceries and healthy food"
          />
          <div className="hero-overlay" />

          <div className="hero-content">
            <p className="hero-kicker">Welcome to ShopSphere</p>
            <h1>Fresh picks. Better prices. A cleaner shopping experience.</h1>
            <p>Find top-rated products, compare details quickly, and move from browse to checkout without friction.</p>

            <div className="hero-actions">
              <Link className="hero-btn" to="/products">
                Explore Products
              </Link>
              <Link className="hero-btn ghost" to="/cart">
                Open Cart
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-chip">
                <strong>200+</strong>
                <span>Products</span>
              </div>
              <div className="stat-chip">
                <strong>Fast</strong>
                <span>Detail View</span>
              </div>
              <div className="stat-chip">
                <strong>Smart</strong>
                <span>Search</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <main className="home-content">
        <Outlet />
      </main>
    </div>
  )
}
