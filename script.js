const form = document.getElementById("reservationForm");
const successMsg = document.getElementById("successMsg");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    successMsg.textContent = "🎉 Table reserved successfully! We'll contact you soon.";
    form.reset();
  });
}
