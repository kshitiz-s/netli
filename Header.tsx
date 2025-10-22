
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center pt-6 sm:pt-10">
      <h1 className="text-5xl sm:text-6xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 drop-shadow-[0_2px_4px_rgba(249,115,22,0.4)] font-title">
        Todo Life
      </h1>
      <p className="text-gray-400 mt-2">Organize your chaos, live your life.</p>
    </header>
  );
};

export default Header;