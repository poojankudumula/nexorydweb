

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Details from "./Details";

function Otp({ phone }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(60);
  const [otpExpired, setOtpExpired] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else {
      setOtpExpired(true);
    }
  }, [timer]);

  const handleOtpChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    const input = document.getElementById(`otp-${index}`);

    if (value) {
      input.style.border = "2px solid black";
    } else {
      input.style.border = "1px solid #ccc";
    }

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        document.getElementById(`otp-${index - 1}`).focus();
      }
    }
  };

  const verifyOtp = () => {
    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      setError("OTP must be exactly 6 digits");
      return;
    }

    if (otpExpired) {
      setError("OTP has expired. Please resend OTP.");
      return;
    }

    setError("");

    alert("OTP Verified Successfully");

    navigate("/");
  };

  const resendOtp = () => {
    alert("New OTP Sent Successfully");

    setOtp(["", "", "", "", "", ""]);
    setError("");
    setTimer(60);
    setOtpExpired(false);

    setTimeout(() => {
      document.getElementById("otp-0")?.focus();
    }, 100);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f7fc",
        backgroundImage: "linear-gradient(rgba(59,58,58,0.6), rgba(63,62,62,0.6)), url('/nexo-main.png')",
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          width: "500px",
          padding: "50px",
          backgroundColor: "#fff",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#2563eb",
            marginBottom: "15px",
          }}
        >
          Verify OTP
        </h2>

        <p
          style={{
            marginBottom: "25px",
            color: "#555",
          }}
        >
          OTP sent to +91 {phone}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) =>
                handleOtpChange(e.target.value, index)
              }
              onKeyDown={(e) =>
                handleKeyDown(e, index)
              }
              onFocus={(e) => {
                e.target.style.border = "2px solid black";
                e.target.style.boxShadow =
                  "0 0 8px rgba(0,0,0,0.2)";
              }}
              onBlur={(e) => {
                if (e.target.value === "") {
                  e.target.style.border = "1px solid #ccc";
                }
                e.target.style.boxShadow = "none";
              }}
              onMouseEnter={(e) => {
                e.target.style.border = "2px solid black";
              }}
              onMouseLeave={(e) => {
                if (
                  document.activeElement !== e.target &&
                  e.target.value === ""
                ) {
                  e.target.style.border = "1px solid #ccc";
                }
              }}
              style={{
                width: "55px",
                height: "55px",
                textAlign: "center",
                fontSize: "24px",
                fontWeight: "bold",
                border: digit ? "2px solid black" : "1px solid #ccc",
                borderRadius: "10px",
                outline: "none",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>

        {error && (
          <p
            style={{
              color: "red",
              marginBottom: "15px",
            }}
          >
            {error}
          </p>
        )}

        <button
          onClick={verifyOtp}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          Verify OTP
        </button>

        <div style={{ marginTop: "20px" }}>
          {timer > 0 ? (
            <p>Resend OTP in {timer}s</p>
          ) : (
            <button
              onClick={resendOtp}
              style={{
                background: "none",
                border: "none",
                color: "#2563eb",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Resend OTP
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Otp;