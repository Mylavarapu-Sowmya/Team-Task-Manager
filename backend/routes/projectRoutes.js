const express = require("express");
const Project = require("../models/Project");
const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// 🔐 Admin only
router.post("/", auth, authorize(["admin"]), async (req, res) => {
  const project = await Project.create({
    ...req.body,
    admin: req.user.id
  });
  res.json(project);
});

// 👥 Add member (Admin only)
router.put("/:id/add-member", auth, authorize(["admin"]), async (req, res) => {
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { $push: { members: req.body.userId } },
    { new: true }
  );
  res.json(project);
});

router.get("/", auth, async (req, res) => {
  const projects = await Project.find({
    $or: [{ admin: req.user.id }, { members: req.user.id }]
  });
  res.json(projects);
});

module.exports = router;