import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useDebouce from './CustomHook/useDebouce'
import './Cart.css'

function Cart() {
  const [carts, setCarts] = useState([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()
  const debouncedSearch = useDebouce(search, 500)

  useEffect(() => {
    let isMounted = true

    async function fetchData() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch('https://dummyjson.com/carts?limit=200')
        if (!response.ok) {
          throw new Error(`Failed to load carts: ${response.status}`)
        }

        const data = await response.json()
        if (isMounted) {
          setCarts(Array.isArray(data.carts) ? data.carts : [])
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Something went wrong while loading carts.')
          setCarts([])
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      isMounted = false
    }
  }, [])

  const cartProducts = useMemo(() => {
    return carts.flatMap((cart) =>
      (cart.products || []).map((item) => ({
        ...item,
        cartId: cart.id,
      })),
    )
  }, [carts])

  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.toLowerCase().trim()
    if (!query) return cartProducts

    return cartProducts.filter((item) =>
      (item.title || '').toLowerCase().includes(query),
    )
  }, [cartProducts, debouncedSearch])

  return (
    <section className="cart-page">
      <div className="page-head">
        <h1>Cart Products</h1>
        <input
          className="search-input"
          type="text"
          placeholder="Search cart products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p className="status">Loading cart products...</p>}
      {!loading && error && <p className="status error">{error}</p>}

      <div className="cart-grid">
        {!loading &&
          !error &&
          filteredProducts.map((item) => (
            <article className="cart-card" key={`${item.cartId}-${item.id}`}>
              <img
                className="cart-thumb"
                src={item.thumbnail || 'https://via.placeholder.com/200x150?text=No+Image'}
                alt={item.title || 'Product image'}
              />
              <h4>Title: {item.title || 'N/A'}</h4>
              <h5>Price: ${item.price ?? 'N/A'}</h5>
              <h5>Qty: {item.quantity ?? 'N/A'}</h5>
              <h5>Total: ${item.total ?? 'N/A'}</h5>
              <button className="primary-btn" onClick={() => navigate(`/products/${item.id}`)}>
                View details
              </button>
            </article>
          ))}
      </div>
    </section>
  )
}

export default Cart
