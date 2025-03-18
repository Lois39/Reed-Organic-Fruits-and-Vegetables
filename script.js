let index = 0;

function showSlide(i) {
    const slides = document.querySelectorAll(".slide");
    if (i >= slides.length) index = 0;
    if (i < 0) index = slides.length - 1;

    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    index++;
    showSlide(index);
}

function prevSlide() {
    index--;
    showSlide(index);
}

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);

// Show first slide initially
document.addEventListener("DOMContentLoaded", () => showSlide(index));


function toggleMenu() {
    const menu = document.querySelector(".mobile-menu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}