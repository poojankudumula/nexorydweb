import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaMotorcycle,
  FaRoad,
  FaClock,
  FaMoneyBillWave,
  FaArrowRight,
  FaStar,
  FaUserCircle,
} from "react-icons/fa";
import { useRide } from "../context/RideContext";

function RideCompleted() {
  const navigate = useNavigate();

  const { ride } = useRide();

  // Demo values (Replace later with API)
  const distance = "12.4 km";
  const duration = "22 mins";
  const platformFee = 5;
  const gst = 2;

  const total = Number(ride.fare) + platformFee + gst;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef3f8",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "auto",
          background: "#fff",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 15px 35px rgba(0,0,0,.1)",
        }}
      >
        {/* Header */}

        <div
          style={{
            background: "#5be7b6",
            padding: "40px",
            textAlign: "center",
          }}
        >
          <FaCheckCircle
            style={{
              fontSize: "80px",
              color: "#fff",
            }}
          />

          <h1
            style={{
              marginTop: "20px",
              color: "#fff",
            }}
          >
            Ride Completed
          </h1>

          <p
            style={{
              color: "#fff",
              marginTop: "10px",
              fontSize: "18px",
            }}
          >
            Thank you for riding with NexoRyd 🚖
          </p>
        </div>

        <div style={{ padding: "35px" }}>
          {/* Driver */}

          <h2 style={{ marginBottom: "20px" }}>
            Driver Details
          </h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              background: "#fafafa",
              padding: "20px",
              borderRadius: "15px",
            }}
          >
            <FaUserCircle
              style={{
                fontSize: "80px",
                color: "#888",
              }}
            />

            <div>
              <h2>{ride.driver?.name}</h2>

              <p>
                <FaStar color="gold" /> {ride.driver?.rating}
              </p>

              <p>{ride.driver?.vehicle}</p>

              <p>{ride.driver?.number}</p>
            </div>
          </div>

          {/* Trip Summary */}

          <h2
            style={{
              marginTop: "35px",
              marginBottom: "20px",
            }}
          >
            Trip Summary
          </h2>

          <div
            style={{
              background: "#fafafa",
              padding: "20px",
              borderRadius: "15px",
            }}
          >
            <p>
              <FaMapMarkerAlt color="green" />{" "}
              <b>Pickup</b>
            </p>

            <p
              style={{
                marginLeft: "22px",
                marginBottom: "20px",
              }}
            >
              {ride.pickup}
            </p>

            <p>
              <FaMapMarkerAlt color="red" />{" "}
              <b>Drop</b>
            </p>

            <p
              style={{
                marginLeft: "22px",
              }}
            >
              {ride.drop}
            </p>
          </div>

          {/* Ride Details */}

          <h2
            style={{
              marginTop: "35px",
              marginBottom: "20px",
            }}
          >
            Ride Details
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "20px",
            }}
          >
            <DetailCard
              icon={<FaMotorcycle />}
              title="Ride Type"
              value={ride.rideType}
            />

            <DetailCard
              icon={<FaRoad />}
              title="Distance"
              value={distance}
            />

            <DetailCard
              icon={<FaClock />}
              title="Duration"
              value={duration}
            />

            <DetailCard
              icon={<FaMoneyBillWave />}
              title="Ride Fare"
              value={`₹${ride.fare}`}
            />
          </div>

          {/* Fare */}

          <h2
            style={{
              marginTop: "40px",
              marginBottom: "20px",
            }}
          >
            Fare Breakdown
          </h2>

          <div
            style={{
              background: "#fafafa",
              padding: "25px",
              borderRadius: "15px",
              lineHeight: "40px",
            }}
          >
            <Row
              title="Ride Fare"
              value={`₹${ride.fare}`}
            />

            <Row
              title="Platform Fee"
              value={`₹${platformFee}`}
            />

            <Row
              title="GST"
              value={`₹${gst}`}
            />

            <hr />

            <Row
              title="Total"
              value={`₹${total}`}
              bold
            />
          </div>

          {/* Button */}

          <button
            onClick={() => navigate("/payment")}
            style={{
              width: "100%",
              marginTop: "35px",
              padding: "18px",
              border: "none",
              borderRadius: "12px",
              background: "#5be7b6",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Continue to Payment <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailCard({ icon, title, value }) {
  return (
    <div
      style={{
        background: "#fafafa",
        padding: "20px",
        borderRadius: "15px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: "35px",
          color: "#5be7b6",
          marginBottom: "10px",
        }}
      >
        {icon}
      </div>

      <h4>{title}</h4>

      <h3>{value}</h3>
    </div>
  );
}

function Row({ title, value, bold }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontWeight: bold ? "bold" : "normal",
        fontSize: bold ? "20px" : "16px",
      }}
    >
      <span>{title}</span>
      <span>{value}</span>
    </div>
  );
}

export default RideCompleted;