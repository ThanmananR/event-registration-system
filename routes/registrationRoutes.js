const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");
const Event = require("../models/Event");

// ✅ Register User
router.post("/", async (req, res) => {
  try {
    const { email, eventId } = req.body;

    // 🔴 Duplicate check
    const exists = await Registration.findOne({ email, eventId });
    if (exists) {
      return res.json({ message: "Already Registered ❌" });
    }

    // 🔴 Seat check
    const event = await Event.findById(eventId);
    if (!event || event.seats <= 0) {
      return res.json({ message: "Event Full ❌" });
    }

    // ✅ Save registration
    const newUser = new Registration(req.body);
    await newUser.save();

    // ✅ Reduce seat count
    event.seats -= 1;
    await event.save();

    res.json({ message: "Successfully Registered ✅" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});


// ✅ Get all users (Admin)
router.get("/", async (req, res) => {
  try {
    const users = await Registration.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});


// ✅ Delete user + restore seat
router.delete("/:id", async (req, res) => {
  try {
    const user = await Registration.findById(req.params.id);

    if (!user) {
      return res.json({ message: "User not found" });
    }

    // 🔄 Restore seat
    const event = await Event.findById(user.eventId);
    if (event) {
      event.seats += 1;
      await event.save();
    }

    await Registration.findByIdAndDelete(req.params.id);

    res.json({ message: "User Deleted ✅" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Delete Error" });
  }
});

module.exports = router;