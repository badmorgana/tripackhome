/* ===== INTERSECTION OBSERVER SCROLL ANIMATIONS ===== */

function initScrollAnimations() {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Make everything visible immediately
    document.querySelectorAll('.animate-on-scroll, .animate-hero').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  // Hero animations - trigger immediately since hero is visible on load
  setTimeout(() => {
    document.querySelectorAll('.animate-hero').forEach(el => {
      el.classList.add('is-visible');
    });
  }, 100);

  // Scroll-triggered animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add stagger delay for items inside grids
        const parent = entry.target.parentElement;
        if (parent && (
          parent.classList.contains('stats-grid') ||
          parent.classList.contains('features-grid') ||
          parent.classList.contains('product-grid')
        )) {
          const siblings = Array.from(parent.children).filter(
            child => child.classList.contains('animate-on-scroll')
          );
          const index = siblings.indexOf(entry.target);
          entry.target.setAttribute('data-delay', Math.min(index, 6));
        }

        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animated elements
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// Re-observe dynamically added elements (e.g., product cards rendered by products.js)
function observeNewElements() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (prefersReducedMotion) {
          entry.target.classList.add('is-visible');
        } else {
          const parent = entry.target.parentElement;
          if (parent) {
            const siblings = Array.from(parent.children).filter(
              child => child.classList.contains('animate-on-scroll')
            );
            const index = siblings.indexOf(entry.target);
            entry.target.setAttribute('data-delay', Math.min(index, 6));
          }
          entry.target.classList.add('is-visible');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  // Find elements that haven't been observed yet
  document.querySelectorAll('.animate-on-scroll:not(.is-visible)').forEach(el => {
    observer.observe(el);
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  // Re-observe after a brief delay to catch dynamically rendered products
  setTimeout(observeNewElements, 200);
});
