// =========================
// MOBILE NAVIGATION
// =========================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// =========================
// BACK TO TOP BUTTON
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(function(element) {

    observer.observe(element);

});


// =========================
// STAR RATING
// =========================

const stars = document.querySelectorAll(".stars button");

const ratingInput = document.getElementById("rating");

stars.forEach(function(star) {

    star.addEventListener("click", function() {

        const selectedRating = Number(
            star.getAttribute("data-rating")
        );

        ratingInput.value = selectedRating;

        stars.forEach(function(item) {

            const itemRating = Number(
                item.getAttribute("data-rating")
            );

            if (itemRating <= selectedRating) {

                item.classList.add("active");

            } else {

                item.classList.remove("active");

            }

        });

    });

});


// =========================
// FEEDBACK FORM
// =========================

const feedbackForm = document.getElementById("feedbackForm");

const feedbackMessage = document.getElementById("feedbackMessage");

feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!ratingInput.value) {

        feedbackMessage.textContent =
            "Please select a star rating first.";

        return;

    }

    const feedback = {

        name: document.getElementById("visitorName").value,

        email: document.getElementById("visitorEmail").value,

        rating: ratingInput.value,

        review: document.getElementById("review").value

    };

    // Save feedback in this browser only

    const oldFeedback = JSON.parse(
        localStorage.getItem("portfolioFeedback") || "[]"
    );

    oldFeedback.push(feedback);

    localStorage.setItem(
        "portfolioFeedback",
        JSON.stringify(oldFeedback)
    );

    feedbackMessage.textContent =
        "Thank you! Your feedback has been saved in this browser.";

    feedbackForm.reset();

    ratingInput.value = "";

    stars.forEach(function(star) {

        star.classList.remove("active");

    });

});


// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();