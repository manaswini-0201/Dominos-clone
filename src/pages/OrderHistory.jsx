import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../Styles/OrderHistory.css";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrders() {
      const { data: authData } = await supabase.auth.getUser();

      if (!authData.user) {
        setError("Please login to view your orders.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("email", authData.user.email)
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setOrders(data);
      }

      setLoading(false);
    }

    fetchOrders();
  }, []);

  if (loading) return <h2>Loading orders...</h2>;

  return (
    <div className="order-history">
      <h1>My Orders</h1>

      {error && <p>{error}</p>}

      {!error && orders.length === 0 && (
        <p>You haven't placed any orders yet.</p>
      )}

      {orders.map((order) => (
        <div className="history-card" key={order.id}>
          <h3>Order #{order.id}</h3>
          <p>Date: {new Date(order.created_at).toLocaleString()}</p>
          <p>Total: ₹{Number(order.total_amount).toFixed(2)}</p>
          <p>Status: {order.status || "Placed"}</p>
          <p>Payment: {order.payment_method || "COD"}</p>
        </div>
      ))}
    </div>
  );
}

export default OrderHistory;