// Navbar.jsx
import React, { useContext, useState } from "react";
import { ContextApi } from "../context/ContextApi";
import { Link, useNavigate } from "react-router-dom";
import { FaSignInAlt, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const { authState, user, setUser, setAuthState, handleLogout } =
    useContext(ContextApi);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-100 shadow-md px-6 py-3 flex justify-between items-center relative">
      {/* Left Side */}
      <div className="flex items-center">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          Todo List{" "}
          <span className="text-sm align-super text-gray-500">v1</span>
        </Link>
      </div>

      {/* Right Side */}
      <div className="relative">
        {!user ? (
          <button
            onClick={() => navigate(`/auth`)}
            className="flex cursor-pointer items-center gap-2 bg-white border border-gray-400 px-4 py-2 rounded-md text-gray-800 hover:bg-gray-200 transition"
          >
            <FaSignInAlt />
            {authState}
          </button>
        ) : (
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-bold uppercase text-lg hover:bg-blue-600 transition"
            >
              {user.name.charAt(0)}
            </button>

            {/* Dropdown Menu */}
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg py-2 z-50">
                <p className="px-4 py-2 text-gray-800">Hello, {user.name}</p>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
