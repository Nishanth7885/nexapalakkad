/* ==========================================================================
   NEXA Palakkad — site script
   Static, no build step, no backend. Enquiries hand off to WhatsApp/phone.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. SITE CONFIG
   Everything the page shows is read from here, so one edit updates the whole
   site. `phones[0]` is the number every Call button dials and the one used
   for WhatsApp; the rest are listed as alternates.
   -------------------------------------------------------------------------- */
const SITE = {
  brand: 'NEXA',
  place: 'Palakkad',
  domain: 'nexapalakkad.in',

  phones: [
    { display: '+91 94950 58099', dial: '+919495058099' },
    { display: '+91 94468 58280', dial: '+919446858280' },
  ],
  whatsapp: '919495058099',        // country code + number, digits only
  email: 'enquiry@nexapalakkad.in',

  hours: '7:30 AM – 9:30 PM · All days',

  // From the showroom's Google listing. `count` is null because the listing
  // doesn't publish a review total — the UI omits it rather than inventing one.
  rating: { score: 4.7, outOf: 5, count: null, url: 'https://maps.app.goo.gl/VEGkTTDZ7E7ZBFUX6' },

  // Single showroom. Map links use raw coordinates rather than a place-name
  // search, so the embed drops a pin without labelling the business.
  showroom: {
    name: 'NEXA Palakkad',
    type: 'Sales · Showroom',
    address: 'Orchid Mall, Calicut Bypass Road (NH 966), Sekharipuram, Kalpathy, Palakkad, Kerala 678010',
    landmark: 'Near Victoria College',
    short: 'Kalpathy, Palakkad',
    lat: 10.7876544,
    lng: 76.6543358,
    maps: 'https://maps.app.goo.gl/VEGkTTDZ7E7ZBFUX6',
    embed: 'https://maps.google.com/maps?q=10.7876544,76.6543358&hl=en&z=17&t=m&output=embed',
  },
};

/** Primary number — what Call buttons dial. */
const PHONE = SITE.phones[0];

/* --------------------------------------------------------------------------
   2. PHOTOGRAPHY
   One entry per model — the only place file paths live, so swapping a photo
   is a one-line change. Extensions differ because they mirror each file's
   real format; renaming without converting would break on GitHub Pages.

   focus  — object-position for the crop. NEXA's studio shots place the car
            right of centre, so the default pulls the frame that way.
   light  — set true only for a white-background press shot, which gets the
            light plate + multiply treatment instead of the dark stage.
   -------------------------------------------------------------------------- */
const CAR_IMAGES = {
  'e-vitara':     { file: 'assets/img/cars/e-vitara.png',      focus: '66% 50%' },
  'grand-vitara': { file: 'assets/img/cars/grand-vitara.png',  focus: '66% 50%' },
  'fronx':        { file: 'assets/img/cars/fronx.png',         focus: '66% 50%' },
  'jimny':        { file: 'assets/img/cars/jimny.png',         focus: '66% 50%' },
  'baleno':       { file: 'assets/img/cars/baleno.png',        focus: '66% 50%' },
  'xl6':          { file: 'assets/img/cars/xl6.png',           focus: '66% 50%' },
  'invicto':      { file: 'assets/img/cars/invicto.png',       focus: '66% 50%' },
};

/**
 * Photographs of the showroom itself. Leave empty and the locations section
 * renders the map alone; add entries and a gallery appears beneath it. The
 * first photo spans the full width.
 *
 * These are user-contributed and landlord-published photos of the premises,
 * not the dealership's own copyright — worth replacing with in-house shots.
 */
const SHOWROOM_PHOTOS = [
  { file: 'assets/img/showroom/showroom-1.jpg', alt: 'The NEXA Palakkad showroom frontage on the Calicut bypass road' },
  { file: 'assets/img/showroom/showroom-2.jpg', alt: 'NEXA Palakkad showroom entrance in daylight' },
  { file: 'assets/img/showroom/showroom-3.jpg', alt: 'The showroom building seen from the highway' },
];

/* --------------------------------------------------------------------------
   3. THE RANGE
   Deliberately no prices. Pricing moves with variant, offers and the month,
   so every model routes to a call or a WhatsApp chat instead of a number that
   goes stale on the page.
   -------------------------------------------------------------------------- */
