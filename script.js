// =========================
// SELECTORS
// =========================

const display =
  document.getElementById("display");

const millisecondsText =
  document.getElementById("milliseconds");

const startBtn =
  document.getElementById("startBtn");

const pauseBtn =
  document.getElementById("pauseBtn");

const resetBtn =
  document.getElementById("resetBtn");

const lapBtn =
  document.getElementById("lapBtn");

const lapsList =
  document.getElementById("lapsList");

const clearLapsBtn =
  document.getElementById("clearLaps");

const lapCounter =
  document.getElementById("lapCounter");

const statusText =
  document.getElementById("statusText");

const emptyState =
  document.getElementById("emptyState");

const themeToggle =
  document.getElementById("themeToggle");

// =========================
// STOPWATCH STATE
// =========================

let startTime = 0;

let elapsedTime = 0;

let timerInterval;

let running = false;

let laps = [];

// =========================
// FORMAT TIME
// =========================

function formatTime(time) {

  const hours =
    Math.floor(time / 3600000);

  const minutes =
    Math.floor((time % 3600000) / 60000);

  const seconds =
    Math.floor((time % 60000) / 1000);

  const milliseconds =
    time % 1000;

  display.textContent =
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  millisecondsText.textContent =
    String(milliseconds).padStart(3, "0");
}

// =========================
// START STOPWATCH
// =========================

function startStopwatch() {

  if (running) return;

  running = true;

  statusText.textContent = "Running";

  startTime =
    Date.now() - elapsedTime;

  timerInterval = setInterval(() => {

    elapsedTime =
      Date.now() - startTime;

    formatTime(elapsedTime);

  }, 10);
}

// =========================
// PAUSE STOPWATCH
// =========================

function pauseStopwatch() {

  if (!running) return;

  running = false;

  statusText.textContent = "Paused";

  clearInterval(timerInterval);
}

// =========================
// RESET STOPWATCH
// =========================

function resetStopwatch() {

  running = false;

  clearInterval(timerInterval);

  elapsedTime = 0;

  formatTime(elapsedTime);

  statusText.textContent = "Stopped";
}

// =========================
// ADD LAP
// =========================

function addLap() {

  if (!running) return;

  const lapTime =
    `${display.textContent}.${millisecondsText.textContent}`;

  laps.unshift(lapTime);

  renderLaps();
}

// =========================
// RENDER LAPS
// =========================

function renderLaps() {

  lapsList.innerHTML = "";

  emptyState.style.display =
    laps.length === 0
      ? "block"
      : "none";

  laps.forEach((lap, index) => {

    const li =
      document.createElement("li");

    li.classList.add("lap-item");

    li.innerHTML = `
      <span>
        Lap ${laps.length - index}
      </span>

      <strong>${lap}</strong>
    `;

    lapsList.appendChild(li);
  });

  lapCounter.textContent =
    laps.length;
}

// =========================
// CLEAR LAPS
// =========================

function clearLaps() {

  laps = [];

  renderLaps();
}

// =========================
// DARK MODE
// =========================

themeToggle.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "light-mode"
    );

    const isLight =
      document.body.classList.contains(
        "light-mode"
      );

    themeToggle.textContent =
      isLight ? "☀️" : "🌙";
  }
);

// =========================
// BUTTON EVENTS
// =========================

startBtn.addEventListener(
  "click",
  startStopwatch
);

pauseBtn.addEventListener(
  "click",
  pauseStopwatch
);

resetBtn.addEventListener(
  "click",
  resetStopwatch
);

lapBtn.addEventListener(
  "click",
  addLap
);

clearLapsBtn.addEventListener(
  "click",
  clearLaps
);

// =========================
// KEYBOARD SUPPORT
// =========================

document.addEventListener(
  "keydown",
  (e) => {

    if (e.code === "Space") {

      e.preventDefault();

      running
        ? pauseStopwatch()
        : startStopwatch();
    }

    if (e.key.toLowerCase() === "r") {
      resetStopwatch();
    }

    if (e.key.toLowerCase() === "l") {
      addLap();
    }
  }
);

// =========================
// INITIALIZE
// =========================

formatTime(0);

renderLaps();