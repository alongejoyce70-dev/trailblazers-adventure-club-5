
/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen ? "&times;" : "☰";
});


// Close mobile navigation after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    });

});


/* =================================
   SCROLL TO TOP BUTTON
================================= */

const scrollTopBtn = document.getElementById("scrollTopBtn");


// Detect how far the user has scrolled

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});


// Scroll smoothly to the top when clicked

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =================================
   CONTACT FORM
================================= */

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const interest = document.getElementById("interest").value;

    const message = document.getElementById("message").value.trim();


    if (!name || !email || !interest || !message) {

        formMessage.textContent = "Please complete all fields.";

        formMessage.style.color = "#c0392b";

        return;

    }


    formMessage.textContent =
        `Thank you, ${name}! Your message has been received.`;

    formMessage.style.color = "#245c43";


    contactForm.reset();

});


/* =================================
   DYNAMIC COPYRIGHT YEAR
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =================================
   CONSOLE MESSAGE
================================= */

console.log("TrailBlazers Adventure Club website loaded successfully!");
