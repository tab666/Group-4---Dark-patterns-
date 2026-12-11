// 1. Reading Progress Bar
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  document.getElementById("progress-bar").style.width = progress + "%";
});

// 2. Bilingual Toggle (English <-> Hindi for Bonus Criterion)
let currentLang = "en";
document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "hi" : "en";
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
});

// 3. Explore Section Tabs
function openTab(evt, tabId) {
  document
    .querySelectorAll(".tab-content")
    .forEach((tc) => tc.classList.remove("active"));
  document
    .querySelectorAll(".tab-btn")
    .forEach((tb) => tb.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
  evt.currentTarget.classList.add("active");
}

// 4. Fake Countdown Timer in Mock Store
let secondsLeft = 299;
setInterval(() => {
  if (secondsLeft <= 0) secondsLeft = 299; // Loops indefinitely like real dark patterns!
  secondsLeft--;
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const timerEl = document.getElementById("fake-timer");
  if (timerEl) timerEl.textContent = `${mins}:${secs}`;
}, 1000);

// 5. Interactive PAUSE Extension Simulator (with 5-second cooldown per step)
const modal = document.getElementById("pause-modal");
const buyBtn = document.getElementById("buy-now-btn");
const closeModal = document.getElementById("close-modal");
const nextStepBtn = document.getElementById("next-pause-step");
const abandonBtn = document.getElementById("abandon-cart-btn");
const proceedBtn = document.getElementById("proceed-anyway-btn");
const steps = document.querySelectorAll(".p-step");
const feedback = document.getElementById("sim-feedback");

let stepIndex = 0;
let stepCountdown = null;

function startStepTimer() {
  clearInterval(stepCountdown);
  let waitSeconds = 5;

  if (stepIndex < steps.length - 1) {
    // Lock the "Next Step" button for 5 seconds
    nextStepBtn.disabled = true;
    nextStepBtn.textContent = `Wait ${waitSeconds}s... (${stepIndex + 1}/5)`;

    stepCountdown = setInterval(() => {
      waitSeconds--;
      if (waitSeconds > 0) {
        nextStepBtn.textContent = `Wait ${waitSeconds}s... (${
          stepIndex + 1
        }/5)`;
      } else {
        clearInterval(stepCountdown);
        nextStepBtn.disabled = false;
        nextStepBtn.textContent = `Next Step (${stepIndex + 1}/5) →`;
      }
    }, 1000);
  } else {
    // On the final step (5/5), also lock the final choice buttons for 5 seconds
    abandonBtn.disabled = true;
    proceedBtn.disabled = true;
    abandonBtn.textContent = `Save ₹2,499 & Close Cart (${waitSeconds}s)`;

    stepCountdown = setInterval(() => {
      waitSeconds--;
      if (waitSeconds > 0) {
        abandonBtn.textContent = `Save ₹2,499 & Close Cart (${waitSeconds}s)`;
      } else {
        clearInterval(stepCountdown);
        abandonBtn.disabled = false;
        proceedBtn.disabled = false;
        abandonBtn.textContent = "Save ₹2,499 & Close Cart";
      }
    }, 1000);
  }
}

buyBtn.addEventListener("click", () => {
  stepIndex = 0;
  updateModalStep();
  feedback.textContent = "";
  modal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
  clearInterval(stepCountdown);
  modal.classList.add("hidden");
});

nextStepBtn.addEventListener("click", () => {
  if (stepIndex < steps.length - 1) {
    stepIndex++;
    updateModalStep();
  }
});

function updateModalStep() {
  steps.forEach((s, idx) => s.classList.toggle("active", idx === stepIndex));
  if (stepIndex < steps.length - 1) {
    nextStepBtn.classList.remove("hidden");
    abandonBtn.classList.add("hidden");
    proceedBtn.classList.add("hidden");
  } else {
    nextStepBtn.classList.add("hidden");
    abandonBtn.classList.remove("hidden");
    proceedBtn.classList.remove("hidden");
  }
  startStepTimer();
}

abandonBtn.addEventListener("click", () => {
  feedback.style.color = "#16a34a";
  feedback.textContent =
    "Impulse interrupted ! ₹2,499 added to your monthly savings digest ! ";
});

proceedBtn.addEventListener("click", () => {
  feedback.style.color = "#4b5563";
  feedback.textContent =
    "Deliberate purchase completed after System 2 cool-down. Enjoy the rest of your shopping !";
});
