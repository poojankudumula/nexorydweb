import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPhoneAlt,
  FaCommentDots,
  FaStar,
  FaMotorcycle,
  FaKey,
  FaMapMarkerAlt,
  FaTimesCircle,
} from "react-icons/fa";
import { useRide } from "../context/RideContext";

function DriverAssigned() {
  const navigate = useNavigate();

  const { ride, updateRide } = useRide();

  const driver = ride.driver;

  const [showCancelReason, setShowCancelReason] = useState(false);
  const [reason, setReason] = useState("");

  if (!driver) {
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "100px",
          color: "#444",
        }}
      >
        No Driver Assigned
      </h2>
    );
  }

  const handleCancelRide = () => {
    if (!reason) {
      alert("Please select a cancellation reason.");
      return;
    }

    updateRide({
      ...ride,
      bookingStatus: "Cancelled",
      cancellationReason: reason,
    });

    localStorage.setItem(
      "ride",
      JSON.stringify({
        ...ride,
        bookingStatus: "Cancelled",
        cancellationReason: reason,
      })
    );

    navigate("/ride-cancelled");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#fff",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#222",
            marginBottom: "30px",
          }}
        >
          Driver Assigned
        </h1>

        {/* Driver Details */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <img
            src="https://i.pravatar.cc/150"
            alt="Driver"
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div>
            <h2>{driver.name}</h2>

            <p style={{ marginTop: "8px" }}>
              <FaStar color="gold" /> {driver.rating}
            </p>

            <p style={{ marginTop: "8px" }}>
              <FaMotorcycle /> {driver.vehicle}
            </p>

            <p style={{ marginTop: "8px" }}>
              {driver.number}
            </p>
          </div>
        </div>

        <hr style={{ margin: "30px 0" }} />

        {/* Ride Details */}

        <h3>
          <FaMapMarkerAlt color="green" /> Pickup Location
        </h3>

        <p
          style={{
            marginTop: "8px",
            color: "#444",
          }}
        >
          {ride.pickup}
        </p>

        <br />

        <h3>
          <FaMapMarkerAlt color="red" /> Drop Location
        </h3>

        <p
          style={{
            marginTop: "8px",
            color: "#444",
          }}
        >
          {ride.drop}
        </p>

        <br />

        <h3>
          <FaKey /> Ride OTP
        </h3>

        <h1
          style={{
            color: "#5be7b6",
            letterSpacing: "8px",
            marginTop: "10px",
          }}
        >
          {ride.otp}
        </h1>

        <hr style={{ margin: "30px 0" }} />

        {/* Call & Message */}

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
              border: "none",
              borderRadius: "10px",
              background: "#2196F3",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            <FaPhoneAlt /> Call
          </button>

          <button
            style={{
              flex: 1,
              padding: "15px",
              border: "none",
              borderRadius: "10px",
              background: "#FF9800",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            <FaCommentDots /> Message
          </button>
        </div>

        {/* Driver Arrived */}

        <button
          onClick={() => navigate("/live-tracking")}
          style={{
            width: "100%",
            marginTop: "30px",
            padding: "16px",
            border: "none",
            borderRadius: "10px",
            background: "#5be7b6",
            color: "#000",
            fontWeight: "bold",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Driver Arrived →
        </button>

        {/* Cancel Button */}

        <button
          onClick={() => setShowCancelReason(!showCancelReason)}
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "16px",
            border: "none",
            borderRadius: "10px",
            background: "#f44336",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          <FaTimesCircle /> Cancel Ride
        </button>

        {/* Cancellation Form */}

        {showCancelReason && (
          <div
            style={{
              marginTop: "25px",
              background: "#fff5f5",
              border: "1px solid #f44336",
              borderRadius: "12px",
              padding: "20px",
            }}
          >
            <h2
              style={{
                color: "#f44336",
                marginBottom: "20px",
              }}
            >
              Why are you cancelling?
            </h2>

            {[
              "Driver is taking too long",
              "Booked by mistake",
              "Change of plans",
              "Driver asked me to cancel",
              "Other",
            ].map((item) => (
              <label
                key={item}
                style={{
                  display: "block",
                  marginBottom: "15px",
                  fontSize: "17px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  name="cancelReason"
                  value={item}
                  checked={reason === item}
                  onChange={(e) => setReason(e.target.value)}
                  style={{
                    marginRight: "10px",
                  }}
                />

                {item}
              </label>
            ))}

            <button
              onClick={handleCancelRide}
              style={{
                width: "100%",
                marginTop: "20px",
                padding: "15px",
                border: "none",
                borderRadius: "10px",
                background: "#f44336",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "17px",
              }}
            >
              Confirm Cancel Ride
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DriverAssigned;