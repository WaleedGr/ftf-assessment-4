import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 shadow-md text-white px-6 py-4 flex justify-between items-center">
      <div className="text-lg font-bold">
        Adamu Abubakar | Web Developer
      </div>

      <ul className="flex space-x-6">
        <li>
          <a href="Home\" className="hover:text-yellow-400 transition">
            Home
          </a>
        </li>
        <li>
          <a href="About\" className="hover:text-yellow-400 transition">
            About
          </a>
        </li>
        <li>
          <a href="Contact\" className="hover:text-yellow-400 transition">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;