let time = 0;
let timerId = null;
let active = false;
let lapCount = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsBox = document.getElementById("laps");

function format(t) {
    let s = Math.floor(t / 1000);
    let h = Math.floor(s / 3600);
    let m = Math.floor((s % 3600) / 60);
    let sec = s % 60;

    return (
        String(h).padStart(2, "0") + ":" +
        String(m).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0")
    );
}

function show() {
    display.textContent = format(time);
}

function start() {
    if (active) return;

    active = true;
    startBtn.textContent = "Resume";
    pauseBtn.disabled = false;
    lapBtn.disabled = false;

    let last = Date.now();

    timerId = setInterval(function () {
        let now = Date.now();
        time += now - last;
        last = now;
        show();
    }, 10);
}

function pause() {
    if (!active) return;

    active = false;
    clearInterval(timerId);
    pauseBtn.disabled = true;
}

function reset() {
    pause();
    time = 0;
    lapCount = 0;
    startBtn.textContent = "Start";
    lapBtn.disabled = true;
    show();
    lapsBox.innerHTML = "<strong>Laps</strong>";
}

function lap() {
    if (!active) return;

    lapCount++;
    let div = document.createElement("div");
    div.className = "lap-item";
    div.textContent = "Lap " + lapCount + " - " + format(time);
    lapsBox.appendChild(div);
}

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);
