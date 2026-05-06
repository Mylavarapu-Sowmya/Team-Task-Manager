const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// 🔐 Admin only
router.post("/", auth, authorize(["admin"]), async (req, res) => {
  try {
    const { title, projectId, assignedTo } = req.body;

    if (!title || !projectId || !assignedTo) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const task = await Task.create(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Error creating task" });
  }
});

// 👤 Member sees only assigned tasks
router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({
    assignedTo: req.user.id
  });
  res.json(tasks);
});

// 👤 Member updates status
router.put("/:id/status", auth, async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(task);
});

module.exports = router;