import React from "react";
import EditTaskForm from "./EditTaskForm";
import { Check, Edit2, Delete, Trash2 } from "lucide-react";
const TaskItem = ({
  task,
  editingTask,
  setEditingTask,
  updateTask,
  deleteTask,
  toggleTask,
}) => {
  return (
    <div
      className={`bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 transition duration-200
         hover:shadow-xl hover:border-gray-600 ${
           task.completed ? "opacity-70" : ""
         }`}
    >
      {/* Conditional rendering */}
      {editingTask === task._id ? (
        <EditTaskForm
          task={task}
          onSave={(updates) => {
            updateTask(task._id, updates);
          }}
          onCancel={() => {
            setEditingTask(null);
          }}
        />
      ) : (
        <div className="flex items-center justify-between">
          {/* leftside checkbox details */}
          <div className="flex space-x-3 flex-1">
            {/* Toggle completion */}
            <button
              className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center 
                transition-duration-200 
                ${
                  task.completed
                    ? "border-green-500 bg-green-500 hover:bg-green-600"
                    : "border-gray-400 hover:border-gray-500"
                }`}
              onClick={() => {
                toggleTask(task._id);
              }}
            >
              {task.completed ? <Check size={16} /> : <></>}
            </button>
            {/* Task info */}
            <div className="flex-1">
              <h3
                className={`taxt-lg font-medium ${
                  task.completed ? "text-gray-400 inline-through" : "text-white"
                }`}
              >
                {task.title}
              </h3>

              <p
                className={`mt-1 ${
                  task.completed ? "text-gray-500" : "text-gray-300"
                }`}
              >
                {task.description}
              </p>
              {task.description && (
                <p className="text-sm text-gray-500 mt-2 ">
                  Created: {new Date(task.createdAt).toLocaleDateString()}
                  {task.updatedAt != task.createdAt && (
                    <span className="pl-1 pr-1">
                      Updated: {new Date(task.updatedAt).toLocaleDateString()}
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>
          {/* RightSide actions */}
          <div className="flex items-center space-x-2 ml-4">
            {/* Edit */}
            <button
              className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-500/10 
            rounded-lg transition duration-200"
              onClick={() => setEditingTask(task._id)}
            >
              <Edit2 size={18} />
            </button>
            {/* Delete  */}
            <button
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg 
            transition duration-200"
              onClick={() => {
                if (
                  window.confirm("Are you sure you want to delete this task?")
                ) {
                  deleteTask(task._id);
                }
              }}
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
