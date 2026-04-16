const express = require("express");
const Todo = require("../models/Todo");
const auth = require("../middleware/auth");

const router = express.Router();

// Get Todos
router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ userId: req.user.id });
  res.json(todos);
});

// Add Todo
router.post("/", auth, async (req, res) => {
  const todo = new Todo({
    text: req.body.text,
    userId: req.user.id,
  });

  await todo.save();
  res.json(todo);
});

// Toggle Complete
router.put("/:id", auth, async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();

  res.json(todo);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;