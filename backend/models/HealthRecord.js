const mongoose = require("mongoose");

const healthRecordSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  glucose: Number,

  bloodPressure: Number,

  bmi: Number,

  insulin: Number,

  age: Number,

  date: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("HealthRecord", healthRecordSchema);