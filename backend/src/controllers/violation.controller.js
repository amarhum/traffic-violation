const { Violation } = require("../models");
const { Op } = require("sequelize");

const normalizeTimestamp = (timestamp) => {
  if (!timestamp) return new Date();

  const normalized = timestamp.replace(/\.(\d{3})\d+/, ".$1");
  return new Date(normalized);
};

exports.createViolation = async (req, res) => {
  try {
    const {
      camera,
      timestamp,
      image_url,
      has_nohelmet,
      types,
      detections,
    } = req.body;

    if (!camera) {
      return res.status(400).json({
        success: false,
        message: "camera wajib diisi",
      });
    }

    if (!Array.isArray(detections) || detections.length === 0) {
      return res.status(400).json({
        success: false,
        message: "detections wajib berupa array",
      });
    }

    const saved = await Violation.create({
      camera,
      timestamp: normalizeTimestamp(timestamp),
      image_url: image_url || null,
      has_nohelmet: Boolean(has_nohelmet),
      types: Array.isArray(types)
        ? types
        : [...new Set(detections.map((item) => item.type))],
      detections,
    });

    return res.status(201).json({
      success: true,
      message: "Violation saved",
      data: saved,
    });
  } catch (error) {
    console.error("Save violation error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save violation",
      error: error.message,
    });
  }
};

exports.getViolations = async (req, res) => {
  try {
    const { camera, limit = 20 } = req.query;

    const where = {};

    if (camera) {
      where.camera = camera;
    }

    const result = await Violation.findAndCountAll({
      where,
      limit: Number(limit),
      order: [["timestamp", "DESC"]],
    });

    return res.json({
      success: true,
      total: result.count,
      data: result.rows,
    });
  } catch (error) {
    console.error("Get violations error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get violations",
      error: error.message,
    });
  }
};

exports.getViolationById = async (req, res) => {
  try {
    const data = await Violation.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Violation not found",
      });
    }

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get violation detail error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get violation detail",
      error: error.message,
    });
  }
};


const parseDetections = (detections) => {
  if (!detections) return [];

  if (Array.isArray(detections)) return detections;

  try {
    return JSON.parse(detections);
  } catch {
    return [];
  }
};

const normalizeType = (type) => {
  return String(type || "").toLowerCase().trim();
};

exports.getViolationDashboard = async (req, res) => {
  try {
    const now = new Date();
    const start24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const allViolations = await Violation.findAll({
      attributes: ["id", "timestamp", "detections"],
      order: [["timestamp", "DESC"]],
    });

    const last24Violations = allViolations.filter((item) => {
      return new Date(item.timestamp) >= start24Hours;
    });

    const totals = {
      helmet: 0,
      noHelmet: 0,
    };

    allViolations.forEach((item) => {
      const detections = parseDetections(item.detections);

      detections.forEach((det) => {
        const type = normalizeType(det.type);

        if (type === "helmet") {
          totals.helmet += 1;
        }

        if (type === "nohelmet" || type === "no_helmet") {
          totals.noHelmet += 1;
        }
      });
    });

    const hourlyMap = {};

    for (let i = 23; i >= 0; i--) {
      const hourDate = new Date(now.getTime() - i * 60 * 60 * 1000);
      hourDate.setMinutes(0, 0, 0);

      const key = hourDate.toISOString();

      hourlyMap[key] = {
        hour: key,
        label: hourDate.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        helmet: 0,
        noHelmet: 0,
      };
    }

    last24Violations.forEach((item) => {
      const timestamp = new Date(item.timestamp);
      timestamp.setMinutes(0, 0, 0);

      const key = timestamp.toISOString();

      if (!hourlyMap[key]) return;

      const detections = parseDetections(item.detections);

      detections.forEach((det) => {
        const type = normalizeType(det.type);

        if (type === "helmet") {
          hourlyMap[key].helmet += 1;
        }

        if (type === "nohelmet" || type === "no_helmet") {
          hourlyMap[key].noHelmet += 1;
        }
      });
    });

    return res.json({
      success: true,
      totals,
      hourly: Object.values(hourlyMap),
    });
  } catch (error) {
    console.error("Get dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get dashboard data",
      error: error.message,
    });
  }
};