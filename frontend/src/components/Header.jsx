import React from "react";

const Header = ({ name, logout }) => {
  return (
    <header className="w-full bg-blue-600 text-white py-3 px-6 flex justify-between items-center shadow-md fixed top-0 left-0 z-10">
      {/* Left: Welcome message */}
      <h1 className="text-lg font-semibold">
        Welcome, <span className="font-bold">{name}</span> 👋
      </h1>

      {/* Right: Logout button */}
      <button
        onClick={logout}
        className="bg-white text-blue-600 font-medium px-4 py-1.5 rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-sm"
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
