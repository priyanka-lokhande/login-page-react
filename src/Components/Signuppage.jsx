import React from "react";
import { Link } from "react-router-dom";

const Signuppage = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-slate-50">
      <div className="bg-white p-10 rounded-xl shadow-md w-[400px]">
        <h1 className="text-2xl font-semibold text-gray-700 mb-4">
          Create Account
        </h1>

        <p className="text-gray-600 mb-6">
          Signup page is working 
        </p>

        <Link
          to="/"
          className="text-blue-600 font-semibold hover:underline"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default Signuppage;
