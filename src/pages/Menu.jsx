
import { useEffect, useState } from "react";
import { getProducts } from "../Services/productService";
import "../Styles/Menu.css";

function Menu({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="menu-page">
      <h1>Our Pizza Menu</h1>

      {error && <p>{error}</p>}

      <div className="menu-items">
        {products.map((pizza) => (
          <div className="pizza-card" key={pizza.id}>
            <img src={pizza.image_url} alt={pizza.name} />
            <h3>{pizza.name}</h3>
            <p>{pizza.description}</p>
            <h4>₹{pizza.price}</h4>
            <button onClick={() => addToCart(pizza)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
