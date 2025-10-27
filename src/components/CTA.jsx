import React from 'react';

const CTA = () => {
  return (
    <section className="bg-black text-white flex flex-col items-center justify-center py-16">
      <h2 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h2>
      <p className="text-ash mb-6">Join thousands of creators learning today.</p>
      <a 
        href="/signup"
        className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-ash hover:text-black transition duration-300"
      >
        Get Started
      </a>
    </section>
  );
};

export default CTA;
