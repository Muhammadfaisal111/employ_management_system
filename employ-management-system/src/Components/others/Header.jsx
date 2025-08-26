import React from "react";

const Header = () => {
  return (
    <div className="flex items-center justify-between bg-gray-800 p-4 rounded-lg shadow-md">
      <h1 className="text-xl font-semibold text-white">Hello, Faisal</h1>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300">
        Log Out
      </button>
    </div>
  );
};

export default Header;
