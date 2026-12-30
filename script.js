
 // ARTORA JavaScript

// Mobile Navigation Menu

var menuButton = document.getElementById("menuButton");
var mainNav = document.getElementById("mainNav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("open");
    });
}

// Gallery Filter

var filterButtons = document.querySelectorAll(".filter");
var artworkCards = document.querySelectorAll(".gallery-grid .art-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        var selectedCategory = button.getAttribute("data-filter");

        artworkCards.forEach(function (card) {

            if (selectedCategory === "all" ||
                card.getAttribute("data-category") === selectedCategory) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

// Lightbox

var lightbox = document.getElementById("lightbox");
var lightboxPhoto = document.getElementById("lightboxPhoto");
var closeLightbox = document.getElementById("closeLightbox");

var galleryImages = document.querySelectorAll(".lightbox-image");

galleryImages.forEach(function (image) {

    image.addEventListener("click", function () {

        lightboxPhoto.src = image.src;
        lightbox.classList.add("show");

    });

});

if (closeLightbox) {

    closeLightbox.addEventListener("click", function () {

        lightbox.classList.remove("show");

    });

}

if (lightbox) {

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            lightbox.classList.remove("show");

        }

    });

}

// Contact Form

var contactForm = document.getElementById("contactForm");
var formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formMessage.textContent =
        "Thank you! Your message has been received.";

        contactForm.reset();

    });

}
