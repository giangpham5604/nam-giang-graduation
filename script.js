// Reveal sections gently as visitors scroll down the page.
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  // Fallback for older browsers: show all content.
  revealItems.forEach((item) => item.classList.add('visible'));
}
/* SCROLL REVEAL ANIMATION */

(() => {
  if (!("IntersectionObserver" in window)) return;

  const elements = document.querySelectorAll(
    ".invitation-card, .gallery-heading, .photo-slot, .details-heading, .details-grid, .contact-section h2, .contacts, .rsvp-section h2, .rsvp-message, .rsvp-link, .rsvp-note"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  elements.forEach((element) => {
    element.classList.add("scroll-reveal");
    observer.observe(element);
  });
})();
