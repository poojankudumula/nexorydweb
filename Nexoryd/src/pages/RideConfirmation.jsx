import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaMotorcycle,
  FaMoneyBillWave,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { useRide } from "../context/RideContext";

function RideConfirmation() {
  const navigate = useNavigate();
  const { ride, updateRide } = useRide();

  const platformFee = 10;
  const gst = 5;

  const total = ride.fare + platformFee + gst;

  const handleConfirmRide = () => {
    updateRide({
      totalFare: total,
      bookingStatus: "Confirmed",
    });

    localStorage.setItem(
      "ride",
      JSON.stringify({
        ...ride,
        totalFare: total,
        bookingStatus: "Confirmed",
      })
    );

    navigate("/searching-driver");
  };

  // 🌍 Google Maps Route Link
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    ride.pickup
  )}&destination=${encodeURIComponent(ride.drop)}&travelmode=driving`;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={{ textAlign: "center", marginBottom: 20 }}>
          Confirm Your Ride
        </h1>

        {/* 🗺️ GOOGLE MAP */}
        <div style={styles.mapBox}>
          <iframe
            title="route-map"
            width="100%"
            height="280"
            style={{ border: 0, borderRadius: "15px" }}
            loading="lazy"
            src={`https://www.google.com/maps/embed/v1/directions?origin=${encodeURIComponent(
              ride.pickup
            )}&destination=${encodeURIComponent(
              ride.drop
            )}&key=YOUR_GOOGLE_MAPS_API_KEY`}
          ></iframe>

          {/* 🔗 Open in Google Maps */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            style={styles.mapLink}
          >
            Open in Google Maps <FaExternalLinkAlt />
          </a>
        </div>

        {/* Pickup */}
        <div style={styles.section}>
          <h3>
            <FaMapMarkerAlt color="green" /> Pickup
          </h3>
          <p>{ride.pickup}</p>
        </div>

        {/* Drop */}
        <div style={styles.section}>
          <h3>
            <FaMapMarkerAlt color="red" /> Drop
          </h3>
          <p>{ride.drop}</p>
        </div>

        <hr />

        <div style={styles.row}>
          <span>
            <FaMotorcycle /> Ride Type
          </span>
          <strong>{ride.rideType}</strong>
        </div>

        <div style={styles.row}>
          <span>Estimated Time</span>
          <strong>{ride.estimatedTime}</strong>
        </div>

        <div style={styles.row}>
          <span>Distance</span>
          <strong>8.5 KM</strong>
        </div>

        <hr />

        <div style={styles.row}>
          <span>Ride Fare</span>
          <strong>₹{ride.fare}</strong>
        </div>

        <div style={styles.row}>
          <span>Platform Fee</span>
          <strong>₹10</strong>
        </div>

        <div style={styles.row}>
          <span>GST</span>
          <strong>₹5</strong>
        </div>

        <hr />

        <div style={{ ...styles.row, fontSize: 20, fontWeight: "bold" }}>
          <span>
            <FaMoneyBillWave /> Total
          </span>
          <span>₹{total}</span>
        </div>

        <button onClick={handleConfirmRide} style={styles.button}>
          Confirm Ride
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f5f7fb",
    minHeight: "100vh",
    padding: 40,
  },
  card: {
    maxWidth: 900,
    margin: "auto",
    background: "#fff",
    borderRadius: 15,
    padding: 30,
    boxShadow: "0 5px 20px rgba(0,0,0,.1)",
  },
  mapBox: {
    marginBottom: 25,
  },
  mapLink: {
    display: "inline-block",
    marginTop: 10,
    textDecoration: "none",
    color: "#2563eb",
    fontWeight: "bold",
  },
  section: {
    marginBottom: 20,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 15,
  },
  button: {
    marginTop: 35,
    width: "100%",
    padding: 15,
    border: "none",
    borderRadius: 10,
    background: "#5be7b6",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: 18,
  },
};

export default RideConfirmation;