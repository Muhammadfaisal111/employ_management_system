import React from "react";
import Header from "../others/Header";
import TaskNumbersList from "../others/TaskNumbersList";
import TaskList from "../TaskList/TaskList";

const EmployeeDasboard = () => {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <Header />
        <TaskNumbersList />
        <TaskList />
      </div>
    </div>
  );
};

export default EmployeeDasboard;
