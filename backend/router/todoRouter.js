const express = require("express");
const todoRouter = express.Router();
const todoController = require("../controller/todoController");

todoRouter
  .route("/")
  .get(todoController.getAllTodos)
  .post(todoController.createTodo);

todoRouter
  .route("/:id")
  .get(todoController.getTodo)
  .put(todoController.updateTodo)
  .delete(todoController.deleteTodo);

todoRouter.route("/:id/toggle").patch(todoController.toggleComplete);

module.exports = todoRouter;
