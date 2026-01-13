import React, { useState } from "react";
import { Link } from "react-router-dom";
import Imgillustation from "./images/download.png";

import { FaBagShopping } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaLock } from "react-icons/fa";

/* ================= ICON BUTTON ================= */
function IconButton({ children, text, loading, ...props }) {
  return (
    <button
      disabled={loading}
      {...props}
      className={`flex items-center justify-center gap-x-2
      w-full sm:w-1/2 py-3
      border border-gray-300 rounded-lg
      text-sm font-medium
      ${loading ? "bg-gray-100 cursor-not-allowed" : "bg-white hover:bg-gray-50"}
      transition`}
    >
      {loading ? "Please wait..." : children}
      {!loading && <span>{text}</span>}
    </button>
  );
}

/* ================= ICON INPUT ================= */
function IconInput({ children, placeholder, type = "text", ...props }) {
  return (
    <div
      className="flex items-center gap-3 w-full h-12 mt-4 px-4
      border border-gray-300 rounded-lg bg-white
      focus-within:border-blue-500 transition"
    >
      <span className="text-gray-400 text-lg">{children}</span>

      <input
        type={type}
        placeholder={placeholder}
        className="w-full outline-none text-gray-700 placeholder-gray-400"
        {...props}
      />
    </div>
  );
}

/* ================= LOGIN PAGE ================= */
const Loginpage = () => {
  const [loadingProvider, setLoadingProvider] = useState(null);

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-50 px-4">
      <div
        className="flex flex-col lg:flex-row
        w-full max-w-6xl bg-white
        rounded-2xl border border-gray-200
        shadow-xl overflow-hidden"
      >
        {/* LEFT SECTION */}
        <div className="w-full lg:w-1/2 px-6 sm:px-12 lg:px-20 py-10">
          {/* Logo */}
          <div className="flex gap-x-2 items-center">
            <FaBagShopping className="text-xl text-blue-500" />
            <span className="text-zinc-600 text-xl font-semibold">
              LetsWork
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl text-neutral-600 mt-6 font-semibold">
            Log in to your Account
          </h1>

          <p className="opacity-60 mt-3 text-base sm:text-lg">
            Welcome back! Select method to log in:
          </p>

          {/* Social Login */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <IconButton text="Google">
              <FcGoogle size={20} />
            </IconButton>

            <IconButton text="Facebook">
              <FaFacebook size={18} className="text-blue-600" />
            </IconButton>
          </div>

          <span className="block text-center opacity-70 mt-6 text-gray-800">
            or continue with email
          </span>

          <IconInput placeholder="Email address" type="email">
            <MdOutlineMailOutline />
          </IconInput>

          <IconInput placeholder="Password" type="password">
            <FaLock />
          </IconInput>

          <div className="flex justify-between items-center mt-4 text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="accent-blue-600" />
              Remember me
            </label>

            <a className="text-blue-600 hover:underline font-medium">
              Forgot password?
            </a>
          </div>

          <button
            className="w-full mt-6 py-3 rounded-lg
            bg-gradient-to-r from-blue-600 to-violet-600
            text-white font-semibold
            hover:opacity-90 transition"
          >
            Log In
          </button>

          <p className="text-center text-sm text-gray-600 mt-6">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-semibold">
              Create account
            </Link>
          </p>
        </div>

        {/* RIGHT SECTION (hidden on mobile) */}
        <div
          className="hidden lg:flex w-1/2
          bg-gradient-to-r from-blue-500 to-violet-500
          flex-col justify-between"
        >
          <div className="flex justify-center mt-10">
            <img src={Imgillustation} alt="illustration" className="max-w-sm" />
          </div>

          <div className="text-center px-10 mb-8 text-white">
            <h2 className="font-bold text-2xl">
              Connect with every Application
            </h2>
            <p className="mt-2">
              Everything you need in a customizable dashboard
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loginpage;