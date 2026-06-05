const axios = require("axios");
const { Camera } = require("../models");

let currentCamera = null;

exports.createCamera = async (req, res) => {
  try {
    const { key, name, stream_url, location } = req.body;

    if (!key || !name || !stream_url) {
      return res.status(400).json({
        success: false,
        message: "key, name, dan stream_url wajib diisi",
      });
    }

    const camera = await Camera.create({
      key,
      name,
      stream_url,
      location: location || null,
    });

    return res.status(201).json({
      success: true,
      message: "Camera saved",
      data: camera,
    });
  } catch (error) {
    console.error("Create camera error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create camera",
      error: error.message,
    });
  }
};

exports.getCameras = async (req, res) => {
  try {
    const cameras = await Camera.findAll({
      where: {
        is_active: true,
      },
      order: [["name", "ASC"]],
    });

    return res.json({
      success: true,
      data: cameras,
    });
  } catch (error) {
    console.error("Get cameras error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get cameras",
      error: error.message,
    });
  }
};

exports.getCameraById = async (req, res) => {
  try {
    const camera = await Camera.findByPk(req.params.id);

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: "Camera not found",
      });
    }

    return res.json({
      success: true,
      data: camera,
    });
  } catch (error) {
    console.error("Get camera detail error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get camera detail",
      error: error.message,
    });
  }
};

exports.updateCamera = async (req, res) => {
  try {
    const camera = await Camera.findByPk(req.params.id);

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: "Camera not found",
      });
    }

    await camera.update(req.body);

    return res.json({
      success: true,
      message: "Camera updated",
      data: camera,
    });
  } catch (error) {
    console.error("Update camera error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update camera",
      error: error.message,
    });
  }
};

exports.deleteCamera = async (req, res) => {
  try {
    const camera = await Camera.findByPk(req.params.id);

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: "Camera not found",
      });
    }

    await camera.update({
      is_active: false,
    });

    return res.json({
      success: true,
      message: "Camera disabled",
    });
  } catch (error) {
    console.error("Delete camera error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete camera",
      error: error.message,
    });
  }
};

exports.startCamera = async (req, res) => {
  try {
    const { camera_id, camera_key } = req.body;

    let camera = null;

    if (camera_id) {
      camera = await Camera.findByPk(camera_id);
    }

    if (!camera && camera_key) {
      camera = await Camera.findOne({
        where: {
          key: camera_key,
          is_active: true,
        },
      });
    }

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: "Camera not found",
      });
    }

    currentCamera = camera;

    await axios.post(`${process.env.AI_SERVICE_URL}/api/camera/start`, {
      camera_key: camera.key,
      camera_name: camera.name,
      stream_url: camera.stream_url,
    });

    return res.json({
      success: true,
      message: "Camera started",
      data: camera,
      stream_url: `${process.env.AI_SERVICE_PUBLIC_URL || process.env.AI_SERVICE_URL}/api/stream?t=${Date.now()}`,
    });
  } catch (error) {
    console.error("Start camera error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to start camera",
      error: error.message,
    });
  }
};

exports.stopCamera = async (req, res) => {
  try {
    currentCamera = null;

    await axios.post(`${process.env.AI_SERVICE_URL}/api/camera/stop`).catch(() => {});

    return res.json({
      success: true,
      status: "stopped",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to stop camera",
      error: error.message,
    });
  }
};

exports.currentCamera = (req, res) => {
  return res.json({
    success: true,
    data: currentCamera,
  });
};