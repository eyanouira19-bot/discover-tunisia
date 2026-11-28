
console.log("Welcome to Discover Tunisia!");

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("formMessage").textContent =
            "Thank you " + name + "! Your message is ready.";

        contactForm.reset();
    });
}
