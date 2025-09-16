import React, { useEffect, useState } from "react";
type Product = {
  id: number;
  product_name: string;
  image: string;
  price: number;
  quantity: number;
  created_at: string;
};

export default function ProductList() {
  const [product, setProduct] = useState<Product[]>([]);
  const loadProducts = async (): Promise<void> => {
    fetch("http://localhost:3000/product", {
      method: "GET",
    })
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .then((error) => console.log(error));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div>
      <h1>Product List</h1>
      {product.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid black",
            marginBottom: "10px",
            padding: "10px",
          }}
        >
          <h2>{item.product_name}</h2>
          <img
            src={item.image}
            alt={item.product_name}
            style={{ width: "100px", height: "100px" }}
          />
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Created At: {new Date(item.created_at).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}
