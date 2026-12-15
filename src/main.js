import './pages.js';

const sun = document.querySelector('.desert-sun');
if (sun) {
  sun.disabled = false;
  sun.addEventListener('pointerenter', event => {
    sun.toggleAttribute('data-hovered', event.pointerType !== 'touch');
  });
  sun.addEventListener('pointerleave', () => sun.removeAttribute('data-hovered'));
  sun.addEventListener('click', () => {
    sun.setAttribute('aria-pressed', String(sun.getAttribute('aria-pressed') !== 'true'));
  });
}

const schema = document.createElement('script');
schema.type = 'application/ld+json';
schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':'AutomotiveBusiness',name:'Maverick Recovery & Towing',telephone:'+16028290000',email:'maverick@maverickrecovery.com',address:{'@type':'PostalAddress',streetAddress:'8829 N 143rd Ave',addressLocality:'Waddell',addressRegion:'AZ',postalCode:'85355',addressCountry:'US'},areaServed:'Phoenix metropolitan area',openingHours:'Mo-Su 00:00-23:59'});
document.head.append(schema);
// Preserve links shared when the main menu pointed to homepage sections.
if (document.body.id === 'home') {
  const previousSections = {
    '#private': '/private-service.html',
    '#residential': '/residential-service.html',
    '#commercial': '/commercial-service.html',
    '#faq': '/faq.html',
    '#vehicle-release': '/faq.html#vehicle-release'
  };
  function followPreviousSection() {
    const destination = previousSections[window.location.hash];
    if (destination) window.location.replace(destination);
  }
  followPreviousSection();
  window.addEventListener('hashchange', followPreviousSection);
}

const signature = document.querySelector('.partner-signature');
if (signature) {
  signature.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const bounds = signature.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    signature.style.setProperty('--shine-x', x * 100 + '%');
    signature.style.setProperty('--shine-y', y * 100 + '%');
    signature.style.setProperty('--tilt-x', (0.5 - y) * 6 + 'deg');
    signature.style.setProperty('--tilt-y', (x - 0.5) * 8 + 'deg');
  });
  signature.addEventListener('pointerleave', () => {
    signature.style.removeProperty('--tilt-x');
    signature.style.removeProperty('--tilt-y');
  });
}

function setupFilm(container) {
  const video = container.querySelector('video');
  const button = container.querySelector('button');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  let wantsPlayback = !reducedMotion.matches;

  function updateControl() {
    button.classList.toggle('playing', !video.paused);
    button.setAttribute('aria-label', video.paused ? 'Play animation' : 'Pause animation');
  }

  function syncPlayback() {
    if (!inView || document.hidden || !wantsPlayback) {
      video.pause();
      return;
    }
    // Browsers in low-power mode may require a tap before playing muted media.
    video.play().catch(updateControl);
  }

  video.addEventListener('playing', updateControl);
  video.addEventListener('pause', updateControl);
  video.addEventListener('error', () => { button.hidden = true; });
  button.hidden = false;
  button.addEventListener('click', () => {
    wantsPlayback = video.paused;
    syncPlayback();
  });
  reducedMotion.addEventListener('change', () => {
    wantsPlayback = !reducedMotion.matches;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(container);
}

document.querySelectorAll('.roadside-film').forEach(setupFilm);
