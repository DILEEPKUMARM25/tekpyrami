import React from 'react'
import { RouterNav } from '../Nav/RouterNav'
import { Outlet } from 'react-router-dom'

export const Home = () => {
  return (
    <div>
      <RouterNav/>
      <Outlet/> // 
      
    </div>
  )
}
