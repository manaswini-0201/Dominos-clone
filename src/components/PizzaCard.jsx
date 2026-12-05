function PizzaCard({ pizza, onAdd }) {
  return (
    <div className="pizza-card">
      <img src={pizza.image_url} alt={pizza.name} />

      <div className="pizza-info">
        <span className="veg-label">
          {pizza.category === "Veg" ? "🟢 VEG" : "🔴 NON-VEG"}
        </span>

        <h3>{pizza.name}</h3>
        <p>{pizza.description}</p>

        <div className="pizza-bottom">
          <span className="price">₹{pizza.price}</span>

          <button onClick={() => onAdd(pizza)}>
            ADD +
          </button>
        </div>
      </div>
    </div>
  );
}

export default PizzaCard;