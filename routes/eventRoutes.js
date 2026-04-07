const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

router.post("/add", async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json({ message: "Event Added" });
});

module.exports = router;