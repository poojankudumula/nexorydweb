import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaCreditCard, FaMapMarkerAlt, FaSignOutAlt } from 'react-icons/fa';
import Header from '../components/header';
import Footer from '../components/footer';

const RIDES = [
  {  route: 'RK Beach → Rushikonda Beach', date: 'Today, 9:32 AM', fare: '₹42', status: 'Completed' },
  {  route: 'Gajuwaka → NAD', date: 'Yesterday, 6:15 AM', fare: '₹320', status: 'Completed' },
  {  route: 'Maddilapalem → Inorbit Mall', date: 'June 5, 7:48 PM', fare: '₹45', status: 'Cancelled' },
  {  route: 'Simhachalam → PM Palem', date: 'June 3, 8:10 AM', fare: '₹68', status: 'Completed' },
];

function Details() {
  const navigate = useNavigate();
  const [logoutMsg, setLogoutMsg] = useState('');

  const handleLogout = () => {
    setLogoutMsg('You have been logged out. (Demo mode)');
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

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
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const rideVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 100,
      },
    }),
    hover: {
      scale: 1.02,
      backgroundColor: "rgba(62, 207, 178, 0.05)",
      transition: { duration: 0.2 },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        delay: 0.5,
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

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      textAlign: 'center',
      position: 'relative',
      zIndex: 1,
    },
    
    pageHero: {
      background: '#a8fac1',
      padding: '60px 0 40px',
      borderBottom: '1px solid rgba(62, 207, 178, 0.1)',
      position: 'relative',
      overflow: 'hidden',
    },
    
    pageHeroTitle: {
      fontSize: '48px',
      fontWeight: 600,
      color: '#25b99c',
      marginBottom: '10px',
    },
    
    pageHeroSubtitle: {
      color: '#777',
      fontSize: '18px',
      marginTop: '10px',
    },
    
    sectionLabel: {
      fontSize: '15px',
      color: '#101211',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      fontWeight: 600,
      marginBottom: '8px',
    },
    
    userCard: {
      background: '#111111',
      border: '1px solid #1f1f1f',
      borderRadius: '14px',
      padding: '24px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    },
    
    avatar: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #3ecfb2, #0d9e82)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      color: '#000',
      fontSize: '28px',
      margin: '0 auto 12px',
    },
    
    userName: {
      color: '#fff',
      fontSize: '17px',
      marginBottom: '5px',
    },
    
    userEmail: {
      color: '#555',
      fontSize: '13px',
      marginBottom: '5px',
    },
    
    userPhone: {
      color: '#555',
      fontSize: '13px',
      marginBottom: '0',
    },
    
    statsContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '16px',
      marginTop: '16px',
      paddingTop: '16px',
      borderTop: '1px solid #1a1a1a',
    },
    
    statValue: {
      fontSize: '1.2rem',
      fontWeight: 700,
      color: '#3ecfb2',
      fontFamily: "'Syne', sans-serif",
    },
    
    statLabel: {
      fontSize: '11px',
      color: '#555',
    },
    
    ridesSection: {
      background: '#111111',
      border: '1px solid #1f1f1f',
      borderRadius: '14px',
      padding: '24px',
      marginBottom: '16px',
    },
    
    sectionTitle: {
      color: '#fff',
      fontSize: '15px',
      marginBottom: '16px',
    },
    
    rideItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderRadius: '8px',
      transition: 'all 0.2s',
      cursor: 'pointer',
    },
    
    rideRoute: {
      fontSize: '13px',
      color: '#eee',
      fontWeight: 500,
    },
    
    rideDate: {
      fontSize: '11px',
      color: '#555',
      marginTop: '2px',
    },
    
    rideFare: {
      fontSize: '13px',
      color: '#eee',
      marginBottom: '4px',
    },
    
    rideStatus: {
      fontSize: '11px',
      padding: '3px 9px',
      borderRadius: '10px',
      fontWeight: 600,
      display: 'inline-block',
    },
    
    statusDone: {
      background: 'rgba(62, 207, 178, 0.1)',
      color: '#3ecfb2',
    },
    
    statusCancel: {
      background: 'rgba(242, 107, 107, 0.1)',
      color: '#f26b6b',
    },
    
    settingsSection: {
      background: '#111111',
      border: '1px solid #1f1f1f',
      borderRadius: '14px',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    },
    
    buttonGroup: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
    },
    
    buttonTeal: {
      background: 'transparent',
      color: '#3ecfb2',
      border: '1.5px solid #3ecfb2',
      borderRadius: '25px',
      padding: '8px 16px',
      fontSize: '13px',
      cursor: 'pointer',
      fontWeight: 600,
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: "'DM Sans', sans-serif",
    },
    
    buttonDanger: {
      background: 'transparent',
      border: '1.5px solid #f26b6b',
      color: '#f26b6b',
      borderRadius: '25px',
      padding: '8px 16px',
      fontSize: '13px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: "'DM Sans', sans-serif",
      transition: 'all 0.2s',
    },
    
    logoutMsg: {
      marginTop: '12px',
      fontSize: '13px',
      color: '#f26b6b',
    },
    
    row: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '24px',
      marginTop: '40px',
    },
    
    col4: {
      flex: '0 0 calc(33.333% - 16px)',
      minWidth: '250px',
    },
    
    col8: {
      flex: '0 0 calc(66.666% - 8px)',
      minWidth: '300px',
    },
  };

  return (
    <>
      <Header />
      <div style={{ background: '#f9f8f8', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
        
        {/* Animated Background Particles */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 0,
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
                background: `rgba(62, 207, 178, 0.15)`,
                borderRadius: '50%',
              }}
            />
          ))}
        </div>

        {/* Page Hero Section with Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={styles.pageHero}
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
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(91,231,182,0.1) 0%, transparent 70%)',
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
              width: '150px',
              height: '150px',
              background: 'radial-gradient(circle, rgba(91,231,182,0.08) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />

          <div style={styles.container}>
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={styles.sectionLabel}
              >
                My Account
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
              style={styles.pageHeroTitle}
            >
              Profile
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={styles.pageHeroSubtitle}
            >
              Manage your account, rides, and preferences.
            </motion.p>
          </div>
        </motion.div>

        {/* Main Content */}
        <div style={styles.container}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            style={styles.row}
          >
            {/* Left Column - User Card */}
            <motion.div variants={cardVariants} style={styles.col4}>
              <motion.div
                whileHover="hover"
                variants={cardVariants}
                style={styles.userCard}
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

                {/* Avatar with pulse animation */}
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={styles.avatar}
                >
                  R
                </motion.div>

                <motion.h4
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  style={styles.userName}
                >
                  Rahul Sharma
                </motion.h4>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={styles.userEmail}
                >
                  rahul.sharma@gmail.com
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  style={styles.userPhone}
                >
                  +91 98765 43210
                </motion.p>

                {/* Stats row with counter animation */}
                <div style={styles.statsContainer}>
                  {[['47', 'Rides'], ['4.9★', 'Rating'], ['₹230', 'Wallet']].map(([val, lbl], idx) => (
                    <motion.div
                      key={lbl}
                      variants={statVariants}
                      initial="hidden"
                      animate="visible"
                      custom={idx}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          delay: 0.6 + idx * 0.1,
                        }}
                        style={styles.statValue}
                      >
                        {val}
                      </motion.div>
                      <div style={styles.statLabel}>{lbl}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Rides + Settings */}
            <motion.div variants={itemVariants} style={styles.col8}>
              {/* Recent rides */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={styles.ridesSection}
              >
                <h5 style={styles.sectionTitle}>Recent Rides</h5>

                {RIDES.map((ride, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={rideVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    style={{
                      ...styles.rideItem,
                      borderBottom: i < RIDES.length - 1 ? '1px solid #1a1a1a' : 'none',
                    }}
                  >
                    <div>
                      <div style={styles.rideRoute}>
                        {ride.icon} {ride.route}
                      </div>
                      <div style={styles.rideDate}>{ride.date}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={styles.rideFare}>{ride.fare}</div>
                      <motion.span 
                        whileHover={{ scale: 1.05 }}
                        style={{
                          ...styles.rideStatus,
                          ...(ride.status === 'Completed' ? styles.statusDone : styles.statusCancel)
                        }}
                      >
                        {ride.status}
                      </motion.span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Account settings */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={styles.settingsSection}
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
                    position: 'absolute',
                    top: '-50%',
                    right: '-30%',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(62,207,178,0.03), transparent)',
                    pointerEvents: 'none',
                  }}
                />

                <h5 style={styles.sectionTitle}>Account Settings</h5>

                <div style={styles.buttonGroup}>
                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    style={styles.buttonTeal}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(62, 207, 178, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                    onClick={() => alert('Edit Profile feature coming soon!')}
                  >
                    <FaEdit /> Edit Profile
                  </motion.button>
                  
                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    style={styles.buttonTeal}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(62, 207, 178, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                    onClick={() => alert('Payment Methods feature coming soon!')}
                  >
                    <FaCreditCard /> Payment Methods
                  </motion.button>
                  
                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    style={styles.buttonTeal}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(62, 207, 178, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                    onClick={() => alert('Saved Addresses feature coming soon!')}
                  >
                    <FaMapMarkerAlt /> Saved Addresses
                  </motion.button>
                  
                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={handleLogout}
                    style={styles.buttonDanger}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(242, 107, 107, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <FaSignOutAlt /> Logout
                  </motion.button>
                </div>

                {logoutMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={styles.logoutMsg}
                  >
                    {logoutMsg}
                  </motion.p>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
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

export default Details;