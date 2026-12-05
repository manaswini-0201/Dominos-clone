
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PizzaCard from "../components/PizzaCard";
import { getProducts } from "../Services/productService";
import "../Styles/Home.css";

function Home({ addToCart }) {
  const [pizzas, setPizzas] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setPizzas(data.slice(0, 3)))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">HOT & FRESH EVERY TIME</p>

          <h1>
            Your favourite
            <br />
            pizza, <span>delivered.</span>
          </h1>

          <p className="hero-description">
            Cheesy, delicious and made just for you.
            Order your favourite pizza today!
          </p>

          <Link to="/menu" className="order-btn">
            ORDER NOW →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://szitsxuabwpdwhkbbhvh.supabase.co/storage/v1/object/public/pizza-images/cheese-burst.jpg.png"
            alt="Cheese Burst Pizza"
          />
        </div>
      </section>

      <section className="offers" id="offers">
        <h2>Special Offers 🍕</h2>
        <div className="offer-card">
          <h3>Buy 1 Get 1 Free</h3>
          <p>Enjoy more pizza with our special offer!</p>
          <Link to="/menu">Explore Menu →</Link>
        </div>
      </section>

      <section className="popular">
        <div className="section-heading">
          <h2>Popular Pizzas</h2>
          <Link to="/menu">View All →</Link>
        </div>

        {error && <p>{error}</p>}

        <div className="pizza-grid">
          {pizzas.map((pizza) => (
            <PizzaCard
              key={pizza.id}
              pizza={pizza}
              onAdd={addToCart}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
