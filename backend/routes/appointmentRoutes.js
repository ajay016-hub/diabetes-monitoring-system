const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  getUserAppointments,
  deleteAppointment
} = require("../controllers/appointmentController");


// Book appointment
router.post("/book", bookAppointment);


// Get appointments for a specific user
router.get("/user/:userId", getUserAppointments);


// Delete appointment
router.delete("/delete/:id", deleteAppointment);


module.exports = router;