import React from "react";
import TaskItem from "./TaskItem";
const TaskList = ({
  tasks,
  loading,
  editingTask,
  setEditingTask,
  updateTask,
  deleteTask,
  toggleTask,
}) => {
  if (loading) {
    return (
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500">
          <p></p>
        </div>
      </div>
    );
  }
  if (tasks.length === 0) {
    return (
      <div className="text-center  py-8">
        <p className="text-gray-400 text-lg">
          No tasks found, try adding your first task
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {tasks.map((t) => (
        <TaskItem
          task={t}
          key={t._id}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
          updateTask={updateTask}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
