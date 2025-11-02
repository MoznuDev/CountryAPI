import React, { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const LoginDropdown = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    // এখানে তুমি লগইন কন্ডিশন দিতে পারো
    // আপাতত আমরা শুধু redirect করাচ্ছি
    navigate("/dashboard");
  };

  return (
    <div className="relative">
      {/* Dropdown Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
      >
        <span className="font-medium text-gray-800"></span>
        <FaCaretDown
          className={`w-4 h-4 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg py-2 z-10">
          <button
            onClick={handleLogin}
            className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default LoginDropdown;
