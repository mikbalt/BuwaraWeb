/**
 * Shared header hide-on-scroll logic.
 * Hides header when scrolling down, shows when scrolling up or at top.
 */
let cleanup: (() => void) | null = null;

export function initHeaderScroll(selector: string = '.site-header', threshold: number = 50) {
  // Remove previous listener (View Transitions re-init)
  if (cleanup) {
    cleanup();
    cleanup = null;
  }

  const header = document.querySelector(selector) as HTMLElement;
  if (!header) return;

  let lastScrollTop = 0;

  header.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

  const onScroll = () => {
    const scrollTop = window.scrollY;

    if (scrollTop <= threshold) {
      header.style.opacity = '1';
      header.style.transform = 'translateY(0)';
    } else if (scrollTop > lastScrollTop) {
      // Scrolling down
      header.style.opacity = '0';
      header.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up
      header.style.opacity = '1';
      header.style.transform = 'translateY(0)';
    }

    lastScrollTop = scrollTop;
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  cleanup = () => {
    window.removeEventListener('scroll', onScroll);
  };
}

// Init via astro:page-load (View Transitions compatible)
document.addEventListener('astro:page-load', () => initHeaderScroll());
