import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Header from "../components/header";
import AppDownload from "./AppDownload";
import Footer from "../components/footer";
import { useRide } from "../context/RideContext";

function Home() {
  const cardStyle = {
    width: "300px",
    height: '200px',
    background: "#fff",
    borderRadius: "15px",
    padding: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
    transition: "all 0.3s ease",
    cursor: "pointer"
  };

  const bookingCardStyle = {
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "24px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
    position: "relative",
    zIndex: 2
  };

  const navigate = useNavigate();
  const { updateRide } = useRide();
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("")
  const [showPickup, setShowPickup] = useState(false);
  const [showDrop, setShowDrop] = useState(false);

  const handleBookRide = () => {
  if (!pickup.trim() || !drop.trim()) {
    alert("Please select Pickup and Drop Location");
    return;
  }

  updateRide({
    pickup,
    drop,
    bookingStatus: "booking",
  });

  navigate("/booking");
};

  const locations = [
    "MVP Colony", "MVP Colony Sector 1", "MVP Colony Sector 2", "MVP Colony Sector 3",
    "MVP Colony Sector 4", "MVP Colony Sector 5", "MVP Colony Sector 6", "PM Palem",
    "Madhurawada", "Rushikonda", "Rushikonda Beach", "RK Beach", "Beach Road",
    "Lawsons Bay", "Yendada", "Endada", "Gitam", "Gitam University", "Chinna Waltair",
    "Peda Waltair", "Siripuram", "Jagadamba", "Asilmetta", "Dwaraka Nagar",
    "Dwaraka Bus Station", "Railway Station", "Airport", "Port Area", "Scindia",
    "Malkapuram", "Kurmannapalem", "Steel Plant", "BHPV", "Gajuwaka", "Old Gajuwaka",
    "New Gajuwaka", "Sheela Nagar", "Sheelanagar", "NAD Junction", "Marripalem",
    "Kancharapalem", "Lalitha Nagar", "Murali Nagar", "Seethammadhara", "HB Colony",
    "Akkayyapalem", "Ravindra Nagar", "Maddilapalem", "Isukathota", "Venkojipalem",
    "Arilova", "Health City", "Hanumanthawaka", "Vepagunta", "Pendurthi", "Sujatha Nagar",
    "Simhachalam", "Prahaladapuram", "Kothavalasa", "Anandapuram", "Bheemili",
    "Bheemunipatnam", "Tagarapuvalasa", "Kommadi", "Boyapalem", "Sagar Nagar",
    "Pedda Rushikonda", "Kapuluppada", "Paradesipalem", "Car Shed", "Town Kotha Road",
    "Poorna Market", "One Town", "Town Police Station", "Town Hall", "Allipuram",
    "Railway New Colony", "Railway Quarters", "LIC Colony", "Resapuvanipalem",
    "CBM Compound", "VIP Road", "Muralinagar", "Pedawaltair", "Chinnawaltair",
    "Collector Office", "Zilla Parishad", "Seven Hills", "Seventh Hills",
    "Pandurangapuram", "Doctors Colony", "Shanti Ashram", "Pedagantyada",
    "Atchutapuram", "Gopalapatnam", "NSTL", "Naval Dockyard", "Kailasagiri",
    "Zoo Park", "Thotlakonda", "Bavikonda", "Yarada", "Dolphin Hill",
  ];

  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 15 + 8,
    delay: Math.random() * 5,
  }));

  // Carousel state for What We Offer section
  const [offerSlide, setOfferSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  const offerItems = [
    {
      id: 1,
      title: "Quick Pickup",
      color: "#1d4cd8",
      image: "quickpickup.png",
      imagePosition: "left",
      description: "NexoRyd connects you with the nearest available driver in just a few seconds. Our intelligent ride-matching system minimizes waiting time so you can start your journey faster.",
      subPoints: ["Nearby Drivers", "Live GPS Tracking", "Instant Ride Confirmation", "Safe & Verified Drivers"],
      fullText: "Whether you're heading to work, college, shopping, or catching a flight, our Quick Pickup feature ensures a smooth, reliable, and hassle-free ride every time."
    },
    {
      id: 2,
      title: "Corporate Ride",
      color: "#4e29bb",
      image: "corporate-ride.png",
      imagePosition: "right",
      description: "Streamline your business travel with NexoRyd Corporate Rides. Our premium service ensures your employees reach meetings, airports, and offices on time with professional drivers and well-maintained vehicles.",
      subPoints: ["Corporate Accounts", "Priority Support", "Monthly Billing", "Dedicated Fleet"],
      fullText: "From daily commutes to client pickups, get reliable transportation with easy billing, ride tracking, and 24/7 support for your entire organization."
    },
    {
      id: 3,
      title: "Pillion Ride",
      color: "#10B891",
      image: "pillion-ride.png",
      imagePosition: "left",
      description: "Share your ride and split costs with NexoRyd Pillion Ride feature. Perfect for daily commuters, students, and colleagues traveling the same route.",
      subPoints: ["Cost Sharing", "Same Route Match", "Verified Co-riders", "Eco-friendly Travel"],
      fullText: "Choose to ride as a pillion passenger on a bike or offer an empty seat to fellow travelers. Safe, verified co-riders and transparent pricing make every journey affordable and social."
    },
    {
      id: 4,
      title: "Women Only Ride",
      color: "#e91e63",
      image: "women-only.png",
      imagePosition: "right",
      description: "Empowering women with safe, comfortable, and reliable transportation solutions. Our Women Only service features female drivers and enhanced safety protocols.",
      subPoints: ["Female Drivers", "24/7 Support", "Real-time Tracking", "Safety Alerts"],
      fullText: "Travel with complete peace of mind knowing that every ride is monitored and verified. Our women-only service ensures a safe and comfortable journey every time."
    },
    {
      id: 5,
      title: "24/7 Ride Availability",
      color: "#27ae60",
      image: "24hours.png",
      imagePosition: "left",
      description: "With NexoRyd, transportation is available whenever you need it. Whether it's early morning, late at night, or during holidays, our services are always ready to serve you.",
      subPoints: ["Available 24 Hours", "Quick Driver Assignment", "Real-Time Ride Tracking", "Affordable Pricing"],
      fullText: "Book Bikes, Cars, Autos, Women-Only Rides, Corporate Travel, or Parcel Delivery anytime with just a few taps."
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setOfferSlide((prev) => (prev + 1) % offerItems.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, offerItems.length]);

  const nextOfferSlide = () => {
    setIsAutoPlaying(false);
    setOfferSlide((prev) => (prev + 1) % offerItems.length);
    setTimeout(() => setIsAutoPlaying(true), 2000);
  };

  const prevOfferSlide = () => {
    setIsAutoPlaying(false);
    setOfferSlide((prev) => (prev - 1 + offerItems.length) % offerItems.length);
    setTimeout(() => setIsAutoPlaying(true), 20000);
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false);
    setOfferSlide(index);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <>
      <Header />
      
      {/* Hero Section - Light Mint Green */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: "80px",
          paddingRight: "80px",
          minHeight: "90vh",
          position: "relative",
          overflow: "hidden",
          background: "#e8f5e9",
        }}>
        
        {/* Subtle Floating Shapes */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.sin(i) * 30, 0],
            }}
            transition={{
              duration: 8 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8,
            }}
            style={{
              position: "absolute",
              width: `${100 + i * 40}px`,
              height: `${100 + i * 40}px`,
              borderRadius: "50%",
              background: `rgba(16, 185, 129, ${0.03 + i * 0.01})`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
        ))}

        {/* Floating Particles */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
          zIndex: 0,
        }}>
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              animate={{
                y: ["0vh", "100vh"],
                x: [`${Math.random() * 100}vw`, `${Math.random() * 100}vw`],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                background: `rgba(16, 185, 129, 0.3)`,
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />
          ))}
        </div>

        <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -20, 0],
              rotate: [0, 1, 0, -1, 0],
            }}
            transition={{
              opacity: { duration: 1 },
              x: { duration: 1 },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
              rotate: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}>
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              src="main-banner1.png"
              alt="NexoRyd"
              style={{
                width: "100%",
                maxWidth: "700px",
                height: "500px",
                borderRadius: "20px",
                boxShadow: "0 20px 40px rgba(16,185,129,0.2)",
              }} />
          </motion.div>
        </div>

        <div style={{ flex: 1, paddingLeft: "180px", position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, type: "spring", stiffness: 100 }}>

            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontSize: "48px",
                color: "#1da98d",
                marginBottom: "20px",
              }}
            >
              Welcome to NexoRyd
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <TypeAnimation
                sequence={[
                  "Smart Rides 🚖",
                  1000,
                  "Safe Rides 🛡️",
                  1000,
                  "Fast Pickup ⚡",
                  1000,
                  "Limitless Possibilities 🌍",
                  1000,
                ]}
                speed={50}
                repeat={Infinity}
                style={{
                  fontSize: "24px",
                  color: "#2d3748",
                  fontWeight: "600",
                }} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={{
                fontSize: "20px",
                lineHeight: "1.8",
                color: "#4a5568",
                marginBottom: "30px",
              }}>
              NexoRyd is your trusted ride-booking platform for{" "}
              <strong>Bikes, Cars, and Autos</strong>. Travel quickly,
              comfortably, and affordably with just a few taps.
              <br />
              Safe rides with women-only ride options and real-time tracking.
            </motion.p>

            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, type: "spring", stiffness: 100 }}
              whileHover={{ y: -5 }}
              style={bookingCardStyle}>
              
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                style={{ 
                  marginBottom: "20px", 
                  color: "#007850", 
                  fontSize: "24px",
                  fontWeight: "bold",
                  textAlign: "center"
                }}>
                Book Your Ride
              </motion.h3>

             
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  border: "1.5px solid #e0e0e0",
                  borderRadius: "12px",
                  padding: "14px",
                  marginBottom: "15px",
                  transition: "0.3s",
                  boxShadow: "0 3px 8px rgba(0,0,0,.08)",
                  background: "#fff",
                  zIndex: 10
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 5px 15px rgba(16,185,129,.2)";
                  e.currentTarget.style.borderColor = "#10B981";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 3px 8px rgba(0,0,0,.08)";
                  e.currentTarget.style.borderColor = "#e0e0e0";
                }}>
                <FaMapMarkerAlt style={{ color: "#1d4cd8", marginRight: "10px", fontSize: "22px" }} />
                <div style={{ width: "100%", position: "relative", display: "flex", flexDirection: "column" }}>
                  <input
                    type="text"
                    placeholder="Enter Pickup Location"
                    value={pickup}
                    onChange={(e) => {
                      setPickup(e.target.value);
                      setShowPickup(true);
                      setShowDrop(false);
                    }}
                    onFocus={() => {
                      setShowPickup(true);
                      setShowDrop(false);
                    }}
                    style={{
                      width: "100%",
                      border: "none",
                      outline: "none",
                      fontSize: "16px",
                      background: "transparent",
                    }} />
                  {showPickup && pickup && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        position: "absolute",
                        top: "50px",
                        left: 0,
                        width: "100%",
                        background: "#fff",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        maxHeight: "220px",
                        overflowY: "auto",
                        zIndex: 9999,
                        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
                      }}>
                      {locations.filter(place => place.toLowerCase().includes(pickup.toLowerCase())).map((place, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.02 }}
                          onClick={() => { 
                            setPickup(place); 
                            setShowPickup(false);
                          }}
                          style={{
                            padding: "12px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            borderBottom: "1px solid #eee",
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = "#f3f4f6"}
                          onMouseLeave={(e) => e.currentTarget.style.background = "#fff"}>
                          <FaMapMarkerAlt color="#2563eb" />
                          {place}
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  border: "1.5px solid #e0e0e0",
                  borderRadius: "12px",
                  padding: "14px",
                  marginBottom: "15px",
                  transition: "0.3s",
                  boxShadow: "0 3px 8px rgba(0,0,0,.08)",
                  background: "#fff",
                  zIndex: 9
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 5px 15px rgba(235,62,49,.2)";
                  e.currentTarget.style.borderColor = "#eb3e31";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 3px 8px rgba(0,0,0,.08)";
                  e.currentTarget.style.borderColor = "#e0e0e0";
                }}>
                <FaMapMarkerAlt style={{ color: "#eb3e31", marginRight: "10px", fontSize: "22px" }} />
                <div style={{ width: "100%", position: "relative", display: "flex", flexDirection: "column" }}>
                  <input
                    type="text"
                    placeholder="Enter Drop Location"
                    value={drop}
                    onChange={(e) => { 
                      setDrop(e.target.value); 
                      setShowDrop(true);
                      setShowPickup(false);
                    }}
                    onFocus={() => {
                      setShowDrop(true);
                      setShowPickup(false);
                    }}
                    style={{
                      width: "100%",
                      border: "none",
                      outline: "none",
                      fontSize: "16px",
                      background: "transparent",
                    }} />
                  {showDrop && drop && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        position: "absolute",
                        top: "50px",
                        left: 0,
                        right: 0,
                        background: "#fff",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        maxHeight: "250px",
                        overflowY: "auto",
                        zIndex: 9998,
                        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
                      }}>
                      {locations.filter(place => place.toLowerCase().includes(drop.toLowerCase())).map((place, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.02 }}
                          onClick={() => { 
                            setDrop(place); 
                            setShowDrop(false);
                          }}
                          style={{
                            padding: "12px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            borderBottom: "1px solid #eee",
                            transition: "0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#f3f4f6";
                            e.currentTarget.style.paddingLeft = "20px";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#fff";
                            e.currentTarget.style.paddingLeft = "12px";
                          }}>
                          <FaMapMarkerAlt color="#eb3e31" size={14} />
                          <span>{place}</span>
                        </motion.div>
                      ))}
                      {drop !== "" && locations.filter(place => place.toLowerCase().includes(drop.toLowerCase())).length === 0 && (
                        <div style={{ padding: "12px", color: "#999", textAlign: "center", fontStyle: "italic" }}>
                          No locations found
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>


              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,167,89,0.6)" }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
                style={{
                  width: "100%",
                  padding: "14px",
                  border: "none",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #077d66 0%, #00a759 100%)",
                  color: "#fff",
                  fontSize: "18px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "0.3s",
                  marginTop: "10px"
                }}
                onClick={handleBookRide}>
                Book Ride Now 
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>


      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ textAlign: "center", backgroundColor: '#f3e8ff', padding: '25px' }}>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: "42px", fontWeight: "bold" }}>
            <span style={{ color: "#020202" }}>Our</span>{" "}
            <span style={{ color: "#9b59b6" }}>Services</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "#666", fontSize: "18px", marginTop: "10px" }}>
            Choose your preferred ride and travel safely with NexoRyd.
          </motion.p>
          <br />

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "25px",
              marginBottom: "50px",
            }}>
            {[
              { name: "Bike Ride", color: "#1d4cd8", img: "bike-card.png", desc: "Fast and affordable rides for daily travel." },
              { name: "Auto Ride", color: "#9a2072", img: "auto-card.png", desc: "Budget-friendly rides across the city." },
              { name: "Car Ride", color: "#eb3e31", img: "car-card.png", desc: "Comfortable rides for family and office trips." },
              { name: "Women Only Ride", color: "#e91e63", img: "women-card.png", desc: "Safe and secure rides designed exclusively for women." },
              { name: "Corporate Ride", color: "#4e29bb", img: "corporate-card.png", desc: "Reliable transportation for business professionals." },
              { name: "Pillion Ride", color: "#10B891", img: "pillion.png", desc: "Share a bike and split the cost with a co-passenger." },
              { name: "Parcel Delivery", color: "#ff9800", img: "parsel-card.png", desc: "Fast and secure parcel pickup and delivery service." },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                style={cardStyle}>
                <div>
                  <h3 style={{ color: service.color }}>{service.name}</h3>
                  <p>{service.desc}</p>
                </div>
                <motion.img
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  src={service.img}
                  alt={service.name}
                  style={{ width: "90px", height: "90px" }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}>


        <div style={{ background: "#fff5f0", padding: "80px 80px" }}>
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", fontSize: "42px", fontWeight: "bold", marginBottom: "15px" }}>
            <span style={{ color: "#000000" }}>What</span>{" "}
            <span style={{ color: "#f39c12" }}>We Offer</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ textAlign: "center", color: "#666", fontSize: "18px", marginBottom: "70px" }}>
            Discover why thousands of riders choose NexoRyd every day.
          </motion.p>
          
          {/* What We Offer - Auto Carousel Section */}
          <div 
            style={{ 
              position: "relative", 
              maxWidth: "1200px", 
              margin: "0 auto", 
              overflow: "hidden", 
              borderRadius: "20px", 
              background: "#fff", 
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
          
            
            <motion.div
              key={offerSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              style={{ padding: "50px" }}
            >
              {offerItems[offerSlide].imagePosition === "left" ? (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "60px" }}>
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ duration: 0.3 }}
                    style={{ flex: 1, textAlign: "center" }}>
                    <img 
                      src={offerItems[offerSlide].image} 
                      alt={offerItems[offerSlide].title} 
                      style={{ width: "100%", maxWidth: "450px", borderRadius: "20px" }} 
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ flex: 1 }}>
                    <motion.h2
                      whileHover={{ scale: 1.05 }}
                      style={{ color: offerItems[offerSlide].color, fontSize: "36px", marginBottom: "20px" }}>
                      {offerItems[offerSlide].title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      style={{ fontSize: "18px", color: "#555", lineHeight: "1.9", textAlign: "justify" }}>
                      {offerItems[offerSlide].description}
                      <br /><br />
                      {offerItems[offerSlide].fullText}
                      <br /><br />
                      {offerItems[offerSlide].subPoints.map((item, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                          style={{ display: "inline-block", marginRight: "15px" }}>
                          ✔ {item}<br />
                        </motion.span>
                      ))}
                    </motion.p>
                  </motion.div>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "60px" }}>
                  <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ flex: 1 }}>
                    <motion.h2
                      whileHover={{ scale: 1.05 }}
                      style={{ color: offerItems[offerSlide].color, fontSize: "36px", marginBottom: "20px" }}>
                      {offerItems[offerSlide].title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      style={{ fontSize: "18px", color: "#555", lineHeight: "1.9", textAlign: "justify" }}>
                      {offerItems[offerSlide].description}
                      <br /><br />
                      {offerItems[offerSlide].fullText}
                      <br /><br />
                      {offerItems[offerSlide].subPoints.map((item, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                          style={{ display: "inline-block", marginRight: "15px" }}>
                          ✔ {item}<br />
                        </motion.span>
                      ))}
                    </motion.p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    transition={{ duration: 0.3 }}
                    style={{ flex: 1, textAlign: "center" }}>
                    <img 
                      src={offerItems[offerSlide].image} 
                      alt={offerItems[offerSlide].title} 
                      style={{ width: "100%", maxWidth: "450px", borderRadius: "20px" }} 
                    />
                  </motion.div>
                </div>
              )}
            </motion.div>
            
            {/* Carousel Controls */}
            <button
              onClick={prevOfferSlide}
              style={{
                position: "absolute",
                left: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                background: offerItems[offerSlide].color,
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "45px",
                height: "45px",
                cursor: "pointer",
                fontSize: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                transition: "all 0.3s ease",
                boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-50%) scale(1.1)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(-50%) scale(1)";
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
              }}
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={nextOfferSlide}
              style={{
                position: "absolute",
                right: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                background: offerItems[offerSlide].color,
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "45px",
                height: "45px",
                cursor: "pointer",
                fontSize: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                transition: "all 0.3s ease",
                boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-50%) scale(1.1)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(-50%) scale(1)";
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
              }}
            >
              <FaChevronRight />
            </button>
            
            {/* Carousel Dots */}
            <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "30px", paddingBottom: "30px" }}>
              {offerItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    border: "none",
                    background: offerSlide === index ? offerItems[offerSlide].color : "#ccc",
                    cursor: "pointer",
                    padding: "0",
                    transition: "all 0.3s ease",
                    transform: offerSlide === index ? "scale(1.2)" : "scale(1)"
                  }}
                  onMouseEnter={(e) => {
                    if (offerSlide !== index) e.currentTarget.style.background = "#999";
                  }}
                  onMouseLeave={(e) => {
                    if (offerSlide !== index) e.currentTarget.style.background = "#ccc";
                  }}
                />
              ))}
            </div>
          </div>
        </div>
     
      <section id="download">

        {/* ================= PROMOTIONS SECTION ================= */}
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  style={{
    background: "#eaf7ff",
    padding: "80px 80px",
  }}
