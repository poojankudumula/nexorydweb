import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMotorcycle,
  FaCar,
  FaTaxi,
  FaBuilding,
  FaFemale,
} from "react-icons/fa";
import { GiScooter } from "react-icons/gi";

import { useRide } from "../context/RideContext";
import { useAuth } from "../context/AuthContext";

function Booking() {
  const navigate = useNavigate();

  const { ride, updateRide } = useRide();

  const { user } = useAuth();

  const rides = [
    {
      id: 1,
      name: "Bike",
      icon: <FaMotorcycle />,
      fare: 1,
      time: "2 mins",
      color: "#E3F2FD",
    },

    {
      id: 2,
      name: "Scooter",
      icon: <GiScooter />,
      fare: 70,
      time: "3 mins",
      color: "#FFF3E0",
    },

    {
      id: 3,
      name: "Auto",
      icon: <FaTaxi />,
      fare: 120,
      time: "4 mins",
      color: "#FFFDE7",
    },

    {
      id: 4,
      name: "Cab",
      icon: <FaCar />,
      fare: 250,
      time: "5 mins",
      color: "#E8F5E9",
    },

    {
      id: 5,
      name: "Women Ride",
      icon: <FaFemale />,
      fare: 110,
      time: "4 mins",
      color: "#FCE4EC",
    },

    {
      id: 6,
      name: "Corporate",
      icon: <FaBuilding />,
      fare: 320,
      time: "6 mins",
      color: "#ECEFF1",
    },
  ];

const handleBookRide = (selectedRide) => {
  const updatedRide = {
    ...ride,
    rideType: selectedRide.name,
    fare: selectedRide.fare,
    estimatedTime: selectedRide.time,
    bookingStatus: "Pending",
  };

  // Save to Context
  updateRide(updatedRide);

  // Save to LocalStorage
  localStorage.setItem("ride", JSON.stringify(updatedRide));

  // Navigate
  if (user) {
    navigate("/ride-confirmation");
  } else {
    navigate("/login");
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fa",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#222",
          }}
        >
          Choose Your Ride
        </h1>

       <button
  onClick={() => navigate(-1)}
  style={{
    padding: "10px 20px",
    border: "none",
    background: "#000",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "20px",
  }}
>
  ← Back
</button>

        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "20px",
            marginBottom: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,.08)",
          }}
        >
          <h3>Pickup</h3>

          <p
            style={{
              fontWeight: "bold",
              color: "#009688",
            }}
          >
            {ride.pickup}
          </p>

          <hr />

          <h3>Drop</h3>

          <p
            style={{
              fontWeight: "bold",
              color: "#3F51B5",
            }}
          >
            {ride.drop}
          </p>
        </div>

        <hr />

<h3
  style={{
    marginTop: "15px",
  }}
>
Ride Summary
</h3>

<p>
<strong>Distance:</strong> 8.4 km
</p>

<p>
<strong>Estimated Time:</strong> 18 mins
</p>

<p>
<strong>Available Rides:</strong> 6
</p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "25px",
          }}
        >
          {rides.map((item) => (
            <div
  key={item.id}
  style={{
    background: "#fff",
    borderRadius: "15px",
    padding: "25px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
    transition: ".3s",
    cursor: "pointer",
    border: "2px solid transparent",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.border = "2px solid #5be7b6";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0px)";
    e.currentTarget.style.border = "2px solid transparent";
  }}
>
              <div
                style={{
                  fontSize: "55px",
                  marginBottom: "15px",
                }}
              >
                {item.icon}
              </div>

              <h2>{item.name}</h2>

              <h3
                style={{
                  color: "#0b8457",
                  marginTop: "10px",
                }}
              >
                ₹ {item.fare}
              </h3>

              <p
                style={{
                  color: "#555",
                }}
              >
                Arrives in {item.time}
              </p>

              <button
                onClick={() => handleBookRide(item)}
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "20px",
                  border: "none",
                  borderRadius: "10px",
                  background: "#5be7b6",
                  color: "#000",
                  fontWeight: "bold",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Booking;