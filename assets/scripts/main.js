let startTime;
let updatedTime;
let difference = 0;
let tInterval;
let running = false;
let lapCount = 0;

const display = document.getElementById("display");
const lapsList = document.getElementById("lapsList");

document.getElementById("startBtn").addEventListener("click", startTimer);
document.getElementById("stopBtn").addEventListener("click", stopTimer);
document.getElementById("resetBtn").addEventListener("click", resetTimer);
document.getElementById("lapBtn").addEventListener("click", recordLap);

function startTimer() {
  if (!running) {
    startTime = new Date().getTime() - difference;
    tInterval = setInterval(updateTime, 10); // update every 10 ms
    running = true;
  }
}

function stopTimer() {
  clearInterval(tInterval);
  running = false;
}

function resetTimer() {
  clearInterval(tInterval);
  running = false;
  difference = 0;
  lapCount = 0;
  display.textContent = "00:00:00.000";
  lapsList.innerHTML = "";
}

function updateTime() {
  updatedTime = new Date().getTime() - startTime;
  difference = updatedTime;

  let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((difference / (1000 * 60)) % 60);
  let seconds = Math.floor((difference / 1000) % 60);
  let milliseconds = difference % 1000;

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  milliseconds = milliseconds.toString().padStart(3, "0");

  display.textContent = `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function recordLap() {
  if (running) {
    lapCount++;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount}: ${display.textContent}`;
    lapsList.appendChild(li);
  }
}
