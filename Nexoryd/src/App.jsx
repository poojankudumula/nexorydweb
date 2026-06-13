import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import AppDownload from "./pages/AppDownload";
import About from "./pages/About";
import Safety from "./pages/Safety";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Blog from "./pages/Blog";

import Header from "./components/header";
import Footer from "./components/footer";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { RideProvider } from "./context/RideContext";
import RideConfirmation from "./pages/RideConfirmation";
import SearchingDriver from "./pages/SearchingDriver";
import DriverAssigned from "./pages/DriverAssigned";
import LiveTracking from "./pages/LiveTracking";
import RideCancelled from "./pages/RideCancelled";
import RideCompleted from "./pages/RideCompleted";
import Payment from "./pages/Payment";
import UpiPayment from "./pages/UpiPayment";
import Rating from "./pages/Rating";
import ForgotPassword from "./pages/ForgotPassword";



function App() {
  return (
    <AuthProvider>
    <RideProvider>

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Other Pages */}
        <Route path="/download" element={<AppDownload />} />
        <Route path="/about" element={<About />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/ride-confirmation" element={<RideConfirmation />} />
        <Route path="/searching-driver" element={<SearchingDriver />} />
        <Route path="/driver-assigned" element={<DriverAssigned />} />
        <Route path="/live-tracking" element={<LiveTracking />} />
        <Route path="/ride-cancelled" element={<RideCancelled />} />
        <Route path="/ride-completed" element={<RideCompleted />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/upi-payment" element={<UpiPayment />} />
        <Route path="/rating" element={<Rating />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

      </Routes>

    </RideProvider>
    </AuthProvider>
  );
}

export default App;