const Todo = require("../models/todoModels");

exports.getAllTodos = async (req, res) => {
  try {
    const tasks = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getTodo = async (req, res) => {
  try {
    const todo_id = req.params.id;
    const task = await Todo.findById(todo_id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.updateTodo = async (req, res) => {
  try {
    const todo_id = req.params.id;
    const task = await Todo.findById(todo_id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
    }
    task.title = req.body.title || task.title;
    task.description =
      req.body.description !== undefined
        ? req.body.description
        : task.description;
    task.completed =
      req.body.completed !== undefined ? req.body.completed : task.completed;

    const updatedTesk = await task.save();
    res.status(201).json(updatedTesk);
  } catch (error) {
    res.status(500).json({ mesage: error.message });
  }
};
exports.deleteTodo = async (req, res) => {
  try {
    const todo_id = req.params.id;
    const task = await Todo.findByIdAndDelete(todo_id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ mesage: error.message });
  }
};
exports.createTodo = async (req, res) => {
  try {
    const task = new Todo({
      title: req.body.title,
      description: req.body.description,
    });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.toggleComplete = async (req, res) => {
  try {
    const todo_id = req.params.id;
    const task = await Todo.findById(todo_id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
    }
    task.completed = !task.completed;
    const updatedTask = await task.save();
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
