import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/header';
import Footer from '../components/footer';
import { FaShieldAlt, FaExclamationTriangle, FaCheckCircle, FaFemale, FaPhone, FaStar } from 'react-icons/fa';

const SAFETY_ITEMS = [
  { icon: <FaShieldAlt />, title: 'Real-Time Trip Tracking', desc: 'Share your live location with family or friends. They can track your ride from pickup to drop.' },
  { icon: <FaExclamationTriangle />, title: 'Emergency SOS Button', desc: 'One tap sends your location to emergency contacts and NexoRyd safety team simultaneously.' },
  { icon: <FaCheckCircle />, title: 'Verified Drivers Only', desc: 'All drivers undergo background checks, license verification, and rating monitoring before activation.' },
  { icon: <FaFemale />, title: 'Women-Only Rides', desc: 'Female passengers can choose female-only drivers for all ride types — at no extra cost.' },
  { icon: <FaPhone />, title: 'Masked Phone Numbers', desc: 'Your personal number is never shared with the driver. All calls go through our secure relay.' },
  { icon: <FaStar />, title: 'Two-Way Rating System', desc: 'Riders rate drivers and drivers rate riders — maintaining accountability on both sides.' },
];

function Safety() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      scale: 1.03,
      y: -8,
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
  const particles = Array.from({ length: 25 }, (_, i) => ({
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
          padding: '70px 20px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(62,207,178,.2)',
          position: 'relative',
          overflow: 'hidden',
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
            position: 'absolute',
            top: '10%',
            right: '5%',
            width: '250px',
            height: '250px',
            background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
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
            position: 'absolute',
            bottom: '10%',
            left: '5%',
            width: '180px',
            height: '180px',
            background: 'radial-gradient(circle, rgba(62,207,178,0.08) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '20%',
            width: '120px',
            height: '120px',
            background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        {/* Floating Particles */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}>
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              animate={{
                y: ['0vh', '100vh'],
                x: [`${Math.random() * 100}vw`, `${Math.random() * 100}vw`],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "linear",
              }}
              style={{
                position: 'absolute',
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                background: `rgba(16, 185, 129, 0.3)`,
                borderRadius: '50%',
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
              color: '#090a0a',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              fontSize: '13px',
              marginBottom: '10px',
            }}
          >
            Your Protection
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
            color: '#25b99c',
            fontSize: '48px',
            marginBottom: '10px',
          }}
        >
          Safety First, Always
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            color: '#5f5757',
            fontSize: '18px',
          }}
        >
          Every feature we build starts with one question: Is it safe?
        </motion.p>
      </motion.div>

      {/* Safety Items Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        style={{
          maxWidth: '1100px',
          margin: '40px auto',
          padding: '0 20px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
        }}
      >
        {SAFETY_ITEMS.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover="hover"
            style={{
              display: 'flex',
              gap: '18px',
              background: '#111',
              border: '1px solid #222',
              borderRadius: '15px',
              padding: '22px',
              transition: '0.3s',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Animated Background Gradient */}
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              whileHover={{ x: '100%', opacity: 0.1 }}
              transition={{ duration: 0.6 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, #3ecfb2, transparent)',
                pointerEvents: 'none',
              }}
            />

            <motion.div
              variants={iconVariants}
              whileHover="hover"
              style={{
                minWidth: '60px',
                height: '60px',
                borderRadius: '14px',
                background: 'rgba(62,207,178,.12)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: '#3ecfb2',
                fontSize: '24px',
              }}
            >
              {item.icon}
            </motion.div>

            <div>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{
                  color: '#fff',
                  marginBottom: '10px',
                  fontSize: '20px',
                }}
              >
                {item.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2 }}
                style={{
                  color: '#9e9e9e',
                  lineHeight: '1.7',
                  fontSize: '15px',
                }}
              >
                {item.desc}
              </motion.p>
            </div>

            {/* Animated Bottom Border */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #3ecfb2, #0d9e82)',
                transformOrigin: 'left',
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Call to Action Section */}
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
          maxWidth: '900px',
          margin: '20px auto 60px',
          background: '#111',
          border: '1px solid #3ecfb2',
          borderRadius: '18px',
          padding: '40px 25px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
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
            position: 'absolute',
            top: '-50%',
            right: '-30%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(62,207,178,0.05), transparent)',
            pointerEvents: 'none',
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
            position: 'absolute',
            bottom: '-50%',
            left: '-20%',
            width: '250px',
            height: '250px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(62,207,178,0.04), transparent)',
            pointerEvents: 'none',
          }}
        />

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            color: '#fff',
            marginBottom: '15px',
            fontSize: '28px',
          }}
        >
          Your Safety Is Our Priority
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{
            color: '#bdbdbd',
            lineHeight: '1.8',
            marginBottom: '25px',
            fontSize: '16px',
          }}
        >
          From verified drivers and live tracking to SOS alerts and secure communication,
          every NexoRyd ride is designed with safety at its core.
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 20px rgba(62,207,178,0.5)',
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{
            background: '#3ecfb2',
            color: '#000',
            border: 'none',
            padding: '14px 30px',
            borderRadius: '30px',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer',
            transition: '0.3s',
            position: 'relative',
            zIndex: 1,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#2cb89c';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#3ecfb2';
          }}
        >
          Learn More →
        </motion.button>
      </motion.div>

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
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 100,
          cursor: 'pointer',
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          style={{
            width: '40px',
            height: '40px',
            background: '#25b99c',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
          }}
        >
          <span style={{ fontSize: '20px', color: '#fff' }}>↑</span>
        </motion.div>
      </motion.div>

      <Footer />
    </>
  );
}

export default Safety;