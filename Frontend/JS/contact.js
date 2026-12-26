// HTML se contact form ko select kiya
const contactForm = document.getElementById("contactForm");

// HTML se message show karne wala element select kiya
const formMessage = document.getElementById("formMessage");


// Jab user form submit karega to ye function chalega
contactForm.addEventListener("submit", async function (event) {

    // Form ko page reload hone se roka
    event.preventDefault();

    // Form ke input fields se data collect kiya
    const data = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value.trim()
    };

    // User ko Sending ka message show kiya
    // fromMessage element ke textContent ko update kiya
    formMessage.textContent = "Sending...";

    // Message ka color set kiya
    formMessage.style.color = "#73d9a0";

    // Backend ko request bhejne ke liye try-catch block use kiya q ke agar backend connection mein error aaye to usko handle kiya ja sake
    try {

        // Fetch API ke through backend ko request bheji
    
        const response = await fetch("http://localhost:5500/api/contact", {

            // POST method use kiya data send karne ke liye
            method: "POST",

            // Bataya ke data JSON format mein bheja ja raha hai
            headers: {
                "Content-Type": "application/json"
            },

            // JavaScript data ko JSON format mein convert karke bhejana
            body: JSON.stringify(data)
        });

        // Backend se aane wale response ko JSON mein convert kiya
        const result = await response.json();

        // Check kiya ke response successful hai ya nahi
        if (!response.ok) {

            // Agar response successful na ho to error show kiya
            throw new Error(result.message || "Message save nahi hua.");
        }

        // Successfully save hone par success message show kiya
        formMessage.textContent = "Message successfully saved!";

        // Success message ka color set kiya
        formMessage.style.color = "#73d9a0";

        // Form ke saare input fields clear kar diye
        contactForm.reset();

    } catch (error) {

        // Agar backend request mein error aaye to error message show kiya
        formMessage.textContent =
            "Backend connection nahi hua. Server check karein.";

        // Error message ka color red set kiya
        formMessage.style.color = "#ff7777";

        // Error ko browser console mein show kiya
        console.error(error);
    }
});