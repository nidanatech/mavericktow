import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const motion = gsap.matchMedia();
const truckImages = [...document.querySelectorAll('.truck img')];
Promise.all(truckImages.map(image => image.decode().catch(() => {}))).then(() => {
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const arrival = gsap.timeline();
    arrival.fromTo('.truck', {xPercent:-150, opacity:0}, {
      xPercent:0, opacity:1, duration:2.4, ease:'power2.out'
    }, 0);
    arrival.fromTo('.wheel .sprite', {rotation:-540}, {
      rotation:0, duration:2.4, ease:'power2.out'
    }, 0);
    arrival.fromTo('.hero-copy', {y:25, opacity:0}, {
      y:0, opacity:1, duration:0.8
    }, 0.2);
    arrival.to('.rig-body', {y:3, duration:0.12, yoyo:true, repeat:3}, 2.1);

    const drive = gsap.timeline({scrollTrigger:{
      trigger:'.hero', start:'top top',
      end:() => '+=' + window.innerHeight,
      pin:true, scrub:0.6, invalidateOnRefresh:true
    }});
    drive.fromTo('.rig-boom', {rotation:12}, {
      rotation:-14, ease:'none', duration:1
    }, 0);
    drive.to('.sun-haze', {y:-18, ease:'none', duration:1}, 0);
    const sunlight = gsap.to('.sun-haze', {
      opacity:0.9, scale:1.06, duration:7, repeat:-1, yoyo:true, ease:'sine.inOut'
    });
    drive.to('.scroll-progress', {scaleX:1, ease:'none', duration:1}, 0);

    const replay = () => arrival.restart();
    const replayButton = document.querySelector('.replay');
    replayButton.addEventListener('click', replay);
    gsap.utils.toArray('.services article, .section-heading, .photo-section>div').forEach(element => {
      gsap.from(element, {y:35,opacity:0,duration:0.8,
        scrollTrigger:{trigger:element,start:'top 90%',once:true}});
    });
    gsap.fromTo('.photo-section img', {yPercent:-4}, {
      yPercent:4, ease:'none',
      scrollTrigger:{trigger:'.photo-section', start:'top bottom', end:'bottom top', scrub:true}
    });
    return () => {
      sunlight.kill();
      replayButton.removeEventListener('click', replay);
    };
  });
  ScrollTrigger.refresh();
});
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#partnership').addEventListener('submit', event => {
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

