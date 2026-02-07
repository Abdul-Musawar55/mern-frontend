import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });

  const login = async () => {
    const res = await axios.post("https://mern-backend-production-0a1a.up.railway.app/api/auth/login", data);
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="auth-card"
      >
        <h1 className="text-3xl font-bold mb-8 text-center text-gradient">Welcome</h1>

        <input 
          className="form-input"
          placeholder="Enter your email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input 
          className="form-input"
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button 
          onClick={login}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          Login
        </button>

        <p className="text-center text-gray mt-6">
          Don't have an account? <Link to="/register" className="text-blue-600 font-bold">Register here</Link>
        </p>
      </motion.div>
    </div>
  );
}