const CARS = [
  {
    slug: 'e-vitara',
    name: 'e VITARA',
    tagline: 'Born electric. Built to lead.',
    blurb:
      'NEXA\'s first born-electric SUV, on the dedicated HEARTECT-e platform. Up to 543 km of certified range, DC fast charging and a cabin that feels a segment above.',
    categories: ['electric', 'suv'],
    segment: 'Electric SUV',
    badge: { label: 'All Electric', cls: 'badge--ev' },
    headline: { icon: 'battery-charging', value: '543 km', label: 'Certified range' },
    chips: [
      { icon: 'zap', text: '49 / 61 kWh' },
      { icon: 'gauge', text: 'Up to 174 PS' },
      { icon: 'users', text: '5 Seater' },
    ],
    specs: {
      'Battery': '49 kWh / 61 kWh LFP',
      'Certified range': '440 – 543 km (ARAI)',
      'Max power': 'Up to 174 PS',
      'Drivetrain': 'Front-wheel drive (AWD on select trims)',
      'Charging': 'DC fast charge + 7 kW / 11 kW AC home charging',
      'Seating': '5',
      'Platform': 'HEARTECT-e',
    },
    highlights: [
      'Dedicated EV platform with a low, flat floor',
      '10.1" infotainment with wireless Android Auto & Apple CarPlay',
      'Level 2 ADAS suite',
      'Vehicle-to-Load power output',
      '7 airbags as standard',
    ],
    colors: ['Nexa Blue', 'Splendid Silver', 'Arctic White', 'Bluish Black', 'Land Breeze Green'],
  },
  {
    slug: 'grand-vitara',
    name: 'Grand Vitara',
    tagline: 'The midsize SUV, perfected.',
    blurb:
      'India\'s most efficient midsize SUV. Intelligent Electric Hybrid returns up to 27.97 kmpl, while AllGrip Select adds genuine all-wheel-drive capability.',
    categories: ['suv', 'hybrid'],
    segment: 'Midsize SUV',
    badge: { label: 'Strong Hybrid', cls: 'badge--hyb' },
    headline: { icon: 'leaf', value: '27.97 kmpl', label: 'Certified mileage' },
    chips: [
      { icon: 'fuel', text: 'Hybrid · CNG' },
      { icon: 'mountain', text: 'AllGrip AWD' },
      { icon: 'users', text: '5 Seater' },
    ],
    specs: {
      'Engine': '1.5L Intelligent Electric Hybrid / 1.5L K15C Smart Hybrid',
      'Certified mileage': 'Up to 27.97 kmpl (Strong Hybrid)',
      'Transmission': '5MT / 6AT / e-CVT',
      'Drivetrain': '2WD · AllGrip Select AWD',
      'Fuel options': 'Petrol · Strong Hybrid · S-CNG',
      'Seating': '5',
      'Boot space': '373 litres',
    },
    highlights: [
      'Self-charging Intelligent Electric Hybrid — EV mode in city traffic',
      'Panoramic sunrise-red sunroof',
      'HeadsUp Display with 360° view camera',
      'Level 2 ADAS on select variants',
      '6 airbags standard across the range',
    ],
    colors: ['Nexa Blue', 'Splendid Silver', 'Opulent Red', 'Grandeur Grey', 'Arctic White', 'Celestial Blue'],
  },
  {
    slug: 'fronx',
    name: 'FRONX',
    tagline: 'Turbocharged. Unmistakable.',
    blurb:
      'A crossover with real presence and a 1.0L Boosterjet turbo under the bonnet. NEXA\'s best-seller, and the easiest way into the range.',
    categories: ['suv'],
    segment: 'Crossover SUV',
    badge: { label: 'Best Seller', cls: 'badge--new' },
    headline: { icon: 'gauge', value: '22.89 kmpl', label: 'Certified mileage' },
    chips: [
      { icon: 'wind', text: '1.0L Boosterjet' },
      { icon: 'fuel', text: 'Petrol · CNG' },
      { icon: 'users', text: '5 Seater' },
    ],
    specs: {
      'Engine': '1.0L Boosterjet Turbo / 1.2L Dual VVT',
      'Certified mileage': '20.01 – 22.89 kmpl · 28.51 km/kg (S-CNG)',
      'Transmission': '5MT / 5AMT / 6AT',
      'Max power': 'Up to 100 PS',
      'Fuel options': 'Petrol · S-CNG',
      'Seating': '5',
      'Ground clearance': '190 mm',
    },
    highlights: [
      'Crossover stance with 190 mm ground clearance',
      '9" SmartPlay Pro+ with wireless smartphone mirroring',
      'HeadsUp Display and 360° view camera',
      'Suzuki Connect with 40+ connected features',
      '6 airbags standard',
    ],
    colors: ['Nexa Blue', 'Opulent Red', 'Splendid Silver', 'Earthen Brown', 'Bluish Black', 'Arctic White'],
  },
  {
    slug: 'jimny',
    name: 'Jimny',
    tagline: 'The legend, with five doors.',
    blurb:
      'A proper ladder-frame 4x4 with AllGrip Pro and a low-range transfer case. Built for the Western Ghats, civilised enough for the school run.',
    categories: ['suv'],
    segment: 'Lifestyle 4x4',
    badge: { label: 'AllGrip Pro 4x4', cls: 'badge--dark' },
    headline: { icon: 'mountain', value: '4x4', label: 'Low-range transfer case' },
    chips: [
      { icon: 'cog', text: 'Ladder frame' },
      { icon: 'compass', text: '210 mm GC' },
      { icon: 'users', text: '4 Seater' },
    ],
    specs: {
      'Engine': '1.5L K15B Petrol',
      'Certified mileage': '16.00 – 16.94 kmpl',
      'Transmission': '5MT / 4AT',
      'Drivetrain': 'AllGrip Pro 4WD with low-range transfer case',
      'Ground clearance': '210 mm',
      'Seating': '4',
      'Approach / departure': '36° / 50°',
    },
    highlights: [
      'Ladder-frame chassis with 3-link rigid axle suspension',
      'AllGrip Pro with 2H / 4H / 4L transfer case',
      'Brake LSD traction control and hill descent control',
      'Washable, hose-friendly rear cabin',
      '6 airbags standard',
    ],
    colors: ['Kinetic Yellow', 'Sizzling Red', 'Bluish Black', 'Granite Grey', 'Nexa Blue', 'Pearl Arctic White'],
  },
  {
    slug: 'baleno',
    name: 'Baleno',
    tagline: 'Premium, redefined.',
    blurb:
      'The hatchback that made NEXA. NEXTWAVE styling, a segment-leading cabin and DualJet efficiency that keeps running costs remarkably low.',
    categories: ['hatchback'],
    segment: 'Premium Hatchback',
    badge: null,
    headline: { icon: 'leaf', value: '30.61 km/kg', label: 'S-CNG efficiency' },
    chips: [
      { icon: 'fuel', text: 'Petrol · CNG' },
      { icon: 'gauge', text: '22.35 kmpl' },
      { icon: 'users', text: '5 Seater' },
    ],
    specs: {
      'Engine': '1.2L DualJet Dual VVT with Idle Start-Stop',
      'Certified mileage': '22.35 kmpl · 30.61 km/kg (S-CNG)',
      'Transmission': '5MT / 5AMT',
      'Max power': '90 PS',
      'Fuel options': 'Petrol · S-CNG',
      'Seating': '5',
      'Boot space': '318 litres',
    },
    highlights: [
      '9" SmartPlay Pro+ with wireless Android Auto & Apple CarPlay',
      'HeadsUp Display — a first in its segment',
      '360° view camera',
      'Arkamys-tuned surround sense audio',
      '6 airbags standard',
    ],
    colors: ['Nexa Blue', 'Luxe Beige', 'Opulent Red', 'Splendid Silver', 'Grandeur Grey', 'Arctic White'],
  },
  {
    slug: 'xl6',
    name: 'XL6',
    tagline: 'Six seats. No compromises.',
    blurb:
      'Captain seats in the middle row, a Smart Hybrid 1.5L up front and a cabin built around long Kerala drives. The premium MPV that travels well.',
    categories: ['mpv'],
    segment: 'Premium MPV',
    badge: { label: 'Captain Seats', cls: 'badge--dark' },
    headline: { icon: 'armchair', value: '6 Seats', label: 'Captain second row' },
    chips: [
      { icon: 'fuel', text: 'Petrol · CNG' },
      { icon: 'gauge', text: '20.97 kmpl' },
      { icon: 'snowflake', text: 'Rear AC vents' },
    ],
    specs: {
      'Engine': '1.5L K15C Smart Hybrid Dual VVT',
      'Certified mileage': '20.97 kmpl · 26.32 km/kg (S-CNG)',
      'Transmission': '5MT / 6AT',
      'Max power': '103 PS',
      'Fuel options': 'Petrol · S-CNG',
      'Seating': '6 (captain second row)',
      'Ground clearance': '180 mm',
    },
    highlights: [
      'Second-row captain seats with retractable armrests',
      '360° view camera and HeadsUp Display',
      '6-speed torque converter automatic',
      'Ventilated front seats',
      '6 airbags standard',
    ],
    colors: ['Nexa Blue', 'Splendid Silver', 'Grandeur Grey', 'Brave Khaki', 'Opulent Red', 'Arctic White'],
  },
  {
    slug: 'invicto',
    name: 'Invicto',
    tagline: 'The flagship.',
    blurb:
      'NEXA\'s most luxurious car. A 2.0L Intelligent Electric Hybrid, a 7- or 8-seat cabin finished in soft-touch materials, and 23.24 kmpl to go with it.',
    categories: ['mpv', 'hybrid'],
    segment: 'Flagship MPV',
    badge: { label: 'Flagship', cls: 'badge--hyb' },
    headline: { icon: 'crown', value: '23.24 kmpl', label: 'Strong Hybrid efficiency' },
    chips: [
      { icon: 'zap', text: '2.0L Hybrid' },
      { icon: 'users', text: '7 / 8 Seater' },
      { icon: 'sun', text: 'Panoramic roof' },
    ],
    specs: {
      'Engine': '2.0L Intelligent Electric Hybrid (TNGA)',
      'Certified mileage': '23.24 kmpl',
      'Transmission': 'e-Drive Transmission (e-CVT)',
      'Max power': '186 PS (system)',
      'Seating': '7 or 8',
      'Drivetrain': 'Front-wheel drive',
      'Boot space': '239 litres (3rd row up)',
    },
    highlights: [
      'Self-charging Intelligent Electric Hybrid with EV drive mode',
      'Second-row ottoman seats with one-touch tumble',
      'Panoramic sunroof and ambient lighting',
      'Advanced 6-airbag safety suite with 360° view',
      'Suzuki Connect with remote climate control',
    ],
    colors: ['Nexa Blue', 'Mystic White', 'Majestic Silver', 'Stellar Bronze', 'Mystique Black'],
  },
];

