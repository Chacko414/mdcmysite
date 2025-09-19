// Example of a simple script to toggle a mobile menu
document.addEventListener("DOMContentLoaded", function() {
    const nav = document.querySelector("nav");
    const menuButton = document.createElement("button");
    menuButton.textContent = "Menu";
    document.querySelector("header").appendChild(menuButton);

    menuButton.addEventListener("click", function() {
        nav.classList.toggle("active");
    });
});
