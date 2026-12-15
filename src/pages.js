import './menu.js';
import './scroll-motion.js';

const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// The sticky header keeps dispatch accessible while the footer links are visible.
const floatingCall = document.querySelector('.floating-call, .mobile-call');
const footer = document.querySelector('.site-footer');
if (footer && floatingCall) {
  new IntersectionObserver(([entry]) => {
    floatingCall.toggleAttribute('hidden', entry.isIntersecting);
  }).observe(footer);
}

const partnershipForm = document.querySelector('#partnership');
if (partnershipForm) {
  partnershipForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body =
      'Name / company: ' + data.get('name') +
      '\nEmail: ' + data.get('email') +
      '\nPhone: ' + data.get('phone') +
      '\n\n' + data.get('message');
    window.location.href =
      'mailto:maverick@maverickrecovery.com?subject=' +
      encodeURIComponent('Property partnership inquiry') +
      '&body=' +
      encodeURIComponent(body);
    const status = document.querySelector('#form-status');
    if (status) {
      status.textContent = 'Your email app will open. Send the prepared email to complete your inquiry.';
    }
  });
}

const areaForm = document.querySelector('#area-checker');
const areaModal = document.querySelector('#area-modal');
if (areaForm && areaModal) {
  const input = document.querySelector('#area-input');
  const chips = [...document.querySelectorAll('.area-chips button')];
  const closeBtn = document.querySelector('.area-modal-close');
  const title = document.querySelector('#area-modal-title');
  const desc = document.querySelector('#area-modal-desc');
  const gpsBtn = document.querySelector('#gps-btn');
  const gpsRow = document.querySelector('#area-modal-gps-row');
  const gpsText = document.querySelector('#area-modal-gps');

  const cities = [
    { name: 'Buckeye', zips: ['85326', '85396'] },
    { name: 'Waddell', zips: ['85355'] },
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

  const openPopup = (rawQuery, customGps = null) => {
    const query = rawQuery.trim();
    if (!query && !customGps) return;
    if (gpsRow) gpsRow.hidden = !customGps;
    if (customGps && gpsText) {
      gpsText.textContent = customGps;
      title.textContent = 'We got your GPS coordinates.';
      desc.textContent = 'Share these exact coordinates when you call dispatch so our driver can locate you quickly anywhere in Metro Phoenix.';
      if (!areaModal.open) areaModal.showModal();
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
    } else if (/^85[0-3]\d{2}$/.test(lower)) {
      title.textContent = `We got you covered in ${query}.`;
      desc.textContent = 'That ZIP code is within our Metro Phoenix service area. Call dispatch with your cross-streets to arrange help and get an estimate.';
    } else {
      title.textContent = `Checking "${query}"? Call us directly.`;
      desc.textContent = 'We serve the entire Phoenix metropolitan area. Call 602-829-0000 and dispatch will confirm availability for your exact spot.';
    }

    if (!areaModal.open) areaModal.showModal();
  };

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (input) input.value = chip.dataset.city;
      openPopup(chip.dataset.city);
    });
  });

  areaForm.addEventListener('submit', e => {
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

  closeBtn.addEventListener('click', () => areaModal.close());
  areaModal.addEventListener('click', e => {
    if (e.target === areaModal) areaModal.close();
  });
}


function initSandAnimation(canvas) {
  const section = canvas.closest('section');
  const home = canvas.classList.contains('hero-sand-canvas');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let visible = false;
  let lastFrame = 0;

  const palette = [
    'rgba(255, 224, 166, ',
    'rgba(235, 191, 132, ',
    'rgba(214, 165, 108, ',
    'rgba(255, 240, 206, '
  ];

  function createParticle(randomX = true) {
    const isGroundSand = Math.random() < 0.6;
    return {
      x: randomX ? Math.random() * width : -12 - Math.random() * 35,
      y: height * (home
        ? (isGroundSand ? .48 + Math.random() * .52 : .1 + Math.random() * .5)
        : Math.random()),
      r: isGroundSand ? 0.8 + Math.random() * 1.7 : 1.0 + Math.random() * 2.0,
      vx: (isGroundSand ? 0.9 + Math.random() * 1.7 : 0.4 + Math.random() * 0.9),
      vy: (Math.random() - 0.55) * 0.3,
      alpha: (isGroundSand ? 0.14 + Math.random() * 0.28 : 0.1 + Math.random() * 0.2),
      color: palette[Math.floor(Math.random() * palette.length)],
      phase: Math.random() * Math.PI * 2,
      waveAmp: 0.15 + Math.random() * 0.35,
      streak: isGroundSand && Math.random() < 0.4 ? 4 + Math.random() * 9 : 0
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
    const targetCount = Math.min(60, Math.max(24, Math.floor(width / 22)));
    particles = Array.from({ length: targetCount }, () => createParticle(true));
  }

  let tick = 0;
  function frame(now) {
    const elapsed = lastFrame ? Math.min(now - lastFrame, 48) : 16.67;
    const step = elapsed / 16.67 * (home ? .85 : 1);
    lastFrame = now;
    tick += elapsed / 1000;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx * step;
      p.y += (p.vy + Math.sin(tick * 1.4 + p.phase) * p.waveAmp) * step;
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

  function updatePlayback() {
    const playing = visible && !document.hidden && !motion.matches;
    if (home) section.classList.toggle('desert-in-view', playing);
    if (playing && rafId === null) rafId = requestAnimationFrame(frame);
    if (!playing && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
      lastFrame = 0;
    }
  }
  motion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  resize();
  new ResizeObserver(resize).observe(section);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    updatePlayback();
  }, { threshold: 0.05 }).observe(section);
}

document.querySelectorAll('.hero-sand-canvas, .page-sand-canvas').forEach(initSandAnimation);
