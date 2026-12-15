import './scroll-motion.css';

const revealTargets = [
  '.partner-signature', '.service-option', '.property-service', '.card', '.thing-item', '.az-tip', '.region-card',
  '.hover-row', '.other-services a', '.guide-points > div', '.local-notes',
  '.guide-layout dl > div', 'main details', '.chapter-intro', '.partners-copy',
  '.section-heading', '.section-title', '.section > h2', '.last-call h2'
].join(', ');

if ('IntersectionObserver' in window) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => {
    const siblings = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (reduceMotion.matches) continue;

      const parent = element.parentElement;
      const order = siblings.get(parent) ?? 0;
      siblings.set(parent, order + 1);
      element.style.setProperty('--reveal-delay', Math.min(order, 3) * 55 + 'ms');
      element.classList.add('scroll-arrival');
    }
  }, { rootMargin: '0px 0px -12px 0px' });

  document.querySelectorAll(revealTargets).forEach(element => observer.observe(element));
}
