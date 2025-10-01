import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { placeOrder } from "../services/api.js";

export default function Cart() {
  const { list, setQty, totalPrice, clear } = useCart();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [msg, setMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const canSubmit =
    list.length > 0 &&
    firstName.trim() &&
    lastName.trim() &&
    address.trim() &&
    !submitting;

  const onPlaceOrder = async (e) => {
    e?.preventDefault();
    setMsg(null);
    try {
      setSubmitting(true);
      const payload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        address: address.trim(),
        items: list.map((i) => ({ id: i.id, qty: i.qty })),
      };
      const res = await placeOrder(payload);
      setMsg({ type: "success", text: res.message || "Order placed!" });
      clear();
      setFirstName("");
      setLastName("");
      setAddress("");
    } catch (e) {
      const text =
        e?.response?.data?.message ||
        "Failed to place order. Please try again.";
      setMsg({ type: "error", text });
    } finally {
      setSubmitting(false);
    }
  };

  const handleQtyChange = (id, value) => {
    // empty -> 0, negative -> 0, float -> floor int
    const n = Math.max(0, Math.floor(Number(value || 0)));
    setQty(id, n);
  };

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2>Cart</h2>

      {msg && <div className={`flash ${msg.type}`}>{msg.text}</div>}

      <div className="cart-list">
        {list.length === 0 && <div>Your cart is empty.</div>}
        {list.map((item) => (
          <div className="cart-item" key={item.id}>
            <div>
              <div style={{ fontWeight: 600 }}>{item.name}</div>
              <div style={{ color: "#555" }}>₹{item.price}</div>
            </div>
            <input
              className="input"
              type="number"
              min={0}
              value={item.qty}
              onChange={(e) => handleQtyChange(item.id, e.target.value)}
            />
            <div>₹{item.price * item.qty}</div>
          </div>
        ))}
      </div>

      <div className="total">Total: ₹{totalPrice}</div>

      <form className="form" onSubmit={onPlaceOrder}>
        <div className="row">
          <input
            className="input"
            placeholder="First name *"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Last name *"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
        <textarea
          className="input"
          placeholder="Address *"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={3}
          required
        ></textarea>
        <button
          className="btn"
          disabled={!canSubmit}
          title={
            list.length === 0 ? "Add items to cart first" : "Place your order"
          }
          type="submit"
        >
          {submitting ? "Placing..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}
