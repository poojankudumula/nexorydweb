import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPhoneAlt,
  FaCommentDots,
  FaMapMarkerAlt,
  FaMotorcycle,
  FaFlagCheckered,
} from "react-icons/fa";
import { useRide } from "../context/RideContext";

function LiveTracking() {
  const navigate = useNavigate();

  const { ride } = useRide();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >
      {/* Map */}

      <div
        style={{
          height: "400px",
          background: "#d9d9d9",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "30px",
          color: "#666",
        }}
      >
        Google Map Live Tracking
      </div>

      <div
        style={{
          maxWidth: "900px",
          margin: "20px auto",
          background: "#fff",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,.1)",
        }}
      >
        <h2>Ride In Progress</h2>

        <hr />

        <h3>
          <FaMapMarkerAlt color="green" /> Pickup
        </h3>

        <p>{ride.pickup}</p>

        <br />

        <h3>
          <FaMapMarkerAlt color="red" /> Destination
        </h3>

        <p>{ride.drop}</p>

        <br />

        <h3>
          <FaMotorcycle /> Driver
        </h3>

        <p>{ride.driver?.name}</p>

        <p>{ride.driver?.vehicle}</p>

        <br />

        <h3>ETA</h3>

        <p>8 Minutes</p>

        <hr style={{ margin: "25px 0" }} />

        <div
          style={{
            display: "flex",
            gap: "15px",
          }}
        >
          <button
            style={{
              flex: 1,
              padding: "15px",
              background: "#2196F3",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            <FaPhoneAlt /> Call
          </button>

          <button
            style={{
              flex: 1,
              padding: "15px",
              background: "#FF9800",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            <FaCommentDots /> Message
          </button>
        </div>

        <button
          onClick={() => navigate("/ride-completed")}
          style={{
            width: "100%",
            marginTop: "30px",
            padding: "16px",
            background: "#5be7b6",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          <FaFlagCheckered /> End Ride
        </button>
      </div>
    </div>
  );
}

export default LiveTracking;