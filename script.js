// Select the navigation bar
const navbar = document.getElementById("navbar");

// Add scroll event listener
window.addEventListener("scroll", function () {

    // Check how much the page is scrolled
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");   // Add class
    } else {
        navbar.classList.remove("scrolled"); // Remove class
    }

});
