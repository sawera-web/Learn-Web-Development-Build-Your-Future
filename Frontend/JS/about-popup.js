
const popup = document.getElementById("infoPopup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const popupLink = document.getElementById("popupLink");
const closePopup = document.getElementById("closePopup");

const popupDetails = {
    learners: {
        title: "Happy Learners",
        text: "CodeNest helps beginners learn web development step by step, understand coding concepts and build confidence through practice.",
        link: "projects.html",
        button: "Explore Projects"
    },

    projects: {
        title: "Practice Projects",
        text: "Explore projects such as Personal Portfolio, Currency Converter, Computer Institute Website, Quiz Website, SB Handmade and Todo App.",
        link: "projects.html",
        button: "View Projects"
    },

    support: {
        title: "Learning Support",
        text: "Start with HTML for structure, CSS for design and JavaScript for interactivity. Visit our Projects page to practise your skills or Contact us for help.",
        link: "contact.html",
        button: "Contact Us"
    }
};

function openPopup(type) {
    const info = popupDetails[type];

    if (!info) return;

    popupTitle.textContent = info.title;
    popupText.textContent = info.text;
    popupLink.href = info.link;
    popupLink.textContent = info.button;

    popup.classList.add("show");
}

document.querySelectorAll(".stat-card").forEach(card => {
    card.addEventListener("click", () => {
        openPopup(card.dataset.popup);
    });

    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPopup(card.dataset.popup);
        }
    });
});

closePopup.addEventListener("click", () => {
    popup.classList.remove("show");
});

popup.addEventListener("click", event => {
    if (event.target === popup) {
        popup.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        popup.classList.remove("show");
    }
});
