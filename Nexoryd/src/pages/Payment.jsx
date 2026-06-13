import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Payment() {
  const navigate = useNavigate();

  const baseFare = 250;
  const tax = 20;

  const PROMO_CODES = {
    NEXO50: 50,
    RIDER20: 20,
    WELCOME10: 10,
  };

  const [method, setMethod] = useState("UPI");
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");
  const [paid, setPaid] = useState(false);

  const total = baseFare + tax - discount;

  // 🎟 Apply Promo Code
  const applyPromo = () => {
    const code = promo.trim().toUpperCase();

    if (PROMO_CODES[code]) {
      setDiscount(PROMO_CODES[code]);
      setMessage(`✔ ${code} applied successfully`);
    } else {
      setDiscount(0);
      setMessage("❌ Invalid promo code");
    }
  };

  // 💳 Payment Handler
  const handlePayment = () => {
    setPaid(true);

    setTimeout(() => {
      navigate("/upi-payment");
    }, 2500);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>💳 Payment</h2>

      {/* Fare Summary */}
      <div style={styles.card}>
        <h3>Fare Summary</h3>
        <p>Base Fare: ₹{baseFare}</p>
        <p>Tax: ₹{tax}</p>
        <p>Discount: -₹{discount}</p>
        <hr />
        <h3>Total: ₹{total}</h3>
      </div>

      {/* Promo Code */}
      <div style={styles.card}>
        <h3>Promo Code</h3>

        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
            placeholder="Enter promo code"
            style={styles.input}
          />

          <button
            onClick={applyPromo}
            disabled={!promo.trim()}
            style={{
              ...styles.buttonSmall,
              opacity: !promo.trim() ? 0.5 : 1,
              cursor: !promo.trim() ? "not-allowed" : "pointer",
            }}
          >
            Apply
          </button>
        </div>

        {message && (
          <p style={{ color: discount ? "green" : "red" }}>{message}</p>
        )}
      </div>

      {/* Payment Methods */}
      <div style={styles.card}>
        <h3>Select Payment Method</h3>

        {["UPI", "Card", "Wallet", "Cash"].map((m) => (
          <label key={m} style={styles.radio}>
            <input
              type="radio"
              value={m}
              checked={method === m}
              onChange={() => setMethod(m)}
            />
            {m}
          </label>
        ))}
      </div>

      {/* Pay Button */}
      <button onClick={handlePayment} style={styles.payButton}>
        Pay ₹{total}
      </button>

      {/* Success Animation */}
      <AnimatePresence>
        {paid && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            style={styles.successBox}
          >
            <h2>✅ Payment Successful</h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 500,
    margin: "auto",
    padding: 20,
    fontFamily: "Arial",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    background: "#f5f5f5",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  buttonSmall: {
    padding: "10px 15px",
    background: "#333",
    color: "#fff",
    border: "none",
    borderRadius: 6,
  },
  radio: {
    display: "block",
    margin: "8px 0",
  },
  payButton: {
    width: "100%",
    padding: 15,
    background: "green",
    color: "white",
    fontSize: 18,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },
  successBox: {
    position: "fixed",
    top: "40%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    background: "white",
    padding: 30,
    borderRadius: 12,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
};

export default Payment;