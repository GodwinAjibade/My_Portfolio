
/* ==============================
   MOBILE NAVIGATION
================================ */

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


// Open and close the mobile menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu when a navigation link is clicked
const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


/* ==============================
   CONTACT FORM
================================ */

// Initialise EmailJS
emailjs.init({
    publicKey: "JAT275WP2BaL9NxaD"
});

// Contact Form
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formMessage.textContent = "Sending message...";
    formMessage.style.color = "#4f9cf9";

    const templateParams = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    emailjs.send(
        "service_76gdak9",
        "template_7vbp8ic",
        templateParams
    )
    .then(function () {

        formMessage.textContent =
            "Thank you! Your message has been sent successfully.";

        formMessage.style.color = "#4f9cf9";

        contactForm.reset();

    })
    .catch(function (error) {

        formMessage.textContent =
            "Sorry, your message could not be sent. Please try again.";

        formMessage.style.color = "#ff6b6b";

        console.error("EmailJS Error:", error);

    });

});
