import { createBrowserRouter } from 'react-router-dom'
import { About } from '../Pages/About'
import { ContectUs } from '../Pages/ContectUs'
import { Home } from '../Pages/Home'
import ProductDetails from '../Pages/ProductDetails'
import Products from '../Pages/Products'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    children: [
      // {
      //   index: true,
      //   element: <Products />,
      // },
      {
        path: 'products',
        element: <Products />,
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
