import React from "react";
import { motion } from "framer-motion";
import { FaBullseye, FaEye, FaHeart, FaRocket } from "react-icons/fa";
import Header from "../components/header";
import Footer from "../components/footer";

const values = [
  { icon: <FaBullseye />, title: "Mission", desc: "Affordable, safe rides for every Indian." },
  { icon: <FaEye />, title: "Vision", desc: "India's most trusted mobility platform." },
  { icon: <FaHeart />, title: "Values", desc: "Safety, fairness, transparency and inclusion." },
  { icon: <FaRocket />, title: "Growth", desc: "Expanding rapidly across India." },
];

function About() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const iconVariants = {
    hover: {
      rotate: 360,
      scale: 1.2,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 200,
      },
    },
  };

  // Floating particles for background
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <>
      <Header />

      {/* Hero Section with Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          background: '#a8fac1',
          padding: "70px 20px 50px",
          textAlign: "center",
          borderBottom: "1px solid rgba(62,207,178,.2)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated Background Circles */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            top: "10%",
            right: "5%",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            bottom: "10%",
            left: "5%",
            width: "150px",
            height: "150px",
            background: "radial-gradient(circle, rgba(62,207,178,0.08) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        {/* Floating Particles */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
          pointerEvents: "none",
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
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              color: "#101212",
              letterSpacing: "3px",
              fontSize: "13px",
              fontWeight: "bold",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            Who We Are
          </motion.p>
        </motion.div>

        <motion.h1
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            type: "spring",
            stiffness: 100,
          }}
          style={{
            color: "#25b99c",
            fontSize: "48px",
            marginBottom: "15px",
          }}
        >
          About NexoRyd
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            color: "#623d3d",
            fontSize: "18px",
          }}
        >
          More than a ride — a movement towards smarter urban mobility.
        </motion.p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        style={{
          color: "#fff",
          padding: "60px 80px",
          background: "linear-gradient(135deg, #f5f7fa 0%, #ffffff 100%)",
        }}
      >
        {/* Mission and Why Choose Sections */}
        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            marginBottom: "60px",
          }}
        >
          <motion.div
            variants={itemVariants}
            style={{ flex: 1, minWidth: "300px" }}
          >
            <motion.h2
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ color: "#25b99c", marginBottom: "15px", fontSize: "28px" }}
            >
              Our Mission
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              style={{
                color: "#161315",
                lineHeight: "1.8",
                textAlign: "justify",
                fontSize: "16px",
              }}
            >
              NexoRyd was built to make transportation safer, faster and more
              affordable. We provide bike rides, auto rides, car rides,
              women-only rides, corporate travel and parcel delivery with
              transparent pricing and verified drivers.
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            style={{ flex: 1, minWidth: "300px" }}
          >
            <motion.h2
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ color: "#25b99c", marginBottom: "15px", fontSize: "28px" }}
            >
              Why Choose NexoRyd?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              style={{
                color: "#161315",
                lineHeight: "1.8",
                textAlign: "justify",
                fontSize: "16px",
              }}
            >
              Real-time tracking, verified captains, emergency SOS, fair
              pricing, quick pickups and 24/7 availability make every journey
              comfortable and reliable.
            </motion.p>
          </motion.div>
        </div>

        {/* Values Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
            marginBottom: "60px",
          }}
        >
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover="hover"
              style={{
                background: "#111",
                border: "1px solid #222",
                borderRadius: "15px",
                padding: "25px",
                transition: ".3s",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Animated Background Gradient */}
              <motion.div
                initial={{ x: "-100%", opacity: 0 }}
                whileHover={{ x: "100%", opacity: 0.1 }}
                transition={{ duration: 0.6 }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(90deg, transparent, #3ecfb2, transparent)",
                  pointerEvents: "none",
                }}
              />

              <motion.div
                variants={iconVariants}
                whileHover="hover"
                style={{
                  color: "#3ecfb2",
                  fontSize: "40px",
                  marginBottom: "15px",
                  display: "inline-block",
                }}
              >
                {item.icon}
              </motion.div>

              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                style={{ marginBottom: "10px", color: "#fff", fontSize: "20px" }}
              >
                {item.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                style={{ color: "#aaa", lineHeight: "1.7" }}
              >
                {item.desc}
              </motion.p>

              {/* Animated Bottom Border */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: "linear-gradient(90deg, #3ecfb2, #0d9e82)",
                  transformOrigin: "left",
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Join Family Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            type: "spring",
            stiffness: 100,
            delay: 0.2,
          }}
          style={{
            background: "linear-gradient(135deg, #0d1a16, #0a0a0a)",
            borderRadius: "20px",
            padding: "50px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Animated Background Effects */}
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              top: "-50%",
              right: "-30%",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(62,207,178,0.1), transparent)",
              pointerEvents: "none",
            }}
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -180, -360],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              bottom: "-50%",
              left: "-20%",
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(62,207,178,0.08), transparent)",
              pointerEvents: "none",
            }}
          />

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ color: "#fff", marginBottom: "15px", fontSize: "32px" }}
          >
            Join the NexoRyd Family
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            style={{
              color: "#aaa",
              marginBottom: "30px",
              fontSize: "16px",
            }}
          >
            Become a driver partner and earn on your own schedule.
          </motion.p>

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px rgba(62,207,178,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            style={{
              background: "#04f18a",
              color: "#000",
              border: "none",
              padding: "14px 30px",
              borderRadius: "30px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
              transition: "0.3s",
              position: "relative",
              zIndex: 1,
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#0d9e82";
              e.target.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#04f18a";
              e.target.style.color = "#000";
            }}
          >
            Become a Driver Partner 🚀
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 100,
          cursor: "pointer",
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          style={{
            width: "40px",
            height: "40px",
            background: "#25b99c",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <span style={{ fontSize: "20px", color: "#fff" }}>↑</span>
        </motion.div>
      </motion.div>

      <Footer />
    </>
  );
}

export default About;