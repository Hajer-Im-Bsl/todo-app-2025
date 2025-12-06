const API_BASE_URL = "http://localhost:3000/api/v1";
export const fetchTasksApi = async () => {
  const results = await fetch(`${API_BASE_URL}/todos`);
  if (!results.ok) {
    throw new Error("Failed to fetch all tasks");
  }
  return results.json(results);
};

export const createTaskApi = async (task) => {
  const results = await fetch(`${API_BASE_URL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });
  if (!results.ok) {
    throw new Error("Failed to create the task");
  }
  return results.json(results);
};
export const updateTaskApi = async (id, updated_task) => {
  const results = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updated_task),
  });
  if (!results.ok) {
    throw new Error("Failed to update the task");
  }
  return results.json(results);
};
export const deleteTaskApi = async (id) => {
  const results = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: "DELETE",
  });
  if (!results.ok) {
    throw new Error("Failed to deletes the task");
  }
  return true;
};

export const getTaskApi = async (id) => {
  const results = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: "GET",
  });
  if (!results.ok) {
    throw new Error("Failed to get the task");
  }
  return results.json(results);
};

export const toggleTaskApi = async (id) => {
  const results = await fetch(`${API_BASE_URL}/todos/${id}/toggle`, {
    method: "PATCH",
  });
  if (!results.ok) {
    throw new Error("Failed to toggle the task");
  }
  return results.json(results);
};