const FILTERS = [
  { id: 'all',        label: 'All Models' },
  { id: 'suv',        label: 'SUV' },
  { id: 'hatchback',  label: 'Hatchback' },
  { id: 'mpv',        label: 'MPV' },
  { id: 'hybrid',     label: 'Hybrid' },
  { id: 'electric',   label: 'Electric' },
];

/* --------------------------------------------------------------------------
   4. HELPERS
   -------------------------------------------------------------------------- */

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const carBySlug = (slug) => CARS.find((c) => c.slug === slug);

/**
 * The photo stage for one model: the class list for the plate and the <img>
 * markup, including a fallback that flips to the light plate if the file 404s.
 */
function stage(slug, alt, extraClass = '', eager = false) {
  const img = CAR_IMAGES[slug] || {};
  const src = img.file || '';
  const cls = `car-stage ${img.light ? 'car-stage--light' : ''} ${extraClass}`.trim();

  // On a missing file, swap to the placeholder and switch the plate to light,
  // since the stand-in artwork is drawn on a pale background.
  const fallback =
    "this.onerror=null;this.src='" + PLACEHOLDER + "';" +
    "this.closest('.car-stage').classList.add('car-stage--light');" +
    "this.style.mixBlendMode='normal';this.style.objectFit='contain';";

  return `
    <div class="${cls}" style="--focus:${img.focus || 'center'}">
      <img src="${src}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}
           decoding="async" onerror="${fallback}">
    </div>`;
}

