// Coach Contact button interaction
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent = "Email: coach.akkun@kampusfit.edu.my | Office Hours: Mon & Wed, 4:00 PM – 6:00 PM";
});

// Form completion progress bar (25% per filled field out of 4 fields)
const trackedFields = document.querySelectorAll(".tracked-field");
const progressBar = document.getElementById("form-progress-bar");
const progressText = document.getElementById("progress-text");
const readyMessage = document.getElementById("ready-message");
const membershipForm = document.getElementById("membership-form");
const formFeedback = document.getElementById("form-feedback");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const step = 100 / trackedFields.length; // 25% per field
  const percentage = Math.round(filledCount * step);

  progressBar.style.width = percentage + "%";
  progressText.textContent = percentage + "%";

  if (percentage === 100) {
    readyMessage.textContent = "Ready to submit!";
  } else {
    readyMessage.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  formFeedback.textContent = "Thank you for registering with KampusFit Club!";
});