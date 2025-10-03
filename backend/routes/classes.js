const express = require("express");
const ClassModel = require("../models/Class");
const router = express.Router();

// GET classes (simple)
router.get("/", async (req, res) => {
  const classes = await ClassModel.find().populate("trainer", "name specialty");
  res.json(classes);
});

// POST create class
router.post("/", async (req, res) => {
  const c = new ClassModel(req.body);
  await c.save();
  res.json(c);
});

module.exports = router;
