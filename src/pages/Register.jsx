import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [data, setData] = useState({ username: "", email: "", password: "" });

  const register = async () => {
    await axios.post("https://mern-backend-production-0a1a.up.railway.app/api/auth/register", data);
    navigate("/login");
  };

  return (
    <div className="auth-page">

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="auth-card"
      >
        <h1 className="text-3xl font-bold mb-8 text-center text-gradient">Create Account</h1>

        <input 
          className="form-input"
          placeholder="Choose a username"
          onChange={(e) => setData({ ...data, username: e.target.value })}
        />
        <input 
          className="form-input"
          placeholder="Enter your email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <input 
          className="form-input"
          placeholder="Create a password"
          type="password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button 
          onClick={register}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <UserPlus /> Register
        </button>

        <p className="text-center text-gray mt-6">
          Already have an account? <Link to="/login" className="text-blue-600 font-bold">Login here</Link>
        </p>
      </motion.div>
    </div>
  );
}
