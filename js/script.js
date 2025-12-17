/* =========================
   STICKY NAVBAR ON SCROLL
========================= */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});

/* =========================
   ACTIVE NAV LINK
========================= */
const navLinks = document.querySelectorAll(".nav-bottom a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

/* =========================
   SEARCH BAR FOCUS EFFECT
========================= */
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("focus", () => {
  searchInput.style.border = "2px solid #111";
});

searchInput.addEventListener("blur", () => {
  searchInput.style.border = "1px solid #ccc";
});

/* =========================
   BESTSELLER CATEGORY TABS
========================= */
const tabs = document.querySelectorAll(".category-tabs span");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

/* =========================
   PRODUCT CARD HOVER EFFECT
========================= */
const products = document.querySelectorAll(".product-card");

products.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
    card.style.transition = "0.3s ease";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

/* =========================
   TESTIMONIAL SLIDER
========================= */
let testimonialIndex = 0;
const testimonials = document.querySelectorAll(".testimonial");

function showTestimonial(i) {
  testimonials.forEach((t) => t.classList.remove("active"));
  testimonials[i].classList.add("active");
}

function nextTestimonial() {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
}

setInterval(nextTestimonial, 5000);

/* =========================
   SMOOTH SCROLL
========================= */
document.querySelectorAll("a[href^='#']").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});

/* =========================
   FADE-IN ON SCROLL
========================= */
const fadeElements = document.querySelectorAll(
  "section, .product-card, .moment-card"
);

const fadeInOnScroll = () => {
  fadeElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("fade-in");
    }
  });
};

window.addEventListener("scroll", fadeInOnScroll);
fadeInOnScroll();
