import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-black to-gray-900 text-white flex flex-col items-center">
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center flex-grow px-6 py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to <span className="text-white">CreatorVerse</span>
        </h1>
        <p className="max-w-2xl text-gray-300 text-sm md:text-lg mb-8 leading-relaxed">
          Unlock your creative potential — learn to shoot, edit, and tell powerful stories
          through content. Build your creator journey from the ground up.
        </p>

        <div className="flex gap-4">
          <Link
            to="/courses"
            className="bg-white text-black font-semibold px-6 py-3 rounded-full hover:bg-gray-300 transition-all"
          >
            Start Learning
          </Link>
          <Link
            to="/login"
            className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all"
          >
            Login
          </Link>
        </div>
      </section>

      {/* COURSE SECTION */}
      <section className="w-full bg-white text-black py-16 px-6 md:px-12 rounded-t-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          Explore Our Core Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-lg transition">
            <div className="text-4xl mb-4">📸</div>
            <h3 className="text-lg font-bold mb-2">Photography</h3>
            <p className="text-gray-600 text-sm">
              Learn lighting, framing, and visual storytelling to capture stunning moments.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-lg transition">
            <div className="text-4xl mb-4">🎥</div>
            <h3 className="text-lg font-bold mb-2">Videography</h3>
            <p className="text-gray-600 text-sm">
              Master cinematic shooting, camera movement, and creative directing.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-lg transition">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="text-lg font-bold mb-2">Editing & Post-Production</h3>
            <p className="text-gray-600 text-sm">
              Discover powerful editing workflows and polish your content to perfection.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-black text-gray-400 py-6 text-center text-sm mt-auto">
        © {new Date().getFullYear()} CreatorVerse — Learn. Create. Inspire.
      </footer>
    </div>
  );
}
