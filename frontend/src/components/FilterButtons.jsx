import React from "react";

const FilterButtons = ({ filter, setFilter }) => {
  const filters = ["all", "pending", "completed"];
  return (
    <div className="flex justify-center mb-6 space-x-2">
      {filters.map((fil) => {
        return (
          <button
            className={`p-4 rounded-lg font-medium transition
          duration-200 ${
            fil == filter
              ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
              : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700 hover:border-gray-600"
          }`}
            onClick={() => setFilter(fil)}
            key={fil}
          >
            {fil.charAt(0).toUpperCase() + fil.slice(1)}
          </button>
        );
      })}
    </div>
  );
};

export default FilterButtons;
