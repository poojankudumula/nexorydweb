import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaMotorcycle } from "react-icons/fa";
import { useRide } from "../context/RideContext";

function SearchingDriver() {
  const navigate = useNavigate();

  const { ride, updateRide } = useRide();

  const timerRef = useRef(null);

  const handleCancelRide = () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this ride?"
    );

    if (!confirmCancel) return;

    // Stop auto navigation
    clearTimeout(timerRef.current);

    // Reset ride details
    updateRide({
      bookingStatus: "Cancelled",
      driver: null,
      otp: "",
    });

    // Remove ride from localStorage
    localStorage.removeItem("ride");

    alert("Ride cancelled successfully.");

    navigate("/");
  };

  useEffect(() => {
    const drivers = [
      {
        name: "Rahul Kumar",
        vehicle: "Honda Shine",
        number: "AP39 AB 4567",
        rating: 4.9,
        phone: "9876543210",
      },
      {
        name: "Ramesh",
        vehicle: "TVS Raider",
        number: "TS08 CD 8745",
        rating: 4.8,
        phone: "9876543211",
      },
      {
        name: "Suresh",
        vehicle: "Hero Splendor",
        number: "AP16 XY 4521",
        rating: 4.7,
        phone: "9876543212",
      },
    ];

    const randomDriver =
      drivers[Math.floor(Math.random() * drivers.length)];

    const otp = Math.floor(1000 + Math.random() * 9000);

    const updatedRide = {
      ...ride,
      driver: randomDriver,
      otp,
      bookingStatus: "Driver Assigned",
    };

    updateRide(updatedRide);

    localStorage.setItem("ride", JSON.stringify(updatedRide));

    timerRef.current = setTimeout(() => {
      navigate("/driver-assigned");
    }, 3000);

    return () => clearTimeout(timerRef.current);

    // eslint-disable-next-line
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "420px",
          maxWidth: "100%",
          background: "#fff",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,.15)",
          textAlign: "center",
        }}
      >
        <FaMotorcycle
          style={{
            fontSize: "75px",
            color: "#5be7b6",
            animation: "bounce 1s infinite",
          }}
        />

        <h1
          style={{
            marginTop: "20px",
            color: "#222",
          }}
        >
          Searching Driver...
        </h1>

        <p
          style={{
            marginTop: "12px",
            color: "#666",
            lineHeight: "25px",
          }}
        >
          Please wait while we find the nearest available driver for your ride.
        </p>

        {/* Progress Bar */}

        <div
          style={{
            marginTop: "30px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "12px",
              background: "#ddd",
              borderRadius: "50px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "#5be7b6",
                animation: "loading 3s linear",
              }}
            />
          </div>
        </div>

        <p
          style={{
            marginTop: "18px",
            color: "#888",
            fontSize: "14px",
          }}
        >
          This usually takes a few seconds...
        </p>

        {/* Cancel Ride */}

        <button
          onClick={handleCancelRide}
          style={{
            width: "100%",
            marginTop: "30px",
            padding: "15px",
            border: "none",
            borderRadius: "10px",
            background: "#f44336",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Cancel Ride
        </button>

        <style>
          {`
            @keyframes loading {
              from {
                width: 0%;
              }
              to {
                width: 100%;
              }
            }

            @keyframes bounce {
              0% {
                transform: translateY(0px);
              }
              50% {
                transform: translateY(-12px);
              }
              100% {
                transform: translateY(0px);
              }
            }
          `}
        </style>
      </div>
    </div>
  );
}

export default SearchingDriver;