import React from 'react';

export const Header = () => {
  return (
    <div className="mt-8 flex flex-col items-center text-center px-4">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-snug">
        The Only <span className="text-blue-700">URL Shortener</span>
      </h1>
      <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-6xl font-medium mt-2 sm:mt-3 md:mt-4">
        You'll <span className="text-blue-700">Ever</span> Need 👇
      </h2>
    </div>
  );
};
