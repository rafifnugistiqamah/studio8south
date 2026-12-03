/* ===== CONFIG: edit here ===== */
const WA_NUMBER = '6281254621379';
const WA_DEFAULT = "Hello studio8south! I'm interested in your creative services.";
/* ============================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const waUrl = t => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;

  // All WhatsApp CTAs get a pre-filled message
  $$('[data-wa]').forEach(a => {
    const pkg = a.dataset.package;
    a.href = waUrl(pkg ? `${WA_DEFAULT}\n\nI'd like to get started with the package: ${pkg}.\n\nThank you!` : WA_DEFAULT);
  });

  // Mobile menu
  const burger = $('#burger'), menu = $('#menu'), modal = $('#modal');
  let lastFocus = null;
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeModal(); } });

  // Active nav + back-to-top visibility
  const links = $$('.menu a[href^="#"]');
  const secs = ['work', 'services', 'about', 'pricing', 'contact'].map(id => document.getElementById(id));
  const onScroll = () => {
    const y = scrollY + 120;
    let cur = '';
    secs.forEach(s => { if (s && s.offsetTop <= y) cur = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
    $('#top-btn').style.visibility = scrollY > 600 ? 'visible' : 'hidden';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#top-btn').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // Scroll reveal
  const targets = $$('.sec-head, .proj, .services li, .principles > div, .steps li, .plan, .quotes figure');
  if ('IntersectionObserver' in window) {
    targets.forEach(t => t.classList.add('rv'));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    targets.forEach(t => io.observe(t));
  }

  // Portfolio filter
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
    c.classList.add('on'); c.setAttribute('aria-pressed', 'true');
    $$('.proj').forEach(p => p.classList.toggle('hide', c.dataset.filter !== 'all' && p.dataset.cat !== c.dataset.filter));
  }));

  // Project modal
  const openModal = p => {
    lastFocus = document.activeElement;
    const cover = $('.cover', p);
    $('#m-cover').className = 'cover ' + cover.className.split(' ').pop();
    $('#m-cover').innerHTML = cover.innerHTML;
    $('#m-meta').textContent = `${p.dataset.cat} · ${p.dataset.year} · Concept`;
    $('#m-title').textContent = p.dataset.title;
    $('#m-desc').textContent = p.dataset.desc;
    modal.hidden = false; $('#m-close').focus();
  };
  function closeModal() { if (!modal.hidden) { modal.hidden = true; if (lastFocus) lastFocus.focus(); } }
  $$('.proj').forEach(p => {
    $('.link', p).addEventListener('click', () => openModal(p));
    $('.cover', p).addEventListener('click', () => openModal(p));
  });
  $('#m-close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  $$('a', modal).forEach(a => a.addEventListener('click', closeModal));

  // Pricing buttons preselect a related service in the form
  const pkgService = { 'Essential Design': 'Brand Identity', 'Brand Builder': 'Brand Identity', 'Digital Presence': 'Digital Experience' };
  $$('.plan .btn').forEach(b => b.addEventListener('click', () => {
    const s = pkgService[b.dataset.package.split(' (')[0]];
    if (s) $('#service').value = s;
  }));

  // Contact form -> WhatsApp (no fake success)
  const form = $('#form'), status = $('#status');
  const val = id => $('#' + id).value.trim();
  form.addEventListener('submit', e => {
    e.preventDefault();
    status.className = 'status'; status.textContent = '';
    const required = ['name', 'email', 'service', 'budget', 'details'];
    const bad = required.filter(id => !val(id));
    const emailBad = val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'));
    if (emailBad) bad.push('email');
    required.forEach(id => $('#' + id).classList.toggle('invalid', bad.includes(id)));
    if (bad.length) {
      status.classList.add('err');
      status.textContent = emailBad ? 'Please enter a valid email address and complete the highlighted fields.' : 'Please complete the highlighted required fields.';
      $('#' + bad[0]).focus();
      return;
    }
    const msg = `Hello studio8south! I'm interested in your creative services.\n\nName: ${val('name')}\nEmail: ${val('email')}\nCompany/Brand: ${val('company') || '-'}\nService Required: ${val('service')}\nBudget: ${val('budget')}\n\nProject Details:\n${val('details')}\n\nI'd love to discuss my project further. Thank you!`;
    const w = window.open(waUrl(msg), '_blank', 'noopener');
    if (w) {
      status.classList.add('ok');
      status.textContent = 'WhatsApp opened with your message. Press send in WhatsApp to deliver your inquiry.';
    } else {
      status.classList.add('err');
      status.textContent = 'WhatsApp could not open. Allow pop-ups or message +62 812-5462-1379 directly.';
    }
  });
  $$('input,select,textarea', form).forEach(f => f.addEventListener('input', () => f.classList.remove('invalid')));
})();

/* ===== Minigame: Smash the Boring ===== */
(() => {
  const board = document.getElementById('board');
  if (!board) return;
  const $ = id => document.getElementById(id);
  const scoreEl = $('g-score'), timeEl = $('g-time'), bestEl = $('g-best'), msg = $('g-msg'), startBtn = $('g-start');
  const DURATION = 30;
  let score = 0, time = DURATION, running = false, spawnT, tickT, best = 0;
  try { best = +localStorage.getItem('s8s-best') || 0; } catch (e) {}
  bestEl.textContent = best;

  const cells = [];
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'cell'; b.setAttribute('aria-label', 'Empty block'); b.disabled = true;
    b.addEventListener('click', () => hit(b));
    board.appendChild(b); cells.push(b);
  }
  const clear = c => { c.className = 'cell'; c.dataset.kind = ''; c.setAttribute('aria-label', 'Empty block'); clearTimeout(c._t); };
  const setScore = n => { score = Math.max(0, n); scoreEl.textContent = score; };

  function hit(c) {
    if (!running) return;
    const k = c.dataset.kind;
    if (k === 'bad') { clearTimeout(c._t); c.className = 'cell smash'; c.dataset.kind = ''; setScore(score + 10); setTimeout(() => clear(c), 300); }
    else if (k === 'good') { clearTimeout(c._t); c.className = 'cell oops'; c.dataset.kind = ''; setScore(score - 15); setTimeout(() => clear(c), 300); }
  }

  function spawn() {
    if (!running) return;
    const free = cells.filter(c => !c.dataset.kind && c.className === 'cell');
    if (free.length) {
      const c = free[Math.floor(Math.random() * free.length)];
      const good = Math.random() < 0.25;
      c.dataset.kind = good ? 'good' : 'bad';
      c.className = 'cell ' + (good ? 'good' : 'bad');
      c.setAttribute('aria-label', good ? 'Good idea, do not smash' : 'Boring idea, smash it');
      c._t = setTimeout(() => clear(c), 1300);
    }
    const elapsed = DURATION - time;
    spawnT = setTimeout(spawn, Math.max(280, 750 - elapsed * 15));
  }

  function end() {
    running = false; clearTimeout(spawnT); clearInterval(tickT);
    cells.forEach(c => { clear(c); c.disabled = true; });
    const isBest = score > best;
    if (isBest) { best = score; bestEl.textContent = best; try { localStorage.setItem('s8s-best', best); } catch (e) {} }
    msg.textContent = `Time's up. Score: ${score}.${isBest && score > 0 ? ' New best!' : ''} Want to build something less boring? Message us.`;
    startBtn.textContent = 'PLAY AGAIN ↗'; startBtn.disabled = false;
  }

  startBtn.addEventListener('click', () => {
    setScore(0); time = DURATION; timeEl.textContent = time; running = true;
    cells.forEach(c => { clear(c); c.disabled = false; });
    startBtn.disabled = true; msg.textContent = 'Go!';
    spawn();
    tickT = setInterval(() => { time--; timeEl.textContent = time; if (time <= 0) end(); }, 1000);
  });
})();