function initSandAnimation(sectionSelector, canvasSelector, options = {}) {
  const canvas = document.querySelector(canvasSelector);
  const section = document.querySelector(sectionSelector);
  if (!canvas || !section) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const {
    densityDivisor = 14,
    maxParticles = 110,
    minParticles = 40,
    alphaScale = 1,
    speedScale = 1
  } = options;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let visible = false;

  const palette = [
    'rgba(255, 224, 166, ',
    'rgba(235, 191, 132, ',
    'rgba(214, 165, 108, ',
    'rgba(255, 240, 206, '
  ];

  function createParticle(randomX = true) {
    const isGroundSand = Math.random() < 0.62;
    const y = isGroundSand
      ? height * (0.48 + Math.random() * 0.52)
      : height * (0.1 + Math.random() * 0.5);
    return {
      x: randomX ? Math.random() * width : -12 - Math.random() * 40,
      y,
      r: isGroundSand ? 0.8 + Math.random() * 1.9 : 1.1 + Math.random() * 2.2,
      vx: (isGroundSand ? 1.1 + Math.random() * 2.1 : 0.45 + Math.random() * 1.0) * speedScale,
      vy: (Math.random() - 0.55) * 0.35,
      alpha: (isGroundSand ? 0.22 + Math.random() * 0.45 : 0.14 + Math.random() * 0.28) * alphaScale,
      color: palette[Math.floor(Math.random() * palette.length)],
      phase: Math.random() * Math.PI * 2,
      waveAmp: 0.15 + Math.random() * 0.45,
      streak: isGroundSand && Math.random() < 0.45 ? 4 + Math.random() * 10 : 0
    };
  }

  function resize() {
    const rect = section.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(maxParticles, Math.max(minParticles, Math.floor(width / densityDivisor)));
    particles = Array.from({ length: targetCount }, () => createParticle(true));
  }

  let tick = 0;
  function frame() {
    if (!visible) {
      rafId = null;
      return;
    }
    tick += 0.016;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy + Math.sin(tick * 1.4 + p.phase) * p.waveAmp;

      if (p.x > width + 20 || p.y < -10 || p.y > height + 10) {
        particles[i] = createParticle(false);
        continue;
      }

      if (p.streak > 0) {
        ctx.strokeStyle = `${p.color}${(p.alpha * 0.75).toFixed(2)})`;
        ctx.lineWidth = p.r * 0.85;
        ctx.beginPath();
        ctx.moveTo(p.x - p.streak, p.y + 0.5);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else {
        ctx.fillStyle = `${p.color}${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(section);

  const io = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !rafId) {
      rafId = requestAnimationFrame(frame);
    }
  }, { threshold: 0.05 });
  io.observe(section);
}

initSandAnimation('.photo-section', '.sand-canvas');
initSandAnimation('.hero', '.hero-sand-canvas', {
  densityDivisor: 22,
  maxParticles: 65,
  minParticles: 28,
  alphaScale: 0.6,
  speedScale: 0.85
});

function initAreaChecker() {
  const form = document.querySelector('#area-checker');
  const input = document.querySelector('#area-input');
  const chips = [...document.querySelectorAll('.area-chips button')];
  const modal = document.querySelector('#area-modal');
  const closeBtn = document.querySelector('.area-modal-close');
  const title = document.querySelector('#area-modal-title');
  const desc = document.querySelector('#area-modal-desc');
  const callBtn = document.querySelector('#area-modal-call');
  const gpsBtn = document.querySelector('#gps-btn');
  const gpsRow = document.querySelector('#area-modal-gps-row');
  const gpsText = document.querySelector('#area-modal-gps');

  if (!form || !modal) return;

  const cities = [
    { name: 'Buckeye', zips: ['85326', '85396'] },
    { name: 'Waddell', zips: ['85355'], home: true },
    { name: 'Surprise', zips: ['85374', '85378', '85379', '85387', '85388'] },
    { name: 'Goodyear', zips: ['85338', '85395'] },
    { name: 'Avondale', zips: ['85323', '85392'] },
    { name: 'Peoria', zips: ['85345', '85381', '85382', '85383'] },
    { name: 'Glendale', zips: ['85301', '85302', '85304', '85306', '85308'] },
    { name: 'Phoenix', zips: ['850'] },
    { name: 'Scottsdale', zips: ['85250', '85251', '85254', '85255', '85257', '85258', '85260'] },
    { name: 'Tempe', zips: ['85281', '85282', '85283', '85284'] },
    { name: 'Mesa', zips: ['85201', '85202', '85203', '85204', '85205', '85206', '85207'] },
    { name: 'Chandler', zips: ['85224', '85225', '85226', '85248', '85249'] },
    { name: 'Gilbert', zips: ['85233', '85234', '85295', '85296', '85297'] },
    { name: 'Sun City', zips: ['85351', '85373', '85375'] },
    { name: 'El Mirage', zips: ['85335'] },
    { name: 'Litchfield Park', zips: ['85340'] },
    { name: 'Tolleson', zips: ['85353'] },
    { name: 'Youngtown', zips: ['85363'] },
    { name: 'Paradise Valley', zips: ['85253'] },
    { name: 'Fountain Hills', zips: ['85268'] },
    { name: 'Queen Creek', zips: ['85142'] },
    { name: 'Cave Creek', zips: ['85331'] },
    { name: 'Anthem', zips: ['85086'] }
  ];

  function openPopup(rawQuery, customGps = null) {
    const query = rawQuery.trim();
    if (!query && !customGps) return;
    if (gpsRow) gpsRow.hidden = !customGps;
    if (customGps && gpsText) {
      gpsText.textContent = customGps;
      title.textContent = 'We got your GPS coordinates.';
      desc.textContent = 'Share these exact coordinates when you call dispatch so our driver can locate you quickly anywhere in Metro Phoenix.';
      callBtn.innerHTML = `Call 602.829.0000 <span>↗</span>`;
      if (!modal.open) modal.showModal();
      return;
    }
    const lower = query.toLowerCase();

    const match =
      cities.find(c => c.name.toLowerCase() === lower || c.zips.some(z => lower.startsWith(z))) ||
      cities.find(c => lower.includes(c.name.toLowerCase()));

    const matchedName = match ? match.name : null;

    chips.forEach(chip => {
      chip.classList.toggle('active', chip.dataset.city.toLowerCase() === (matchedName || '').toLowerCase());
    });

    if (matchedName) {
      title.textContent = `We got you covered in ${matchedName}.`;
      desc.textContent =
        matchedName === 'Waddell'
          ? 'You are right near our Waddell home base. Call 24/7 dispatch for immediate towing, roadside assistance, or vehicle recovery.'
          : `Our trucks serve ${matchedName} 24/7 from our Waddell base. Call dispatch with your location to confirm availability and get an estimate.`;
      callBtn.innerHTML = `Call 602.829.0000 <span>↗</span>`;
    } else if (/^85[0-3]\d{2}$/.test(lower)) {
      title.textContent = `We got you covered in ${query}.`;
      desc.textContent = 'That ZIP code is within our Metro Phoenix service area. Call dispatch with your cross-streets to arrange help and get an estimate.';
      callBtn.innerHTML = `Call 602.829.0000 <span>↗</span>`;
    } else {
      title.textContent = `Checking "${query}"? Call us directly.`;
      desc.textContent = 'We serve the Phoenix metropolitan area from Waddell, AZ. Call 602.829.0000 and dispatch will confirm availability for your exact spot.';
      callBtn.innerHTML = `Call 602.829.0000 <span>↗</span>`;
    }

    if (!modal.open) {
      modal.showModal();
    }
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.city;
      openPopup(chip.dataset.city);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    openPopup(input.value);
  });

  if (gpsBtn) {
    gpsBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        openPopup('', 'Unavailable on this device — share nearest cross-streets');
        return;
      }
      gpsBtn.disabled = true;
      gpsBtn.textContent = 'Locating…';
      navigator.geolocation.getCurrentPosition(
        pos => {
          const lat = pos.coords.latitude.toFixed(5);
          const lng = pos.coords.longitude.toFixed(5);
          gpsBtn.disabled = false;
          gpsBtn.textContent = 'Use GPS';
          openPopup('', `${lat}, ${lng}`);
        },
        () => {
          gpsBtn.disabled = false;
          gpsBtn.textContent = 'Use GPS';
          openPopup('', 'Location permission denied — share cross-streets');
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });
  }

  closeBtn.addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.close();
  });
}

initAreaChecker();
