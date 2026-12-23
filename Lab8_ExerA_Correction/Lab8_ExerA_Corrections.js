document.addEventListener("DOMContentLoaded", () => {
  // 1. Update footer year automatically
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Close mobile menu after tapping a nav link
  const navMenuEl = document.getElementById("navMenu");
  document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenuEl && navMenuEl.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navMenuEl).hide();
      }
    });
  });

  // 3. Highlight active navbar link based on scroll position
  const sections = ["home", "about", "rooms", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll("#navMenu .nav-link"));

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "home";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", updateActiveLink, { passive: true });

  // 4. Room selection -> pre-fill form, show toast, scroll to form
  const toastEl = document.getElementById("roomToast");
  const toastBody = document.getElementById("roomToastBody");
  const roomSelect = document.getElementById("roomType");
  const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2500 }) : null;

  document.querySelectorAll(".select-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = btn.dataset.room;
      if (roomSelect && room) {
        roomSelect.value = room;
      }
      if (toast && toastBody && room) {
        toastBody.textContent = `${room} selected for booking enquiry.`;
        toast.show();
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 5. Modal CTA pre-selects Sea View Deluxe
  document.getElementById("modalBookBtn")?.addEventListener("click", () => {
    if (roomSelect) {
      roomSelect.value = "Sea View Deluxe";
    }
  });

  // 6. Client-side Bootstrap 5 form validation
  const form = document.getElementById("bookingForm");
  const alertEl = document.getElementById("enquiryAlert");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    form.classList.add("was-validated");
    alertEl?.classList.remove("d-none");
    alertEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    form.reset();
    form.classList.remove("was-validated");
  });
});
