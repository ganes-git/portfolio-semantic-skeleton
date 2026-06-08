/**
 * Portfolio JavaScript Logic
 * 
 * Simple script to enhance the user experience on the semantic portfolio:
 * 1. Automatically update the copyright year in the footer.
 * 2. Handle the contact form submission with a simulated success notice.
 */

// Run when the DOM content is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  setupCopyrightYear();
  setupContactForm();
});

/**
 * Updates the copyright year dynamically to the current year
 */
function setupCopyrightYear() {
  const copyrightTime = document.getElementById("copyright-year");
  if (copyrightTime) {
    const currentYear = new Date().getFullYear();
    copyrightTime.textContent = currentYear;
  }
}

/**
 * Listens for submission on the contact form, validates the inputs, 
 * and shows an accessible success feedback message to the user.
 */
function setupContactForm() {
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      // Prevent the actual browser page reload/redirect
      event.preventDefault();

      // Retrieve form values
      const name = document.getElementById("full-name").value.trim();
      const email = document.getElementById("email-address").value.trim();
      const subject = document.getElementById("subject-line").value.trim();
      const message = document.getElementById("message-body").value.trim();

      // Simple validation check
      if (name && email && subject && message) {
        // Display a successful confirmation message inside the aria-live zone
        formStatus.style.color = "#15803d"; // Accessible green color (contrast ratio 4.88:1 on white)
        formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;

        // Clear the form fields after successful submit
        contactForm.reset();
      } else {
        // Display validation error warning if fields were empty
        formStatus.style.color = "#b91c1c"; // Accessible red color
        formStatus.textContent = "Please fill out all required fields before sending.";
      }
    });
  }
}
