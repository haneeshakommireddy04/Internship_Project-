
const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxCaption = document.querySelector(".lightbox-caption");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const filterBtns = document.querySelectorAll(".filter-btn");
const gallery = document.querySelectorAll(".gallery-item");

let currentIndex = 0;
  

galleryItems.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    updateLightbox(index);
  });
});


closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});


function updateLightbox(index) {
  currentIndex = index;
  lightboxImg.src = galleryItems[currentIndex].src;
  lightboxCaption.textContent = galleryItems[currentIndex].alt;
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  updateLightbox(currentIndex);
});
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  updateLightbox(currentIndex);
});


lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});


document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "Escape") closeBtn.click();
  }
});


filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.getAttribute("data-filter");

    gallery.forEach(item => {
      if (category === "all" || item.classList.contains(category)) {
        item.style.display = "block";
        item.style.animation = "fadeIn 0.5s";
      } else {
        item.style.display = "none";
      }
    });
  });
});
