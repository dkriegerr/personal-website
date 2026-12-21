// The first two images are in the initial markup. Each visible slide
// requests its neighbours so swiping in either direction stays smooth.
const carousel = document.querySelector(".sketch-carousel");
const slides = carousel.querySelectorAll(".sketch-slide");

function loadArtwork(slide, priority) {
  const image = slide?.querySelector("img[data-src]");
  if (!image) return;
  image.fetchPriority = priority;
  image.src = image.dataset.src;
  image.removeAttribute("data-src");
  image.style.removeProperty("display");
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const slide = entry.target;
      loadArtwork(slide, "high");
      loadArtwork(slide.previousElementSibling, "low");
      loadArtwork(slide.nextElementSibling, "low");
    }
  }, { root: carousel });

  slides.forEach(slide => observer.observe(slide));
} else {
  slides.forEach(slide => loadArtwork(slide, "auto"));
}
