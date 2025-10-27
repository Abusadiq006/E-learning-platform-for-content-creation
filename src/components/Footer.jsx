import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-ash text-center py-6">
      <p className="text-sm">
        © {new Date().getFullYear()} CreatorVerse. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
