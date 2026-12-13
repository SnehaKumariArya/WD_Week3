// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");

function toggleTheme() {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
}

themeToggle.addEventListener("click", toggleTheme);

// 2. Contact Form Email Validation
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formStatus = document.getElementById("formStatus");

function validateEmail(event) {
  event.preventDefault();
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  formStatus.textContent = "";

  if (!value) {
    emailError.textContent = "Please enter an email address.";
    emailInput.focus();
    return;
  }

  if (!emailPattern.test(value)) {
    emailError.textContent = "Please enter a valid email address (e.g., name@example.com).";
    emailInput.focus();
    return;
  }

  emailError.textContent = "";
  formStatus.textContent = "Message validated and ready to send!";
  contactForm.reset();
}

contactForm.addEventListener("submit", validateEmail);
emailInput.addEventListener("input", () => {
  if (emailError.textContent) {
    emailError.textContent = "";
  }
});

// 3. Back to Top Button on Scroll
const backToTopBtn = document.getElementById("backToTop");

function handleScroll() {
  if (window.scrollY > 250) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", handleScroll);
backToTopBtn.addEventListener("click", scrollToTop);