let activeCamera = "webcam";

function setCamera(camera) {
  activeCamera = camera;
}

function getCamera() {
  return activeCamera;
}

module.exports = {
  setCamera,
  getCamera,
};