document.getElementById("registrationForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("successMessage").textContent =
        "✅ Registration Successful! See you at BIT Auditorium 🎉";

    this.reset();
});
