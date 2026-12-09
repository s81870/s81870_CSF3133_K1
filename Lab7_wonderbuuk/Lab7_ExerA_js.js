// slideshow logic
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  if (slides.length === 0) return;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer registration progress bar logic
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset-btn");
const progressBar = document.getElementById("bar");
const statusMessage = document.getElementById("status-message");

function updateProgressDisplay() {
  progressBar.style.width = progress + "%";
  progressBar.textContent = progress + "%";

  if (progress >= 100) {
    progress = 100;
    progressBar.style.width = "100%";
    progressBar.textContent = "100%";
    statusMessage.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    statusMessage.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    updateProgressDisplay();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressDisplay();
});

// Independent collapsible FAQ panels
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = this.nextElementSibling;
    if (!panel || !panel.classList.contains("content")) return;

    const isOpen = panel.style.display === "block";
    panel.style.display = isOpen ? "none" : "block";
  });
});