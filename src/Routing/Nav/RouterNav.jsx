import { NavLink } from "react-router-dom"


export const RouterNav = () => {
  return (
    <div>
    <NavLink to={"/home"}></NavLink>
    <NavLink to={"/contect"}></NavLink>
     <NavLink to={"/product"}></NavLink>
      <NavLink to={"/about"}></NavLink>

</div>
  )
}
