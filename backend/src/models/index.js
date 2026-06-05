const sequelize = require("../config/database");
const Violation = require("./violation.model");
const Camera = require("./camera.model");
const User = require("./user.model");

const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    await sequelize.sync({ alter: true });
    console.log("Database tables synced");
  } catch (error) {
    console.error("Database error:", error.message);
  }
};

module.exports = {
  sequelize,
  syncDatabase,
  Violation,
  Camera,
  User,
};