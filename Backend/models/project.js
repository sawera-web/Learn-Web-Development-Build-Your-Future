// Mongoose import kiya MongoDB ke saath kaam karne ke liye
const mongoose = require("mongoose");

// Project ka schema create kiya
const projectSchema = new mongoose.Schema(

    {
        // Project ka title define kiya
        title: {
            type: String,       // Title String format mein hoga
            required: true,     // Title dena zaroori hai
            trim: true          // Extra spaces remove hongi
        },

        // Project ki description define ki
        description: {
            type: String,       // Description String hogi
            required: true,     // Description dena zaroori hai
            trim: true          // Extra spaces remove hongi
        },

        // Project ki category define ki
        category: {
            type: String,       // Category String hogi
            required: true,     // Category dena zaroori hai
            trim: true          // Extra spaces remove hongi
        },

        // Project mein use hone wali technologies define ki
        technologies: {
            type: [String],     // Multiple String values store hongi
            default: []         // Default empty array rakha
        },

        // Project ke features define kiye
        features: {
            type: [String],     // Multiple features String format mein hongi
            default: []         // Default empty array rakha
        },

        // Project ki image ka link define kiya
        image: {
            type: String,       // Image ka link String hoga
            default: ""         // Default empty value rakhi
        },

        // Project ki live website ka link define kiya
        liveLink: {
            type: String,       // Live link String hoga
            default: ""         // Default empty value rakhi
        },

        // Project ka GitHub link define kiya
        githubLink: {
            type: String,       // GitHub link String hoga
            default: ""         // Default empty value rakhi
        }
    },

    {
        // Data create aur update hone ke time automatically save hoga
        timestamps: true
    }
);

// Project model create karke export kiya
// Ye model MongoDB ke "projects" collection ke saath interact karega
module.exports = mongoose.model("Project", projectSchema);