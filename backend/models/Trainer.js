const mongoose = require("mongoose");

const TrainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: String,
  experience: Number // years
});

module.exports = mongoose.model("Trainer", TrainerSchema);
