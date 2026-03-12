const Doctor = require("../models/Doctor");

exports.getDoctors = async (req, res) => {

  try {

    const doctors = await Doctor.find();

    res.json(doctors);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


exports.addDoctor = async (req, res) => {

  try {

    const doctor = new Doctor(req.body);

    await doctor.save();

    res.json({ message: "Doctor added successfully" });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};