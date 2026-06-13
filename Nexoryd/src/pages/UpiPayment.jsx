import React, { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function UpiPayment() {
  const navigate = useNavigate();

  const [seconds, setSeconds] = useState(60);
  const [paid, setPaid] = useState(false);

  const amount = 1; // example final amount

  // 🧾 UPI details (replace with your real UPI ID)
  const upiId = "nexo@upi";
  const name = "Nexo Ride";
  const transactionNote = "Ride Payment";

  // 🔗 UPI Payment Link
  // const upiLink = `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&cu=INR&tn=${transactionNote}`;

  // ⏳ Countdown timer (like real payment screens)
  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  // 💳 Simulate success (you can replace with real backend confirmation later)
  const handleFakeSuccess = () => {
    setPaid(true);

    setTimeout(() => {
      navigate("/rating");
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.card}
      >
        <h2>💳 UPI Payment</h2>

        <p>Scan QR using Google Pay / PhonePe / Paytm</p>

        {/* 💰 Amount */}
        <h1 style={{ color: "green" }}>₹{amount}</h1>

        {/* ⏳ Timer */}
        <p style={{ color: seconds < 15 ? "red" : "#333" }}>
          Time left: {seconds}s
        </p>

        {/* 📱 QR CODE */}
        <div style={styles.qrBox}>
          <QRCode value={upiLink} size={180} />
        </div>

        {/* 🔗 UPI Apps Buttons */}
        <div style={styles.appRow}>
          <a href={upiLink} style={styles.upiButton}>
            Pay with UPI App
          </a>
        </div>

        {/* ⚡ Manual success button (simulate payment) */}
        <button onClick={handleFakeSuccess} style={styles.successBtn}>
          I Have Paid
        </button>

        {paid && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={styles.successBox}
          >
            <h2>✅ Payment Successful</h2>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    fontFamily: "Arial",
  },
  card: {
    width: 350,
    background: "white",
    padding: 20,
    borderRadius: 15,
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },
  qrBox: {
    margin: "20px auto",
    padding: 10,
    background: "#f5f5f5",
    borderRadius: 10,
    width: "fit-content",
  },
  appRow: {
    marginTop: 10,
  },
  upiButton: {
    display: "inline-block",
    padding: "10px 15px",
    background: "#16a34a",
    color: "white",
    borderRadius: 8,
    textDecoration: "none",
    marginTop: 10,
  },
  successBtn: {
    marginTop: 15,
    padding: "10px 15px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
  successBox: {
    marginTop: 15,
    background: "#e7f8ee",
    padding: 10,
    borderRadius: 10,
  },
};

export default UpiPayment;