// Express framework import kiya
const express = require("express");

// Routes manage karne ke liye Router create kiya
const router = express.Router();

// Project model import kiya, database ke saath kaam karne ke liye
const Project = require("../models/project");


// GET: Saare projects hasil karne ke liye
router.get("/", async (req, res) => {
    try {

        // MongoDB se saare projects find kiye
        // Latest project sab se pehle show hoga
        // sort({ createdAt: -1 }) ka matlab hai ke projects ko descending order mein sort kiya jaaye
        const projects = await Project.find().sort({ createdAt: -1 });

        // Successfully projects milne par 200 response bheja
        res.status(200).json(projects);

    } catch (error) {

        // Agar projects fetch karne mein error aaye
        res.status(500).json({
            message: "Projects fetch nahi ho sake.",
            error: error.message
        });
    }
});


// GET: ID ke through ek specific project hasil karne ke liye
router.get("/:id", async (req, res) => {
    try {

        // URL se project ID lekar database mein project find kiya
        const project = await Project.findById(req.params.id);

        // Check kiya ke project mila hai ya nahi
        if (!project) {

            // Project na mile to 404 response bheja
            return res.status(404).json({
                message: "Project nahi mila."
            });
        }

        // Project milne par 200 response bheja
        res.status(200).json(project);

    } catch (error) {

        // Agar ID ghalat ho ya request mein error aaye
        res.status(400).json({
            message: "Project ID ghalat hai.",
            error: error.message
        });
    }
});


// POST: Naya project save karne ke liye
router.post("/", async (req, res) => {
    try {

        // Frontend se aane wala data database mein save kiya
        const project = await Project.create(req.body);

        // Project successfully save hone par 201 response bheja
        res.status(201).json({
            message: "Project successfully save ho gaya!",
            project
        });

    } catch (error) {

        // Agar project save karne mein error aaye
        res.status(400).json({
            message: "Project save nahi hua.",
            error: error.message
        });
    }
});


// PUT: Existing project update karne ke liye
router.put("/:id", async (req, res) => {
    try {

        // ID ke through project find karke update kiya
        const project = await Project.findByIdAndUpdate(
            req.params.id, // Project ki ID
            req.body,      // Naya data
            { new: true, runValidators: true } // Updated data return aur validation enable
        );

        // Check kiya ke project mila hai ya nahi
        if (!project) {

            // Project na mile to 404 response
            return res.status(404).json({
                message: "Project nahi mila."
            });
        }

        // Successfully update hone par 200 response
        res.status(200).json({
            message: "Project update ho gaya!",
            project
        });

    } catch (error) {

        // Agar update mein error aaye
        res.status(400).json({
            message: "Project update nahi hua.",
            error: error.message
        });
    }
});


// DELETE: Project delete karne ke liye
router.delete("/:id", async (req, res) => {
    try {

        // ID ke through project database se delete kiya
        const project = await Project.findByIdAndDelete(req.params.id);

        // Check kiya ke project mila hai ya nahi
        if (!project) {

            // Project na mile to 404 response
            return res.status(404).json({
                message: "Project nahi mila."
            });
        }

        // Successfully delete hone par 200 response
        res.status(200).json({
            message: "Project delete ho gaya!"
        });

    } catch (error) {

        // Agar delete karne mein error aaye
        res.status(400).json({
            message: "Project delete nahi hua.",
            error: error.message
        });
    }
});


// Router export kiya taake server.js mein use ho sake
module.exports = router;