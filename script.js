
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function setMenuOpen(isOpen) {
    navMenu.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuToggle.textContent = isOpen ? "✕" : "☰";
}

menuToggle.addEventListener("click", () => {
    setMenuOpen(!navMenu.classList.contains("active"));
});

// Close the menu after navigation or when dismissed with the keyboard.
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

document.addEventListener("click", event => {
    if (navMenu.classList.contains("active") &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)) {
        setMenuOpen(false);
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 650 && navMenu.classList.contains("active")) {
        setMenuOpen(false);
    }
});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// CALLBACK FORM

const callbackForm = document.getElementById("callbackForm");

callbackForm.addEventListener("submit", function(event) {
    event.preventDefault();

        const formData = new FormData(callbackForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const suburb = String(formData.get("suburb") || "").trim();
    const issue = String(formData.get("issue") || "").trim();

    const message = [
        "Hello Skippie! I would like to request a callback.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Suburb: ${suburb}`,
        `Plumbing issue: ${issue}`
    ].join("\n");

    const whatsappURL = new URL("https://wa.me/27835248001");
    whatsappURL.searchParams.set("text", message);
    window.location.assign(whatsappURL.href);
});
