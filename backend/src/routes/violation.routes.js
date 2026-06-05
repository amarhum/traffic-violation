const express = require("express");
const {
  createViolation,
  getViolations,
  getViolationById,
  getViolationDashboard,
} = require("../controllers/violation.controller");

const router = express.Router();

router.post("/", createViolation);
router.get("/", getViolations);
router.get("/dashboard", getViolationDashboard);
router.get("/:id", getViolationById);

module.exports = router;