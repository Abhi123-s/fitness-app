const mongoose = require("mongoose");

const ClassSchema = new mongoose.Schema({
  title: String,
  schedule: String, // e.g. "Mon & Wed 7:00 AM"
  trainer: { type: mongoose.Schema.Types.ObjectId, ref: "Trainer" },
  capacity: Number
});

module.exports = mongoose.model("Class", ClassSchema);
