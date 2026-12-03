// idk rm what this is for lol
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.body.style.backgroundColor = entry.target.dataset.color;
    }
  });
}, { threshold: 0.5 }); sections.forEach(section => observer.observe(section));



// tab [in&out]
const buttons = document.querySelectorAll(".tab-button");
const contents = document.querySelectorAll(".tab-content");
buttons.forEach(button => {
  button.addEventListener("click", () => {

    // Remove active class from all buttons
    buttons.forEach(btn => {
      btn.classList.remove("active");
    });

    // Hide all content
    contents.forEach(content => {
      content.classList.remove("active");
    });

    // Activate clicked button
    button.classList.add("active");

    // Show matching content
    const tabId = button.dataset.tab;

    document.getElementById(tabId).classList.add("active");

  });
});



// form 
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const thankYou = document.getElementById("thank-you");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill out all fields before submitting.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    form.style.display = "none";
    thankYou.style.display = "block";
  });
});


const images = [
    "../img/Blue[PH].png",
    "../img/Pink[PH].png",
    "../img/Purple[PH].png",
    "../img/Green[PH].png"
];

let currentIndex = 0;
let isAnimating = false;

const sliderImage = document.getElementById("slider-image");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const dots = document.querySelectorAll(".dot");

function updateImage(direction) {
    if (isAnimating) return;

    isAnimating = true;

    const animationClass = direction === "next"
        ? "slide-out-left"
        : "slide-out-right";

    sliderImage.classList.add(animationClass);

    setTimeout(() => {
        sliderImage.src = images[currentIndex];

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });

        sliderImage.classList.remove(
            "slide-out-left",
            "slide-out-right"
        );

        isAnimating = false;
    }, 350);
}

nextBtn.addEventListener("click", () => {
    if (isAnimating) return;

    currentIndex = (currentIndex + 1) % images.length;
    updateImage("next");
});

prevBtn.addEventListener("click", () => {
    if (isAnimating) return;

    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage("prev");
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        if (isAnimating || index === currentIndex) return;

        const direction = index > currentIndex ? "next" : "prev";

        currentIndex = index;
        updateImage(direction);
    });
});
