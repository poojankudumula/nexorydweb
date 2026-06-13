import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaDownload,
  FaUser,
  FaSignOutAlt,
  FaWallet,
  FaCrown,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // 🎖️ Membership badge style
  const getBadgeStyle = (plan) => {
    if (plan === "Gold") return styles.goldBadge;
    if (plan === "Silver") return styles.silverBadge;
    return null;
  };

  return (
    <header className="header">
      {/* LOGO */}
      <div className="logo">
        <img src="nexo-main.png" alt="Logo" className="logo" />
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/safety">Safety</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li><NavLink to="/blog">Blog</NavLink></li>



          {/* PROFILE */}
          <li className="profile">
            <button className="profile-btn profile-link">
              <i className="fa-solid fa-circle-user"></i>

              {user ? (
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {user.name}

                  {/* ⭐ Membership Badge */}
                  {user.membership?.active && (
                    <span style={getBadgeStyle(user.membership.plan)}>
                      <FaCrown style={{ marginRight: 4 }} />
                      {user.membership.plan}
                    </span>
                  )}

                  {/* 💰 WALLET OUTSIDE PROFILE */}
                  {user && (
                    <li
                      style={styles.walletTop}
                      onClick={() => navigate("/profile?tab=wallet")}
                    >
                      <FaWallet />
                      Wallet: <b>₹{user.wallet?.balance || 0}</b>
                    </li>
                  )}
                </span>
              ) : (
                "Profile"
              )}
            </button>

            {/* DROPDOWN */}
            <div className="dropdown-menu">
              {!user ? (
                <Link to="/login">
                  <FaUser /> Login
                </Link>
              ) : (
                <>
                  <Link to="/profile">
                    <FaUser /> My Profile
                  </Link>

                  <button onClick={handleLogout} style={styles.logoutBtn}>
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </>
              )}
            </div>
          </li>

          {/* DOWNLOAD */}
          <li>
            <a href="#download" className="download-btn download-link">
              <FaDownload /> Download App
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

const styles = {
  walletTop: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    background: "#f5f7fb",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "bold",
  },

  logoutBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },

  goldBadge: {
    background: "#fbbf24",
    color: "#000",
    padding: "3px 8px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
  },

  silverBadge: {
    background: "#cbd5e1",
    color: "#000",
    padding: "3px 8px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
  },

  lowBalance: {
    background: "#ef4444",
    color: "#fff",
    padding: "3px 6px",
    borderRadius: "10px",
    fontSize: "10px",
    fontWeight: "bold",
  },
};

export default Header;