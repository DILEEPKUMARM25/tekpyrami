import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useDebouce from './CustomHook/useDebouce'
import './Products.css'

function Products() {
  const [products, setproducts] = useState([])
  const [search, setSearch] = useState('')

  const navigate = useNavigate()
  const debouncedSearch = useDebouce(search, 2000)

  useEffect(() => {
    async function fetchData() {
      const response = await fetch('https://dummyjson.com/products?limit=200')
      const data = await response.json()
      setproducts(data.products)
    }
    fetchData()
  }, [])

  const filterdProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
    )
  }, [products, debouncedSearch])

  return (
    <section className="products-page">
      <div className="page-head">
        <h1>Products</h1>
        <input
          className="search-input"
          type="text"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="products-grid">
        {filterdProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <img className="product-thumb" src={product.thumbnail} alt={product.title} />
            <h4>Title: {product.title}</h4>
            <h5>Price: ${product.price}</h5>
            <h5>Rating: {product.rating}</h5>
            <button className="primary-btn" onClick={() => navigate(`/products/${product.id}`)}>
              View details
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Products
