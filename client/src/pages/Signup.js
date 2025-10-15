import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../utils/api";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signupUser(username, password);
      alert("Signup successful! Please log in.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #4f8cff 0%, #7d3cff 50%, #ff4fd6 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "360px",
          width: "100%",
          padding: "36px 32px 28px 32px",
          background: "#fff",
          borderRadius: "14px",
          boxShadow: "0 2px 24px #23194222",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#4f8cff" }}>
          Sign Up
        </h2>
        {error && (
          <div style={{ color: "#c00", textAlign: "center", marginBottom: 12 }}>{error}</div>
        )}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", fontWeight: 600, marginBottom: 4 }}>
              Username
            </label>
            <input
              type="text"
              value={username}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #eee",
                borderRadius: "7px",
                fontSize: "16px",
                marginTop: "2px",
              }}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: 22 }}>
            <label style={{ display: "block", fontWeight: 600, marginBottom: 4 }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #eee",
                borderRadius: "7px",
                fontSize: "16px",
                marginTop: "2px",
              }}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(90deg, #7d3cff 0%, #4f8cff 100%)",
              color: "#fff",
              border: "none",
              borderRadius: "7px",
              fontWeight: 600,
              fontSize: "17px",
              marginTop: "10px",
              cursor: "pointer",
              boxShadow: "0 2px 8px #7d3cff44",
            }}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
