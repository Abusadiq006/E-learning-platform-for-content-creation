import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white">
      <h1 className="text-2xl font-bold">CreatorVerse</h1>
      <ul className="flex gap-6">
        <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
        <li><Link to="/courses" className="hover:text-gray-300">Courses</Link></li>
        <li><Link to="/login" className="hover:text-gray-300">Login</Link></li>
        <li><Link to="/signup" className="hover:text-gray-300">Sign Up</Link></li>
      </ul>
    </nav>
  );
}
