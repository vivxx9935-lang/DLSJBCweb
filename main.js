document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const mainContent = document.querySelector('main');
  const transitionDuration = 450;
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!mainContent) {
    return;
  }

  if (!reduceMotion) {
    mainContent.style.opacity = '0';
    mainContent.style.transform = 'translateY(8px)';
    mainContent.style.transition = `opacity ${transitionDuration}ms ${easing}, transform ${transitionDuration}ms ${easing}`;

    window.requestAnimationFrame(() => {
      mainContent.style.opacity = '1';
      mainContent.style.transform = 'translateY(0)';
    });
  }

  // enable smooth scrolling for in-page anchors unless user prefers reduced motion
  try { document.documentElement.style.scrollBehavior = reduceMotion ? 'auto' : 'smooth'; } catch (e) {}

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');

    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return;
    }

    const isExternal = link.target === '_blank' || link.rel === 'noopener' || (link.hostname && link.hostname !== window.location.hostname);

    if (isExternal) {
      return;
    }

    link.addEventListener('click', (event) => {
      // respect reduced motion for navigation animation
      if (!href || href.startsWith('#') || reduceMotion) { return; }
      event.preventDefault();
      mainContent.style.opacity = '0';
      mainContent.style.transform = 'translateY(10px)';

      window.setTimeout(() => {
        window.location.href = href;
      }, transitionDuration);
    });
  });

  const toggle = document.querySelector('.theme-toggle');
  const currentTheme = localStorage.getItem('siteTheme');

  // initialize theme toggle with accessible attributes
  if (toggle) {
    const setToggle = (isLight) => {
      toggle.textContent = isLight ? '🌙' : '☀️';
      toggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      toggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    };

    if (currentTheme === 'light') {
      body.classList.add('light-mode');
      setToggle(true);
    } else {
      setToggle(false);
    }

    toggle.addEventListener('click', () => {
      const isLight = body.classList.toggle('light-mode');
      localStorage.setItem('siteTheme', isLight ? 'light' : 'dark');
      setToggle(isLight);
    });
  }
});
