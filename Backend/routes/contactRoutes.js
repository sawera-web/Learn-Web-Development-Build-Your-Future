// Express framework import kiya
const express = require("express");

// Express ka Router create kiya, routes manage karne ke liye
const router = express.Router();

// Contact model import kiya, MongoDB mein data save aur retrieve karne ke liye
const Contact = require("../models/Contact");


// POST ROUTE: Contact form ka data save karne ke liye take user ne form fill karke submit kiya
router.post("/", async (req, res) => {
    try {

        // Frontend se aane wala data req.body se receive kiya mtlb ke user ne form fill karke submit kiya
        const { name, email, subject, message } = req.body;

        // Check kiya ke koi field empty to nahi
        if (!name || !email || !subject || !message) {

            // Agar koi field empty ho to 400 error response bheja
            return res.status(400).json({
                message: "Please saari fields fill karein."
            });
        }

        // Contact model ke through data MongoDB mein save kiya
        const newContact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        // Data successfully save hone par 201 response bheja
        res.status(201).json({
            message: "Thank you! Your message has been saved.",
            contact: newContact
        });

    } catch (error) {

        // Agar data save karte waqt error aaye to 500 response bheja
        res.status(500).json({
            message: "Message save nahi hua.",
            error: error.message
        });
    }
});


// GET ROUTE: Contact messages retrieve karne ke liye
router.get("/", async (req, res) => {
    try {

        // MongoDB se saare contact messages find kiye
        // createdAt ke according newest messages pehle show honge
        const contacts = await Contact.find().sort({ createdAt: -1 });

        // Successfully messages milne par 200 response bheja
        res.status(200).json(contacts);

    } catch (error) {

        // Agar messages retrieve karte waqt error aaye to 500 response bheja
        res.status(500).json({
            message: "Messages fetch nahi ho sake.",
            error: error.message
        });
    }
});


// Router ko export kiya taake server.js mein use kar sakein
module.exports = router;