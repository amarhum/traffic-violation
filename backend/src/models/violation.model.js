const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Violation = sequelize.define(
  "Violation",
  {
    camera: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    image_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    has_nohelmet: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    types: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    detections: {
      type: DataTypes.JSON,
      allowNull: false,
    },
  },
  {
    tableName: "violations",
    timestamps: true,
  }
);

module.exports = Violation;