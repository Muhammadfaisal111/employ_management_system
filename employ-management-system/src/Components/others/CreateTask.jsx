import React from "react";

const CreateTask = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
      <form className="space-y-4">
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-1">Task Title</h3>
          <input
            type="text"
            placeholder="make a clone"
            className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-1">Date</h3>
          <input
            type="date"
            className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-1">Assign to</h3>
          <input
            type="text"
            placeholder="Muhammad Faisal"
            className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-1">Category</h3>
          <input
            type="text"
            placeholder="design, dev, analyze"
            className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-1">
            Description
          </h3>
          <textarea
            rows="4"
            className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Create Task
        </button>
      </form>
    </div>
  );
};

export default CreateTask;
