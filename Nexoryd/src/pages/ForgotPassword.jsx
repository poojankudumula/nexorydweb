import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [generatedOtp, setGeneratedOtp] = useState(null);

  const [message, setMessage] = useState("");

  // 📧 STEP 1: Send OTP
  const sendOtp = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.find((u) => u.email === email);

    if (!userExists) {
      setMessage("❌ No account found with this email");
      return;
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(otpCode);

    console.log("OTP (for testing):", otpCode); // remove in production

    setMessage("✔ OTP sent to your email (check console in demo)");
    setStep(2);
  };

  // 🔢 STEP 2: Verify OTP
  const verifyOtp = () => {
    if (parseInt(otp) !== generatedOtp) {
      setMessage("❌ Invalid OTP");
      return;
    }

    setMessage("✔ OTP verified");
    setStep(3);
  };

  // 🔒 STEP 3: Reset Password
  const resetPassword = () => {
    if (!newPassword) {
      setMessage("❌ Enter new password");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) => {
      if (u.email === email) {
        return { ...u, password: newPassword };
      }
      return u;
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setMessage("✅ Password updated successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🔐 Forgot Password</h2>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />

            <button onClick={sendOtp} style={styles.button}>
              Send OTP
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={styles.input}
            />

            <button onClick={verifyOtp} style={styles.button}>
              Verify OTP
            </button>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={styles.input}
            />

            <button onClick={resetPassword} style={styles.button}>
              Reset Password
            </button>
          </>
        )}

        {/* MESSAGE */}
        {message && <p style={styles.message}>{message}</p>}
      </div>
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
  },
  card: {
    width: 350,
    background: "#fff",
    padding: 25,
    borderRadius: 15,
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    marginTop: 15,
    padding: 12,
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
  message: {
    marginTop: 15,
    color: "#333",
    fontSize: 14,
  },
};

export default ForgotPassword;