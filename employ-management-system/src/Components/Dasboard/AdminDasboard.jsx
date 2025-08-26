import React from "react";
import CreateTask from "../others/CreateTask";
import AllTasks from "../others/AllTasks";
import Header from "../others/Header";

const AdminDasboard = () => {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <Header />
        <CreateTask />
        <AllTasks />
      </div>
    </div>
  );
};

export default AdminDasboard;
