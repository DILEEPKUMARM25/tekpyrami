import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './ProductDetails.css'

function ProductDetails() {
  const [product, setProduct] = useState({})

  const { id } = useParams()

  useEffect(() => {
    async function fetchProductDetails() {
      const response = await fetch(`https://dummyjson.com/products/${id}`)
      const data = await response.json()
      setProduct(data)
    }

    fetchProductDetails()
  }, [id])

  return (
    <section className="details-page">
      <h1>Product Details</h1>
      <div className="details-card">
        <img className="details-thumb" src={product.thumbnail} alt={product.title} />
        <div className="details-info">
          <h2>{product.title}</h2>
          <h3>Price: ${product.price}</h3>
          <h3>Rating: {product.rating}</h3>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p>{product.description}</p>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails
