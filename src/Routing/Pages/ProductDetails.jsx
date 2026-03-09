import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
 
function ProductDetails() {
  const [product, setProduct] = useState({});
 
  const { id } = useParams();
  //   console.log(id, "checking params");
 
  useEffect(() => {
    async function fetchProductDetails() {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await response.json();
      setProduct(data);
      console.log(data);
    }
    fetchProductDetails();
  }, []);
 
  return (
    <div>
      <h1>Product details page</h1>
      <img src={product.thumbnail} alt={product.title} />
      <h2>{product.title}</h2>
      <h3>{product.price}</h3>
      <h3>{product.rating}</h3>
 
      <p>{product.brand}</p>
      <p>{product.category}</p>
      <p>{product.description}</p>
    </div>
  );
}
 
export default ProductDetails;