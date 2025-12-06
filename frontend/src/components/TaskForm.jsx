import React from "react";
import { X, Plus } from "lucide-react";
const TaskForm = ({ onCancel, onAdd, newTask, setNewTask }) => {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8">
      {/* Header with close */}
      <div className="flex justify-between items-center mb-9 ">
        <h2 className="text-2xl font-bold text-white self-center">
          Add new task
        </h2>
        {/* Conditional rendering */}
        {onCancel && (
          <button
            className="text-gray-400 hover:text-red-500 transition"
            onClick={onCancel}
          >
            <X size={16} />
          </button>
        )}
      </div>
      {/* Inputs */}
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Task Title...."
          className="w-full px-4 py-3 border-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-emerald-500 "
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
        />
        <textarea
          rows="4"
          placeholder="Task Description (optional)"
          className="w-full px-4 py-3 border-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          value={newTask.description}
          onChange={(e) =>
            setNewTask({ ...newTask, description: e.target.value })
          }
        />
      </div>
      {/* Buttons */}
      <div className="flex gap-3">
        <button
          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600
         text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:from-green-500 hover:to-emerald-500 transition"
          onClick={onAdd}
        >
          <Plus size={20} /> Add Task
        </button>
        {/* Conditional rendering */}
        <button
          className="flex-1 bg-gray-700 text-gray-300 py-3 px-4 rounded-lg hover:bg-gray-600 transition"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default TaskForm;
