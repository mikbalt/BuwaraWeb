/**
 * Custom cursor — dot follows mouse, ring follows with damping.
 * Ring expands on interactive element hover.
 * Only active on pointer: fine devices (desktop).
 */
export function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.querySelector('.cursor-dot') as HTMLElement;
  const ring = document.querySelector('.cursor-ring') as HTMLElement;
  if (!dot || !ring) return;

  // Prevent re-init (View Transitions guard)
  if (dot.dataset.cursorInit) return;
  dot.dataset.cursorInit = '1';

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let visible = false;

  const interactiveSelector = 'a, button, [role="button"], .story-card, .related-card, .chip';

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;

    // Show cursor on first move
    if (!visible) {
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      ringX = mouseX;
      ringY = mouseY;
    }
  });

  // Hide when mouse leaves window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    visible = false;
  });
  document.addEventListener('mouseenter', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    ringX = mouseX;
    ringY = mouseY;
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    visible = true;
  });

  // Event delegation for hover expand
  document.addEventListener('mouseover', (e) => {
    if ((e.target as Element).closest(interactiveSelector)) {
      ring.classList.add('cursor-expand');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if ((e.target as Element).closest(interactiveSelector)) {
      ring.classList.remove('cursor-expand');
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
    requestAnimationFrame(animateRing);
  }

  requestAnimationFrame(animateRing);
}
