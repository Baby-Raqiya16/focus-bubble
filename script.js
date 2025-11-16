const distractionInput = document.getElementById("distraction-input");
const trapBtn = document.getElementById("trap-btn");
const bubble = document.getElementById("bubble");
const startTimer = document.getElementById("start-timer");
const timerDisplay = document.getElementById("timer-display");
const affirmation = document.getElementById("affirmation");

const affirmations = [
  "Wax kasta oo adag wuu dhammaanayaa — focus now.",
  "You are capable of deep, beautiful work.",
  "Let your mind be still like the desert wind.",
  "Focus is your superpower. Use it.",
  "Xasuusnow: waqtigaaga waa dahab.",
  "One breath at a time. You’ve got this.",
  "Distraction is a visitor. You don’t have to host it."
];

trapBtn.addEventListener("click", () => {
  const text = distractionInput.value.trim();
  if (!text) {
    bubble.innerHTML = "Type a distraction to trap it.";
    return;
  }

  bubble.innerHTML = `🫧 Trapped: "${text}" — it can’t bother you now.`;
  distractionInput.value = "";
});

let timer;
let timeLeft = 25 * 60;

startTimer.addEventListener("click", () => {
  clearInterval(timer);
  timeLeft = 25 * 60;
  updateTimerDisplay();
  affirmation.innerHTML = affirmations[Math.floor(Math.random() * affirmations.length)];

  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      affirmation.innerHTML = "🎉 Focus session complete! You did it.";
    }
  }, 1000);
});

function updateTimerDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}