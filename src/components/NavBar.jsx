import React from 'react';
import logo from '/public/logo.jpg';

const NavBar = () => {
  return (
    <div className="w-full bg-[#5465ff] shadow-lg">
      <div className="flex items-center justify-start gap-3 sm:gap-4 px-3 sm:px-6 lg:px-10 py-3 sm:py-4">
        <img
          src={logo}
          alt="logo"
          className="rounded-full w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14"
        />
        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-black truncate">
          URL BOX
        </h3>
      </div>
    </div>
  );
};

export default NavBar;

