/* ==========================================================
   question.js  (load it AFTER script.js, horror.js and couriers.js)

   1) CALENDAR: the Close button (X, the Close / Continue button and
      the dark background) does not work until every picture of that
      date has been seen. A date you already finished can be closed
      freely when you read it again.
   2) THE QUESTION: boxes break -> 49 picture cards -> the questions.
      After "Can I call you my girl na po?" a COURIER (the Howler)
      brings an envelope with the message. The last line is BLURRED
      until it is tapped. Then the message breaks, forms a heart,
      fades away and the website goes back to the secret door.
   ========================================================== */

/* ----------------------------------------------------------
   1) CALENDAR: look at every picture first
   ---------------------------------------------------------- */
(function calendarLock() {
  if (window.__calLockLoaded) return;
  window.__calLockLoaded = true;

  const $ = (id) => document.getElementById(id);
  const modal = $('modal'), dots = $('pol-dots'), closeX = $('close'), mainBtn = $('l-btn');
  const polWrap = modal && modal.querySelector('.pol-wrap');
  if (!modal || !dots || !closeX || !mainBtn || !polWrap) return;

  const css = document.createElement('style');
  css.textContent = `
.cl-locked { opacity: .35 !important; cursor: not-allowed !important; }
#cl-hint { position: fixed; left: 50%; bottom: calc(6dvh + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 100000; max-width: 92vw; padding: 12px 22px;
  text-align: center; font-family: var(--font-body, Georgia, serif); font-weight: 700; font-size: clamp(1rem, 2.6vw, 1.4rem); color: #fff;
  background: rgba(127, 9, 9, .94); border: 2px solid var(--gold, #eeba30); border-radius: 999px; box-shadow: 0 8px 22px rgba(0, 0, 0, .55);
  opacity: 0; pointer-events: none; transition: opacity .25s; }
#cl-hint.on { opacity: 1; }
`;
  document.head.appendChild(css);

  const hint = document.createElement('div');
  hint.id = 'cl-hint';
  document.body.appendChild(hint);
  let hintTimer = null;

  let seen = new Set();
  const doneDates = new Set();                       // dates whose pictures were all seen already
  const dateKey = () => ($('l-date') ? $('l-date').textContent : '');
  const total = () => (polWrap.hidden ? 0 : dots.children.length);
  const current = () => [...dots.children].findIndex((i) => i.classList.contains('on'));
  const canClose = () => total() === 0 || doneDates.has(dateKey()) || seen.size >= total();

  function refresh() {
    const i = current();
    if (!modal.hidden && i >= 0) seen.add(i);
    if (total() > 0 && seen.size >= total()) doneDates.add(dateKey());
    const lock = !modal.hidden && !canClose();
    closeX.classList.toggle('cl-locked', lock);
    mainBtn.classList.toggle('cl-locked', lock);
  }

  new MutationObserver((records) => {
    if (modal.hidden) { closeX.classList.remove('cl-locked'); mainBtn.classList.remove('cl-locked'); return; }
    // the popup was just opened: start counting again
    if (records.some((r) => r.type === 'attributes' && r.target === modal)) seen = new Set();
    refresh();
  }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });

  new MutationObserver(() => { if (!modal.hidden) refresh(); })
    .observe(dots, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

  function block(e) {
    refresh();
    if (canClose()) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    hint.textContent = `Look at every picture first ♥ (${seen.size} of ${total()} seen)`;
    hint.classList.add('on');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => hint.classList.remove('on'), 2200);
  }
  // capture = runs BEFORE the handlers in script.js
  closeX.addEventListener('click', block, true);
  mainBtn.addEventListener('click', block, true);
  modal.addEventListener('click', (e) => { if (e.target === modal) block(e); }, true);
})();


/* ----------------------------------------------------------
   2) THE QUESTION + THE FINAL COURIER
   ---------------------------------------------------------- */
