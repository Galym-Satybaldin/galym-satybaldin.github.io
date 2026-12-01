// Line follower simulation.
// The control values and sensor rules come from Line_Follower_Sirius1/code.ino.
// The track, robot size and movement are simplified for the browser.

const KP = 45, KI = 0, KD = 35;
const BASE_SPEED = 120, MAX_SPEED = 180, MIN_SPEED = -60;
const LINE_LOST = 404;

const WIDTH = 640, HEIGHT = 400;
const LINE_HALF_WIDTH = 8;
const SENSOR_AHEAD = 24;
const SENSOR_OFFSETS = [-13.5, -4.5, 4.5, 13.5]; // left to right
const WHEEL_BASE = 34;
const SPEED_SCALE = 0.75; // motor value to pixels per second
const STEP = 1 / 240;

const corners = [
  [80, 210], [110, 95], [215, 65], [300, 130], [385, 165], [460, 75], [555, 95],
  [575, 215], [500, 325], [380, 290], [280, 270], [190, 345], [105, 315],
];

// Smooth the corner points into a closed Catmull-Rom curve.
function buildTrack(points, samples = 40) {
  const at = (i) => points[(i + points.length) % points.length];
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let s = 0; s < samples; s++) {
      const t = s / samples;
      out.push([0, 1].map((k) => 0.5 * (
        2 * b[k] + (c[k] - a[k]) * t +
        (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
        (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t
      )));
    }
  }
  return out;
}

const track = buildTrack(corners);
const robot = {
  x: track[0][0],
  y: track[0][1],
  angle: Math.atan2(track[1][1] - track[0][1], track[1][0] - track[0][0]),
  error: 0, lastError: 0, integral: 0,
  left: BASE_SPEED, right: BASE_SPEED,
  sensors: [false, true, true, false],
};

function distanceToLine(x, y) {
  let best = Infinity;
  for (const [px, py] of track) best = Math.min(best, (px - x) ** 2 + (py - y) ** 2);
  return Math.sqrt(best);
}

function sensorPosition(offset) {
  const cos = Math.cos(robot.angle), sin = Math.sin(robot.angle);
  return [
    robot.x + cos * SENSOR_AHEAD - sin * offset,
    robot.y + sin * SENSOR_AHEAD + cos * offset,
  ];
}

// Same order of checks as calculateError() in code.ino.
function calculateError([s1, s2, s3, s4], previous) {
  if (s2 && s3) return 0;
  if (s2) return -0.5;
  if (s3) return 0.5;
  if (s1 && s2) return -1;
  if (s3 && s4) return 1;
  if (s1) return -2;
  if (s4) return 2;
  if (!s1 && !s2 && !s3 && !s4) return LINE_LOST;
  return previous;
}

const clampSpeed = (speed) => Math.max(MIN_SPEED, Math.min(MAX_SPEED, speed));

function stepRobot() {
  robot.sensors = SENSOR_OFFSETS.map((offset) => distanceToLine(...sensorPosition(offset)) < LINE_HALF_WIDTH);
  robot.error = calculateError(robot.sensors, robot.error);

  let left, right;
  if (robot.error === LINE_LOST) {
    [left, right] = robot.lastError > 0 ? [BASE_SPEED, -40] : [-40, BASE_SPEED];
  } else {
    const change = robot.error - robot.lastError;
    const correction = KP * robot.error + KI * robot.integral + KD * change;
    robot.lastError = robot.error;
    left = BASE_SPEED + correction;
    right = BASE_SPEED - correction;
  }

  robot.left = clampSpeed(left);
  robot.right = clampSpeed(right);

  const forward = ((robot.left + robot.right) / 2) * SPEED_SCALE;
  const turn = ((robot.left - robot.right) / WHEEL_BASE) * SPEED_SCALE;
  robot.angle += turn * STEP;
  robot.x += Math.cos(robot.angle) * forward * STEP;
  robot.y += Math.sin(robot.angle) * forward * STEP;
}

const canvas = document.getElementById("track");
const ctx = canvas.getContext("2d");
const leds = [...document.querySelectorAll("#sensors i")];
const errorText = document.getElementById("error");
const leftText = document.getElementById("left");
const rightText = document.getElementById("right");
const toggle = document.getElementById("toggle");
const darkMode = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let colors = {};

function readColors() {
  const css = getComputedStyle(document.documentElement);
  for (const name of ["mat", "ink", "muted", "board", "led"]) {
    colors[name] = css.getPropertyValue(`--${name}`).trim();
  }
}

function resizeCanvas() {
  const scale = (canvas.clientWidth / WIDTH) * (window.devicePixelRatio || 1);
  canvas.width = Math.round(WIDTH * scale);
  canvas.height = Math.round(HEIGHT * scale);
  draw();
}

function draw() {
  const scale = canvas.width / WIDTH;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  ctx.beginPath();
  track.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.lineWidth = LINE_HALF_WIDTH * 2;
  ctx.lineJoin = "round";
  ctx.strokeStyle = colors.ink;
  ctx.stroke();

  ctx.save();
  ctx.translate(robot.x, robot.y);
  ctx.rotate(robot.angle);
  ctx.fillStyle = colors.muted;
  ctx.fillRect(-10, -WHEEL_BASE / 2 - 4, 20, 8);
  ctx.fillRect(-10, WHEEL_BASE / 2 - 4, 20, 8);
  ctx.fillStyle = colors.board;
  ctx.fillRect(-17, -14, 34, 28);
  ctx.fillRect(16, -3, SENSOR_AHEAD - 16, 6);
  ctx.fillRect(SENSOR_AHEAD - 4, -18, 8, 36);
  SENSOR_OFFSETS.forEach((offset, i) => {
    ctx.beginPath();
    ctx.arc(SENSOR_AHEAD, offset, 3, 0, Math.PI * 2);
    ctx.fillStyle = robot.sensors[i] ? colors.led : colors.mat;
    ctx.fill();
  });
  ctx.restore();

  leds.forEach((led, i) => led.classList.toggle("on", robot.sensors[i]));
  errorText.textContent = robot.error === LINE_LOST ? "Lost" : String(robot.error);
  leftText.textContent = Math.round(robot.left);
  rightText.textContent = Math.round(robot.right);
}

let running = false;
let lastTime = 0;
let unused = 0;

function frame(time) {
  if (!running) return;
  // Cap the gap so the robot doesn't jump after the tab has been in the background.
  unused += Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;
  while (unused >= STEP) {
    stepRobot();
    unused -= STEP;
  }
  draw();
  requestAnimationFrame(frame);
}

function setRunning(next) {
  if (next === running) return;
  running = next;
  toggle.textContent = running ? "Pause" : "Play";
  if (running) {
    lastTime = performance.now();
    unused = 0;
    requestAnimationFrame(frame);
  }
}

function nudgeRobot() {
  const side = Math.random() < 0.5 ? -1 : 1;
  robot.x -= Math.sin(robot.angle) * 14 * side;
  robot.y += Math.cos(robot.angle) * 14 * side;
}

toggle.addEventListener("click", () => setRunning(!running));
document.getElementById("nudge").addEventListener("click", () => {
  nudgeRobot();
  setRunning(true);
});
darkMode.addEventListener("change", () => { readColors(); draw(); });
reducedMotion.addEventListener("change", (event) => { if (event.matches) setRunning(false); });
window.addEventListener("resize", resizeCanvas);

readColors();
resizeCanvas();
toggle.textContent = "Play";
if (!reducedMotion.matches) setRunning(true);
