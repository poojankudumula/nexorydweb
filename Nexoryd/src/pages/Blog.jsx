import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';

const POSTS = [
  { 
    image: '/blog-bike.png',
    alt: "Bike Safety Tips",
    bg: '#0d1a16', 
    tag: 'Tips', 
    title: '10 Tips for Safe Commuting in Andhra Pradesh', 
    desc: 'How to pick the right ride, check driver details, and stay safe on every trip.', 
  },
  { 
    image: '/blog-women1.png',
    alt: "Women Only Rides",
    bg: '#120d1a', 
    tag: 'Feature', 
    title: 'Women-Only Rides: How We Built It', 
    desc: "The story behind NexoRyd's most-requested feature and what it means for our riders.", 
  },
  { 
    image: '/blog-ev.png',
    alt: "EV Bikes",
    bg: '#0d140a', 
    tag: 'Sustainability', 
    title: 'Going Green: EV Bikes Coming to NexoRyd', 
    desc: 'Our roadmap for electric vehicle integration across all Indian cities by 2026.', 
  },
  { 
    image: '/blog-corporate.png',
    alt: "Corporate Rides",
    bg: '#1a0d0d', 
    tag: 'Corporate', 
    title: 'Why 500+ Companies Choose NexoRyd Corporate', 
    desc: 'Features built for HR teams: centralized billing, employee tracking, policy controls.', 
  },
  { 
    image: '/blog-parcel.png',
    alt: "Parcel Delivery",
    bg: '#0a0d1a', 
    tag: 'Launch', 
    title: 'Introducing Parcel Rides: Deliver Anything', 
    desc: 'Send documents, groceries, gifts — tracked in real-time within your city.', 
  },
  { 
    image: '/blog-story.png',
    alt: "Driver Story",
    bg: '#0d1a0d', 
    tag: 'Story', 
    title: "From Delivery Boy to Top Driver: Ravi's Story", 
    desc: 'How NexoRyd changed the life of a driver from Secunderabad.', 
  },
];

