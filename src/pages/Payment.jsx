
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../supabase";
import "../Styles/Payment.css";

function Payment() {
  const [method, setMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const orderId = location.state?.orderId;

  async function handlePayment() {
    if (!orderId) {
      setError("Order details not found. Please place your order again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { error } = await supabase
        .from("orders")
        .update({ payment_method: method })
        .eq("id", orderId);

      if (error) throw error;

      navigate("/order-success");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h1>Payment</h1>
        <p>Select your payment method</p>

        <label>
          <input
            type="radio"
            value="UPI"
            checked={method === "UPI"}
            onChange={(e) => setMethod(e.target.value)}
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            value="Card"
            checked={method === "Card"}
            onChange={(e) => setMethod(e.target.value)}
          />
          Credit / Debit Card
        </label>

        <label>
          <input
            type="radio"
            value="COD"
            checked={method === "COD"}
            onChange={(e) => setMethod(e.target.value)}
          />
          Cash on Delivery
        </label>

        {error && <p className="checkout-error">{error}</p>}

        <button onClick={handlePayment} disabled={loading}>
          {loading ? "Saving..." : "Confirm Demo Order"}
        </button>

        <p className="demo-note">
          Demo only. No actual payment will be charged.
        </p>
      </div>
    </div>
  );
}

export default Payment;
