const Log = require("../services/loggingService");
const userModel = require("../models/userModel");

async function getUser(req, res) {

  try {

    const userId = req.params.id;

    await Log(
      "backend",
      "info",
      "controller",
      `Fetching user with ID ${userId}`
    );

    const user = userModel.getUserById(userId);

    if (!user) {

      await Log(
        "backend",
        "warn",
        "controller",
        `User not found for ID ${userId}`
      );

      return res.status(404).json({
        message: "User not found",
      });
    }

    await Log(
      "backend",
      "info",
      "controller",
      `User fetched successfully for ID ${userId}`
    );

    res.status(200).json(user);

  } catch (error) {

    await Log(
      "backend",
      "error",
      "controller",
      `Error fetching user: ${error.message}`
    );

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

module.exports = {
  getUser,
};