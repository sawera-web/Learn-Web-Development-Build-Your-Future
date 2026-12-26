
const projects = {
    portfolio: {
        title: "Personal Portfolio",
        description: "A personal website to introduce myself and showcase my skills.",
        purpose: "To present my introduction, education, skills and completed work.",
        features: "About Me, Skills, Projects, Contact Form and CV Download.",
        tech: "HTML, CSS and JavaScript."
    },

    currency: {
        title: "Currency Converter",
        description: "A website that helps users convert one currency into another.",
        purpose: "To make currency conversion simple and quick.",
        features: "Currency selection, amount input and converted result.",
        tech: "HTML, CSS, JavaScript and a currency exchange API."
    },

    institute: {
        title: "Computer Institute Website",
        description: "A website for presenting computer institute information.",
        purpose: "To provide information about the institute to students.",
        features: "Home, About, Courses, Gallery, Contact and Admission.",
        tech: "HTML, CSS, JavaScript, Node.js, Express and MongoDB."
    },

    quiz: {
        title: "Quiz Website",
        description: "An interactive website where users answer questions.",
        purpose: "To help users practise and test their knowledge.",
        features: "Questions, answer selection, results and score display.",
        tech: "HTML, CSS and JavaScript."
    },

    handmade: {
        title: "SB Handmade",
        description: "An online store concept for handmade products.",
        purpose: "To display handmade products and let customers place orders.",
        features: "Product listing, signup/login, cart, wishlist and checkout.",
        tech: "HTML, CSS, JavaScript, Node.js, Express and MongoDB."
    },

    todo: {
        title: "Todo App",
        description: "A simple application for organising daily tasks.",
        purpose: "To help users keep track of their tasks.",
        features: "Add tasks, view tasks, mark tasks complete and delete tasks.",
        tech: "HTML, CSS and JavaScript."
    }
};

const params = new URLSearchParams(window.location.search);
const projectKey = params.get("project");
const project = projects[projectKey] || projects.portfolio;

document.getElementById("projectTitle").textContent = project.title;
document.getElementById("projectDescription").textContent = project.description;
document.getElementById("projectPurpose").textContent = project.purpose;
document.getElementById("projectFeatures").textContent = project.features;
document.getElementById("projectTech").textContent = project.tech;
