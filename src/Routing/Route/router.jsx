import { createBrowserRouter } from 'react-router-dom'
import { About } from '../Pages/About'
import { ContectUs } from '../Pages/ContectUs'
import { Home } from '../Pages/Home'
import ProductDetails from '../Pages/ProductDetails'
//import Products from '../Pages/Products'
import Cart from '../Pages/Cart'
import { lazy, Suspense } from 'react'


const Products =lazy(()=>import("../Pages/Products"))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    children: [

      // this for without lazy loading
      // {
      //   path: 'products',
      //   element: <Products />,
      // },
      {
     path: 'products',
     element: (
    <Suspense fallback={<h2>Loading Products...</h2>}>
      <Products />
    </Suspense>
     ),
     },
        {
        path: 'cart',
        element: <Cart/>,
      },
      {
        path: 'products/:id',
        element: <ProductDetails />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <ContectUs />,
      },
    ],
  },
])
