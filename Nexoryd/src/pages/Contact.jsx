import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaBuilding } from "react-icons/fa";
import Header from "../components/header";
import Footer from "../components/footer";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(fields) {
  const errors = {};

  if (!fields.name.trim()) {
    errors.name = "Name is required";
  }

  if (!fields.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(fields.email)) {
    errors.email = "Enter a valid email address";
  }

  if (!fields.subject.trim()) {
    errors.subject = "Subject is required";
  }

  if (!fields.message.trim()) {
    errors.message = "Message is required";
  }

  return errors;
}

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handleSubmit = () => {
    const newErrors = validate(form);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors({});
    
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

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

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        delay: 0.2,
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

  const inputVariants = {
    focus: {
      scale: 1.02,
      borderColor: "#5be7b6",
      boxShadow: "0 0 10px rgba(91,231,182,0.3)",
      transition: {
        duration: 0.3,
      },
    },
  };

  // Floating particles for background
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
  }));

  const pageStyle = {
    backgroundColor: "#f3e9e9",
    minHeight: "100vh",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
    position: "relative",
    overflow: "hidden",
  };

  const heroStyle = {
    backgroundColor: "#a8fac1",
    padding: "60px 20px",
    textAlign: "center",
    borderBottom: "2px solid #5be7b6",
    position: "relative",
    overflow: "hidden",
  };

  const cardStyle = {
    backgroundColor: "#000",
    border: "1px solid #5be7b6",
    borderRadius: "14px",
    padding: "20px",
    marginBottom: "15px",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
  };

  const formContainerStyle = {
    backgroundColor: "#000",
    border: "1px solid #5be7b6",
    borderRadius: "16px",
    padding: "30px",
    position: "relative",
    overflow: "hidden",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#000",
    border: "1px solid #5be7b6",
    borderRadius: "8px",
    color: "#fff",
    outline: "none",
    marginTop: "5px",
    transition: "all 0.3s ease",
  };

  const errorStyle = {
    color: "#ff6b6b",
    fontSize: "12px",
    marginTop: "5px",
    display: "block",
  };

  const buttonStyle = {
    width: "100%",
    backgroundColor: "#5be7b6",
    color: "#000",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "15px",
    marginTop: "10px",
    transition: "all 0.3s ease",
  };

  const successStyle = {
    marginTop: "15px",
    padding: "12px",
    border: "1px solid #5be7b6",
    borderRadius: "8px",
    color: "#5be7b6",
    textAlign: "center",
    backgroundColor: "rgba(91,231,182,0.1)",
  };

  return (
    <>
      <Header />
      <div style={pageStyle}>
        {/* Animated Background Particles */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
          pointerEvents: "none",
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
                background: `rgba(91, 231, 182, 0.2)`,
                borderRadius: "50%",
              }}
            />
          ))}
        </div>

        {/* Hero Section with Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={heroStyle}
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
              background: "radial-gradient(circle, rgba(91,231,182,0.1) 0%, transparent 70%)",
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
              background: "radial-gradient(circle, rgba(91,231,182,0.08) 0%, transparent 70%)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                color: "#010202",
                fontWeight: "600",
                letterSpacing: "1px",
                fontSize: '18px',
              }}
            >
              GET IN TOUCH
            </motion.div>
          </motion.div>

          <motion.h2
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
              marginTop: "10px",
              fontSize: "48px",
            }}
          >
            Contact Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              color: "#5f5757",
              fontSize: '18px',
              marginTop: "10px",
            }}
          >
            We're here to help — anytime, anywhere.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            maxWidth: "1200px",
            margin: "40px auto",
            padding: "20px",
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "25px",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Contact Info Cards */}
          <div>
            {[
              {
                icon: <FaEnvelope />,
                title: "Email Support",
                value: "support@nexoryd.in",
                detail: "Response within 24 hours",
              },
              {
                icon: <FaPhone />,
                title: "Phone Support",
                value: "1800-NEX-ORYD",
                detail: "Toll-free, 24/7 available",
              },
              {
                icon: <FaBuilding />,
                title: "Head Office",
                value: "NexoRyd HQ",
                detail: "Visakhapatnam 530001",
              },
            ].map((card, index) => (
              <motion.div
                key={card.title}
                variants={cardVariants}
                whileHover="hover"
                style={cardStyle}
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
                    background: "linear-gradient(90deg, transparent, #5be7b6, transparent)",
                    pointerEvents: "none",
                  }}
                />

                <motion.div
                  variants={iconVariants}
                  whileHover="hover"
                  style={{
                    color: "#5be7b6",
                    fontSize: "24px",
                    marginBottom: "10px",
                    display: "inline-block",
                  }}
                >
                  {card.icon}
                </motion.div>

                <motion.h4
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  style={{ color: "#fff" }}
                >
                  {card.title}
                </motion.h4>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  style={{
                    color: "#5be7b6",
                    marginTop: "8px",
                    fontSize: "14px",
                  }}
                >
                  {card.value}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  style={{
                    color: "#666",
                    marginTop: "5px",
                    fontSize: "12px",
                  }}
                >
                  {card.detail}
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
                    height: "2px",
                    background: "linear-gradient(90deg, #5be7b6, #0d9e82)",
                    transformOrigin: "left",
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            variants={formVariants}
            style={formContainerStyle}
          >
            {/* Animated Background */}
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
                background: "radial-gradient(circle, rgba(91,231,182,0.03), transparent)",
                pointerEvents: "none",
              }}
            />

            <motion.h3
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                color: "#5be7b6",
                marginBottom: "20px",
              }}
            >
              Send us a Message
            </motion.h3>

            {/* Name Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={{ marginBottom: "15px" }}
            >
              <motion.input
                whileFocus="focus"
                variants={inputVariants}
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange("name")}
                style={inputStyle}
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: errors.name ? 1 : 0 }}
                style={errorStyle}
              >
                {errors.name}
              </motion.span>
            </motion.div>

            {/* Email Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              style={{ marginBottom: "15px" }}
            >
              <motion.input
                whileFocus="focus"
                variants={inputVariants}
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange("email")}
                style={inputStyle}
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: errors.email ? 1 : 0 }}
                style={errorStyle}
              >
                {errors.email}
              </motion.span>
            </motion.div>

            {/* Subject Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              style={{ marginBottom: "15px" }}
            >
              <motion.input
                whileFocus="focus"
                variants={inputVariants}
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange("subject")}
                style={inputStyle}
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: errors.subject ? 1 : 0 }}
                style={errorStyle}
              >
                {errors.subject}
              </motion.span>
            </motion.div>

            {/* Message Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              style={{ marginBottom: "15px" }}
            >
              <motion.textarea
                whileFocus="focus"
                variants={inputVariants}
                rows="5"
                placeholder="Your Message..."
                value={form.message}
                onChange={handleChange("message")}
                style={inputStyle}
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: errors.message ? 1 : 0 }}
                style={errorStyle}
              >
                {errors.message}
              </motion.span>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(91,231,182,0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              onClick={handleSubmit}
              style={buttonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#4ad1a0";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#5be7b6";
              }}
            >
              Send Message ✉️
            </motion.button>

            {/* Success Message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                style={successStyle}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: 2,
                  }}
                >
                  ✅ Thanks! We'll get back to you within 24 hours.
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll to Top Button */}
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

export default Contact;