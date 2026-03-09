import { NavLink } from 'react-router-dom'

export const RouterNav = () => {
  return (
    <div>
      <NavLink to="/products">Products</NavLink>
      {' | '}
      <NavLink to="/contact">Contact</NavLink>
      {' | '}
      <NavLink to="/about">About</NavLink>
    </div>
  )
}
