import React from "react";

const TaskNumbersList = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      <div className="bg-gray-800 p-4 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold text-white">7</h2>
        <h3 className="text-gray-400">New task</h3>
      </div>
      <div className="bg-gray-800 p-4 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold text-white">0</h2>
        <h3 className="text-gray-400">Completed</h3>
      </div>
      <div className="bg-gray-800 p-4 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold text-white">3</h2>
        <h3 className="text-gray-400">Accepted</h3>
      </div>
      <div className="bg-gray-800 p-4 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold text-white">5</h2>
        <h3 className="text-gray-400">Failed</h3>
      </div>
    </div>
  );
};

export default TaskNumbersList;
