import { NavLink } from 'react-router-dom'
import './RouterNav.css'

export const RouterNav = () => {
  return (
    <header className="main-nav-wrap">
      <div className="main-nav-brand">ShopSphere</div>
      <nav className="main-nav-links">
        <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Products
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Cart
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Contact
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          About
        </NavLink>
      </nav>
    </header>
  )
}
