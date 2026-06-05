const axios = require("axios");
const FormData = require("form-data");

const AI_URL =
  process.env.AI_SERVICE_URL;

async function predict(imageBuffer) {
  try {
    const formData = new FormData();

    formData.append(
      "file",
      imageBuffer,
      "frame.jpg"
    );

    const response = await axios.post(
      `${AI_URL}/api/predict`,
      formData,
      {
        headers: formData.getHeaders(),
        maxBodyLength: Infinity,
      }
    );

    return response.data;

  } catch (err) {

    console.error(
      "AI Service Error:",
      err.message
    );

    return {
      detections: []
    };
  }
}

module.exports = {
  predict,
};