/** Inline SVG stand-in so a missing photo still reads as a car card. */
const PLACEHOLDER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
       <rect width="640" height="400" fill="#F3F5F9"/>
       <g fill="none" stroke="#B9C2D4" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
         <path d="M132 246h376M170 246l24-70a34 34 0 0 1 32-23h188a34 34 0 0 1 32 23l24 70"/>
         <circle cx="212" cy="262" r="26"/><circle cx="428" cy="262" r="26"/>
       </g>
     </svg>`
  );

/** Renders Lucide icons into any newly-injected markup. */
function icons() {
  if (window.lucide) window.lucide.createIcons();
}

/** Builds a wa.me deep link with a pre-filled message. */
function waLink(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** The standard test-drive message, optionally for a named model. */
function testDriveMsg(model) {
  return model
    ? `Hi ${SITE.brand} ${SITE.place}, I'd like to book a test drive for the ${model}. When would suit?`
    : `Hi ${SITE.brand} ${SITE.place}, I'd like to book a test drive. When would suit?`;
}

/** Five stars with a partial fill for the fractional part of the score. */
function starRow(score, size = 16) {
  return Array.from({ length: 5 }, (_, i) => {
    const fill = Math.max(0, Math.min(1, score - i)) * 100;
    return `
      <span class="relative inline-block" style="width:${size}px;height:${size}px">
        <i data-lucide="star" class="absolute inset-0 text-white/20" style="width:${size}px;height:${size}px"></i>
        <span class="absolute inset-0 overflow-hidden" style="width:${fill}%">
          <i data-lucide="star" class="text-[#F5B841]" style="width:${size}px;height:${size}px;fill:currentColor"></i>
        </span>
      </span>`;
  }).join('');
}

function openWhatsApp(message) {
  window.open(waLink(message), '_blank', 'noopener');
}

/* --------------------------------------------------------------------------
   5. CONTACT DETAILS → DOM
   -------------------------------------------------------------------------- */

