const express = require("express");

const {
  createCamera,
  getCameras,
  getCameraById,
  updateCamera,
  deleteCamera,
  startCamera,
  stopCamera,
  currentCamera,
} = require("../controllers/camera.controller");

const router = express.Router();

router.get("/", getCameras);
router.post("/", createCamera);

router.post("/start", startCamera);
router.post("/stop", stopCamera);
router.get("/current", currentCamera);

router.get("/:id", getCameraById);
router.put("/:id", updateCamera);
router.delete("/:id", deleteCamera);

module.exports = router;