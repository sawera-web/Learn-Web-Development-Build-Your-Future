
const params = new URLSearchParams(window.location.search);
const topic = params.get("topic");

const details = {
    basics: {
        title: "Learn Basics",
        description: "Start your web development journey.",
        points: [
            ["HTML", "HTML creates the structure of a webpage."],
            ["CSS", "CSS adds colors, styles and layouts."],
            ["JavaScript", "JavaScript makes webpages interactive."]
        ]
    },

    projects: {
        title: "Build Projects",
        description: "Practice your skills with real projects.",
        points: [
            ["Portfolio Website", "Show your skills and work."],
            ["Currency Converter", "Convert currencies using JavaScript."],
            ["Todo App", "Create an app to manage daily tasks."]
        ]
    },

    learning: {
        title: "Keep Learning",
        description: "Improve your skills step by step.",
        points: [
            ["Learn", "Understand web development basics."],
            ["Practice", "Write code and solve problems."],
            ["Improve", "Build projects to grow your skills."]
        ]
    },

    community: {
        title: "Join Community",
        description: "Explore resources and connect with learners.",
        points: [
            ["GitHub", "Share and explore coding projects."],
            ["Coding Practice", "Try coding exercises regularly."],
            ["Learn Together", "Learn from other developers."]
        ]
    },

    practice: {
        title: "Practice Coding",
        description: "Improve your coding skills with regular practice.",
        points: [
            ["HTML Practice", "Create headings, paragraphs and links."],
            ["CSS Practice", "Style pages with colors and layouts."],
            ["JavaScript Practice", "Practice variables, functions and events."]
        ]
    },

    build: {
        title: "Build Your Projects",
        description: "Turn your knowledge into real websites.",
        points: [
            ["Currency Converter", "Convert currencies using JavaScript."],
            ["Todo App", "Manage daily tasks in an app."],
            ["Portfolio Website", "Show your skills and completed projects."]
        ]
    }
};

const selected = details[topic] || details.basics;

document.getElementById("detailTitle").textContent =
    selected.title;

document.getElementById("detailDescription").textContent =
    selected.description;

for (let i = 0; i < 3; i++) {
    document.getElementById("point" + (i + 1)).textContent =
        selected.points[i][0];

    document.getElementById("text" + (i + 1)).textContent =
        selected.points[i][1];
}