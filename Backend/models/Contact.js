// Mongoose import kiya MongoDB ke saath kaam karne ke liye
const mongoose = require("mongoose");

// Contact ka schema create kiya
const contactSchema = new mongoose.Schema(

    {
        // Name field define ki
        name: {
            type: String,       // Name ka data String hoga
            required: true,     // Name dena zaroori hai
            trim: true          // Extra spaces remove hongi
        },

        // Email field define ki
        email: {
            type: String,       // Email String format mein hogi
            required: true,     // Email dena zaroori hai
            trim: true,         // Extra spaces remove hongi
            lowercase: true     // Email ko lowercase mein save karega
        },

        // Subject field define ki
        subject: {
            type: String,       // Subject String hoga
            required: true,     // Subject dena zaroori hai
            trim: true          // Extra spaces remove hongi
        },

        // Message field define ki
        message: {
            type: String,       // Message String hoga
            required: true,     // Message dena zaroori hai
            trim: true          // Extra spaces remove hongi
        }
    },

    {
        // Data create aur update hone ka time automatically save hoga
        timestamps: true
    }
);

// Contact model create karke export kiya
module.exports = mongoose.model("Contact", contactSchema);