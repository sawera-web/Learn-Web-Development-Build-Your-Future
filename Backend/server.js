// Express framework import kiya — backend server banane ke liye
const express = require("express");

// Mongoose import kiya — MongoDB ke saath connection ke liye
const mongoose = require("mongoose");

// CORS import kiya — frontend aur backend ke darmiyan communication ke liye
const cors = require("cors");

// .env file ki settings load ki hai mtlb ke environment variables ko access karne ke liye
require("dotenv").config();


// Express application create ki takki backend server run ho sake
const app = express();


// CORS middleware enable kiya ta ke frontend aur backend ke darmiyan requests allow ho sake
app.use(cors());

// JSON format mein aane wale data ko read karne ke liye ta ke backend server usko samajh sake
app.use(express.json());

// Form URL-encoded data ko read karne ke liye
// extended: true ka matlab hai ke complex form data bhi read kiya jaa sakta hai
app.use(express.urlencoded({ extended: true }));


// Root GET route banaya
// Ye route check karne ke liye hai ke backend server sahi se run ho raha hai ya nahi
app.get("/", (req, res) => {

    // Browser ko backend running ka message bheja mtlb ke backend server sahi se run ho raha hai
    res.json({ message: "CodeNest Backend is running!" });

});


// Project ki routes connect ki
// Ye route /api/projects ke through access hoga mtlb ke agar user /api/projects URL pe request bheje to ye route handle karega
app.use("/api/projects", require("./routes/projectRoutes"));

// Contact ki routes connect ki mtlb ke ye route /api/contact ke through access hoga
app.use("/api/contact", require("./routes/contactRoutes"));


// MongoDB ko .env file ke URI ke through connect kiya ta ke database ke saath communication ho sake
mongoose.connect(process.env.MONGODB_URI)

    // Agar database connect ho jaye
    .then(() => {

        // Terminal mein successful connection ka message
        console.log("MongoDB connected successfully!");


        // Server ko PORT par start kiya, default port 5500 hai
     
        app.listen(process.env.PORT || 5500, () => {

            // Terminal mein server running ka message
            console.log("Server running on port 5500");

        });

    })

    // Agar MongoDB connection mein error aaye
    .catch((error) => {

        // Error ka message terminal mein show kiya
        console.error("MongoDB connection error:", error.message);

    });