import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login form submitted:", formData);
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-gray-950 px-4 sm:px-6 lg:px-8">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-md bg-gray-800/70 backdrop-blur-md p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-700"
      >
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-white">Welcome Back 👋</h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Log in to continue your creative journey
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm mb-2 text-gray-300">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full p-3 sm:p-3.5 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-white transition"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm mb-2 text-gray-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full p-3 sm:p-3.5 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-white transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 sm:py-3.5 mt-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300"
          >
            Sign In
          </button>
        </form>

        {/* Footer Links */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="text-white hover:underline">
              Sign Up
            </Link>
          </p>
          <p className="mt-3">
            <Link to="/forgot-password" className="hover:underline">
              Forgot Password?
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
