const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const app = express();
const todoRouter = require("./router/todoRouter");
//? middleware
app.use(cors());
app.use(express.json());
//? router
app.use("/api/v1/todos", todoRouter);

module.exports = app;
