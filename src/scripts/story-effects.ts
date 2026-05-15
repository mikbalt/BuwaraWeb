/**
 * Scroll-driven visual effects for story pages.
 * - Per-word reveal on closing question
 * - Image desaturation when scrolled past
 * Init via astro:page-load (View Transitions compatible).
 */

function initWordReveal() {
  const closingSection = document.querySelector('.closing-section');
  if (!closingSection) return;

  const words = closingSection.querySelectorAll('.reveal-word');
  if (words.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          words.forEach(word => word.classList.add('visible'));
          observer.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: '0px', threshold: 0.3 }
  );

  observer.observe(closingSection);
}

function initImageDesaturation() {
  const snapContainer = document.getElementById('storySnapContainer');
  if (!snapContainer) return;

  const sections = snapContainer.querySelectorAll('.story-section');
  if (sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        const img = entry.target.querySelector('.section-image') as HTMLElement;
        if (!img) return;

        if (entry.isIntersecting) {
          img.style.filter = 'grayscale(0)';
        } else {
          // Only desaturate sections that have been scrolled past (above viewport)
          const rect = entry.boundingClientRect;
          if (rect.bottom < 0) {
            img.style.filter = 'grayscale(0.8)';
          }
        }
      });
    },
    {
      root: snapContainer,
      rootMargin: '0px',
      threshold: [0, 0.5, 1]
    }
  );

  sections.forEach(section => observer.observe(section));
}

export function initStoryEffects() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  initWordReveal();
  initImageDesaturation();
}

// Init via astro:page-load
document.addEventListener('astro:page-load', initStoryEffects);
