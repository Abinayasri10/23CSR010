const axios = require("axios");

const LOG_API = "http://20.244.56.213/evaluation-service/logs";

async function Log(stack, level, packageName, message) {

  const payload = {
    stack,
    level,
    package: packageName,
    message,
  };

  try {

    const response = await axios.post(LOG_API, payload);

    console.log("Log created:", response.data);

  } catch (error) {

    console.error(
      "Logging failed:",
      error.response?.data || error.message
    );
  }
}

module.exports = Log;