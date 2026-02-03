import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="hero-card"
      >
        <h1 className="text-5xl font-bold mb-6 text-gradient">Welcome 👋</h1>
        <p className="text-lg text-gray mb-8">
          Experience a premium MERN Dashboard with beautiful UI and smooth animations.
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/login" className="btn-primary">
            Get Started
          </Link>
          <Link to="/register" className="btn-secondary">
            Create Account
          </Link>
        </div>
      </motion.div>

    </div>
  );
}
