// AOS Library Init
AOS.init({
  duration: 1000,   // animation duration
  once: true        // run animation only once
});

// Intersection Observer for cards
const cards = document.querySelectorAll('.service-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => {
  observer.observe(card);
});

