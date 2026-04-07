const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  category: String,
  description: String,
  startTime: String,
  endTime: String,
  rules: String,
  seats: Number
});

module.exports = mongoose.model("Event", eventSchema);