function hydrateContacts() {
  $$('[data-tel]').forEach((el) => {
    el.setAttribute('href', `tel:${PHONE.dial}`);
  });

  $$('[data-tel-text]').forEach((el) => {
    el.textContent = PHONE.display;
  });

  // Every number, rendered wherever the page asks for the full list.
  // data-tel-list="compact" is the quieter footer treatment.
  $$('[data-tel-list]').forEach((el) => {
    const compact = el.dataset.telList === 'compact';
    const cls = compact
      ? 'block text-sm text-[color:var(--muted)] transition-colors hover:text-white'
      : 'font-display block text-base font-semibold text-white transition-colors hover:text-[color:var(--accent-2)]';

    el.innerHTML = SITE.phones
      .map((p) => `<a href="tel:${p.dial}" class="${cls}">${p.display}</a>`)
      .join('');
  });

  $$('[data-mail]').forEach((el) => {
    el.setAttribute('href', `mailto:${SITE.email}`);
  });

  $$('[data-mail-text]').forEach((el) => {
    el.textContent = SITE.email;
  });

  $$('[data-hours]').forEach((el) => {
    el.textContent = SITE.hours;
  });

  // data-wa carries the message template for that specific button.
  $$('[data-wa]').forEach((el) => {
    const msg = el.getAttribute('data-wa') || `Hi ${SITE.brand} ${SITE.place}, I'd like to know more.`;
    el.setAttribute('href', waLink(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  $$('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* --------------------------------------------------------------------------
   6. HEADER + NAVIGATION
   -------------------------------------------------------------------------- */

function initHeader() {
  const header = $('#siteHeader');
  const toTop  = $('#toTop');
  if (!header) return;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('glass', y > 24);
    header.classList.toggle('border-b', y > 24);
    header.classList.toggle('hairline', y > 24);
    if (toTop) toTop.classList.toggle('opacity-0', y < 700);
    if (toTop) toTop.classList.toggle('pointer-events-none', y < 700);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile drawer
  const menu    = $('#mobileMenu');
  const openBtn = $('#menuOpen');
  const closeBtn = $('#menuClose');

  const setMenu = (open) => {
    if (!menu) return;
    menu.classList.toggle('translate-x-full', !open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('is-locked', open);
    openBtn?.setAttribute('aria-expanded', String(open));
  };

  openBtn?.addEventListener('click', () => setMenu(true));
  closeBtn?.addEventListener('click', () => setMenu(false));
  $$('#mobileMenu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Highlight the section currently in view.
  const links = $$('[data-navlink]');
  const sections = links
    .map((l) => $(l.getAttribute('href')))
    .filter(Boolean);

  if (sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => {
            const active = l.getAttribute('href') === `#${entry.target.id}`;
            l.classList.toggle('text-white', active);
            l.classList.toggle('text-[color:var(--muted)]', !active);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }
}

/* --------------------------------------------------------------------------
   7. HERO SLIDESHOW
   -------------------------------------------------------------------------- */

function initHero() {
  const slides = $$('.hero-slide');
  const dots   = $$('.hero-dot');
  if (slides.length < 2) {
    slides[0]?.classList.add('is-active');
    return;
  }

  let index = 0;
  let timer;

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('is-active', n === index));
    dots.forEach((d, n) => d.classList.toggle('is-active', n === index));
  };

  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 6200);
  };

  dots.forEach((dot, n) =>
    dot.addEventListener('click', () => {
      show(n);
      start();
    })
  );

  show(0);
  start();

  // Don't burn cycles animating a hero nobody is looking at.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(timer);
    else start();
  });
}

/* --------------------------------------------------------------------------
   8. CAR GRID
   -------------------------------------------------------------------------- */

function carCard(car, i) {
  const badge = car.badge
    ? `<span class="badge ${car.badge.cls} absolute left-4 top-4 z-10">${car.badge.label}</span>`
    : '';

  const chips = car.chips
    .map(
      (c) => `<span class="spec-chip"><i data-lucide="${c.icon}" class="w-3.5 h-3.5"></i>${c.text}</span>`
    )
    .join('');

  return `
    <article class="car-card group" data-categories="${car.categories.join(' ')}" data-reveal style="--reveal-delay:${(i % 3) * 90}ms">
      <div class="relative">
        ${badge}
        ${stage(car.slug, `Maruti Suzuki ${car.name} — ${car.segment}`)}
      </div>

      <div class="relative -mt-8 p-6">
        <p class="eyebrow mb-2">${car.segment}</p>
        <h3 class="font-display text-2xl font-semibold text-white">${car.name}</h3>
        <p class="mt-1.5 text-sm text-[color:var(--muted)]">${car.tagline}</p>

        <div class="mt-5 flex items-center gap-3 rounded-xl border hairline bg-white/[0.03] px-4 py-3">
          <i data-lucide="${car.headline.icon}" class="w-5 h-5 shrink-0 text-[color:var(--accent-2)]"></i>
          <div class="min-w-0">
            <p class="font-display text-lg font-semibold leading-none text-white tabular">${car.headline.value}</p>
            <p class="mt-1 truncate text-[11px] uppercase tracking-wider text-[color:var(--muted-2)]">${car.headline.label}</p>
          </div>
        </div>

        <div class="mt-4 flex flex-wrap gap-2">${chips}</div>

        <div class="mt-6 border-t hairline pt-5">
          <button class="btn btn--primary w-full" data-open-car="${car.slug}">
            Know More <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
          <div class="mt-2.5 grid grid-cols-2 gap-2.5">
            <a class="btn btn--ghost w-full !py-2.5 !text-[13px]" data-tel>
              <i data-lucide="phone" class="w-4 h-4"></i> Call
            </a>
            <a class="btn btn--wa w-full !py-2.5 !text-[13px]"
               data-wa="Hi ${SITE.brand} ${SITE.place}, I'd like to know more about the ${car.name}.">
              <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>`;
}

function initRange() {
  const grid = $('#carGrid');
  const tabs = $('#carFilters');
  if (!grid || !tabs) return;

  tabs.innerHTML = FILTERS.map(
    (f, i) =>
      `<button class="filter-pill" role="tab" aria-selected="${i === 0}" data-filter="${f.id}">${f.label}</button>`
  ).join('');

  const render = (filter) => {
    const list = filter === 'all' ? CARS : CARS.filter((c) => c.categories.includes(filter));

    grid.innerHTML = list.length
      ? list.map(carCard).join('')
      : `<p class="col-span-full py-16 text-center text-[color:var(--muted)]">No models in this category right now.</p>`;

    icons();
    hydrateContacts();   // freshly-built cards have empty data-tel / data-wa until this runs
    observeReveals(grid);
  };

  tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    $$('[data-filter]', tabs).forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    render(btn.dataset.filter);
  });

  render('all');
}

/* --------------------------------------------------------------------------
   9. CAR DETAIL MODAL
   -------------------------------------------------------------------------- */

let lastFocused = null;

function openCarModal(slug) {
  const car = carBySlug(slug);
  const modal = $('#carModal');
  const body  = $('#carModalBody');
  if (!car || !modal || !body) return;

  lastFocused = document.activeElement;

  const specRows = Object.entries(car.specs)
    .map(
      ([k, v]) => `
        <div class="flex items-start justify-between gap-6 border-b hairline py-3 last:border-0">
          <dt class="text-sm text-[color:var(--muted)]">${k}</dt>
          <dd class="text-right text-sm font-medium text-white">${v}</dd>
        </div>`
    )
    .join('');

  const highlights = car.highlights
    .map(
      (h) => `
        <li class="flex items-start gap-2.5 text-sm text-[color:var(--muted)]">
          <i data-lucide="check" class="mt-0.5 w-4 h-4 shrink-0 text-[color:var(--accent-2)]"></i>
          <span>${h}</span>
        </li>`
    )
    .join('');

  const colors = car.colors
    .map((c) => `<span class="spec-chip"><i data-lucide="palette" class="w-3.5 h-3.5"></i>${c}</span>`)
    .join('');

  body.innerHTML = `
    <div class="max-h-[90vh] overflow-y-auto">

      <div class="relative">
        ${stage(car.slug, `Maruti Suzuki ${car.name}`, 'car-stage--banner', true)}
        ${car.badge ? `<span class="badge ${car.badge.cls} absolute left-5 top-5">${car.badge.label}</span>` : ''}

        <div class="absolute inset-x-0 bottom-0 p-7 sm:p-9">
          <p class="eyebrow">${car.segment}</p>
          <h3 class="font-display mt-1.5 text-3xl font-semibold text-white sm:text-4xl">${car.name}</h3>
        </div>
      </div>

      <div class="p-7 sm:p-9">
        <p class="max-w-2xl text-[15px] leading-relaxed text-[color:var(--muted)]">${car.blurb}</p>

        <div class="mt-6 grid gap-2.5 sm:grid-cols-3">
          <a class="btn btn--primary w-full" data-tel>
            <i data-lucide="phone" class="w-4 h-4"></i> Call the showroom
          </a>
          <a class="btn btn--wa w-full"
             data-wa="Hi ${SITE.brand} ${SITE.place}, please share details and current offers on the ${car.name}.">
            <i data-lucide="message-circle" class="w-4 h-4"></i> Chat on WhatsApp
          </a>
          <button class="btn btn--ghost w-full" data-book="${car.name}">
            <i data-lucide="calendar-check" class="w-4 h-4"></i> Book a Test Drive
          </button>
        </div>

        <p class="mt-3.5 flex items-center gap-2 text-xs text-[color:var(--muted-2)]">
          <i data-lucide="tag" class="w-3.5 h-3.5 shrink-0"></i>
          Current price, offers and variant availability are shared on request.
        </p>

        <div class="mt-9 grid gap-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <h4 class="font-display text-sm font-semibold uppercase tracking-widest text-white">Specifications</h4>
            <dl class="mt-3">${specRows}</dl>
          </div>

          <div>
            <h4 class="font-display text-sm font-semibold uppercase tracking-widest text-white">Highlights</h4>
            <ul class="mt-4 space-y-2.5">${highlights}</ul>

            <h4 class="font-display mt-8 text-sm font-semibold uppercase tracking-widest text-white">Colours</h4>
            <div class="mt-4 flex flex-wrap gap-2">${colors}</div>
          </div>
        </div>
      </div>
    </div>`;

  icons();
  hydrateContacts();

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  $('#carModalClose')?.focus();
}

function closeCarModal() {
  const modal = $('#carModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  lastFocused?.focus?.();
}

function initModal() {
  const modal = $('#carModal');
  if (!modal) return;

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-car]');
    if (opener) {
      e.preventDefault();
      openCarModal(opener.dataset.openCar);
    }
    if (e.target.closest('[data-close-modal]')) closeCarModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeCarModal();
  });

  // Keep tabbing inside the dialog while it is open.
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusables = $$(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      modal
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;

    const first = focusables[0];
    const last  = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   10. TEST DRIVE — every button opens WhatsApp with the model pre-filled
   -------------------------------------------------------------------------- */

function initTestDrive() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book]');
    if (!btn) return;

    e.preventDefault();
    closeCarModal();
    openWhatsApp(testDriveMsg(btn.dataset.book));
  });
}

