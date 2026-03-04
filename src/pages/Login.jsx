import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      alert(res.data);
      if (res.data === "Login Successful") {
        localStorage.setItem("userEmail", email);
        navigate("/dashboard");
      }
    } catch (err) {
      alert("Login Failed");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <input type="email" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      <p>New user? <Link to="/register">Register</Link></p>
    </div>
  );
}

export default Login;