import React from 'react';

const Hero = () => {
  return (
    <section className="bg-white text-black flex flex-col justify-center items-center text-center px-6 py-20">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
        Master the Art of <span className="text-ash">Content Creation</span>
      </h1>
      <p className="text-lg text-ash max-w-xl mb-6">
        Learn how to shoot, edit, and create stunning visuals — from beginner to pro.
      </p>
      <a 
        href="/signup"
        className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-ash hover:text-black transition duration-300"
      >
        Start Learning
      </a>
    </section>
  );
};

export default Hero;
