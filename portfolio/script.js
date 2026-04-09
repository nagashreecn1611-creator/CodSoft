const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const hero = document.querySelector(".hero");
const profile = document.querySelector(".hero-image img");

/* ---------- Dark / Light Mode ---------- */

// Load saved theme
if (localStorage.getItem("theme") === "light") {
    body.classList.add("light-mode");
    if (themeToggle) {
        themeToggle.textContent = "☀️";
    }
} else {
    if (themeToggle) {
        themeToggle.textContent = "🌙";
    }
}

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("light-mode");

        if (body.classList.contains("light-mode")) {
            localStorage.setItem("theme", "light");
            themeToggle.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "dark");
            themeToggle.textContent = "🌙";
        }
    });
}

/* ---------- Profile Image Background Effect ---------- */

if (hero && profile) {
    // Desktop hover effect
    profile.addEventListener("mouseenter", () => {
        hero.classList.add("profile-active");
    });

    profile.addEventListener("mouseleave", () => {
        hero.classList.remove("profile-active");
    });

    // Mobile / click effect
    profile.addEventListener("click", (e) => {
        e.stopPropagation();
        hero.classList.toggle("profile-active");
    });

    // Click outside profile image = remove effect
    document.addEventListener("click", (e) => {
        if (!profile.contains(e.target)) {
            hero.classList.remove("profile-active");
        }
    });
}