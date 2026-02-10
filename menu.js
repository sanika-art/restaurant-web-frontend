// MENU FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    menuCards.forEach(card => {
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// RESERVATION FORM
const form = document.getElementById("reservationForm");
const successMsg = document.getElementById("successMsg");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    successMsg.textContent = "🎉 Table reserved successfully!";
    form.reset();
  });
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    contactSuccess.textContent = "✅ Message sent successfully!";
    contactForm.reset();
  });
}
