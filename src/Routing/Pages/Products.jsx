import { useEffect, useMemo, useState } from "react";
import useDebouce from "./CustomHook/useDebouce";
import { useNavigate } from "react-router-dom";

 
function Products() {
  const [products, setproducts] = useState([]);
  const [search, setSearch] = useState(""); //mirror
 
  const navigate = useNavigate();
 
  const debouncedSearch = useDebouce(search, 2000);
 
  useEffect(() => {
    async function fetchData() {
      const response = await fetch("https://dummyjson.com/products?limit=100");
      const data = await response.json();
      setproducts(data.products);
      // console.log(data.products);
    }
    fetchData();
  }, []);
 
  // const filterdProducts = products.filter((product) =>
  //   //exp fun
  //   product.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
  // );
 
  const filterdProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [products, debouncedSearch]);
 
  // console.log(filterdProducts);
  return (
    <>
      <h1>Products page</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
 
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {filterdProducts.map((product) => (
          <div
            style={{
              border: "2px solid black",
              padding: "8px",
              borderRadius: "10px",
              margin: "5px",
            }}
            key={product.id}
          >
            <img src={product.thumbnail} alt="" />
            <h4>Title: {product.title}</h4>
            <h5>Price: {product.price}</h5>
            <h5>Rating: {product.rating}</h5>
            <button onClick={() => navigate(`/products/${product.id}`)}>
              view details
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
 
export default Products;