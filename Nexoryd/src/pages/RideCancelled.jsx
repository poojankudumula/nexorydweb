
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { useRide } from "../context/RideContext";

function RideCancelled() {
  const navigate = useNavigate();
  const { ride } = useRide();

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.removeItem("ride");
      navigate("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fb",
      }}
    >
      <div
        style={{
          width: "500px",
          background: "#fff",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,.1)",
        }}
      >
        <FaCheckCircle
          style={{
            fontSize: "90px",
            color: "#4CAF50",
          }}
        />

        <h1
          style={{
            marginTop: "20px",
            color: "#222",
          }}
        >
          Ride Cancelled Successfully
        </h1>

        <p
          style={{
            marginTop: "15px",
            color: "#666",
            fontSize: "17px",
          }}
        >
          Your ride has been cancelled successfully.
        </p>

        <div
          style={{
            marginTop: "25px",
            background: "#FFF3CD",
            padding: "18px",
            borderRadius: "10px",
          }}
        >
          <h3>Cancellation Reason</h3>

          <p
            style={{
              marginTop: "10px",
              fontWeight: "bold",
              color: "#f44336",
            }}
          >
            {ride.cancellationReason}
          </p>
        </div>

        <p
          style={{
            marginTop: "30px",
            color: "#888",
          }}
        >
          Redirecting to Home...
        </p>
      </div>
    </div>
  );
}

export default RideCancelled;