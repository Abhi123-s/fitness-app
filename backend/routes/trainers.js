const express = require("express");
const Trainer = require("../models/Trainer");
const router = express.Router();

// GET all trainers
router.get("/", async (req, res) => {
  const trainers = await Trainer.find();
  res.json(trainers);
});

// POST create trainer (for admin/testing)
router.post("/", async (req, res) => {
  const t = new Trainer(req.body);
  await t.save();
  res.json(t);
});

module.exports = router;
