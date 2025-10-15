import React from "react";

const QuickFilters = ({ onFilter }) => {
  return (
    <div className="flex gap-3 mb-6 max-w-sm mx-auto justify-center">
      <button
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        onClick={() => onFilter({ priority: "High" })}
      >
        High Priority
      </button>
      <button
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        onClick={() => onFilter({ overdue: true })}
      >
        Overdue Tasks
      </button>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={() => onFilter({ dueToday: true })}
      >
        Tasks Due Today
      </button>
    </div>
  );
};

export default QuickFilters;
