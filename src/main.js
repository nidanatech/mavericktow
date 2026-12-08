import './menu.js';

document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#partnership')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = 'Name / company: '+data.get('name')+'\nEmail: '+data.get('email')+'\nPhone: '+data.get('phone')+'\n\n'+data.get('message');
  window.location.href = 'mailto:admin@mavericktow.com?subject='+encodeURIComponent('Property partnership inquiry')+'&body='+encodeURIComponent(body);
  document.querySelector('#form-status').textContent = 'Your email app will open. Send the prepared email to complete your inquiry.';
});
const schema = document.createElement('script');
schema.type = 'application/ld+json';
schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':'AutomotiveBusiness',name:'Maverick Recovery & Towing',telephone:'+16028290000',email:'admin@mavericktow.com',address:{'@type':'PostalAddress',streetAddress:'8829 N 143rd Ave',addressLocality:'Waddell',addressRegion:'AZ',postalCode:'85355',addressCountry:'US'},areaServed:'Phoenix metropolitan area',openingHours:'Mo-Su 00:00-23:59'});
document.head.append(schema);
// Preserve links shared when the main menu pointed to homepage sections.
if (document.body.id === 'home') {
  const previousSections = {
    '#private': '/private-service.html',
    '#residential': '/residential-service.html',
    '#commercial': '/commercial-service.html',
    '#partners': '/property-partners.html',
    '#partnership': '/property-partners.html#partnership',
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
