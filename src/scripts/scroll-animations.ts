/**
 * Scroll-based reveal animation system.
 * Elements with [data-animate] will get .animate-visible when scrolled into view.
 * Supports stagger delays via data-animate-delay="0.1s".
 * Auto-staggers multiple elements entering the viewport simultaneously.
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
      // Collect all newly-intersecting elements in this batch
      const entering = entries
        .filter(e => e.isIntersecting)
        .map(e => e.target as HTMLElement);

      if (entering.length === 0) return;

      // Sort by vertical position for natural top-to-bottom stagger
      entering.sort((a, b) => {
        const aRect = a.getBoundingClientRect();
        const bRect = b.getBoundingClientRect();
        return aRect.top - bRect.top || aRect.left - bRect.left;
      });

      entering.forEach((el, i) => {
        // Manual delay takes priority
        if (el.dataset.animateDelay) {
          el.style.transitionDelay = el.dataset.animateDelay;
        } else if (entering.length > 1) {
          // Auto-stagger: 0.08s increments for batch entries
          el.style.transitionDelay = `${i * 0.08}s`;
        }
        el.classList.add('animate-visible');
        observer.unobserve(el); // only animate once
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

// Init via astro:page-load in MainLayout (View Transitions compatible)
