const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const close = document.querySelector(".close");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let currentIndex = 0;

// Open Lightbox
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

// Close
close.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Next
next.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex].src;
});

// Previous
prev.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
});

// Keyboard Controls
document.addEventListener("keydown", (e) => {
  if(lightbox.style.display === "flex"){
    if(e.key === "ArrowRight"){
      next.click();
    }
    else if(e.key === "ArrowLeft"){
      prev.click();
    }
    else if(e.key === "Escape"){
      lightbox.style.display = "none";
    }
  }
});