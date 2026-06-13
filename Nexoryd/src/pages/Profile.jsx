import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [topup, setTopup] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    address: "",
    avatar: "",
    wallet: {
      balance: 0,
      transactions: [],
    },
  });

  const [rides, setRides] = useState([]);

  // 📥 LOAD USER
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    const rideHistory = JSON.parse(localStorage.getItem("rideHistory")) || [];

    if (loggedUser) {
      setUser({
        ...loggedUser,
        wallet: loggedUser.wallet || {
          balance: 0,
          transactions: [],
        },
      });
    }

    setRides(rideHistory.reverse());
  }, []);

  // 💾 SAVE USER
  const saveUser = (updatedUser) => {
    localStorage.setItem("loggedUser", JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.email === updatedUser.email ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUser(updatedUser);
  };

  // 📱 PHONE VALIDATION (INDIA)
  const validatePhone = (phone) => {
    const regex = /^[6-9]\d{9}$/;
    return regex.test(phone);
  };

  // ✏ HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    // only numbers for phone
    if (name === "phone") {
      if (!/^\d*$/.test(value)) return;
    }

    setUser({ ...user, [name]: value });

    setErrors({ ...errors, [name]: "" });
  };

  // 🖼 AVATAR
  const handleAvatar = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // 💰 ADD MONEY (NO REDIRECT)
  const addMoney = () => {
    const amount = parseFloat(topup);

    if (!amount || amount <= 0) {
      setMessage("❌ Enter valid amount");
      return;
    }

    const updatedUser = { ...user };

    updatedUser.wallet.balance += amount;

    updatedUser.wallet.transactions.push({
      type: "Credit",
      amount,
      date: new Date().toLocaleString(),
    });

    saveUser(updatedUser);
    setTopup("");
    setMessage("✅ Money added successfully");

    // ❌ NO REDIRECT (FIXED)
  };

  // 💾 SAVE PROFILE WITH VALIDATION
  const saveProfile = () => {
    let newErrors = {};

    if (!user.name) newErrors.name = "Name required";

    if (!user.phone) {
      newErrors.phone = "Phone required";
    } else if (!validatePhone(user.phone)) {
      newErrors.phone = "Invalid Indian number (10 digits, starts 6-9)";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    saveUser(user);
    setEditMode(false);
    setMessage("✅ Profile updated successfully");

    setTimeout(() => {
      navigate("/");
    }, 700);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>👤 My Profile</h2>

        {/* MESSAGE */}
        {message && <div style={styles.messageBox}>{message}</div>}

        {/* AVATAR */}
        <div>
          <img
            src={
              user.avatar ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            style={styles.avatar}
          />
          {editMode && <input type="file" onChange={handleAvatar} />}
        </div>

        {/* NAME */}
        <input
          name="name"
          value={user.name}
          onChange={handleChange}
          disabled={!editMode}
          placeholder="Name"
          style={styles.input}
        />
        {errors.name && <p style={styles.error}>{errors.name}</p>}

        {/* EMAIL */}
        <input name="email" value={user.email} disabled style={styles.input} />

        {/* PHONE */}
        <input
          name="phone"
          value={user.phone}
          onChange={handleChange}
          disabled={!editMode}
          placeholder="Phone (India only)"
          style={styles.input}
          maxLength={10}
        />
        {errors.phone && <p style={styles.error}>{errors.phone}</p>}

        {/* LOW BALANCE */}
        {user.wallet.balance < 50 && (
          <div style={styles.warningBox}>
            ⚠️ Low Balance! Minimum ₹50 required
          </div>
        )}

        {/* WALLET */}
        <div style={styles.walletBox}>
          <h3>💰 Wallet</h3>

          <h2>₹ {user.wallet.balance}</h2>

          <div style={{ display: "flex", gap: 10 }}>
            <input
              type="number"
              placeholder="Add money"
              value={topup}
              onChange={(e) => setTopup(e.target.value)}
              style={styles.input}
            />

            <button onClick={addMoney} style={styles.addBtn}>
              Add
            </button>
          </div>

          <div style={{ marginTop: 10 }}>
            {user.wallet.transactions.length === 0 ? (
              <p style={{ color: "#888" }}>No transactions</p>
            ) : (
              user.wallet.transactions.map((t, i) => (
                <p key={i} style={{ fontSize: 12 }}>
                  {t.type} ₹{t.amount} - {t.date}
                </p>
              ))
            )}
          </div>
        </div>

        {/* BUTTONS */}
        <div style={styles.btnRow}>
          {editMode ? (
            <>
              <button onClick={saveProfile} style={styles.saveBtn}>
                Save
              </button>

              <button
                onClick={() => setEditMode(false)}
                style={styles.cancelBtn}
              >
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setEditMode(true)} style={styles.editBtn}>
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    padding: 20,
  },
  card: {
    width: 420,
    background: "#fff",
    padding: 25,
    borderRadius: 15,
    textAlign: "center",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: "50%",
  },
  input: {
    width: "100%",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
  },
  walletBox: {
    marginTop: 20,
    padding: 15,
    background: "#f5f7fb",
    borderRadius: 10,
    textAlign: "left",
  },
  addBtn: {
    padding: "10px 15px",
    background: "#22c55e",
    border: "none",
    color: "#fff",
    borderRadius: 8,
  },
  warningBox: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: "10px",
    borderRadius: "8px",
    marginTop: 10,
    fontSize: "13px",
    fontWeight: "bold",
  },
  messageBox: {
    marginBottom: 10,
    padding: 8,
    background: "#e0f2fe",
    color: "#0369a1",
    borderRadius: 8,
    fontSize: 13,
  },
  error: {
    color: "red",
    fontSize: 12,
    marginTop: 5,
    textAlign: "left",
  },
  btnRow: {
    marginTop: 15,
    display: "flex",
    gap: 10,
  },
  editBtn: {
    flex: 1,
    padding: 10,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 8,
  },
  saveBtn: {
    flex: 1,
    padding: 10,
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: 8,
  },
  cancelBtn: {
    flex: 1,
    padding: 10,
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: 8,
  },
};

export default Profile;