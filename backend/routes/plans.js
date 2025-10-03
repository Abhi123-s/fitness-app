const express = require("express");
const Plan = require("../models/Plan");
const router = express.Router();

router.get("/", async (req, res) => {
  const plans = await Plan.find();
  res.json(plans);
});

router.post("/", async (req, res) => {
  const p = new Plan(req.body);
  await p.save();
  res.json(p);
});

module.exports = router;
