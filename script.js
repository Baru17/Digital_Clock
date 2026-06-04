// ===== DOM Elements =====
const clockTab = document.querySelector('[data-tab="clock"]');
const countdownTab = document.querySelector('[data-tab="countdown"]');
const clockSection = document.getElementById('clock');
const countdownSection = document.getElementById('countdown');

const dateDisplay = document.getElementById('dateDisplay');
const timeDisplay = document.getElementById('timeDisplay');
const greeting = document.getElementById('greeting');

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const targetDateTime = document.getElementById('targetDateTime');
const dateTimePicker = document.getElementById('dateTimePicker');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

// ===== Clock State =====
let countdownInterval = null;
let countdownTarget = null;
let countdownRunning = false;

// ===== Tab Switching =====
function switchTab(tabName) {
    if (tabName === 'clock') {
        clockTab.classList.add('active');
        clockSection.classList.add('active');
        countdownTab.classList.remove('active');
        countdownSection.classList.remove('active');
        pauseCountdown();
    } else if (tabName === 'countdown') {
        countdownTab.classList.add('active');
        countdownSection.classList.add('active');
        clockTab.classList.remove('active');
        clockSection.classList.remove('active');
    }
}

clockTab.addEventListener('click', () => switchTab('clock'));
countdownTab.addEventListener('click', () => switchTab('countdown'));

// ===== Live Clock =====
function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Time display (12-hour format)
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
    const displaySeconds = seconds < 10 ? '0' + seconds : seconds;
    timeDisplay.textContent = `${displayHours}:${displayMinutes}:${displaySeconds} ${ampm}`;
    timeDisplay.parentElement.setAttribute('data-time', timeDisplay.textContent);

    // Date display
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString(undefined, options);

    // Greeting based on time
    let greetingText = 'Good day!';
    if (hours < 12) greetingText = 'Good morning ☀️';
    else if (hours < 17) greetingText = 'Good afternoon 🌤️';
    else greetingText = 'Good evening 🌙';
    greeting.textContent = greetingText;
}

// ===== Countdown Timer =====
function updateCountdown() {
    if (!countdownTarget) return;

    const now = new Date();
    const diff = countdownTarget - now;

    if (diff <= 0) {
        pauseCountdown();
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        targetDateTime.textContent = 'Time\'s up! 🎉';
        countdownSection.classList.add('countdown-finished');
        return;
    }

    countdownSection.classList.remove('countdown-finished');

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = days < 10 ? '0' + days : days;
    hoursEl.textContent = hours < 10 ? '0' + hours : hours;
    minutesEl.textContent = minutes < 10 ? '0' + minutes : minutes;
    secondsEl.textContent = seconds < 10 ? '0' + seconds : seconds;
}

function startCountdown() {
    const target = new Date(dateTimePicker.value);
    if (isNaN(target.getTime())) {
        targetDateTime.textContent = 'Please select a valid date & time';
        return;
    }

    if (target <= new Date()) {
        targetDateTime.textContent = 'Please select a future date & time';
        return;
    }

    countdownTarget = target;
    countdownRunning = true;

    const formatted = target.toLocaleString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    targetDateTime.textContent = formatted;

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    resetBtn.disabled = false;

    countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();
}

function pauseCountdown() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
    countdownRunning = false;

    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

function resetCountdown() {
    pauseCountdown();
    countdownTarget = null;
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    targetDateTime.textContent = 'Select a date & time';
    dateTimePicker.value = '';
    countdownSection.classList.remove('countdown-finished');
    startBtn.disabled = false;
    resetBtn.disabled = true;
}

startBtn.addEventListener('click', startCountdown);
pauseBtn.addEventListener('click', pauseCountdown);
resetBtn.addEventListener('click', resetCountdown);

// ===== Initialize =====
switchTab('clock');
setInterval(updateClock, 1000);
updateClock();