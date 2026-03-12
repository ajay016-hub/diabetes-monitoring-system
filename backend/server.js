const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const healthRoutes = require("./routes/healthRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");


const app = express();

// connect database
connectDB();

app.use(cors());
app.use(express.json());

// connect to health routers
app.use("/api/health", healthRoutes);

// connect auth routes
app.use("/api/auth", authRoutes);

// connect doctor routes
app.use("/api/doctors", doctorRoutes);

// connect appoinment routers
app.use("/api/appointments", appointmentRoutes);

app.get("/", (req, res) => {
  res.send("Diabetes Monitoring System API Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});