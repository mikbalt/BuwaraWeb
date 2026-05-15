/**
 * Lenis smooth scroll — singleton with View Transitions lifecycle.
 * Skips pages with snap scroll containers (story/intro) to avoid conflicts.
 */
import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function initSmoothScroll() {
  // Destroy previous instance (View Transitions re-init)
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Skip on pages with their own snap scroll containers
  if (document.querySelector('.story-snap-container, .intro-container')) return;

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    duration: 1.2,
  });
}
