
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile menu open and close
if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}

// Show current year in footer
const year = document.querySelector(".year");

if (year) {
    year.textContent = new Date().getFullYear();
}
