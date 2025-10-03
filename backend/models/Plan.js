const mongoose = require("mongoose");

const PlanSchema = new mongoose.Schema({
  name: String,
  price: Number,
  duration: String, // e.g. "1 Month"
  description: String
});

module.exports = mongoose.model("Plan", PlanSchema);
