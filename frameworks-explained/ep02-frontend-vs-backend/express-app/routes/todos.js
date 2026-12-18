// ROUTES: map URLs to controller functions.
const express = require("express");
const todos = require("../controllers/todosController");

const router = express.Router();
router.get("/", todos.list);
router.post("/", todos.create);

module.exports = router;
