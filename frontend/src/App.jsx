import { useEffect, useState } from "react";
import Header from "./components/Header";
import FilterButtons from "./components/FilterButtons";
import TaskList from "./components/TaskList";
import EditTaskForm from "./components/EditTaskForm";
import TaskForm from "./components/TaskForm";
import Stats from "./components/Stats";
import {
  fetchTasksApi,
  createTaskApi,
  updateTaskApi,
  deleteTaskApi,
  toggleTaskApi,
} from "./api/tasksApi";
function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const filteredTasks = tasks.filter((t) => {
    if (filter == "all") return true;
    else if (filter == "pending") return !t.completed;
    else if (filter == "completed") return t.completed;
  });
  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };
  {
    /* Loding the tasks */
  }
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasksApi();
      setTasks(data);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchTasks();
  }, [filter]);
  {
    /* Create Task */
  }
  const createTask = async () => {
    if (!newTask.title.trim()) return;
    try {
      const data = await createTaskApi(newTask);
      fetchTasks();
      setNewTask({ title: "", description: "" });
      setShowForm(false);
    } catch (error) {
      console.log(error.message);
    }
  };
  {
    /* Update Task */
  }
  const updateTask = async (id, editing) => {
    try {
      const data = await updateTaskApi(id, editing);
      setTasks(tasks.map((t) => (t._id == id ? data : t)));
      setEditingTask(null);
    } catch (error) {
      console.log(error.message);
    }
  };
  {
    /* Delete Task */
  }
  const deleteTask = async (id) => {
    try {
      await deleteTaskApi(id);
      setTasks(tasks.filter((t) => t._id != id));
    } catch (error) {
      console.log(error.message);
    }
  };
  {
    /* Toogle Task */
  }
  const toggleTask = async (id) => {
    try {
      const updated = await toggleTaskApi(id);
      setTasks(tasks.map((t) => (t._id == id ? updated : t)));
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <Stats stats={stats} />
        {/*Add new task button*/}
        <div className="flex justify-end mb-4">
          <button
            className="px-4 py-2 bg-green-700 test-white rounded-lg shadow-lg hover:bg-green-900 transition"
            onClick={() => {
              setShowForm(true);
            }}
          >
            + Add New Task
          </button>
        </div>
        {/* */}
        <FilterButtons filter={filter} setFilter={setFilter} />
        <TaskList
          tasks={filteredTasks}
          loading={loading}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
          updateTask={updateTask}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      </div>
      {/* dark full screen modal */}
      {/* conditional rendering */}
      {showForm ? (
        <div className="fixed inset-0 bg-black/80 backdrop-blur[10px] flex items-center justify-center z-50 ">
          {/* Task Form */}
          <div className="w-full max-w-3xl px-8">
            <TaskForm
              onCancel={() => {
                setShowForm(false);
              }}
              newTask={newTask}
              setNewTask={setNewTask}
              onAdd={createTask}
            />
          </div>
        </div>
      ) : (
        <></>
      )}
      {/* */}
    </div>
  );
}

export default App;
