import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h2>NexoRyd</h2>
          <p>Smart Rides. Limitless Possibilities.</p>

          <p>
            <strong>
              <i className="fa-solid fa-location-check"></i> Address :
            </strong>{" "}
            Ramnagar, Visakhapatnam, 530001
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/safety">Safety</a>
          <a href="/contact">Contact</a>
          <a href="/blog">Blog</a>
        </div>

        <div className="footer-section">
          <h3>Services</h3>
          <p>Bike Rides</p>
          <p>Car Rides</p>
          <p>Auto Rides</p>
          <p>Women Only Rides</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <FaFacebook className="facebook" />
            <FaInstagram className="instagram" />
            <FaTwitter className="twitter" />
            <FaLinkedin className="linkedin" />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 NexoRyd. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;