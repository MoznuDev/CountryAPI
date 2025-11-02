import React, { useState } from "react";
import { ChevronDown, Laptop, Shirt, Home, Apple } from "lucide-react";

const CategoryMenu = () => {
  const [open, setOpen] = useState(false);

  const categories = [
    { name: "Electronics", icon: <Laptop className="w-4 h-4 mr-2" /> },
    { name: "Fashion", icon: <Shirt className="w-4 h-4 mr-2" /> },
    { name: "Home & Living", icon: <Home className="w-4 h-4 mr-2" /> },
    { name: "Groceries", icon: <Apple className="w-4 h-4 mr-2" /> },
  ];

  return (
    <div className="relative">
      {/* Category Button */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center gap-x-3 cursor-pointer bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
      >
        <ChevronDown className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`} />
        <h2 className="font-semibold text-gray-800">Shop by Category</h2>
      </div>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute mt-2 w-56 bg-white border rounded-xl shadow-lg py-2 z-10">
          {categories.map((cat, index) => (
            <button
              key={index}
              className="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-gray-100 transition"
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryMenu;
