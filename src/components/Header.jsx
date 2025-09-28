import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="w-full bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-700 shadow-md p-4">
      <div className="max-w-7xl mx-auto flex">
        <Link
          to="/"
          className="w-1/4 bg-amber-400 pt-2 pb-2 text-center text-4xl text-white font-semibold hover:text-black transition duration-300"
        >
          Home
        </Link>
        <Link
          to="/shirt"
          className="w-1/4 text-center text-4xl text-white font-semibold hover:text-yellow-300 transition duration-300"
        >
          Shirt
        </Link>
        <Link
          to="/food"
          className="w-1/4 text-center text-4xl text-white font-semibold hover:text-yellow-300 transition duration-300"
        >
          Food
        </Link>
        <Link
          to="/electronics"
          className="w-1/4 text-center text-4xl text-white font-semibold hover:text-yellow-300 transition duration-300"
        >
          Electronics
        </Link>
      </div>
    </nav>
  );
};

export default Header;
