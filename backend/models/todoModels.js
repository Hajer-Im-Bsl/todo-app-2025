const mongoose = require("mongoose");
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true, //option for a String field automatically removes leading and trailing whitespace from the string value
    },
    description: {
      type: String,
      required: true,
      default: "",
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Todo = mongoose.model("TodoModels", todoSchema);
module.exports = Todo;