/* --------------------------------------------------------------------------
   11. ENQUIRY FORM → WhatsApp
   No backend on GitHub Pages, so the form composes a message and hands the
   customer to WhatsApp (or their mail client) with everything filled in.
   -------------------------------------------------------------------------- */

function initForm() {
  const form = $('#enquiryForm');
  if (!form) return;

  const status = $('#formStatus');

  const compose = () => {
    const data = new FormData(form);
    const get = (k) => (data.get(k) || '').toString().trim();

    const lines = [
      `Hello ${SITE.brand} ${SITE.place},`,
      '',
      `Name: ${get('name')}`,
      `Phone: ${get('phone')}`,
    ];

    if (get('model'))   lines.push(`Model of interest: ${get('model')}`);
    if (get('intent'))  lines.push(`Looking for: ${get('intent')}`);
    if (get('date'))    lines.push(`Preferred date: ${get('date')}`);
    if (get('time'))    lines.push(`Preferred time: ${get('time')}`);
    if (get('message')) lines.push('', `Message: ${get('message')}`);

    lines.push('', `(Sent from ${SITE.domain})`);
    return lines.join('\n');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.reportValidity()) return;

    const phone = ($('#f-phone')?.value || '').replace(/\D/g, '');
    if (phone.length < 10) {
      if (status) {
        status.textContent = 'Please enter a valid 10-digit mobile number.';
        status.className = 'mt-4 text-sm text-red-400';
      }
      $('#f-phone')?.focus();
      return;
    }

    openWhatsApp(compose());

    if (status) {
      status.textContent = 'Opening WhatsApp with your enquiry — press send and we\'ll reply shortly.';
      status.className = 'mt-4 text-sm text-emerald-400';
    }
  });

  $('#emailInstead')?.addEventListener('click', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const subject = `Enquiry from ${$('#f-name')?.value || 'website'} — ${$('#f-model')?.value || 'NEXA'}`;
    window.location.href =
      `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose())}`;
  });
}

