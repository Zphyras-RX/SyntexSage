const PASSPHRASE = "change-me-now";
const SESSION_KEY = "private_bio_unlocked";

const lockScreen = document.getElementById("lock-screen");
const bio = document.getElementById("bio");
const form = document.getElementById("unlock-form");
const errorEl = document.getElementById("error");
const lockBtn = document.getElementById("lock-btn");

function showBio() {
  lockScreen.classList.add("hidden");
  bio.classList.remove("hidden");
  bio.setAttribute("aria-hidden", "false");
}

function showLock() {
  bio.classList.add("hidden");
  bio.setAttribute("aria-hidden", "true");
  lockScreen.classList.remove("hidden");
}

if (sessionStorage.getItem(SESSION_KEY) === "true") {
  showBio();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("password");

  if (input.value === PASSPHRASE) {
    sessionStorage.setItem(SESSION_KEY, "true");
    errorEl.textContent = "";
    form.reset();
    showBio();
    return;
  }

  errorEl.textContent = "Wrong passphrase. Try again.";
});

lockBtn.addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  showLock();
});
