import React, { useState } from "react";
import Style from "../Login/login.module.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/signup/", { name, email, password });
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className={Style.container}>
      <div className={Style.formBox}>
        <h1 className={Style.heading}>Signup</h1>
        <form className={Style.form} onSubmit={handleSignup}>
          <div className={Style.inputGroup}>
            <label>Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className={Style.inputGroup}>
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className={Style.inputGroup}>
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <button type="submit" className={Style.button}>Signup</button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
