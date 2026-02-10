const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    contactSuccess.textContent = "✅ Message sent successfully! We'll get back to you soon.";
    contactForm.reset();
  });
}
