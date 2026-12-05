
import { Link } from "react-router-dom";
import "../Styles/OrderSuccess.css";

function OrderSuccess() {
  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for ordering with Domino's.
          Your delicious pizza will be delivered soon!
        </p>

        <div className="success-buttons">
          <Link to="/" className="home-btn">
            Back to Home
          </Link>

          <Link to="/menu" className="menu-btn">
            Order More
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
