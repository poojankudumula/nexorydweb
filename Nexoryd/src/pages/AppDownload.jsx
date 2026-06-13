import React from "react";
import { motion } from "framer-motion";

function AppDownload() {
  const cardStyle = {
    width: "450px",
    background: "#fff",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    transition: "0.3s",
    cursor: "pointer",
  };

  return (
    <>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          minHeight: "50px",
          background: "#a8fac1",
          padding: "50px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Animated Background Circles */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            position: "absolute",
            top: "10%",
            left: "5%",
            width: "300px",
            height: "300px",
            background: "#5bee87",
            borderRadius: "50%",
            zIndex: 0,
          }}
        />
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{
            position: "absolute",
            bottom: "10%",
            right: "5%",
            width: "250px",
            height: "250px",
            background: "#ac5b5b",
            borderRadius: "50%",
            zIndex: 0,
          }}
        />
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.08 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{
            position: "absolute",
            top: "50%",
            right: "15%",
            width: "150px",
            height: "150px",
            background: "#ffffff",
            borderRadius: "50%",
            zIndex: 0,
          }}
        />

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ textAlign: "center",  position: "relative", zIndex: 1 }}
        >
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 100 }}
            style={{
              fontSize: "45px",
              color: "#057151",
            }}
          >
            Download
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            style={{ color: "#050505", marginBottom: "60px",fontSize: "20px", opacity: "0.95" }}
          >
            Choose the app that fits your needs.
          </motion.p>
        </motion.div>

        {/* Cards Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* User App Card */}
          <motion.div
            initial={{ opacity: 0, x: -100, rotateY: -90 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.6, type: "spring", stiffness: 100 }}
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.3 }
            }}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 15px 30px rgba(29,76,216,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
            }}
          >
            <motion.img
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.8, type: "spring", stiffness: 100 }}
              src="nexoryd-QR.png"
              alt="User App"
              style={{
                width: "120px",
                display: "block",
                margin: "0 auto 20px",
              }}
              whileHover={{ 
                scale: 1.1,
                rotate: 5,
                transition: { duration: 0.3 }
              }}
            />

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              style={{ textAlign: "center", color: "#1d4cd8" }}
            >
              NexoRyd User App
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              style={{ textAlign: "center", color: "#555", lineHeight: "1.8" }}
            >
              Book Bikes, Cars, Autos, Women-Only Rides, Corporate Rides and Parcel Delivery anytime.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              whileHover={{ 
                scale: 1.05,
                background: "#153ba8",
                boxShadow: "0 5px 15px rgba(29,76,216,0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginTop: "25px",
                width: "100%",
                padding: "14px",
                border: "none",
                borderRadius: "10px",
                background: "#1d4cd8",
                color: "#fff",
                fontSize: "18px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              Download User App
            </motion.button>
          </motion.div>

          {/* Captain App Card */}
          <motion.div
            initial={{ opacity: 0, x: 100, rotateY: 90 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.7, type: "spring", stiffness: 100 }}
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.3 }
            }}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 15px 30px rgba(16,185,129,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
            }}
          >
            <motion.img
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.9 , type: "spring", stiffness: 100 }}
              src="nexoryd-QR.png"
              alt="Captain App"
              style={{
                width: "120px",
                display: "block",
                margin: "0 auto 20px",
              }}
              whileHover={{ 
                scale: 1.1,
                rotate: -5,
                transition: { duration: 0.3 }
              }}
            />

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              style={{ textAlign: "center", color: "#10B981" }}
            >
              NexoRyd Captain App
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              style={{ textAlign: "center", color: "#555", lineHeight: "1.8" }}
            >
              Join as a Captain and start earning by providing safe rides.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              whileHover={{ 
                scale: 1.05,
                background: "#0d9e82",
                boxShadow: "0 5px 15px rgba(16,185,129,0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginTop: "25px",
                width: "100%",
                padding: "14px",
                border: "none",
                borderRadius: "10px",
                background: "#10B981",
                color: "#fff",
                fontSize: "18px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              Download Captain App
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Floating Animation for Cards Container */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1,
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              width: "30px",
              height: "30px",
              borderLeft: "2px solid white",
              borderBottom: "2px solid white",
              transform: "rotate(-45deg)",
              cursor: "pointer",
            }}
            onClick={() => {
              window.scrollTo({
                top: window.innerHeight,
                behavior: "smooth",
              });
            }}
          />
        </motion.div>
      </motion.div>
    </>
  );
}

export default AppDownload;