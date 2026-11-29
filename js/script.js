
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = "Please fill in all required fields correctly.";
    return;
  }

  formStatus.textContent =
    "Thank you! Your form has been completed successfully.";

  contactForm.reset();
});
