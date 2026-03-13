/*
  PIXEL ROULETTE — beginner-friendly JavaScript

  Goal:
  - Show a random image when the page loads
  - Replace it with a new random image when the button is clicked

  Image source:
  - Picsum Photos (free, no API key)
  - Example URL: https://picsum.photos/1200/800

  Note about "random":
  - Browsers sometimes cache images.
  - To guarantee a "new" image, we add a unique query string (Date.now()).
*/

const imageEl = document.getElementById("randomImage");
const frameEl = document.querySelector(".image-frame");
const newImageButton = document.getElementById("newImageButton");

const newsletterForm = document.getElementById("newsletterForm");
const formMessage = document.getElementById("formMessage");

function getRandomImageUrl() {
  // 1200x800 is a good default size. The image is responsive in CSS.
  const width = 1200;
  const height = 800;

  // Add a cache-buster so you actually get a new image each time.
  const cacheBuster = Date.now();

  return `https://picsum.photos/${width}/${height}?random=${cacheBuster}`;
}

async function loadRandomImage() {
  // Simple loading UI: fade the image and show the spinner.
  frameEl.classList.add("is-loading");
  imageEl.classList.add("is-loading");
  newImageButton.disabled = true;

  const url = getRandomImageUrl();

  // Preload the image in memory first for a smoother swap.
  const preloader = new Image();
  preloader.src = url;

  preloader.onload = () => {
    imageEl.src = url;
    imageEl.alt = "Random image from Picsum Photos";

    frameEl.classList.remove("is-loading");
    imageEl.classList.remove("is-loading");
    newImageButton.disabled = false;
  };

  preloader.onerror = () => {
    frameEl.classList.remove("is-loading");
    imageEl.classList.remove("is-loading");
    newImageButton.disabled = false;

    // Very simple error handling (beginner-friendly).
    alert("Could not load a new image. Please try again.");
  };
}

newImageButton.addEventListener("click", () => {
  loadRandomImage();
});

// Placeholder newsletter behavior (no backend)
newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();

  // This is just a placeholder message you can replace later.
  formMessage.textContent = `Thanks! "${email}" is saved for later (no backend yet).`;

  // Optional: clear the input so it feels "submitted".
  emailInput.value = "";
});

// Load an image automatically when the page loads.
window.addEventListener("DOMContentLoaded", () => {
  loadRandomImage();
});

