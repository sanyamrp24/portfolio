/* =========================================================
   Sanyam — Portfolio interactions
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const isTouch = matchMedia('(hover: none)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Projects ----------------
     platform: shopify | wordpress | react
     img: file prefix in assets/work/  (-desktop.jpg / -mobile.jpg)
     tint: r,g,b glow colour of the card                         */
  const PLATFORM = {
    shopify:   { label: 'Shopify',            icon: 'https://cdn.simpleicons.org/shopify' },
    wordpress: { label: 'WordPress',          icon: 'https://cdn.simpleicons.org/wordpress/ffffff' },
    react:     { label: 'Custom Code · React', stat: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  };

  const projects = [
    {
      name: 'Luxova', url: 'https://www.luxova.in/', img: 'luxova', platform: 'shopify', tint: '150,170,90',
      title: 'Luxova — Skincare That Loves Your Skin Back',
      desc: 'A premium D2C skincare store for saffron, matcha & silver-infused formulas — custom sections, product highlights and a smooth mobile shopping flow.',
      tags: ['Shopify', 'Liquid', 'Theme Customization', 'Responsive'], category: 'Skincare',
    },
    {
      name: 'Swaru Villa', url: 'https://swaruvillahomestay.in/', img: 'swaruvillahomestay', platform: 'react', tint: '200,90,60',
      title: 'Swaru & Swara — Homestay Villas in Tamhini Ghat',
      desc: 'A fully custom-coded website for private homestay villas — immersive imagery, villa details and direct booking, built from scratch in React.',
      tags: ['React', 'Vite', 'Custom Code', 'Animations'], category: 'Hospitality',
    },
    {
      name: 'Fragtory', url: 'https://fragtory.in/', img: 'fragtory', platform: 'shopify', tint: '60,70,255',
      title: 'Fragtory — Premium Perfume Decants',
      desc: 'A bold, dark-themed fragrance store with new-arrival grids, announcement marquees and verified customer reviews.',
      tags: ['Shopify', 'Liquid', 'Reviews', 'Custom Sections'], category: 'Fragrance',
    },
    {
      name: 'World of Ayurvedas', url: 'https://worldofayurvedas.com/', img: 'worldofayurvedas', platform: 'wordpress', tint: '200,120,60',
      title: 'World of Ayurvedas — Pure Copper. Pure You.',
      desc: 'An e-commerce store for pure copper bottles and Ayurvedic wellness products — warm, earthy design built to convert.',
      tags: ['WordPress', 'WooCommerce', 'Elementor'], category: 'Wellness',
    },
    {
      name: 'URS Planet', url: 'https://www.ursplanet.com/', img: 'ursplanet', platform: 'shopify', tint: '210,180,110',
      title: 'URS Planet — Jewellery for Every Occasion',
      desc: 'An elegant jewellery store with curated collections, festive campaign banners and a clean product-discovery experience.',
      tags: ['Shopify', 'Liquid', 'Collections', 'Responsive'], category: 'Jewellery',
    },
    {
      name: 'Kyra Rose', url: 'https://kyrarose.in/', img: 'kyrarose', platform: 'wordpress', tint: '240,120,150',
      title: 'Kyra Rose — Beauty & Body Care Store',
      desc: 'A vibrant beauty and body-care store with category shopping, combo offers and bright product storytelling.',
      tags: ['WordPress', 'WooCommerce', 'Elementor'], category: 'Beauty',
    },
    {
      name: 'Konnichiwa TBT', url: 'https://konnichiwatbt.com/', img: 'konnichiwatbt', platform: 'wordpress', tint: '220,60,70',
      title: 'Konnichiwa TBT — Corporate & Business Travel',
      desc: 'A website for a corporate and business travel partner — transportation, accommodation and event services presented with rich visuals.',
      tags: ['WordPress', 'Elementor', 'Multi-section'], category: 'Travel',
    },
    {
      name: 'Tastanzeel', url: 'https://tastanzeel.com/', img: 'tastanzeel', platform: 'wordpress', tint: '70,110,220',
      title: 'Tastanzeel — Different Industries, One Vision',
      desc: 'A corporate website for a diversified business group — showcasing multiple divisions with a strong, confident brand presence.',
      tags: ['WordPress', 'Elementor', 'WooCommerce'], category: 'Corporate',
    },
    {
      name: 'Flowbeats', url: 'https://flowbeats.in/', img: 'flowbeats', platform: 'wordpress', tint: '230,40,50',
      title: 'Flowbeats — King of Bass',
      desc: 'An e-commerce store for an audio brand — product launches, hot deals, featured speakers and categories.',
      tags: ['WordPress', 'WooCommerce', 'Elementor'], category: 'Audio',
    },
    {
      name: 'Elisco Global', url: 'https://eliscoglobal.com/', img: 'eliscoglobal', platform: 'wordpress', tint: '60,90,200',
      title: 'Elisco Global — Producers, Manufacturers & Exporters',
      desc: 'A business website for a global producer and exporter — company story, capabilities, product range and achievements.',
      tags: ['WordPress', 'Elementor', 'WooCommerce'], category: 'Export',
    },
  ];

  const arrow = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const lock = `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
  const domain = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  const cardsEl = $('#cards');
  cardsEl.innerHTML = projects.map((p, i) => {
    const pf = PLATFORM[p.platform];
    return `
    <article class="card" data-platform="${p.platform}" style="--i:${i};--tint:${p.tint}">
      <div class="card-info">
        <span class="card-type"><img src="${pf.icon}" alt="">${pf.label}</span>
        <h3>${p.title}</h3>
        <p class="desc">${p.desc}</p>
        <div class="card-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="card-foot">
          <div class="card-stats">
            <div><small>Platform</small><strong>${pf.stat || pf.label}</strong></div>
            <div><small>Industry</small><strong>${p.category}</strong></div>
          </div>
          <a class="visit" href="${p.url}" target="_blank" rel="noopener">Visit Website ${arrow}</a>
        </div>
      </div>
      <a class="mock" href="${p.url}" target="_blank" rel="noopener" aria-label="Open ${p.name} website">
        <div class="mock-inner">
          <div class="browser">
            <div class="browser-bar">
              <span class="dots"><i></i><i></i><i></i></span>
              <span class="url">${lock}${domain(p.url)}</span>
            </div>
            <div class="screen"><img src="assets/work/${p.img}-desktop.jpg" alt="${p.name} website — desktop" loading="lazy"></div>
          </div>
          <div class="phone"><div class="phone-screen"><img src="assets/work/${p.img}-mobile.jpg" alt="${p.name} website — mobile" loading="lazy"></div></div>
          <span class="scroll-hint">${isTouch ? 'Auto-scrolling preview' : 'Hover to scroll'}</span>
        </div>
      </a>
    </article>`;
  }).join('');

  const cards = $$('.card', cardsEl);

  /* --------- Mockup scroll distances (hover-to-scroll) --------- */
  function measure(img, frame, prop) {
    const run = () => {
      const shift = img.offsetHeight - frame.offsetHeight;
      if (shift <= 0) return;
      const mock = img.closest('.mock');
      mock.style.setProperty(prop, `-${shift}px`);
      if (prop === '--shift') mock.style.setProperty('--dur', `${Math.min(Math.max(shift / 220, 3), 9)}s`);
    };
    img.complete && img.naturalHeight ? run() : img.addEventListener('load', run, { once: true });
  }
  function measureAll() {
    $$('.mock').forEach(m => {
      measure($('.screen img', m), $('.screen', m), '--shift');
      measure($('.phone-screen img', m), $('.phone-screen', m), '--pshift');
    });
  }
  measureAll();
  addEventListener('resize', debounce(measureAll, 200));

  // Touch devices: auto-play scroll when the mockup is in view
  if (isTouch) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('autoplay', e.isIntersecting)), { threshold: .6 });
    $$('.mock').forEach(m => io.observe(m));
  }

  /* --------- Card tilt + spotlight --------- */
  if (!isTouch && !reduce) {
    cards.forEach(card => {
      const inner = $('.mock-inner', card);
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
        const m = inner.getBoundingClientRect();
        const x = (e.clientX - m.left) / m.width - .5, y = (e.clientY - m.top) / m.height - .5;
        if (Math.abs(x) < .8 && Math.abs(y) < .8) inner.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      card.addEventListener('pointerleave', () => { inner.style.transform = ''; });
    });
  }

  /* --------- Tabs / filter --------- */
  const tabs = $$('.tab'), pill = $('#tabPill');
  function movePill(t) { pill.style.left = t.offsetLeft + 'px'; pill.style.width = t.offsetWidth + 'px'; }
  function movePillNow(t) { pill.style.transition = 'none'; movePill(t); pill.offsetWidth; pill.style.transition = ''; }
  movePillNow($('.tab.active'));
  addEventListener('resize', () => movePillNow($('.tab.active')));
  document.fonts && document.fonts.ready.then(() => movePillNow($('.tab.active')));

  tabs.forEach(t => t.addEventListener('click', () => {
    if (t.classList.contains('active')) return;
    tabs.forEach(x => x.classList.remove('active'));
    t.classList.add('active'); movePill(t);
    const f = t.dataset.filter;
    cards.forEach(c => c.classList.add('leaving'));
    setTimeout(() => {
      let n = 0;
      cards.forEach(c => {
        const show = f === 'all' || c.dataset.platform === f;
        c.style.display = show ? '' : 'none';
        if (show) c.style.setProperty('--i', n++);
        c.style.transform = ''; c.style.filter = '';
      });
      // keep the work section in view
      const top = $('#work').getBoundingClientRect().top + scrollY - 20;
      if (scrollY > top + 200) scrollToY(top);
      requestAnimationFrame(() => {
        cards.filter(c => c.style.display !== 'none').forEach((c, i) => setTimeout(() => c.classList.remove('leaving'), i * 90));
        setTops(); measureAll(); stack();
      });
    }, 380);
  }));

  /* --------- Sticky stacking: shrink cards as the next one covers them --------- */
  // A card only sticks once it is fully visible, so tall cards (mobile / short screens)
  // can always be read to the bottom before the next one slides over.
  function setTops() {
    const small = innerWidth < 900, base = small ? 76 : 110, step = small ? 10 : 16;
    cards.filter(c => c.style.display !== 'none').forEach((c, i) => {
      const off = i * step;
      c.style.top = Math.min(base + off, innerHeight - c.offsetHeight - 20 + off) + 'px';
    });
  }
  setTops();
  addEventListener('resize', debounce(setTops, 150));
  addEventListener('load', setTops);
  document.fonts && document.fonts.ready.then(setTops);

  function stack() {
    if (reduce) return;
    const vis = cards.filter(c => c.style.display !== 'none');
    vis.forEach((c, i) => {
      const next = vis[i + 1];
      if (!next) { c.style.transform = ''; c.style.filter = ''; return; }
      const a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
      const p = clamp(1 - (b.top - a.top) / a.height, 0, 1);
      c.style.transform = `scale(${1 - p * .06})`;
      c.style.filter = p > 0 ? `brightness(${1 - p * .45})` : '';
    });
  }

  /* --------- Hero heading: word blur-in, then shimmer sweep --------- */
  const h1 = $('[data-split]');
  const h1Text = h1.textContent.trim();
  h1.innerHTML = h1Text.split(' ').map((w, i) => `<span class="w" style="--wi:${i}">${w}</span>`).join(' ');
  setTimeout(() => { h1.textContent = h1Text; h1.classList.add('shimmer-on'); }, 350 + h1Text.split(' ').length * 70 + 1200);

  /* --------- Statement: words light up as you scroll --------- */
  const st = $('[data-words]');
  (function splitWords(node) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else { const s = document.createElement('span'); s.className = 'word'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) splitWords(n);
    });
  })(st);
  const words = $$('.word', st);
  function lightWords() {
    const r = st.getBoundingClientRect(), vh = innerHeight;
    const p = clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1);
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  }

  /* --------- Reveal on scroll --------- */
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => rio.observe(el));

  // chips stagger
  $$('.chip').forEach((c, i) => c.style.setProperty('--ci', i));
  const chips = $('.chips');
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { chips.classList.add('in'); o.disconnect(); } }), { threshold: .3 }).observe(chips);

  // counters
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1600;
    const tick = now => {
      const k = clamp((now - t0) / dur, 0, 1), eased = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(to * eased);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick); cio.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* --------- FAQ --------- */
  $$('.faq-q').forEach(q => q.addEventListener('click', () => {
    const item = q.parentElement, open = item.classList.contains('open');
    $$('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!open) item.classList.add('open');
  }));

  /* --------- Nav --------- */
  const nav = $('#nav'), links = $('#navLinks'), burger = $('#burger');
  let lastY = 0;
  function navState() {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 30);
    nav.classList.toggle('hide', y > lastY && y > 500 && !links.classList.contains('open'));
    lastY = y;
  }
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open'); burger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    open ? lenis?.stop() : lenis?.start();
  });

  /* --------- Smooth scroll (Lenis) + anchor links --------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  function scrollToY(y) { lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: 'smooth' }); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = id === '#top' ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    if (links.classList.contains('open')) burger.click();
    scrollToY(id === '#top' ? 0 : target.getBoundingClientRect().top + scrollY - 90);
  }));

  /* --------- Magnetic buttons --------- */
  if (!isTouch && !reduce) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* --------- Live clock (IST) + widget --------- */
  const clock = $('#clock');
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  const tickClock = () => { clock.textContent = fmt.format(new Date()); };
  tickClock(); setInterval(tickClock, 15000);

  const widget = $('#widget');
  $('#widgetClose').addEventListener('click', e => { e.stopPropagation(); widget.classList.add('min'); });
  $('.widget-card').addEventListener('click', e => {
    if (widget.classList.contains('min')) { e.preventDefault(); widget.classList.remove('min'); }
  });
  if (innerWidth < 640) widget.classList.add('min');
  // hide the widget while the CTA / footer is on screen so it never covers them
  new IntersectionObserver(es => widget.classList.toggle('tuck', es.some(e => e.isIntersecting)), { threshold: .25 })
    .observe($('.cta'));

  /* --------- Marquee: duplicate group for a seamless loop --------- */
  const track = $('.marquee-track');
  track.appendChild(track.firstElementChild.cloneNode(true)).setAttribute('aria-hidden', 'true');

  $('#year').textContent = new Date().getFullYear();

  /* --------- Scroll loop --------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { navState(); stack(); lightWords(); ticking = false; });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* helpers */
  function clamp(v, a, b) { return Math.min(Math.max(v, a), b); }
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
})();
