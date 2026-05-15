/**
 * Sets --vh CSS custom property to fix mobile browser viewport issues.
 * Usage in CSS: height: calc(var(--vh, 1dvh) * 100);
 */
let cleanup: (() => void) | null = null;

export function initViewportHeight() {
  // Remove previous listeners (View Transitions re-init)
  if (cleanup) {
    cleanup();
    cleanup = null;
  }

  const setVh = () => {
    document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
  };

  setVh();

  window.addEventListener('resize', setVh);
  window.addEventListener('orientationchange', setVh);

  cleanup = () => {
    window.removeEventListener('resize', setVh);
    window.removeEventListener('orientationchange', setVh);
  };
}
