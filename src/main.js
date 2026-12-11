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
