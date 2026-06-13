import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ❌ error states
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const accountExists = users.find((u) => u.email === email);

    // ❌ email not found
    if (!accountExists) {
      setEmailError("No account found with this email");
      return;
    }

    const success = login(email, password);

    // ❌ wrong password
    if (!success) {
      setPasswordError("Incorrect password. Please try again");
      return;
    }

    // ✅ success flow
    const ride = JSON.parse(localStorage.getItem("ride"));

    if (ride && ride.pickup && ride.drop && ride.rideType) {
      navigate("/ride-confirmation");
    } else {
      navigate("/profile");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ textAlign: "center" }}>Login</h1>

        <form onSubmit={handleLogin}>
          
          {/* EMAIL */}
          <div style={styles.field}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
            {emailError && (
              <p style={styles.error}>{emailError}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div style={styles.field}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
            {passwordError && (
              <p style={styles.error}>{passwordError}</p>
            )}
          </div>

          {/* FORGOT PASSWORD */}
          <div style={{ textAlign: "right", marginBottom: 15 }}>
            <Link to="/forgot-password" style={styles.forgot}>
              Forgot Password?
            </Link>
          </div>

          <button style={styles.button}>Login</button>
        </form>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          Don't have an account?
          <br />
          <Link to="/signup" style={styles.link}>
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
  },
  card: {
    width: 400,
    background: "#fff",
    padding: 40,
    borderRadius: 15,
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  field: {
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 12,
    marginTop: 8,
    borderRadius: 8,
    border: "1px solid #ccc",
    outline: "none",
  },
  error: {
    color: "red",
    fontSize: 13,
    marginTop: 5,
  },
  button: {
    width: "100%",
    padding: 14,
    border: "none",
    background: "#10b891",
    fontWeight: "bold",
    borderRadius: 8,
    cursor: "pointer",
  },
  forgot: {
    fontSize: 13,
    color: "#ff5722",
    textDecoration: "none",
  },
  link: {
    color: "#046e55",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default Login;