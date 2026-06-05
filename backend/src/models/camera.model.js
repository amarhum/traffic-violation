const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Camera = sequelize.define(
  "Camera",
  {
    key: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    stream_url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "cameras",
    timestamps: true,
  }
);

module.exports = Camera;