import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { register } = useAuth()
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = register(formData.email, formData.password);
    if (success) navigate("/dashboard");
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-gray-950 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-gray-800/70 p-8 rounded-2xl shadow-xl border border-gray-700"
      >
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white">Create Account ✨</h1>
          <p className="text-gray-400">Join the community and start learning</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input 
            type="firstName"
            name="firtName"
            placeholder="firstName"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-white w-31" 
          />

          <input 
          type="lastName"
          name="lastName"
          placeholder="lastName"
          onChange={handleChange}
          required
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-white w-31"
          />

          <input 
          type="Username"
          name="userName"
          placeholder="userName"
          onChange={handleChange}
          required
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-white w-31rem"
          />

          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-white"
          />
          
          <input
            type="password"
            name="password"
            placeholder="Create a strong password"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-white"
          />

          <input 
          type="password"
          name="password"
          placeholder="confirm password"
          onChange={handleChange}
          required
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-white "
          />

          <button
            type="submit"
            className="w-full py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-6 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-white hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
