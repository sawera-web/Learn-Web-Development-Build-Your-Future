// Project cards ko select karna or filter buttons ko select karna
const filterButtons = document.querySelectorAll(".filter-btn");
// Project cards ko select karna or filter buttons ko select karna
const projectCards = document.querySelectorAll(".project-card");

// Har filter button par click event rakhna or uske corresponding projects ko filter karna
filterButtons.forEach(function (button) {
// Button par click event rakhna ta ke jab user button par click kare to ye function chale
    button.addEventListener("click", function () {

        // Active button change karna q ke user ne naya button select kiya hai
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Selected category lena
        const category = button.getAttribute("data-filter");

        // Projects ko filter karna mtlb ke sirf selected category ke projects show karna aur baaki hide karna
        projectCards.forEach(function (card) {
// Har project card ke liye check karna ke uska category selected category ke barabar hai ya nahi
            const projectCategory = card.getAttribute("data-category");
// Agar selected category "all" hai to sab show karna, warna sirf selected category ke projects show karna
            if (category === "all" || category === projectCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});