function Blog() {
  const navigate = useNavigate();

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

  const cardVariants = {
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

  const imageVariants = {
    hover: {
      scale: 1.15,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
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

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.4,
      },
    }),
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 300,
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

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
    },
    
    pageHero: {
      background: '#a8fac1',
      padding: '60px 0 40px',
      borderBottom: '1px solid rgba(62, 207, 178, 0.1)',
      textAlign: 'center',
      fontFamily: 'sans-serif',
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
      fontSize: '18px',
      color: '#070707',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      fontWeight: 600,
      marginBottom: '8px',
    },
    
    blogGrid: {
      padding: '60px 0',
    },
    
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '24px',
      marginTop: '20px',
    },
    
    card: {
      background: '#111111',
      border: '1px solid #1f1f1f',
      borderRadius: '14px',
      overflow: 'hidden',
      transition: 'all 0.2s',
      height: '100%',
      cursor: 'pointer',
      position: 'relative',
    },
    
    cardImageArea: {
      height: '200px',
      overflow: 'hidden',
      position: 'relative',
      backgroundColor: '#0d1a16',
    },
    
    cardImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.3s ease',
    },
    
    cardBody: {
      padding: '16px',
    },
    
    cardTag: {
      fontSize: '10px',
      color: '#3ecfb2',
      fontWeight: 600,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      display: 'inline-block',
      marginBottom: '8px',
    },
    
    cardTitle: {
      color: '#fff',
      fontSize: '15px',
      margin: '6px 0',
      lineHeight: 1.4,
      fontWeight: 600,
    },
    
    cardDesc: {
      color: '#f2eded',
      fontSize: '12px',
      lineHeight: 1.6,
    },
    
    backButton: {
      background: 'transparent',
      border: '1px solid #3ecfb2',
      color: '#3ecfb2',
      padding: '10px 20px',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 600,
      marginBottom: '30px',
      transition: 'all 0.2s',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
    },
  };

  const handleCardClick = (post) => {
    alert(`Opening article: ${post.title}\n\nThis would navigate to the full blog post in a real application.`);
  };

  return (
    <>
      <Header />
      <div style={{ background: '#f8f5f5', minHeight: '100vh', fontFamily: "sans-serif", position: 'relative', overflow: 'hidden' }}>
        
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
                background: `rgba(91, 231, 182, 0.15)`,
                borderRadius: '50%',
              }}
            />
          ))}
        </div>

        {/* Page Hero Section with Animations */}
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
                Stories & Tips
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
              NexoRyd Blog
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={styles.pageHeroSubtitle}
            >
              Insights on urban mobility, safety, and driver stories.
            </motion.p>
          </div>
        </motion.div>

        {/* Blog Grid Section */}
        <div style={styles.blogGrid}>
          <div style={styles.container}>
            {/* Back Button with Animation */}
            <motion.button
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              style={styles.backButton}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(62, 207, 178, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              ← Back to Home
            </motion.button>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              style={styles.gridContainer}
            >
              {POSTS.map((post, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  style={styles.card}
                  onClick={() => handleCardClick(post)}
                >
                  {/* Card image area */}
                  <div style={{ ...styles.cardImageArea, background: post.bg }}>
                    <motion.img 
                      src={post.image} 
                      alt={post.alt}
                      variants={imageVariants}
                      whileHover="hover"
                      style={styles.cardImage}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.style.display = 'flex';
                        e.target.parentElement.style.alignItems = 'center';
                        e.target.parentElement.style.justifyContent = 'center';
                        e.target.parentElement.innerHTML = `<span style="font-size: 40px;">📷</span><span style="color: #666; margin-left: 10px;">Image not found</span>`;
                      }}
                    />
                    {/* Gradient overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 0.3 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '50px',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                      }}
                    />
                  </div>

                  {/* Card body */}
                  <div style={styles.cardBody}>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      style={styles.cardTag}
                    >
                      {post.tag}
                    </motion.span>
                    <motion.h5
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.1 }}
                      style={styles.cardTitle}
                    >
                      {post.title}
                    </motion.h5>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                      style={styles.cardDesc}
                    >
                      {post.desc}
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
          </div>
        </div>

        {/* Featured Article Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          style={{
            padding: '60px 0',
          }}
        >
          <div style={styles.container}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={styles.sectionLabel}
                >
                  Featured Article
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    fontSize: '32px',
                    color: '#25b99c',
                    marginBottom: '15px',
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  The Future of Urban Mobility
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  style={{
                    color: '#999',
                    fontSize: '16px',
                    lineHeight: 1.6,
                    marginBottom: '20px',
                  }}
                >
                  Discover how NexoRyd is revolutionizing city transportation with smart technology, 
                  sustainable practices, and driver-first policies. Learn about our vision for the next 5 years.
                </motion.p>
                <motion.button
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  style={{
                    background: 'transparent',
                    color: '#3ecfb2',
                    border: '1.5px solid #3ecfb2',
                    borderRadius: '25px',
                    padding: '10px 22px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(62, 207, 178, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                  onClick={() => alert('Opening featured article...')}
                >
                  Read Featured Article →
                </motion.button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
                style={{
                  background: 'linear-gradient(135deg, #1a3a32, #0a1a16)',
                  borderRadius: '20px',
                  padding: '40px',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <span style={{ fontSize: '80px' }}>🚀</span>
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  style={{
                    color: '#3ecfb2',
                    fontSize: '24px',
                    marginTop: '20px',
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  1M+ Rides Completed
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  style={{ color: '#888', marginTop: '10px' }}
                >
                  And counting. Join the revolution today!
                </motion.p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Category Tags Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            padding: '40px 0',
            borderTop: '1px solid #141414',
          }}
        >
          <div style={styles.container}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
            }}>
              {['All', 'Tips', 'Features', 'Sustainability', 'Corporate', 'Launch', 'Stories'].map((category, index) => (
                <motion.button
                  key={index}
                  custom={index}
                  variants={categoryVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                  style={{
                    background: index === 0 ? '#3ecfb2' : 'transparent',
                    color: index === 0 ? '#000' : '#888',
                    border: index === 0 ? 'none' : '1px solid #333',
                    borderRadius: '20px',
                    padding: '8px 20px',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => alert(`Filtering by category: ${category}`)}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>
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

export default Blog;