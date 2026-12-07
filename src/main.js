
const controllerPanel = document.getElementById("controllerPanel");
const gamePanel = document.getElementById("gamePanel");
const controllerMessage = document.getElementById("controllerMessage");

document.getElementById("controllerBtn").addEventListener("click", () => {
  controllerPanel.classList.remove("hidden");
});

document.getElementById("closePanel").addEventListener("click", () => {
  controllerPanel.classList.add("hidden");
});

document.getElementById("playBtn").addEventListener("click", () => {
  gamePanel.classList.remove("hidden");
});

document.getElementById("closeGame").addEventListener("click", () => {
  gamePanel.classList.add("hidden");
});

document.getElementById("garageBtn").addEventListener("click", () => {
  alert("3D Garage will be added in Phase 2.");
});

document.getElementById("settingsBtn").addEventListener("click", () => {
  alert("Game settings will be added in a future phase.");
});

// Controller selection
document.querySelectorAll(".control-option").forEach((button) => {
  button.addEventListener("click", () => {
    const control = button.dataset.control;

    if (control === "phone") {
      controllerMessage.textContent =
        "Phone Controller selected. QR pairing will be added in Phase 2.";
    }

    if (control === "playstation") {
      controllerMessage.textContent =
        "Connect your compatible PlayStation controller using USB or Bluetooth, then press a button.";
      detectGamepad();
    }

    if (control === "keyboard") {
      controllerMessage.textContent =
        "Keyboard selected. Use W or Arrow Up to accelerate, S or Arrow Down to brake, and A/D or arrow keys to steer.";
    }
  });
});

// Basic PlayStation / gamepad detection
function detectGamepad() {
  const connected = navigator.getGamepads
    ? Array.from(navigator.getGamepads()).some((pad) => pad !== null)
    : false;

  if (connected) {
    controllerMessage.textContent =
      "Gamepad detected! Controller is connected.";
  } else {
    controllerMessage.textContent =
      "No controller detected yet. Connect it, press a button, and try again.";
  }
}

window.addEventListener("gamepadconnected", (event) => {
  controllerMessage.textContent =
    "Controller connected: " + event.gamepad.id;
});

window.addEventListener("gamepaddisconnected", () => {
  controllerMessage.textContent =
    "Controller disconnected.";
});

// Keyboard input test
window.addEventListener("keydown", (event) => {
  const allowedKeys = [
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    "w", "a", "s", "d", "W", "A", "S", "D"
  ];

  if (allowedKeys.includes(event.key)) {
    event.preventDefault();
  }
});
