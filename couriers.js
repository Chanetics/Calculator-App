/* ==========================================================
   couriers.js  (load it AFTER script.js and horror.js, BEFORE question.js)

   Harry Potter couriers that bring the envelope. Each one has its own
   drawing, movement, weapon and way of being destroyed:

     blank    -> DEMENTOR      (cast a Patronus: hold to charge, release to fire)
     memories -> FAWKES        (phoenix, bursts into flames)
     sleep    -> FLYING FORD ANGLIA (patrols left and right, crashes)
     tree     -> GOLDEN SNITCH (fast and zig-zagging, hard to hit)
     ask      -> HOWLER        (red envelope that SCREAMS if you take too long)

   It reuses the look + CSS of the old owl game (#hunt, .h-env, .h-archer ...),
   so style.css / script.js do not need new CSS.
   Hooks used by script.js:  window.courierRun(mode, M, go)  and  window.courierStop()
   ========================================================== */
(function () {
  if (window.__couriersLoaded) return;
  window.__couriersLoaded = true;

  /* ---------- extra styles ---------- */
  const css = document.createElement('style');
  css.textContent = `
#hunt .c-in { display: block; width: 100%; height: 100%; }
#hunt .c-in svg { display: block; width: 100%; height: auto; overflow: visible; filter: drop-shadow(0 16px 12px rgba(0, 0, 0, .55)); }
#hunt .h-boom { white-space: nowrap; }
#hunt .c-tip { position: absolute; left: 0; right: 0; bottom: calc(5dvh + env(safe-area-inset-bottom)); margin: 0; z-index: 6; text-align: center; pointer-events: none;
  font-style: italic; font-size: clamp(1rem, 3vw, 1.6rem); color: var(--gold, #eeba30); text-shadow: 0 0 8px #000; animation: cTip 6s forwards; }
@keyframes cTip { 0%, 80% { opacity: 1; } 100% { opacity: 0; } }
#hunt .c-flash { position: absolute; inset: 0; z-index: 30; pointer-events: none; background: rgba(210, 0, 0, .55); opacity: 0; }
#hunt .c-cold { position: absolute; inset: 0; z-index: 1; pointer-events: none; animation: cCold 2.4s ease-in-out infinite alternate;
  background: radial-gradient(ellipse at 50% 40%, rgba(120, 170, 255, 0), rgba(30, 60, 140, .6)); }
@keyframes cCold { from { opacity: .3; } to { opacity: 1; } }
#hunt .c-spell { position: absolute; left: 0; top: 0; z-index: 5; width: 50px; height: 50px; border-radius: 50%; pointer-events: none; will-change: transform;
  background: radial-gradient(circle, #fff 0, var(--sc, #bfe6ff) 45%, transparent 70%); box-shadow: 0 0 26px 10px var(--sc, #bfe6ff); }

/* drawings */
.c-float { animation: cFloat 2.2s ease-in-out infinite alternate; }
@keyframes cFloat { from { transform: translateY(-6px); } to { transform: translateY(6px); } }
.c-wing { animation: cFlap .4s ease-in-out infinite alternate; }
.c-wl { transform-origin: 125px 100px; }
.c-wr { transform-origin: 175px 100px; animation-name: cFlapR; }
@keyframes cFlap  { from { transform: rotate(30deg); }  to { transform: rotate(-18deg); } }
@keyframes cFlapR { from { transform: rotate(-30deg); } to { transform: rotate(18deg); } }
.c-buzz { animation: cBuzz .09s linear infinite alternate; }
.c-bl { transform-origin: 70px 55px; } .c-br { transform-origin: 90px 55px; }
@keyframes cBuzz { from { transform: scaleY(1) rotate(-6deg); } to { transform: scaleY(.45) rotate(6deg); } }
.c-wobble { animation: cWobble .5s ease-in-out infinite alternate; }
@keyframes cWobble { from { transform: translateY(-4px) rotate(-2deg); } to { transform: translateY(4px) rotate(2deg); } }
.c-mouth { transform-origin: 110px 95px; animation: cMouth .22s ease-in-out infinite alternate; }
@keyframes cMouth { from { transform: scaleY(.35); } to { transform: scaleY(1.25); } }
.c-shake { animation: cShake .12s linear infinite alternate; }
@keyframes cShake { from { transform: rotate(-4deg) translateX(-3px); } to { transform: rotate(4deg) translateX(3px); } }
`;
  document.head.appendChild(css);

  /* ---------- the drawings ---------- */
  const SVG = {};

  SVG.dementor = `<svg viewBox="0 0 200 260" class="c-float">
    <defs><radialGradient id="dmG" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#2c3242"/><stop offset="1" stop-color="#04050a"/></radialGradient></defs>
    <path d="M100 8C62 8 48 48 52 82C30 120 20 190 4 252L36 226L56 256L80 226L100 258L120 226L144 256L164 226L196 252C180 190 170 120 148 82C152 48 138 8 100 8Z" fill="url(#dmG)"/>
    <ellipse cx="100" cy="62" rx="27" ry="33" fill="#000"/>
    <ellipse cx="100" cy="92" rx="9" ry="13" fill="#0b0b10" stroke="#56607a" stroke-width="1.5"/>
    <path d="M54 104C26 132 10 160 16 204L40 150Z" fill="#1b1d27"/>
    <path d="M146 104C174 132 190 160 184 204L160 150Z" fill="#1b1d27"/>
    <path d="M18 196l-4 18M22 198l0 20M27 196l4 18" stroke="#9aa3b8" stroke-width="2" stroke-linecap="round"/>
    <path d="M182 196l4 18M178 198l0 20M173 196l-4 18" stroke="#9aa3b8" stroke-width="2" stroke-linecap="round"/>
  </svg>`;

  SVG.fawkes = `<svg viewBox="0 0 300 220">
    <defs>
      <linearGradient id="fkW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd166"/><stop offset=".5" stop-color="#ff7a1a"/><stop offset="1" stop-color="#b3121f"/></linearGradient>
      <radialGradient id="fkB" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#ffb347"/><stop offset=".6" stop-color="#e8531a"/><stop offset="1" stop-color="#8f0f1c"/></radialGradient>
      <g id="fkWingShape">
        <path d="M125 100C88 48 30 40 4 104C26 98 38 108 48 120C58 104 72 110 82 126C92 110 106 116 118 134Z" fill="url(#fkW)" stroke="#7a0c14" stroke-width="1.5"/>
        <path d="M120 104C86 84 46 88 24 114M112 112C84 100 58 108 44 124" fill="none" stroke="#ffe9a8" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </defs>
    <path d="M140 160C120 185 100 205 96 218C122 210 140 195 150 176Z" fill="#ff9e2c"/>
    <path d="M150 168C148 190 148 208 152 220C160 204 160 188 158 168Z" fill="#ffd166"/>
    <path d="M160 160C180 185 200 205 204 218C178 210 160 195 150 176Z" fill="#e8531a"/>
    <g class="c-wing c-wl"><use href="#fkWingShape"/></g>
    <g class="c-wing c-wr"><use href="#fkWingShape" transform="translate(300 0) scale(-1 1)"/></g>
    <ellipse cx="150" cy="125" rx="34" ry="50" fill="url(#fkB)"/>
    <path d="M132 40L124 12L146 32ZM150 34L150 6L158 32ZM168 40L178 14L156 34Z" fill="#ffd166"/>
    <circle cx="150" cy="68" r="26" fill="#ff9e2c"/>
    <circle cx="141" cy="64" r="5" fill="#fff"/><circle cx="141" cy="64" r="2.4" fill="#111"/>
    <circle cx="159" cy="64" r="5" fill="#fff"/><circle cx="159" cy="64" r="2.4" fill="#111"/>
    <path d="M150 70L142 86Q150 94 158 86Z" fill="#f6d36b" stroke="#8a6a10" stroke-width="1.5"/>
  </svg>`;

  SVG.ford = `<svg viewBox="0 0 300 150">
    <g class="c-wobble">
      <circle cx="14" cy="96" r="9" fill="#bbb" opacity=".6"/><circle cx="2" cy="88" r="6" fill="#ccc" opacity=".45"/>
      <rect x="20" y="70" width="262" height="46" rx="16" fill="#7fb8d4" stroke="#2c4a5a" stroke-width="2"/>
      <path d="M78 70L104 32H206L238 70Z" fill="#a9d6ea" stroke="#2c4a5a" stroke-width="2"/>
      <path d="M92 68L112 40H152V68ZM160 68V40H202L226 68Z" fill="#1c2b3a"/>
      <path d="M96 66L114 44H128L110 66Z" fill="#fff" opacity=".25"/>
      <circle cx="274" cy="88" r="7" fill="#fff3a0"/>
      <rect x="20" y="96" width="262" height="6" fill="#4d8cab"/>
      <circle cx="80" cy="118" r="20" fill="#111"/><circle cx="80" cy="118" r="9" fill="#aaa"/>
      <circle cx="226" cy="118" r="20" fill="#111"/><circle cx="226" cy="118" r="9" fill="#aaa"/>
    </g>
  </svg>`;

  SVG.snitch = `<svg viewBox="0 0 160 100">
    <defs><radialGradient id="snG" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#eeba30"/><stop offset="1" stop-color="#8a6a10"/></radialGradient></defs>
    <g class="c-buzz c-bl"><path d="M68 52C40 20 10 24 2 40C20 42 42 50 68 58Z" fill="#e9f0ff" stroke="#9fb1d6" stroke-width="1.5"/></g>
    <g class="c-buzz c-br"><path d="M92 52C120 20 150 24 158 40C140 42 118 50 92 58Z" fill="#e9f0ff" stroke="#9fb1d6" stroke-width="1.5"/></g>
    <circle cx="80" cy="56" r="17" fill="url(#snG)" stroke="#7a5a10" stroke-width="1.5"/>
    <path d="M64 56H96" stroke="#7a5a10" stroke-width="1.2"/>
  </svg>`;

  SVG.howler = `<svg viewBox="0 0 220 160" class="c-shake">
    <rect x="10" y="30" width="200" height="120" rx="8" fill="#c1121f" stroke="#5a0606" stroke-width="3"/>
    <path d="M10 30L110 96L210 30Z" fill="#9b0d19" stroke="#5a0606" stroke-width="3"/>
    <path d="M52 52L84 66M168 52L136 66" stroke="#1a0000" stroke-width="6" stroke-linecap="round"/>
    <circle cx="74" cy="76" r="7" fill="#fff"/><circle cx="146" cy="76" r="7" fill="#fff"/>
    <circle cx="76" cy="77" r="3" fill="#111"/><circle cx="144" cy="77" r="3" fill="#111"/>
    <g class="c-mouth">
      <ellipse cx="110" cy="105" rx="48" ry="22" fill="#1a0000"/>
      <path d="M72 96L80 108L88 96L96 108L104 96L112 108L120 96L128 108L136 96L144 108L150 98" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    </g>
  </svg>`;

  /* ---------- the five couriers ---------- */
  const clamp = (a, v, b) => Math.max(a, Math.min(b, v));
  const COURIERS = {
    blank: {                                              // after the house game
      svg: SVG.dementor, w: (W) => clamp(190, W * 0.3, 270), ratio: 260 / 200, y: 0.3,
      sp: 55, turn: 5, dodge: 1, weapon: 'spell', sc: '#bfe6ff', die: 'dissolve', cold: true,
      pop: 'PATRONUM!', cols: ['#bfe6ff', '#ffffff', '#8fd3ff'], parts: ['spark', 'spark', 'feather'],
      tip: 'Hold to charge your Patronus, let go to cast it',
    },
    memories: {                                           // the calendar
      svg: SVG.fawkes, w: (W) => clamp(190, W * 0.34, 300), ratio: 220 / 300, y: 0.28,
      sp: 70, turn: 5, dodge: 1, weapon: 'arrow', die: 'flame',
      pop: 'WHOOSH!', cols: ['#ffd166', '#ff7a1a', '#ff3b1f', '#fff3b0'], parts: ['spark', 'spark', 'feather'],
      tip: 'Hold to stretch the bow, let go to shoot',
    },
    sleep: {                                              // the sleepcall pictures
      svg: SVG.ford, w: (W) => clamp(210, W * 0.36, 330), ratio: 150 / 300, y: 0.24,
      path: 'patrol', rate: 0.75, flip: true, dodge: 0, weapon: 'arrow', die: 'spin', hitK: 0.45,
      envDY: -0.62, envScale: 0.7,
      pop: 'CRASH!', cols: ['#c9ced6', '#ffb347', '#ffffff'], parts: ['spark', 'feather', 'spark'],
      tip: 'The Ford is patrolling. Time your shot!',
    },
    tree: {                                               // before the final heart
      svg: SVG.snitch, w: (W) => clamp(110, W * 0.17, 170), ratio: 100 / 160, y: 0.3,
      sp: 250, turn: 25, jump: 0.55, cap: 420, dodge: 0.6, weapon: 'arrow', die: 'fall', hitK: 0.5, envScale: 0.55,
      pop: 'GOT IT!', cols: ['#fff3b0', '#eeba30', '#ffffff'], parts: ['spark', 'spark', 'heart'],
      tip: 'The Golden Snitch is fast. Aim ahead of it!',
    },
    ask: {                                                // the proposal
      svg: SVG.howler, w: (W) => clamp(200, W * 0.3, 280), ratio: 160 / 220, y: 0.3,
      sp: 75, turn: 6, dodge: 1, weapon: 'arrow', die: 'pop', hideEnv: true, scream: 8000,
      pop: 'BOOM!', cols: ['#ff3b1f', '#ffd60a', '#ff7a1a', '#ffffff'], parts: ['spark', 'spark', 'heart', 'feather'],
      tip: 'A HOWLER! Shoot it before it screams!',
    },
  };

  /* ---------- engine ---------- */
  let cur = null;
  function stop() {
    if (!cur) return;
    cancelAnimationFrame(cur.raf);
    if (cur.off) cur.off();
    cur.el.remove();
    cur = null;
  }
  window.courierStop = stop;
  const prevStop = window.stopHunt;                       // closeAsk() in script.js calls window.stopHunt
  window.stopHunt = function () { stop(); if (prevStop) prevStop(); };

  const bounce = (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  };

  function run(C, M, go) {
    stop();
    const spell = C.weapon === 'spell';

    const el = document.createElement('div');
    el.id = 'hunt';
    el.dataset.courier = '1';
    if (C.sc) el.style.setProperty('--sc', C.sc);
    el.innerHTML =
      `${C.cold ? '<div class="c-cold"></div>' : ''}
       <div class="h-owl c-who"><div class="c-in">${C.svg}</div></div>
       <div class="h-env"><i class="h-seal">♥</i></div>
       <svg class="h-archer" viewBox="0 0 100 150" width="100" height="150"><g stroke="#f1d9a3" stroke-width="5" stroke-linecap="round" fill="none"><line x1="50" y1="42" x2="50" y2="100"/><line x1="50" y1="100" x2="36" y2="146"/><line x1="50" y1="100" x2="64" y2="146"/><line x1="50" y1="54" x2="28" y2="68"/><line x1="50" y1="54" x2="72" y2="68"/></g><circle cx="50" cy="26" r="14" fill="#f1d9a3"/></svg>
       <svg class="h-bow" viewBox="-60 -60 120 120" width="120" height="120">${spell
         ? '<line x1="-4" y1="0" x2="56" y2="0" stroke="#6b4a2a" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="0" r="4" fill="#fff"/>'
         : '<path d="M0,-46 Q30,0 0,46" stroke="#c79a66" stroke-width="6" fill="none" stroke-linecap="round"/><polyline class="h-str" points="0,-46 0,0 0,46" stroke="#fff3b0" stroke-width="2" fill="none"/>'}</svg>
       ${spell
         ? '<div class="c-spell"></div>'
         : `<div class="h-arrow"><svg viewBox="0 0 170 24" width="100%" height="100%" preserveAspectRatio="none"><line x1="8" y1="12" x2="152" y2="12" stroke="#f1d9a3" stroke-width="4" stroke-linecap="round"/><path d="M150 2 L170 12 L150 22 Z" fill="#e63946"/><path d="M2 12 L16 2 L26 2 L18 12 L26 22 L16 22 Z" fill="#ff758f"/></svg></div>`}
       <p class="c-tip">${C.tip || ''}</p>
       <div class="c-flash"></div>
       ${M.direct ? '' : `<div class="h-card" hidden><h2>${M.title}</h2>${M.sub ? `<p>${M.sub}</p>` : ''}${M.btn ? `<button class="h-btn" type="button">${M.btn}</button>` : ''}</div>`}`;
    document.body.appendChild(el);

    const q = (s) => el.querySelector(s);
    const whoEl = q('.c-who'), inEl = q('.c-in'), svgEl = q('.c-in svg'), envEl = q('.h-env');
    const projEl = spell ? q('.c-spell') : q('.h-arrow');
    const archerEl = q('.h-archer'), bowEl = q('.h-bow'), strEl = q('.h-str');
    const card = q('.h-card'), flash = q('.c-flash');

    let W = el.clientWidth, H = el.clientHeight;
    const cw = C.w(W), ch = cw * C.ratio;
    const ew = clamp(140, W * 0.3, 230), eh = ew * 0.62, AL = 120;
    const es0 = C.envScale || 1;
    whoEl.style.width = cw + 'px';
    envEl.style.width = ew + 'px'; envEl.style.height = eh + 'px'; envEl.style.setProperty('--ew', ew + 'px');
    if (!spell) { projEl.style.width = AL + 'px'; projEl.style.height = '17px'; }
    if (C.hideEnv) envEl.style.opacity = '0';

    const now0 = performance.now();
    const S = {
      phase: 'in', t0: now0, last: now0, ox: -cw, oy: H * C.y, wa: Math.random() * 6.28, nj: 0, pt: 0, dir: 1,
      ex: -cw, ey: 0, er: 0, es: es0, ar: 'ready', ax: 0, ay: 0, aa: -Math.PI / 2, ba: -Math.PI / 2,
      tx: W / 2, ty: H * 0.3, fireT: 0, spd: 500, drawing: false, drawT0: 0, raf: 0, screamAt: 0,
    };
    cur = { el, get raf() { return S.raf; }, off: null };
    cur.off = () => { window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };

    const finish = () => { if (cur && cur.el === el) { stop(); go(); } };
    const btn = q('.h-btn');
    if (btn) btn.addEventListener('click', finish);

    const bowPos = () => ({ x: 70, y: H - 96 });
    const aim = () => {
      const b = bowPos();
      let a = Math.atan2(S.ty - b.y, S.tx - b.x);
      if (a > 0) a = -0.08;
      return Math.max(-1.75, Math.min(-0.08, a));
    };
    const power = (t) => S.drawing ? Math.min(1, (t - S.drawT0) / 900) : 0;

    function fire(t) {
      const b = bowPos(), p = power(t);
      S.aa = aim();
      if (spell) {
        S.ax = b.x + Math.cos(S.aa) * 50; S.ay = b.y + Math.sin(S.aa) * 50; S.spd = 520 + p * 300;
      } else {
        const pull = 6 + p * 50;
        S.ax = b.x + Math.cos(S.aa) * (AL - pull); S.ay = b.y + Math.sin(S.aa) * (AL - pull); S.spd = 460 + p * 260;
      }
      S.fireT = t; S.ar = 'fly'; S.drawing = false;
    }

    el.addEventListener('pointermove', (e) => { S.tx = e.clientX; S.ty = e.clientY; });
    el.addEventListener('pointerdown', (e) => {
      S.tx = e.clientX; S.ty = e.clientY;
      if (S.phase === 'play' && S.ar === 'ready') { S.drawing = true; S.drawT0 = performance.now(); }
    });
    function up() { if (cur && cur.el === el && S.phase === 'play' && S.ar === 'ready' && S.drawing) fire(performance.now()); }
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);

    envEl.addEventListener('click', () => {
      if (S.phase !== 'ready') return;
      S.phase = 'opened';
      envEl.classList.remove('ready');
      envEl.classList.add('open');
      setTimeout(() => {
        if (!cur || cur.el !== el) return;
        if (M.direct) { finish(); return; }
        card.hidden = false;
        if (M.auto) setTimeout(finish, 3200);
      }, 700);
    });

    /* BOOM: ring, big word, particles */
    function pop(x, y, word) {
      const mk = (cls, txt) => {
        const n = document.createElement('i');
        n.className = cls; if (txt) n.textContent = txt;
        n.style.left = x + 'px'; n.style.top = y + 'px';
        el.appendChild(n);
        return n;
      };
      const ring = mk('h-ring');
      ring.animate([{ transform: 'translate(-50%,-50%) scale(.1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(6)', opacity: 0 }],
        { duration: 650, easing: 'ease-out' }).onfinish = () => ring.remove();
      const bm = mk('h-boom', word);
      bm.animate([
        { transform: 'translate(-50%,-50%) scale(.3) rotate(-10deg)', opacity: 1 },
        { transform: 'translate(-50%,-90%) scale(1.3) rotate(6deg)', opacity: 1, offset: 0.5 },
        { transform: 'translate(-50%,-130%) scale(1.4)', opacity: 0 }], { duration: 1100 }).onfinish = () => bm.remove();
      for (let i = 0; i < 32; i++) {
        const kind = C.parts[i % C.parts.length], col = C.cols[i % C.cols.length];
        const p = mk('h-p ' + kind, kind === 'heart' ? '♥' : '');
        if (kind === 'heart') p.style.color = col;
        else if (kind === 'spark') p.style.background = `radial-gradient(circle,#fff,${col} 60%,transparent 72%)`;
        const ang = Math.random() * 6.283, d = 90 + Math.random() * 240;
        p.animate([
          { transform: 'translate(-50%,-50%) scale(.5)', opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(ang) * d}px),calc(-50% + ${Math.sin(ang) * d}px)) scale(1.2) rotate(${Math.round(Math.random() * 720 - 360)}deg)`, opacity: 0 }],
          { duration: 700 + Math.random() * 600, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => p.remove();
      }
    }

    /* how each courier dies */
    function die() {
      const A = {
        dissolve: [[{ opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' }, { opacity: 0, filter: 'blur(18px)', transform: 'scale(1.5) translateY(-40px)' }], 900, 'ease-out'],
        pop: [[{ opacity: 1, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1.35)', offset: 0.35 }, { opacity: 0, transform: 'scale(.1)' }], 650, 'ease-in'],
        flame: [[{ opacity: 1, filter: 'brightness(1)', transform: 'scale(1)' }, { opacity: 1, filter: 'brightness(3) saturate(2)', transform: 'scale(1.25)', offset: 0.4 }, { opacity: 0, filter: 'brightness(4)', transform: 'scale(.2) translateY(-60px)' }], 800, 'ease-in'],
        fall: [[{ opacity: 1, transform: 'translateY(0) rotate(0deg)' }, { opacity: 0, transform: `translateY(${H}px) rotate(540deg)` }], 1100, 'ease-in'],
        spin: [[{ opacity: 1, transform: 'rotate(0deg) translateY(0)' }, { opacity: 1, transform: 'rotate(-25deg) translateY(30px)', offset: 0.3 }, { opacity: 0, transform: `rotate(-360deg) translateY(${H}px)` }], 1400, 'ease-in'],
      }[C.die];
      inEl.animate(A[0], { duration: A[1], easing: A[2], fill: 'forwards' });
    }

    /* Howler: it screams if you are too slow */
    function scream() {
      flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], { duration: 1100 });
      const bm = document.createElement('i');
      bm.className = 'h-boom'; bm.textContent = 'AAAAAAAH!';
      bm.style.left = (W / 2) + 'px'; bm.style.top = (H * 0.55) + 'px';
      el.appendChild(bm);
      bm.animate([{ transform: 'translate(-50%,-50%) scale(.5)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.5)', opacity: 0 }], { duration: 1100 }).onfinish = () => bm.remove();
      el.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-12px,6px)' }, { transform: 'translate(12px,-6px)' }, { transform: 'translate(-8px,-4px)' }, { transform: 'translate(0,0)' }], { duration: 600 });
      inEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 900 });
      if (navigator.vibrate) navigator.vibrate([120, 60, 200]);
    }

    function frame(t) {
      if (!cur || cur.el !== el) return;
      const dt = Math.min(0.05, (t - S.last) / 1000);
      S.last = t;
      W = el.clientWidth; H = el.clientHeight;
      const b = bowPos();

      if (S.phase === 'in') {
        const p = Math.min(1, (t - S.t0) / 2400), e = 1 - Math.pow(1 - p, 3);
        S.ox = -cw + (W / 2 + cw) * e;
        S.oy = H * C.y + Math.sin(p * Math.PI * 2) * 10;
        if (p >= 1) { S.phase = 'play'; S.nj = t + 500; S.screamAt = C.scream ? t + C.scream : 0; }
      } else if (S.phase === 'play') {
        if (C.path === 'patrol') {                                    // sweeps left <-> right
          S.pt += dt;
          S.ox = W / 2 + Math.sin(S.pt * C.rate) * W * 0.38;
          S.oy = H * C.y + Math.sin(S.pt * 2.3) * H * 0.05;
          S.dir = Math.cos(S.pt * C.rate) >= 0 ? 1 : -1;
        } else {                                                      // wanders around
          let vx = Math.cos(S.wa) * C.sp, vy = Math.sin(S.wa) * C.sp * 0.7;
          S.wa += (Math.random() - 0.5) * dt * C.turn;
          if (C.jump && t > S.nj) { S.wa = Math.random() * 6.283; S.nj = t + C.jump * 1000 * (0.6 + Math.random() * 0.8); }
          if (S.ar === 'fly' && C.dodge) {                            // tries to get out of the way
            const dx = S.ox - S.ax, dy = S.oy - S.ay, d = Math.hypot(dx, dy) || 1, R = 300;
            if (d < R) {
              const s = 1 - d / R, ux = dx / d, uy = dy / d, px = -Math.sin(S.aa), py = Math.cos(S.aa);
              const side = Math.sign(dx * px + dy * py) || 1;
              vx += (ux * 0.7 + px * side * 0.9) * 240 * (0.35 + s) * C.dodge;
              vy += (uy * 0.7 + py * side * 0.9) * 240 * (0.35 + s) * C.dodge;
            }
          }
          const sp = Math.hypot(vx, vy), cap = C.cap || 340;
          if (sp > cap) { vx *= cap / sp; vy *= cap / sp; }
          S.ox += vx * dt; S.oy += vy * dt;
          S.dir = vx >= 0 ? 1 : -1;
          const minX = cw * 0.45, maxX = W - cw * 0.45, minY = ch * 0.5 + 10, maxY = H * 0.6;
          if (S.ox < minX || S.ox > maxX || S.oy < minY || S.oy > maxY) {
            S.ox = Math.max(minX, Math.min(maxX, S.ox));
            S.oy = Math.max(minY, Math.min(maxY, S.oy));
            S.wa = Math.atan2(H * 0.3 - S.oy, W / 2 - S.ox);
          }
        }

        if (S.screamAt && t > S.screamAt) { scream(); S.screamAt = t + C.scream + 1000; }

        if (S.ar === 'fly') {
          S.ax += Math.cos(S.aa) * S.spd * dt;
          S.ay += Math.sin(S.aa) * S.spd * dt;
          const hitR = Math.max(36, cw * (C.hitK || 0.38));
          const pts = spell ? [[S.ax, S.ay]] : [[S.ax, S.ay], [S.ax - Math.cos(S.aa) * 45, S.ay - Math.sin(S.aa) * 45]];
          if (pts.some(([x, y]) => Math.hypot(x - S.ox, y - S.oy) < hitR)) {
            S.phase = 'hit'; S.t0 = t; S.fx = S.ex; S.fy = S.ey;
            projEl.style.opacity = '0';
            pop(S.ox, S.oy, C.pop);
            die();
            if (C.hideEnv) { S.fx = S.ox; S.fy = S.oy; S.es = 0.3; envEl.style.opacity = '1'; }
          } else if (t - S.fireT > 3800 || S.ax < -60 || S.ax > W + 60 || S.ay < -60 || S.ay > H + 60) {
            S.ar = 'ready';
          }
        }
        if (S.phase === 'play') carry();
      } else if (S.phase === 'hit') {
        const p = Math.min(1, (t - S.t0) / 1300), cx = W / 2, cy = H / 2;
        S.ex = S.fx + (cx - S.fx) * p;
        S.ey = S.fy + (cy - S.fy) * bounce(p);
        S.er = Math.sin(p * 9) * 14 * (1 - p);
        S.es = (C.hideEnv ? 0.3 : es0) + (1 - (C.hideEnv ? 0.3 : es0)) * p;
        if (p >= 1) {
          S.phase = 'ready'; S.er = 0; S.es = 1; S.ex = cx; S.ey = cy;
          envEl.classList.add('ready');
        }
      } else if (S.phase === 'ready') {
        S.ex = W / 2; S.ey = H / 2;
      }
      if (S.phase === 'in') carry();

      function carry() {                                              // the courier holds the envelope
        S.ex = S.ox + (C.envDX || 0) * cw;
        const dy = C.envDY === undefined ? 0.5 : C.envDY;
        S.ey = S.oy + dy * ch + (dy >= 0 ? 1 : -1) * eh * 0.35 * es0;
        if (C.hideEnv) { S.ex = S.ox; S.ey = S.oy; }
      }

      /* aim + draw */
      if (S.ar === 'ready' && S.phase !== 'hit') { S.aa = aim(); S.ba = S.aa; }
      const p = power(t);
      if (spell) {
        if (S.ar === 'ready') {
          const sc = 0.35 + p * 0.9;
          projEl.style.transform = `translate(${b.x + Math.cos(S.aa) * 62 - 25}px,${b.y + Math.sin(S.aa) * 62 - 25}px) scale(${sc})`;
        } else projEl.style.transform = `translate(${S.ax - 25}px,${S.ay - 25}px) scale(1)`;
      } else {
        const pull = S.ar === 'ready' ? 6 + p * 50 : 0;
        if (S.ar === 'ready') { S.ax = b.x + Math.cos(S.aa) * (AL - pull); S.ay = b.y + Math.sin(S.aa) * (AL - pull); }
        if (strEl) strEl.setAttribute('points', `0,-46 ${-pull},0 0,46`);
        projEl.style.transform = `translate(${S.ax - AL}px,${S.ay - 8}px) rotate(${S.aa}rad)`;
      }
      whoEl.style.transform = `translate(${S.ox - cw / 2}px,${S.oy - ch / 2}px)`;
      if (C.flip) svgEl.style.transform = S.dir < 0 ? 'scaleX(-1)' : 'none';
      envEl.style.transform = `translate(${S.ex - ew / 2}px,${S.ey - eh / 2}px) scale(${S.es}) rotate(${S.er || 0}deg)`;
      archerEl.style.left = '20px';
      bowEl.style.transform = `translate(${b.x - 60}px,${b.y - 60}px) rotate(${S.ba}rad)`;
      S.raf = requestAnimationFrame(frame);
    }
    S.raf = requestAnimationFrame(frame);
  }

  /* called by startOwl() in script.js. Returns true when a courier took over. */
  window.courierRun = function (mode, M, go) {
    const C = COURIERS[mode];
    if (!C) return false;
    run(C, M, go);
    return true;
  };

})();