/* --------------------------------------------------------------------------
   12. EMI CALCULATOR
   -------------------------------------------------------------------------- */

function initEmi() {
  const wrap = $('#emi');
  if (!wrap) return;

  const price  = $('#emiPrice');
  const down   = $('#emiDown');
  const tenure = $('#emiTenure');
  const rate   = $('#emiRate');

  const out = {
    price:  $('#emiPriceOut'),
    down:   $('#emiDownOut'),
    tenure: $('#emiTenureOut'),
    rate:   $('#emiRateOut'),
    emi:    $('#emiResult'),
    loan:   $('#emiLoan'),
    interest: $('#emiInterest'),
    total:  $('#emiTotal'),
    bar:    $('#emiBar'),
  };

  // The model picker only labels the WhatsApp message — it deliberately does
  // not prefill an amount, since the site quotes no prices.
  const modelSelect = $('#emiModel');
  if (modelSelect) {
    modelSelect.innerHTML =
      `<option value="">Not model-specific</option>` +
      CARS.map((c) => `<option value="${c.name}">${c.name}</option>`).join('');
  }

  const money = (n) =>
    '₹' + Math.round(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });

  function update() {
    const P = Number(price.value);
    let D = Number(down.value);

    // Down payment can never exceed the car — clamp and reflect it in the slider.
    if (D > P * 0.9) {
      D = Math.round(P * 0.9);
      down.value = D;
    }
    down.max = Math.round(P * 0.9);

    const principal = Math.max(P - D, 0);
    const months = Number(tenure.value);
    const r = Number(rate.value) / 12 / 100;

    const emi = r > 0
      ? (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
      : principal / months;

    const totalPay = emi * months;
    const interest = totalPay - principal;

    out.price.textContent  = money(P);
    out.down.textContent   = money(D);
    out.tenure.textContent = `${months} months`;
    out.rate.textContent   = `${Number(rate.value).toFixed(1)}%`;

    out.emi.textContent      = principal > 0 ? money(emi) : '₹0';
    out.loan.textContent     = money(principal);
    out.interest.textContent = money(Math.max(interest, 0));
    out.total.textContent    = money(principal + Math.max(interest, 0));

    const share = totalPay > 0 ? (principal / totalPay) * 100 : 100;
    out.bar.style.width = `${Math.max(Math.min(share, 100), 0)}%`;
  }

  [price, down, tenure, rate].forEach((el) => el?.addEventListener('input', update));

  $('#emiWhatsApp')?.addEventListener('click', (e) => {
    e.preventDefault();
    const msg = [
      `Hi ${SITE.brand} ${SITE.place}, I used the EMI calculator on ${SITE.domain}:`,
      '',
      `Model: ${modelSelect?.value || 'Not decided yet'}`,
      `Vehicle amount: ${out.price.textContent}`,
      `Down payment: ${out.down.textContent}`,
      `Tenure: ${out.tenure.textContent} at ${out.rate.textContent}`,
      `Estimated EMI: ${out.emi.textContent}/month`,
      '',
      'Could you share the exact finance options available?',
    ].join('\n');
    openWhatsApp(msg);
  });

  update();
}

/* --------------------------------------------------------------------------
   13. ACCORDION
   -------------------------------------------------------------------------- */

