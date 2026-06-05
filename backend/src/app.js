require("dotenv").config();

const express = require("express");
const cors = require("cors");

const cameraRoutes = require("./routes/camera.routes");
const violationRoutes = require("./routes/violation.routes");
const authRoutes = require("./routes/auth.routes");
const { syncDatabase } = require("./models");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/camera", cameraRoutes);
app.use("/api/violation", violationRoutes);

syncDatabase();

module.exports = app;