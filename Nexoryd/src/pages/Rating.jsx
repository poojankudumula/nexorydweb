import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Rating() {
  const navigate = useNavigate();

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) {
      alert("Please give a rating");
      return;
    }

    setSubmitted(true);

    setTimeout(() => {
      navigate("/");
    }, 2500);
  };

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.card}
      >
        <h2>⭐ Rate Your Ride</h2>
        <p>How was your trip experience?</p>

        {/* ⭐ Stars */}
        <div style={styles.stars}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              style={{
                fontSize: 35,
                cursor: "pointer",
                color:
                  star <= (hover || rating) ? "#facc15" : "#d1d5db",
              }}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
            >
              ★
            </span>
          ))}
        </div>

        {/* 💬 Feedback */}
        <textarea
          placeholder="Write feedback (optional)"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          style={styles.textarea}
        />

        {/* 🚀 Submit */}
        <button onClick={handleSubmit} style={styles.button}>
          Submit Rating
        </button>
      </motion.div>

      {/* 🎉 Success Popup */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            style={styles.successBox}
          >
            <h2>🎉 Thank You!</h2>
            <p>Your rating has been submitted</p>
          </motion.div>
        )}
      </AnimatePresence>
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
  stars: {
    margin: "15px 0",
  },
  textarea: {
    width: "100%",
    height: 80,
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
    resize: "none",
  },
  button: {
    marginTop: 15,
    width: "100%",
    padding: 12,
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
  successBox: {
    position: "fixed",
    top: "40%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    background: "white",
    padding: 25,
    borderRadius: 12,
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    textAlign: "center",
  },
};

export default Rating;