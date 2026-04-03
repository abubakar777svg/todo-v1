// Auth.jsx
import React, { useContext } from "react";
import { ContextApi } from "../context/ContextApi";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const {
    authState,
    setAuthState,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    user,
    handleLogin,
    handleSignup,
  } = useContext(ContextApi);

  const navigate = useNavigate();

  // Handle login

  // Handle signup

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        {authState === "Login" ? (
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-center">Login</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-2 rounded"
            />
            <button
              type="submit"
              className="bg-blue-500 cursor-pointer text-white p-2 rounded hover:bg-blue-600 transition"
            >
              Login
            </button>
            <p className="text-sm text-center">
              Don't have an account?{" "}
              <span
                className="text-blue-500 cursor-pointer"
                onClick={() => setAuthState("Signup")}
              >
                Signup
              </span>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-center">Signup</h2>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-2 rounded"
            />
            <button
              type="submit"
              className="bg-green-500 cursor-pointer text-white p-2 rounded hover:bg-green-600 transition"
            >
              Signup
            </button>
            <p className="text-sm text-center">
              Already have an account?{" "}
              <span
                className="text-blue-500 cursor-pointer"
                onClick={() => {
                  setAuthState("Login");
                }}
              >
                Login
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Auth;
