import React, { createContext, useContext, useState } from "react";

const RideContext = createContext();

export const RideProvider = ({ children }) => {

  const [ride, setRide] = useState({
    pickup: "",
    drop: "",

    distance: "",
    duration: "",
    estimatedTime: "",

    rideType: "",

    fare: 0,
    platformFee: 10,
    gst: 5,
    totalFare: 0,

    paymentMethod: "",

    driver: null,

    bookingStatus: "",

    otp: "",
  });

  const updateRide = (data) => {
    setRide((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const resetRide = () => {
    setRide({
      pickup: "",
      drop: "",

      distance: "",
      duration: "",
      estimatedTime: "",

      rideType: "",

      fare: 0,
      platformFee: 10,
      gst: 5,
      totalFare: 0,

      paymentMethod: "",

      driver: null,

      bookingStatus: "",

      otp: "",
    });
  };

  return (
    <RideContext.Provider
      value={{
        ride,
        updateRide,
        resetRide,
      }}
    >
      {children}
    </RideContext.Provider>
  );
};

export const useRide = () => useContext(RideContext);