(function () {
  if (window.__qxLoaded) return;
  window.__qxLoaded = true;

  const stage = document.getElementById('flip-stage');
  const msg   = document.getElementById('flip-msg');
  if (!stage || !msg) return;

  // ---- settings ----
  const PICS = [
    'letterpic1','letterpic2','letterpic3','letterpic4','letterpic5','letterpic6','letterpic7','letterpic8','letterpic9','letterpic10','letterpic11','letterpic12',
    'lastslidepic1','lastslidepic2','lastslidepic3','lastslidepic4','lastslidepic5','lastslidepic6','lastslidepic7','lastslidepic8','lastslidepic9','lastslidepic10','lastslidepic11',
    'lastslidepic12','lastslidepic13','lastslidepic14','lastslidepic15','lastslidepic16','lastslidepic17','lastslidepic18','lastslidepic19','lastslidepic20',
    'jan25pic1','jan25pic2','may16pic1','may21pic1','may21pic2','oct16pic1','oct16pic2','oct17pic1','oct17pic2','oct17pic3',
    'september6pic2','september6pic3','september9pic1','september9pic2','october18pic1','october18pic2','october18pic3',
  ];
  const PIC = (n) => `picture/${PICS[(n - 1) % PICS.length]}.jpg`;
  const BASE_TEXT  = 'PERMISSION TO UPGRADE OUR FRIENDSHIP TO SOMETHING MORE PO';
  const WORDS      = BASE_TEXT.split(' ');
  const PIC_COUNT  = BASE_TEXT.replace(/ /g, '').length;
  const READ_MS    = 2600;

  const QUESTIONS = [
    'Permission to upgrade our friendship to something more po? 🥺👉🏻👈🏻💗',
    'Can we make this official na po? 🥺👉🏻👈🏻',
    'Can I officially call you mine na po? 😳❤️',
    'Can I be your special someone na po? 🥺🤍',
    'Can I call you my girl na po? 🫣💕',
  ];

  // the message the final courier brings
  const MSG_A =
    "YOU DON'T HAVE TO ANSWER ME RIGHT AWAY PO. I JUST WANTED TO FINALLY CONFESS HOW I GENUINELY FEEL FOR YOU PO. NAHAN LANG KO NGA AWARE KA NGA I'M SINCERELY COURTING YOU PO. NO PRESSURE AT ALL, I JUST WANT TO TAKE MY TIME, SHOW YOU MY GENUINE INTENTIONS, AND HOPEFULLY MAKE YOU FEEL HOW SPECIAL YOU ARE TO ME.";
  const MSG_B = 'CAN WE APAS SA PASKO? MAG CHRISTMAS TOGETHER NABA TA? HAHAHAHAHA';
  const FINAL_COURIER = 'ask';       // which courier in couriers.js brings the envelope (ask = the Howler)

  const css = document.createElement('style');
  css.textContent = `
#qx { position: fixed; inset: 0; z-index: 100000; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden;
  background: radial-gradient(ellipse at 50% 0%, #fff8f0, transparent 60%), linear-gradient(160deg, #ffeef3, #ffd3e1 55%, #f9b8cf); }
#qx::before { content: ""; position: absolute; inset: 0; opacity: 0; transition: opacity .8s ease;
  background: radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, .45), transparent 60%), linear-gradient(160deg, var(--parchment, #f1e3c0), var(--parchment-2, #e4d1a2)); }
#qx.final::before { opacity: 1; }

.qx-boxes { position: relative; display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 3dvh 4vw; max-width: 96vw; }
.qx-word { display: inline-flex; align-items: center; gap: 6px; }
.qx-box { width: min(7.6vw, 10dvh); aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
  background: #fff; border: 3px solid #e63946; border-radius: 10px; box-shadow: 0 6px 0 #b0455f;
  font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: min(4.4vw, 6dvh); line-height: 1; color: #7f0f2e; }
.qx-qm { font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: min(7vw, 9dvh); color: #7f0f2e; }

@keyframes qxPop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }

.qx-shard { position: fixed; z-index: 100001; pointer-events: none; display: flex; align-items: center; justify-content: center; background: #fff; will-change: transform, opacity; }
.qx-shard b { font-family: var(--font-display, Georgia, serif); font-weight: 700; color: #7f0f2e; line-height: 1; }

.qx-cards { position: relative; display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 2.6dvh 3vw; max-width: 98vw; margin-top: 6dvh; transition: opacity .6s ease; }
.qx-cards.gone { opacity: 0; pointer-events: none; }
.qx-word-row { display: flex; gap: 5px; }
.qx-card { position: relative; width: min(6.4vw, 7dvh); aspect-ratio: 3 / 4; perspective: 900px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.qx-card-in { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform .8s cubic-bezier(.45, .05, .25, 1); }
.qx-card.flipped .qx-card-in { transform: rotateY(180deg); }
.qx-card.flipped { cursor: default; }
.qx-front, .qx-back { position: absolute; inset: 0; border-radius: 8px; overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden; box-shadow: 0 4px 10px rgba(120, 20, 50, .3); }
.qx-front { background: #fff; padding: 3px; }
.qx-front img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 5px; user-select: none; -webkit-user-drag: none; }
.qx-front .tpl { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; border-radius: 5px; background: linear-gradient(160deg, #fff, #ffe3ea); color: #b0455f; font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: min(1.4vw, 1.6dvh); text-align: center; }
.qx-back { transform: rotateY(180deg); display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg, #fffaf3, #ffe3ea); border: 2px solid #f4b3c5; }
.qx-back span { font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: min(3.8vw, 4.4dvh); color: #c2185b; }
.qx-card:not(.flipped):hover .qx-front { filter: brightness(1.08); }
.qx-hint { position: absolute; top: calc(90px + env(safe-area-inset-top)); left: 0; right: 0; margin: 0; text-align: center; font-family: var(--font-hand, cursive); font-weight: 700; font-size: clamp(1.4rem, 3.6vw, 2.4rem); color: var(--crimson-deep, #5a0606); }

.qx-final { position: relative; margin: 0; padding: 0 5vw; text-align: center; max-width: 96vw; overflow-wrap: anywhere; font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(1.8rem, 6vw, 4.6rem); line-height: 1.25; color: var(--crimson-deep, #5a0606); animation: qxPop .9s cubic-bezier(.2, .9, .3, 1.2) both; }
.qx-next { position: absolute; bottom: calc(8dvh + env(safe-area-inset-bottom)); left: 50%; transform: translateX(-50%); padding: 14px 44px; font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(1.1rem, 2.8vw, 1.7rem); letter-spacing: .05em; color: #fff; background: linear-gradient(#ff7fa3, #e63a6b); border: 2px solid #fff; border-radius: 999px; box-shadow: 0 8px 18px rgba(200, 40, 90, .4); cursor: pointer; animation: qxPop .6s .8s cubic-bezier(.2, .9, .3, 1.2) both; }
.qx-next:hover { filter: brightness(1.08); }

/* the courier's message */
.qx-msg { position: relative; box-sizing: border-box; width: min(900px, 92vw); padding: clamp(16px, 3vw, 30px) clamp(16px, 3.4vw, 36px); text-align: center;
  background: rgba(255, 250, 240, .88); border: 2px solid var(--gold-soft, #c99a2e); border-radius: 14px; box-shadow: 0 10px 26px rgba(0, 0, 0, .18);
  animation: qxPop .8s cubic-bezier(.2, .9, .3, 1.2) both; }
.qx-msg p { margin: 0; font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(.95rem, 2.3vw, 1.5rem); line-height: 1.55; letter-spacing: .02em; color: var(--crimson-deep, #5a0606); }
.qx-msg .qx-msg-b { margin-top: clamp(14px, 3vh, 26px); filter: blur(11px); cursor: pointer; user-select: none; -webkit-user-select: none; transition: filter .9s ease; -webkit-tap-highlight-color: transparent; }
.qx-msg .qx-msg-b.show { filter: none; cursor: default; user-select: text; -webkit-user-select: text; }
.qx-tap { position: relative; margin: 16px 0 0; text-align: center; font-family: var(--font-hand, cursive); font-weight: 700; font-size: clamp(1.2rem, 3vw, 1.9rem); color: var(--crimson-deep, #5a0606); animation: qxBob 1s ease-in-out infinite; }
@keyframes qxBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }

/* the pieces of the message (break -> heart -> fade) */
.qx-tile { position: fixed; z-index: 100001; overflow: hidden; pointer-events: none; will-change: transform, opacity; filter: drop-shadow(0 0 6px rgba(255, 90, 130, .6)); }
`;
  document.head.appendChild(css);

  const rnd = (a, b) => a + Math.random() * (b - a);
  let overlay = null, token = 0, active = false;
  let qs = null;

  function cleanup() {
    token++;
    active = false;
    qs = null;
    if (overlay) { overlay.remove(); overlay = null; }
    document.querySelectorAll('.qx-shard, .qx-tile').forEach((n) => n.remove());
  }

  function spawnShards(boxes) {
    const cx0 = innerWidth / 2, cy0 = innerHeight / 2, made = [];
    boxes.forEach((box) => {
      const r = box.getBoundingClientRect();
      if (!r.width) return;
      const fs = getComputedStyle(box).fontSize;
      let ox = (r.left + r.width / 2) - cx0, oy = (r.top + r.height / 2) - cy0;
      const m = Math.hypot(ox, oy) || 1; ox /= m; oy /= m;
      const px = 50 + rnd(-12, 12), py = 50 + rnd(-12, 12);
      [[0, 0, 100, 0], [100, 0, 100, 100], [100, 100, 0, 100], [0, 100, 0, 0]].forEach(([ax, ay, bx, by]) => {
        const s = document.createElement('div');
        s.className = 'qx-shard';
        s.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:10px;` +
          `clip-path:polygon(${ax}% ${ay}%,${bx}% ${by}%,${px}% ${py}%)`;
        s.innerHTML = `<b style="font-size:${fs}">${box.textContent}</b>`;
        document.body.appendChild(s);
        const tx = (ax + bx + px) / 3 - 50, ty = (ay + by + py) / 3 - 50;
        const dx = ox * rnd(80, 260) + tx * rnd(2, 5);
        const dy = oy * rnd(60, 180) + ty * rnd(2, 5) + rnd(160, 440);
        s.animate(
          [{ transform: 'none', opacity: 1 },
           { transform: `translate(${dx}px, ${dy}px) rotate(${rnd(-260, 260)}deg)`, opacity: 0 }],
          { duration: rnd(1100, 1700), easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'forwards' });
        made.push(s);
      });
    });
    return made;
  }

  /* ---------- the questions ---------- */
  function showQuestion(my, i) {
    if (my !== token || !overlay) return;
    overlay.querySelectorAll('.qx-final, .qx-next').forEach((n) => n.remove());

    const f = document.createElement('h2');
    f.className = 'qx-final';
    f.textContent = QUESTIONS[i];
    overlay.appendChild(f);

    const last = i === QUESTIONS.length - 1;
    const go = () => (last ? startFinale(my) : showQuestion(my, i + 1));

    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'qx-next';
    b.textContent = 'Next ▶';
    b.addEventListener('click', go);
    overlay.appendChild(b);

    qs = { phase: 'msg', next: go };
    requestAnimationFrame(() => { try { burst(f); } catch (e) {} });
  }

  /* ---------- the final courier + message ---------- */
  function startFinale(my) {
    if (my !== token || !overlay) return;
    overlay.style.display = 'none';                       // the courier game plays over the page
    const show = () => showMessage(my);
    let took = false;
    try {
      // direct:true = no card, tapping the envelope goes straight to the message
      took = !!(window.courierRun && window.courierRun(FINAL_COURIER, { direct: true }, show));
    } catch (e) { took = false; }
    if (!took) show();                                    // no courier available: show the message anyway
  }

  function showMessage(my) {
    if (my !== token || !overlay) return;
    overlay.innerHTML = '';
    overlay.style.display = '';
    overlay.style.opacity = '1';
    overlay.classList.add('final');

    const card = document.createElement('div');
    card.className = 'qx-msg';
    const a = document.createElement('p');
    a.textContent = MSG_A;
    const b = document.createElement('p');
    b.className = 'qx-msg-b';
    b.textContent = MSG_B;
    b.setAttribute('role', 'button');
    b.setAttribute('aria-label', 'Tap to reveal the last line');
    card.append(a, b);
    overlay.appendChild(card);

    const tap = document.createElement('p');
    tap.className = 'qx-tap';
    tap.textContent = 'Tap the blurred line ♥';
    overlay.appendChild(tap);

    let revealed = false;
    b.addEventListener('click', () => {
      if (revealed || my !== token) return;
      revealed = true;
      b.classList.add('show');
      tap.remove();
      try { burst(b); } catch (e) {}
      const nb = document.createElement('button');
      nb.type = 'button';
      nb.className = 'qx-next';
      nb.textContent = 'Continue ♥';
      nb.addEventListener('click', () => { nb.remove(); ending(my, card); });
      overlay.appendChild(nb);
    });
  }

  /* the message BREAKS into pieces, the pieces FORM A HEART, then everything FADES AWAY
     and the website goes back to the secret door (the passcode screen) */
  function ending(my, card) {
    if (my !== token || !overlay) return;
    const r = card.getBoundingClientRect();
    const COLS = 12, ROWS = 8, N = COLS * ROWS;
    const tw = r.width / COLS, th = r.height / ROWS;

    // heart targets: 3 rings (outer, middle, inner) of the heart curve
    const HX = (t) => 16 * Math.pow(Math.sin(t), 3);
    const HY = (t) => 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const k = Math.min(innerWidth, innerHeight) * 0.72 / 32;
    const cx = innerWidth / 2, cy = innerHeight / 2 + k * 2;
    const rings = [[1, 44], [0.62, 32], [0.26, 20]];
    const targets = [];
    rings.forEach(([s, n]) => {
      for (let i = 0; i < n; i++) {
        const t = i / n * Math.PI * 2;
        targets.push([cx + HX(t) * k * s, cy - HY(t) * k * s]);
      }
    });
    targets.sort(() => Math.random() - 0.5);

    const tiles = [];
    let n = 0;
    for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) {
      const t = document.createElement('div');
      t.className = 'qx-tile';
      t.style.cssText = `left:${r.left + col * tw}px;top:${r.top + row * th}px;width:${tw + 0.6}px;height:${th + 0.6}px`;
      const c = card.cloneNode(true);                     // a copy of the message, shifted so this tile shows its own piece
      c.style.cssText = `position:absolute;margin:0;animation:none;max-width:none;left:${-col * tw}px;top:${-row * th}px;width:${r.width}px;height:${r.height}px`;
      t.appendChild(c);
      document.body.appendChild(t);

      const [hx, hy] = targets[n % targets.length];
      const tcx = r.left + col * tw + tw / 2, tcy = r.top + row * th + th / 2;
      let ox = tcx - cx, oy = tcy - (r.top + r.height / 2);
      const m = Math.hypot(ox, oy) || 1; ox /= m; oy /= m;
      const sx = ox * rnd(90, 300), sy = oy * rnd(70, 220) + rnd(-40, 80);
      const hdx = hx - tcx, hdy = hy - tcy;
      tiles.push(t.animate([
        { transform: 'none', opacity: 1, easing: 'ease-out' },
        { transform: `translate(${sx}px, ${sy}px) rotate(${rnd(-220, 220)}deg)`, opacity: 1, offset: 0.2, easing: 'ease-in-out' },
        { transform: `translate(${hdx}px, ${hdy}px) rotate(0deg) scale(.6)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${hdx}px, ${hdy}px) rotate(0deg) scale(.66)`, opacity: 1, offset: 0.72, easing: 'ease-in' },
        { transform: `translate(${hdx}px, ${hdy}px) rotate(0deg) scale(.6)`, opacity: 0 },
      ], { duration: 5400, delay: rnd(0, 160), easing: 'linear', fill: 'forwards' }));
      n++;
    }
    card.style.visibility = 'hidden';
    overlay.querySelectorAll('.qx-next, .qx-tap').forEach((x) => x.remove());
    if (navigator.vibrate) navigator.vibrate([60, 30, 120]);

    // the pink page fades away too, then back to the secret door
    setTimeout(() => {
      if (my !== token || !overlay) return;
      overlay.style.transition = 'opacity 1.2s ease';
      overlay.style.opacity = '0';
    }, 4300);
    setTimeout(() => {
      if (my !== token) return;
      document.querySelectorAll('.qx-tile').forEach((x) => x.remove());
      backToSecretDoor();
    }, 5900);
  }

  // the end: everything starts again from the passcode screen (the secret door)
  function backToSecretDoor() {
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (e) {}
    location.reload();
  }

  /* ---------- the picture cards ---------- */
  function buildCards(my) {
    let flipped = 0, n = 0;

    const hint = document.createElement('p');
    hint.className = 'qx-hint';
    hint.textContent = `Put the mouse on each letter ♥ (${PIC_COUNT} to go, tap on a phone)`;

    const grid = document.createElement('div');
    grid.className = 'qx-cards';

    function flip(c) {
      if (my !== token || c.classList.contains('flipped')) return;
      c.classList.add('flipped');
      flipped++;
      const left = PIC_COUNT - flipped;
      hint.textContent = left ? `${left} more ♥` : '';
      if (flipped < PIC_COUNT) return;
      setTimeout(() => {
        if (my !== token || !overlay) return;
        grid.classList.add('gone');
        setTimeout(() => {
          if (my !== token || !overlay) return;
          grid.remove(); hint.remove();
          showQuestion(my, 0);
        }, 650);
      }, READ_MS);
    }

    WORDS.forEach((word) => {
      const row = document.createElement('div');
      row.className = 'qx-word-row';
      Array.from(word).forEach((ch) => {
        const i = ++n;
        const c = document.createElement('div');
        c.className = 'qx-card';
        c.innerHTML = '<div class="qx-card-in"><div class="qx-front"></div><div class="qx-back"><span></span></div></div>';
        c.querySelector('.qx-back span').textContent = ch;

        const img = new Image();
        img.alt = `Picture ${i}`;
        img.draggable = false;
        img.onerror = () => {
          const t = document.createElement('div');
          t.className = 'tpl';
          t.textContent = `Photo ${i}`;
          img.replaceWith(t);
        };
        img.src = PIC(i);
        c.querySelector('.qx-front').appendChild(img);

        c.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') flip(c); });
        c.addEventListener('mouseenter', () => flip(c));
        c.addEventListener('click', () => flip(c));
        row.appendChild(c);
      });
      grid.appendChild(row);
    });
    overlay.appendChild(hint);
    overlay.appendChild(grid);

    qs = {
      phase: 'cards',
      next: () => {
        const my2 = ++token;
        grid.querySelectorAll('.qx-card').forEach((c) => c.classList.add('flipped'));
        grid.remove(); hint.remove();
        showQuestion(my2, 0);
      },
    };
  }

  /* ---------- start: boxes fly in, break, then the cards ---------- */
  function run() {
    cleanup();
    const slotsEl = stage.querySelector('.flip-slots');
    const srcBoxes = slotsEl ? [...slotsEl.querySelectorAll('.flip-slot')] : [];
    if (!srcBoxes.length) return;
    const my = ++token;
    active = true;
    const alive = () => my === token && active;

    const from = srcBoxes.map((b) => b.getBoundingClientRect());

    overlay = document.createElement('div');
    overlay.id = 'qx';
    const wrap = document.createElement('div');
    wrap.className = 'qx-boxes';
    const boxes = [];
    [...slotsEl.querySelectorAll('.flip-word')].forEach((w) => {
      const wd = document.createElement('span');
      wd.className = 'qx-word';
      w.querySelectorAll('.flip-slot').forEach((s) => {
        const b = document.createElement('div');
        b.className = 'qx-box';
        b.textContent = s.textContent;
        wd.appendChild(b);
        boxes.push(b);
      });
      if (w.querySelector('.flip-qm')) {
        const q = document.createElement('span');
        q.className = 'qx-qm';
        q.textContent = '?';
        wd.appendChild(q);
      }
      wrap.appendChild(wd);
    });
    overlay.appendChild(wrap);
    document.body.appendChild(overlay);

    qs = {
      phase: 'boxes',
      next: () => {
        const my2 = ++token;
        document.querySelectorAll('.qx-shard').forEach((s) => s.remove());
        wrap.remove();
        overlay.classList.add('final');
        buildCards(my2);
      },
    };

    boxes.forEach((b, i) => {
      const a = from[i], t = b.getBoundingClientRect();
      if (!a || !t.width) return;
      const dx = (a.left + a.width / 2) - (t.left + t.width / 2);
      const dy = (a.top + a.height / 2) - (t.top + t.height / 2);
      b.animate(
        [{ transform: `translate(${dx}px, ${dy}px) scale(${a.width / t.width})` }, { transform: 'none' }],
        { duration: 1100, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });

    setTimeout(() => {
      if (!alive()) return;
      const shards = spawnShards(boxes);
      wrap.style.visibility = 'hidden';
      if (navigator.vibrate) navigator.vibrate([60, 30, 120]);

      setTimeout(() => {
        shards.forEach((s) => s.remove());
        if (!alive()) return;
        wrap.remove();
        overlay.classList.add('final');
        buildCards(my);
      }, 1400);
    }, 3200);
  }

  new MutationObserver(() => {
    const t = msg.textContent || '';
    if (/^Yes/i.test(t)) { if (!active) run(); }
    else if (t && active) cleanup();
  }).observe(msg, { childList: true, characterData: true, subtree: true });

  new MutationObserver(() => { if (stage.hidden) cleanup(); })
    .observe(stage, { attributes: true, attributeFilter: ['hidden'] });
})();