const express = require("express");
const router = express.Router();

const {
  addHealthData,
  getHealthHistory,
  getTrendAnalysis,
  predictDiabetes,
  healthAssistant
} = require("../controllers/healthController");

router.post("/add", addHealthData);

router.get("/history/:userId", getHealthHistory);

router.get("/trend/:userId", getTrendAnalysis);

router.post("/predict", predictDiabetes);

router.post("/assistant", healthAssistant);

module.exports = router;