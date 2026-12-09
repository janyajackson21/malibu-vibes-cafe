// Find the theme button
const themeButton = document.getElementById("theme-toggle");

// Check if the button exists on the page
if (themeButton) {

    // Listen for button clicks
    themeButton.addEventListener("click", function() {

        // Switch between light and dark mode
        document.body.classList.toggle("dark-mode");

        // Change the button text
        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "Switch to Light Mode";
        } else {
            themeButton.textContent = "Switch to Dark Mode";
        }

    });

}

