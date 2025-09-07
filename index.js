const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const prevBtn = document.querySelector(".left-arrow");
const nextBtn = document.querySelector(".right-arrow");

let index = 0; // current image index

function showSlide(i) {
  if (i >= images.length) {
    index = 0; // last ke baad pehli image
  } else if (i < 0) {
    index = images.length - 1; // pehli se pehle last image
  }
  slides.style.transform = `translateX(${-index * 100}%)`;
}

// next button
nextBtn.addEventListener("click", () => {
  index++;
  showSlide(index);
});

// prev button
prevBtn.addEventListener("click", () => {
  index--;
  showSlide(index);
});

// pehli image dikhane ke liye
showSlide(index);
   


