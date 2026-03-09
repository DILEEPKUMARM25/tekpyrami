import { About } from "../Pages/About";
import { ContectUs } from "../Pages/ContectUs";
import { Home } from "../Pages/Home";
import ProductDetails from "../Pages/ProductDetails";
import Products from "../Pages/Products";

 
export const router = createBrowserRouter([
  {
    element: <Home />,
    path: "/",
    children: [
      //outlet
      {
        element: <Products />,
        path: "/products",
      },
      {
        element: <About />,
        path: "/about",
      },
      {
        element: <ContectUs />,
        path: "/contact",
      },
      {
        element: <ProductDetails />,
        path: "products/:id",
      },
    ],
  },
]);