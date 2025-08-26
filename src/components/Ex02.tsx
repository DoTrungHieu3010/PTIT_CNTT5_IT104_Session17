import { useState } from "react";

function ProductInfo() {
  const [product, setProduct] = useState({
    id: 1,
    name: "Coca cola",
    price: 1000,
    quantity: 10
  })

  return (
    <>
      <h1>Thong tin san pham</h1>
      <p>Id: {product.id}</p>
      <p>Name: {product.name}</p>
      <p>Price: {product.price} $</p>
      <p>Quantity: {product.quantity}</p>
    </>
  );
}

export default ProductInfo;
