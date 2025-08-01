import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="text-white font-bold text-xl">
            Web UI Programming
          </div>
          {/* Navigation Links */}
          <ul className="flex space-x-1">
            <li>
              <Link
                to="/ex1"
                className="text-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105"
              >
                Bài tập 1
              </Link>
            </li>
            <li>
              <Link
                to="/ex2"
                className="text-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105"
              >
                Bài tập 2
              </Link>
            </li>
            <li>
              <Link
                to="/ex3"
                className="text-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105"
              >
                Bài tập 3
              </Link>
            </li>
            <li>
              <Link
                to="/ex4"
                className="text-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105"
              >
                Bài tập 4
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;