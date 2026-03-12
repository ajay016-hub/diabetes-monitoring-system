const HealthRecord = require("../models/HealthRecord");
const axios = require("axios");


// ADD HEALTH DATA
exports.addHealthData = async (req, res) => {

  try {

    const { userId, glucose, bloodPressure, bmi, insulin, age } = req.body;

    const record = new HealthRecord({
      userId,
      glucose,
      bloodPressure,
      bmi,
      insulin,
      age
    });

    await record.save();

    res.json({ message: "Health data saved successfully" });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};



// GET HEALTH HISTORY
exports.getHealthHistory = async (req, res) => {

  try {

    const { userId } = req.params;

    const records = await HealthRecord
      .find({ userId })
      .sort({ date: -1 });

    res.json(records);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};



// TREND ANALYSIS
exports.getTrendAnalysis = async (req, res) => {

  try {

    const { userId } = req.params;

    const records = await HealthRecord
      .find({ userId })
      .sort({ date: 1 });

    if (records.length < 2) {

      return res.json({
        message: "Not enough data for trend analysis"
      });

    }

    let totalChange = 0;

    for (let i = 1; i < records.length; i++) {
      totalChange += records[i].glucose - records[i - 1].glucose;
    }

    const avgChange = totalChange / (records.length - 1);

    let trend = "Stable";

    if (avgChange > 5) trend = "Increasing";
    else if (avgChange < -5) trend = "Decreasing";

    res.json({
      trend,
      averageChange: avgChange,
      dataPoints: records.length
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};



// ML PREDICTION
exports.predictDiabetes = async (req, res) => {

  try {

    const response = await axios.post(
      "http://127.0.0.1:5001/predict",
      req.body
    );

    const riskLevel = response.data.riskLevel;

    let recommendation = "";

    if (riskLevel === "High Risk") {

      recommendation =
        "High diabetes risk detected. Please consult a doctor.";

    } else {

      recommendation =
        "Low diabetes risk. Maintain a healthy lifestyle.";

    }

    res.json({
      riskLevel,
      recommendation
    });

  } catch (error) {

    console.error("Prediction Error:", error.message);

    res.status(500).json({
      error: "Prediction service error"
    });

  }

};



// HEALTH ASSISTANT
exports.healthAssistant = async (req, res) => {

  try {

    const { userId } = req.body;

    const records = await HealthRecord
      .find({ userId })
      .sort({ date: 1 });

    if (records.length === 0) {

      return res.json({
        message: "No health data available"
      });

    }

    const latest = records[records.length - 1];

    const glucose = latest.glucose;

    let riskLevel = "Low Risk";
    let advice = "";
    let consultDoctor = false;
    let nextCheck = "After 7 days";

    if (glucose >= 140) {

      riskLevel = "High Risk";
      advice =
        "High glucose level detected. Reduce sugar intake and monitor regularly.";
      consultDoctor = true;
      nextCheck = "After 2 days";

    } else if (glucose >= 100) {

      riskLevel = "Moderate Risk";
      advice =
        "Prediabetes range detected. Maintain a healthy diet and exercise.";
      consultDoctor = false;
      nextCheck = "After 5 days";

    } else {

      riskLevel = "Low Risk";
      advice =
        "Glucose level is normal. Maintain your current lifestyle.";
      consultDoctor = false;
      nextCheck = "After 7 days";

    }

    res.json({
      riskLevel,
      advice,
      consultDoctor,
      nextCheck
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};