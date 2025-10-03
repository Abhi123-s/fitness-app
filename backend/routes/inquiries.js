const express = require("express");
const Inquiry = require("../models/Inquiry");
const router = express.Router();

// create inquiry (public)
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;
  const q = new Inquiry({ name, email, message });
  await q.save();
  res.json({ msg: "Inquiry received" });
});

// list inquiries (for admin/testing)
router.get("/", async (req, res) => {
  const list = await Inquiry.find().sort({ createdAt: -1 });
  res.json(list);
});

module.exports = router;
