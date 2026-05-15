/**
 * Scroll-based reveal animation system.
 * Elements with [data-animate] will get .animate-visible when scrolled into view.
 * Supports stagger delays via data-animate-delay="0.1s".
 */
export function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-animate]');
  if (animatedElements.length === 0) return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Show all elements immediately without animation
    animatedElements.forEach(el => {
      (el as HTMLElement).classList.add('animate-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          const delay = el.dataset.animateDelay;
          if (delay) {
            el.style.transitionDelay = delay;
          }
          el.classList.add('animate-visible');
          observer.unobserve(el); // only animate once
        }
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1,
    }
  );

  animatedElements.forEach(el => observer.observe(el));
}

// Auto-init when script is loaded
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
  } else {
    initScrollAnimations();
  }
}
