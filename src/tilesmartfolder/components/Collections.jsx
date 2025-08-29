import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Bathroom Tile",
    price: 15.99,
    image: process.env.PUBLIC_URL + "/assets/bathroomtiles/bathroom1.jpg",
  },
  {
    id: 2,
    name: "Beige Bathroom Tile",
    price: 12.5,
    image: process.env.PUBLIC_URL + "/assets/bathroomtiles/bathroom2.jpg",
  },
  {
    id: 3,
    name: "Wooden Tile",
    price: 18.75,
    image: process.env.PUBLIC_URL + "/assets/woodentiles/wooden1.jpg",
  },
  {
    id: 4,
    name: "Kitchen Tile",
    price: 20.0,
    image: process.env.PUBLIC_URL + "/assets/kitchentiles/kitchen1.jpg",
  },
  {
    id: 5,
    name: "Marble Tile",
    price: 25.99,
    image: process.env.PUBLIC_URL + "/assets/marbletiles/marble1.jpg",
  },
  {
    id: 6,
    name: "Floor Tile",
    price: 14.0,
    image: process.env.PUBLIC_URL + "/assets/floortiles/floor1.jpg",
  },
];

const Collections = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (product) => {
    setCart((prevCart) => {
      const index = prevCart.findIndex((item) => item.id === product.id);
      if (index === -1) return prevCart;
      const newCart = [...prevCart];
      newCart.splice(index, 1);
      return newCart;
    });
  };

  return (
    <div className="collectionSection">
      <h1>Tile Collections</h1>

      <div
        className="collectionBox"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginTop: 20,
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: 10,
              borderRadius: 10,
              textAlign: "center",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 6 }}
            />
            <h3>{product.name}</h3>
            <p>Price: ${product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40 }}>
        <h2>Cart Items: {cart.length}</h2>
        <ul>
          {cart.map((item, index) => (
            <li key={`${item.id}-${index}`}>
              {item.name} - ${item.price.toFixed(2)}
            </li>
          ))}
        </ul>

        {cart.length > 0 && (
          <button
            onClick={() => removeFromCart(cart[cart.length - 1])}
            style={{ marginTop: 10 }}
          >
            Remove Last Item
          </button>
        )}
      </div>
    </div>
  );
};

export default Collections;




