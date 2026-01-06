import React from "react";
import { useState, useEffect } from "react";

function Product() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://ecommerce-backend-hy7k.onrender.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <>
      {products.map(function (p) {
        return (
          <div key={p.id} style={{ display: "flex" }}>
            <img height={250} width={250} src={p.image} alt={p.title} />
            <p>{p.title}</p>
            <p>{p.price}</p>
          </div>
        );
      })}
    </>
  );
}

export default Product;