function initAccordion() {
  $$('.acc-item').forEach((item) => {
    const btn = $('button', item);
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      $$('.acc-item').forEach((other) => {
        other.classList.remove('is-open');
        $('button', other)?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   14. SCROLL REVEAL + COUNTERS
   -------------------------------------------------------------------------- */

let revealObserver;

function observeReveals(root = document) {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
  }
  $$('[data-reveal]:not(.is-visible)', root).forEach((el) => revealObserver.observe(el));
}

function initCounters() {
  const els = $$('[data-count]');
  if (!els.length) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        obs.unobserve(el);

        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 1500;
        const started = performance.now();

        const step = (now) => {
          const t = Math.min((now - started) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
          if (t < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      });
    },
    { threshold: 0.5 }
  );

  els.forEach((el) => obs.observe(el));
}

/* --------------------------------------------------------------------------
   15. SHOWROOM CARDS
   -------------------------------------------------------------------------- */

function initShowrooms() {
  const wrap = $('#showroomCards');
  if (!wrap) return;

  const s = SITE.showroom;

  // Photos of the premises, if any. Kept to a restrained row so the daylight
  // shots support the dark page rather than blowing a hole in it.
  const gallery = SHOWROOM_PHOTOS.length
    ? `<div class="grid gap-3 sm:grid-cols-3">
         ${SHOWROOM_PHOTOS.map(
           (p) => `
           <figure class="group relative overflow-hidden rounded-2xl border hairline bg-[color:var(--ink-3)]">
             <img src="${p.file}" alt="${p.alt}" loading="lazy" decoding="async"
                  class="aspect-[4/3] w-full object-cover brightness-[0.82] saturate-[0.9] transition-all duration-700 group-hover:scale-105 group-hover:brightness-100"
                  onerror="this.closest('figure').remove()">
             <span class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070A] via-transparent to-transparent opacity-70"></span>
           </figure>`
         ).join('')}
       </div>`
    : '';

  wrap.innerHTML = `
    <article class="surface overflow-hidden rounded-3xl" data-reveal>
      <div class="grid lg:grid-cols-[1.15fr_1fr]">

        <div class="relative min-h-[280px] bg-[color:var(--ink-3)] lg:min-h-[440px]">
          <iframe src="${s.embed}" title="Map showing the showroom location" loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="map-dark h-full min-h-[280px] w-full lg:min-h-[440px]"
                  style="border:0"></iframe>

          <div class="map-pin">
            <span class="map-pin__pulse"></span>
            <span class="map-pin__dot"><i data-lucide="map-pin" class="w-[18px] h-[18px]"></i></span>
          </div>

          <a href="${s.maps}" target="_blank" rel="noopener"
             class="glass absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg border hairline px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Open in Google Maps
          </a>
        </div>

        <div class="p-7 sm:p-9">
          <p class="eyebrow">${s.type}</p>
          <h3 class="font-display mt-2 text-2xl font-semibold text-white">${s.name}</h3>

          <p class="mt-5 flex items-start gap-3 text-sm leading-relaxed text-[color:var(--muted)]">
            <i data-lucide="map-pin" class="mt-0.5 w-[18px] h-[18px] shrink-0 text-[color:var(--accent-2)]"></i>
            <span>${s.address}${s.landmark ? `<br><span class="text-[color:var(--muted-2)]">${s.landmark}</span>` : ''}</span>
          </p>

          <p class="mt-3.5 flex items-center gap-3 text-sm text-[color:var(--muted)]">
            <i data-lucide="clock" class="w-[18px] h-[18px] shrink-0 text-[color:var(--accent-2)]"></i>
            <span data-hours></span>
          </p>

          <div class="mt-3.5 flex items-start gap-3">
            <i data-lucide="phone" class="mt-0.5 w-[18px] h-[18px] shrink-0 text-[color:var(--accent-2)]"></i>
            <div class="space-y-1" data-tel-list></div>
          </div>

          <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border hairline bg-white/[0.03] px-4 py-3.5">
            <div class="flex items-center gap-2.5">
              <span class="font-display text-2xl font-bold leading-none text-white tabular">${SITE.rating.score}</span>
              <span class="flex items-center gap-0.5">${starRow(SITE.rating.score)}</span>
            </div>
            <span class="text-xs text-[color:var(--muted)]">
              Rated on Google${SITE.rating.count ? ` · ${SITE.rating.count} reviews` : ''}
            </span>
            <a href="${SITE.rating.url}" target="_blank" rel="noopener"
               class="link-arrow ml-auto text-xs font-semibold text-[color:var(--accent-2)] transition-colors hover:text-white">
              Rate us <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>

          <div class="mt-5 grid gap-2.5 sm:grid-cols-2">
            <a class="btn btn--primary w-full" data-tel>
              <i data-lucide="phone" class="w-4 h-4"></i> Call the showroom
            </a>
            <a class="btn btn--wa w-full"
               data-wa="Hi ${SITE.brand} ${SITE.place}, I'd like to visit the showroom.">
              <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp
            </a>
          </div>

          <a class="btn btn--ghost mt-2.5 w-full" href="${s.maps}" target="_blank" rel="noopener">
            <i data-lucide="navigation" class="w-4 h-4"></i> Get directions
          </a>
        </div>

      </div>
    </article>

    ${
      gallery
        ? `<div class="mt-6" data-reveal style="--reveal-delay:110ms">
             <p class="eyebrow mb-4">The showroom</p>
             ${gallery}
           </div>`
        : ''
    }`;
}

/* --------------------------------------------------------------------------
   16. MODEL PICKER IN THE FORM
   -------------------------------------------------------------------------- */

function initModelSelect() {
  const select = $('#f-model');
  if (!select) return;
  select.innerHTML =
    `<option value="">Model you're interested in</option>` +
    CARS.map((c) => `<option value="${c.name}">${c.name}</option>`).join('') +
    `<option value="Not sure yet">Not sure yet — help me choose</option>`;
}

/* --------------------------------------------------------------------------
   17. FEATURE IMAGE — reuses the same stage so the photo path lives in one place
   -------------------------------------------------------------------------- */

function initFeatureImage() {
  const host = $('#expStage');
  if (!host) return;

  // A location shot rather than the studio image the e VITARA card already
  // uses — the same photo twice on one page reads as a placeholder.
  host.innerHTML = `
    <div class="car-stage !aspect-[4/3]">
      <img src="assets/img/hero/hero-3.jpg" alt="Maruti Suzuki e VITARA on the road"
           loading="lazy" decoding="async" style="object-position:center">
    </div>`;
}

/* --------------------------------------------------------------------------
   BOOT
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initFeatureImage();
  initShowrooms();
  initModelSelect();
  initRange();

  icons();
  hydrateContacts();

  initHeader();
  initHero();
  initModal();
  initTestDrive();
  initForm();
  initEmi();
  initAccordion();
  initCounters();
  observeReveals();

  // Icons injected after the first pass (showroom cards, grid) need a re-run.
  icons();
});
