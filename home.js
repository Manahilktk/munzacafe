new WOW().init();

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(250, 240, 230, 0.95)";
    nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  } else {
    nav.style.background = "rgba(255, 248, 240, 0.8)";
    nav.style.boxShadow = "none";
  }
});

// Smooth scroll for buttons
document.querySelector(".btn").addEventListener("click", () => {
  window.scrollTo({
    top: document.querySelector(".items").offsetTop,
    behavior: "smooth",
  });
});

