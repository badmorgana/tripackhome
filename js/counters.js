/* ===== ANIMATED NUMBER COUNTERS ===== */

function initCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (counters.length === 0) return;

  // Easing function: easeOutQuart
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function animateCounter(element) {
    const target = parseFloat(element.dataset.countTo);
    const decimals = parseInt(element.dataset.decimals) || 0;
    const duration = 2000; // ms
    const start = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const current = easedProgress * target;

      element.textContent = current.toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toFixed(decimals);
        element.closest('.stat-card')?.classList.add('counted');
      }
    }

    requestAnimationFrame(update);
  }

  // Use IntersectionObserver to trigger counting
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Small delay for visual effect
        setTimeout(() => {
          animateCounter(entry.target);
        }, 200);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5,
    rootMargin: '0px'
  });

  counters.forEach(counter => {
    observer.observe(counter);
  });
}

document.addEventListener('DOMContentLoaded', initCounters);
