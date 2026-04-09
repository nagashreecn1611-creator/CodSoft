const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Your message has been sent successfully!");
  form.reset();
});