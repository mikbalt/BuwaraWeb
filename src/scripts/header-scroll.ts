/**
 * Shared header hide-on-scroll logic.
 * Hides header when scrolling down, shows when scrolling up or at top.
 */
export function initHeaderScroll(selector: string = '.site-header', threshold: number = 50) {
  const header = document.querySelector(selector) as HTMLElement;
  if (!header) return;

  let lastScrollTop = 0;

  header.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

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
  }, { passive: true });
}

// Auto-init
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initHeaderScroll());
  } else {
    initHeaderScroll();
  }
}
