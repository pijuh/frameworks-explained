// CONTROLLER: reads the request, asks the model, sends the response.
const Todo = require("../models/todoModel");

function list(req, res) {
  res.json(Todo.all());
}

function create(req, res) {
  const text = req.body?.text;
  if (typeof text !== "string" || text.trim() === "") {
    return res.status(400).json({ error: "text is required" });
  }
  res.status(201).json(Todo.create(text.trim()));
}

module.exports = { list, create };