>
  <motion.h2
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    style={{
      textAlign: "center",
      fontSize: "42px",
      fontWeight: "bold",
      marginBottom: "10px",
    }}
  >
    <span style={{ color: "#111" }}>Exciting</span>{" "}
    <span style={{ color: "#1d4cd8" }}>Offers</span>
  </motion.h2>

  <p style={{ textAlign: "center", color: "#555", fontSize: "18px" }}>
    Save more on every ride with NexoRyd exclusive promotions
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "25px",
      marginTop: "50px",
    }}
  >
    {[
      {
        title: "🎁 First Ride Free",
        desc: "New users get their first ride absolutely free up to ₹100.",
        color: "#10b981",
      },
      {
        title: "💸 50% OFF on 5 Rides",
        desc: "Enjoy 50% discount on your first 5 rides after signup.",
        color: "#2563eb",
      },
      {
        title: "👥 Refer & Earn ₹100",
        desc: "Invite friends and earn ₹100 wallet credit for each referral.",
        color: "#f59e0b",
      },
      {
        title: "🚖 Daily Cashback",
        desc: "Get up to 10% cashback on every ride automatically.",
        color: "#ef4444",
      },
      {
        title: "⏳ Weekend Special",
        desc: "Flat ₹30 off on all rides every weekend (Sat–Sun).",
        color: "#8b5cf6",
      },
      {
        title: "🛡️ Safe Ride Bonus",
        desc: "Extra discounts for Women-only and verified safe rides.",
        color: "#ec4899",
      },
    ].map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05, y: -8 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        style={{
          width: "300px",
          padding: "25px",
          borderRadius: "15px",
          background: "#fff",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          borderTop: `4px solid ${item.color}`,
          cursor: "pointer",
        }}
      >
        <h3 style={{ color: item.color, marginBottom: "10px" }}>
          {item.title}
        </h3>
        <p style={{ color: "#555", lineHeight: "1.6" }}>{item.desc}</p>

        <button
          style={{
            marginTop: "15px",
            padding: "8px 15px",
            border: "none",
            borderRadius: "8px",
            background: item.color,
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Claim Now
        </button>
      </motion.div>
    ))}
  </div>
</motion.div>

      <AppDownload />
      </section>
       </motion.div>
      <Footer />
    </>
  );
}

export default Home;