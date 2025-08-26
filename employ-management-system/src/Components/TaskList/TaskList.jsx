import React from "react";

const TaskList = () => {
  return (
    <div className="space-y-4 mt-6">
      {/* Task 1 */}
      <div className="bg-gray-800 p-5 rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-red-400">High</h3>
          <h4 className="text-xs text-gray-400">20 Feb 2024</h4>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">
            New task is coming
          </h2>
          <p className="text-gray-300 text-sm mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque cum
            totam eos tempore iusto eligendi nostrum modi esse facere explicabo.
          </p>
        </div>
      </div>

      {/* Task 2 */}
      <div className="bg-gray-800 p-5 rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-red-400">High</h3>
          <h4 className="text-xs text-gray-400">20 Feb 2024</h4>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">
            New task is coming
          </h2>
          <p className="text-gray-300 text-sm mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque cum
            totam eos tempore iusto eligendi nostrum modi esse facere explicabo.
          </p>
        </div>
      </div>

      {/* Task 3 */}
      <div className="bg-gray-800 p-5 rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-red-400">High</h3>
          <h4 className="text-xs text-gray-400">20 Feb 2024</h4>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">
            New task is coming
          </h2>
          <p className="text-gray-300 text-sm mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque cum
            totam eos tempore iusto eligendi nostrum modi esse facere explicabo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TaskList;
