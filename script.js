/* ==========================================================
   BIG PICTURES: every picture is shown as large as the screen allows
   (you can move this block to the end of style.css if you like)
   ========================================================== */
(function bigPictures() {
  const st = document.createElement('style');
  st.textContent = `
/* ---- calendar memory popup: full screen, the picture is as big as the screen allows ---- */
#modal { padding: 0; }
#modal .sheet.memory { max-width: none; width: 100%; height: 100vh; height: 100dvh; max-height: none; border: 0; border-radius: 0; display: flex; flex-direction: column; overflow: auto; padding: clamp(12px, 2vw, 26px); }
#modal .letter { width: 100%; margin: auto 0; }
#modal .letter.show { max-height: none; overflow: visible; }
#modal .pol-wrap { min-width: 0; gap: 10px; }
#modal .polaroid { width: auto; max-width: 100%; padding: 8px 8px 4px; }
#modal .pol-photo { display: flex; justify-content: center; }
#modal .pol-photo img { width: auto; max-width: 100%; height: auto; max-height: 52vh; max-height: 52dvh; object-fit: contain; }
#modal .polaroid figcaption { padding: 4px 4px 0; font-size: 1.1rem; }
#modal .pol-nav button { width: 38px; height: 38px; }
@media (min-width: 720px) {
  #modal .letter.show { display: grid; grid-template-columns: minmax(240px, 26%) minmax(0, 1fr); grid-template-rows: 1fr auto; column-gap: clamp(16px, 2.4vw, 36px); row-gap: 8px; align-items: center; margin: 0; height: 100%; }
  #modal .mem-grid { display: contents; }
  #modal .note-card { grid-column: 1; grid-row: 1; align-self: center; }
  #modal .pol-wrap { grid-column: 2; grid-row: 1 / span 2; align-self: center; position: relative; gap: 0; }
  #modal #l-btn { grid-column: 1; grid-row: 2; justify-self: center; align-self: start; margin-bottom: 6px; }
  /* the arrows and dots float on the sides, so the picture can use the full height */
  #modal .pol-nav { position: absolute; inset: 0; pointer-events: none; }
  #modal .pol-nav button { position: absolute; top: 50%; margin-top: -24px; width: 48px; height: 48px; background: rgba(0, 0, 0, .5); pointer-events: auto; }
  #modal #pol-prev { left: 4px; }
  #modal #pol-next { right: 4px; }
  #modal .pol-dots { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); }
  #modal .pol-photo img { max-height: max(240px, calc(100vh - 118px)); max-height: max(240px, calc(100dvh - 118px)); }
}

/* ---- sleepcall photos: the picture takes the whole screen, the buttons float on top ---- */
#slide-sleep { position: fixed; inset: 0; z-index: 6; overflow: auto; gap: 0; justify-content: center; align-items: center;
  padding: calc(42px + env(safe-area-inset-top)) 10px 10px;
  background: radial-gradient(ellipse at 50% -10%, rgba(238, 186, 48, .18), transparent 55%), radial-gradient(ellipse at 50% 110%, rgba(127, 9, 9, .45), transparent 60%), var(--night); }
#slide-sleep .title { position: fixed; top: calc(4px + env(safe-area-inset-top)); left: 0; right: 0; z-index: 4; padding: 0; pointer-events: none; }
#slide-sleep .title h1 { font-size: 1.1rem; }
#slide-sleep .subtitle { margin: 0; font-size: .8rem; }
#slide-sleep .pol-wrap { width: 100%; gap: 0; }
#slide-sleep .polaroid { width: auto; max-width: 98vw; padding: 10px; }
#slide-sleep .pol-photo { display: flex; justify-content: center; }
#slide-sleep .pol-photo img { width: auto; max-width: 100%; height: auto; max-height: calc(100vh - 84px); max-height: calc(100dvh - 84px); object-fit: contain; }
#slide-sleep .polaroid figcaption { display: none; }
#slide-sleep #sc-prev, #slide-sleep #sc-next { position: fixed; top: 50%; margin-top: -26px; width: 52px; height: 52px; z-index: 5; background: rgba(0, 0, 0, .5); font-size: 1.8rem; }
#slide-sleep #sc-prev { left: 10px; }
#slide-sleep #sc-next { right: 10px; }
#slide-sleep #sc-continue { position: fixed; bottom: calc(12px + env(safe-area-inset-bottom)); left: 12px; transform: none; z-index: 5; margin: 0; }

/* ---- final slide: letter pictures much bigger, popup covers the screen ---- */
.fl-modal { padding: 0; }
.fl-card { width: 100vw; height: 100vh; height: 100dvh; max-height: none; border-radius: 0; align-content: center; }
.fl-stage { --cw: clamp(150px, min(52vw, 34vh), 360px); }
@media (min-width: 820px) {
  .fl-card { grid-template-columns: 1fr 1.8fr; }
  .fl-stage { --cw: clamp(180px, min(30vw, calc((100vh - 150px) / 1.55)), 620px); --cw: clamp(180px, min(30vw, calc((100dvh - 150px) / 1.55)), 620px); }
}

/* ---- the question: the 20 flipping pictures fill the screen ---- */
/* phone / portrait: 5 x 4.   wide screen: 2 rows of 10, so the question reads CANIBEYOUR / MANLILIGAW */
.flip-grid { gap: 6px; width: min(98vw, calc((100vh - 230px) / 1.12)); width: min(98vw, calc((100dvh - 230px) / 1.12)); }
@media (min-aspect-ratio: 4/3) { .flip-grid { grid-template-columns: repeat(10, 1fr); width: min(98vw, calc((100vh - 230px) * 3.4)); width: min(98vw, calc((100dvh - 230px) * 3.4)); } }

/* ---- calendar memory: title first, then letter + picture POP out of the center ---- */
#modal .env { display: none !important; }
#modal .letter { transition: none; }

#mem-intro { position: fixed; inset: 0; z-index: 6; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 24px; text-align: center; cursor: pointer;
  background: radial-gradient(ellipse at 50% 40%, rgba(238, 186, 48, .22), transparent 60%), linear-gradient(160deg, var(--wood-light), var(--wood)); }
#mem-intro[hidden] { display: none !important; }
#mem-intro h2 { margin: 0; font-family: var(--font-display); font-weight: 700; font-size: clamp(2.2rem, 9vw, 5.5rem); line-height: 1.1; letter-spacing: .06em; text-transform: uppercase; color: var(--gold); text-shadow: 0 0 26px rgba(238, 186, 48, .55); animation: introIn .9s cubic-bezier(.2, .9, .3, 1.15) both; }
#mem-intro p { margin: 0; font-family: var(--font-hand); font-weight: 700; font-size: clamp(1.5rem, 4.5vw, 2.6rem); color: var(--parchment-2); animation: introIn .9s .25s cubic-bezier(.2, .9, .3, 1.15) both; }
#mem-intro .pill { margin-top: clamp(14px, 4vh, 40px); padding: 14px 38px; font-family: var(--font-display); font-weight: 700; font-style: normal; font-size: clamp(1.2rem, 3vw, 1.8rem); color: var(--gold); background: var(--crimson); border: 2px solid var(--gold); border-radius: 999px; box-shadow: 0 8px 22px rgba(0, 0, 0, .6); cursor: pointer; animation: introIn .8s .7s cubic-bezier(.2, .9, .3, 1.15) both, pulse .9s 1.5s ease-in-out infinite alternate; }
#modal .letter.nophoto.show { grid-template-columns: minmax(300px, min(86vw, 900px)); justify-content: center; }
#mem-intro.out { animation: introOut .45s ease forwards; pointer-events: none; }
@keyframes introIn  { from { opacity: 0; transform: scale(.5); } to { opacity: 1; transform: scale(1); } }
@keyframes introOut { to { opacity: 0; transform: scale(1.15); } }

#modal .letter.intro .note-card,
#modal .letter.intro .pol-wrap,
#modal .letter.intro #l-btn { visibility: hidden; }

/* boom: both containers start tiny at the center, then grow to full size */
#modal .letter.pop .note-card { animation: popLeft .85s cubic-bezier(.2, .9, .3, 1.2) both; }
#modal .letter.pop .pol-wrap  { animation: popRight .85s cubic-bezier(.2, .9, .3, 1.2) both; }
#modal .letter.pop #l-btn     { animation: fadeIn .6s .7s both; }
@keyframes popLeft  { from { opacity: 0; transform: translateX(55%)  scale(.04) rotate(-1.2deg); } 60% { opacity: 1; } to { opacity: 1; transform: translateX(0) scale(1) rotate(-1.2deg); } }
@keyframes popRight { from { opacity: 0; transform: translateX(-55%) scale(.04); }                  60% { opacity: 1; } to { opacity: 1; transform: translateX(0) scale(1); } }

#remind-modal .rain, #remind-modal .remind-emoji { display: none !important; }
#remind-modal { background: radial-gradient(ellipse at 50% 30%, rgba(238, 186, 48, .18), transparent 60%), linear-gradient(160deg, var(--wood-light), var(--wood)); }

/* the letter card shows only the letter (no title, no date) */
#modal .note-card h3, #modal .note-card .note-date { display: none; }

/* bigger containers, close to each other */
#modal .sheet .note-card .note-text { font-size: clamp(1.4rem, 2.2vw, 2rem); }
#modal .sheet .note-card h3 { font-size: clamp(1.9rem, 3vw, 2.8rem); }
@media (min-width: 720px) {
  #modal .letter.show { grid-template-columns: minmax(300px, 36vw) auto; justify-content: center; column-gap: clamp(10px, 1.2vw, 18px); }
  #modal .note-card { max-width: 100%; padding: 30px 26px 26px; }
  #modal .polaroid { padding: 12px 12px 6px; }
  #modal .pol-photo img { max-width: min(58vw, 1100px); max-height: max(260px, calc(100vh - 100px)); max-height: max(260px, calc(100dvh - 100px)); }
}
`;
  document.head.appendChild(st);
})();

/* ---------- Magic effects: floating golden dust + sparkle bursts ---------- */
(function dust() {
  const box = document.createElement('div');
  box.id = 'magic';
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('i');
    s.className = 'spark';
    s.style.cssText =
      `left:${Math.random() * 100}%;--s:${3 + Math.random() * 5}px;--d:${9 + Math.random() * 10}s;` +
      `--w:${-Math.random() * 18}s;--x:${(Math.random() - 0.5) * 120}px`;
    box.appendChild(s);
  }
  document.body.prepend(box);
})();

function burst(el) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('i');
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
    p.className = 'burst';
    p.style.cssText = `left:${cx}px;top:${cy}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }
}

/* ==========================================================
   The Number Spell

   PART 0: Passcode (our first meet up) + the Slendrea house game
           + owl (blank envelope) + typing game + 3D loading 1-100%
   PART 1: Compute 8 numbers (2 addition, 2 subtraction,
           2 multiplication, 2 division). Each number must be
           made using only its own operation.
           The given numbers come from the LEFT, the calculator from the RIGHT.
   PART 2: When all 8 are checked, the 8 numbers fly to the center and flip.
           Behind each of the 8 numbers hides a
           letter. The user TYPES the word CALENDAR (shuffle gives hints).
   ========================================================== */

// ---- 1. The 8 numbers to compute ----
const TARGETS = [];

const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

function randomizeTargets() {
  TARGETS.length = 0;

  const makers = [
    ['+', () => rnd(25, 150)],        // addition
    ['−', () => rnd(10, 120)],        // subtraction
    ['×', () => rnd(6, 15) * rnd(6, 15)], // multiplication (e.g. 8 × 9 = 72)
    ['÷', () => rnd(3, 25)],          // division (e.g. 144 ÷ 12 = 12)
  ];

  makers.forEach(([op, make]) => {
    let added = 0;
    while (added < 2) {
      const value = make();
      if (TARGETS.some(t => t.value === value)) continue; // all 8 numbers are different
      TARGETS.push({ op, value, done: false });
      added++;
    }
  });
}


const OPERATIONS = [
  { symbol: '+', name: 'Addition' },
  { symbol: '−', name: 'Subtraction' },
  { symbol: '×', name: 'Multiplication' },
  { symbol: '÷', name: 'Division' },
];

// ---- 2. The word hidden behind the 8 numbers ----
const WORD = 'CALENDAR';

// ---- 3. Page elements ----
const targetsEl    = document.getElementById('targets');
const progressEl   = document.getElementById('progress');
const expressionEl = document.getElementById('expression');
const resultEl     = document.getElementById('result');
const messageEl    = document.getElementById('message');
const keysEl       = document.getElementById('keys');

const resetBtn     = document.getElementById('reset');
const caseEl       = document.querySelector('.case');

// ---- 4. Calculator state ----
let tokens = [];            // e.g. [5, '×', 6, '+']
let entry = '0';            // number being typed ('' = waiting for the next number)
let justEvaluated = false;  // true right after pressing "="
let lastExpression = '';    // text shown above the result after "="
let spellTimer = null;      // delay before the guess game comes

// ==========================================================
// Reminder (numbers + check marks)
// ==========================================================

function buildTargets() {
  targetsEl.innerHTML = '';

  OPERATIONS.forEach((operation) => {
    const group = document.createElement('div');
    group.className = 'group';

    group.innerHTML = `
      <div class="group-head">
        <span class="group-symbol" aria-hidden="true">${operation.symbol}</span>
        <span class="group-name">${operation.name}</span>
      </div>
    `;

    TARGETS.forEach((t, index) => {
      if (t.op !== operation.symbol) return;

      const card = document.createElement('div');
      card.className = 'target';
      card.dataset.index = index;
      card.style.setProperty('--i', index);
      card.innerHTML = `
        <span class="target-check" aria-hidden="true">✓</span>
        <span class="target-number">${t.value}</span>
      `;
      group.appendChild(card);
    });

    targetsEl.appendChild(group);
  });

  renderTargets();
}

function renderTargets() {
  let doneCount = 0;

  TARGETS.forEach((t, index) => {
    const card = targetsEl.querySelector(`.target[data-index="${index}"]`);
    card.classList.toggle('done', t.done);
    card.setAttribute(
      'aria-label',
      `${t.value}, ${opName(t.op)}, ${t.done ? 'computed' : 'not computed yet'}`
    );
    if (t.done) doneCount++;
  });

  progressEl.textContent = `${doneCount} of ${TARGETS.length} numbers computed`;
}

function opName(symbol) {
  return OPERATIONS.find(o => o.symbol === symbol).name.toLowerCase();
}

// ==========================================================
// Messages
// ==========================================================

function setMessage(el, text, type = '') {
  el.textContent = text;
  el.className = 'message' + (type ? ' ' + type : '');

  if (type === 'bad') {
    void el.offsetWidth; // restart the shake animation
    el.classList.add('shake');
  }
}

// ==========================================================
// Calculator screen
// ==========================================================

function updateScreen() {
  if (justEvaluated) {
    expressionEl.textContent = lastExpression || '\u00A0';
    resultEl.textContent = entry;
    return;
  }

  expressionEl.textContent = tokens.length ? tokens.join(' ') : '\u00A0';

  if (entry !== '') {
    resultEl.textContent = entry;
  } else {
    // waiting for the next number: show the last number that was typed
    resultEl.textContent = String(tokens[tokens.length - 2]);
  }
}

// ==========================================================
// Math (× and ÷ are done before + and −)
// ==========================================================

function evaluate(list) {
  const stage = [list[0]];

  for (let i = 1; i < list.length; i += 2) {
    const op = list[i];
    const next = list[i + 1];

    if (op === '×') {
      stage[stage.length - 1] *= next;
    } else if (op === '÷') {
      if (next === 0) return null; // can't divide by zero
      stage[stage.length - 1] /= next;
    } else {
      stage.push(op, next);
    }
  }

  let total = stage[0];
  for (let i = 1; i < stage.length; i += 2) {
    total = stage[i] === '+' ? total + stage[i + 1] : total - stage[i + 1];
  }

  return total;
}

function cleanNumber(n) {
  // removes tiny floating point errors (0.1 + 0.2 = 0.30000000000000004)
  return Number(n.toFixed(10));
}

function formatNumber(n) {
  if (Math.abs(n) >= 1e15) return n.toExponential(6);
  return String(n);
}

// ==========================================================
// Calculator actions
// ==========================================================

function inputDigit(d) {
  if (justEvaluated) {
    tokens = [];
    entry = '0';
    justEvaluated = false;
    lastExpression = '';
  }

  if (entry === '0') {
    entry = d;
  } else if (entry.replace(/[-.]/g, '').length < 12) {
    entry += d;
  }

  updateScreen();
}

function inputDot() {
  if (justEvaluated) {
    tokens = [];
    entry = '0.';
    justEvaluated = false;
    lastExpression = '';
  } else if (entry === '') {
    entry = '0.';
  } else if (!entry.includes('.')) {
    entry += '.';
  }

  updateScreen();
}

function inputOperator(op) {
  if (justEvaluated) {
    // keep using the previous answer as the first number
    tokens = [];
    justEvaluated = false;
    lastExpression = '';
  }

  if (entry === '') {
    tokens[tokens.length - 1] = op; // replace the operator
  } else {
    tokens.push(Number(entry), op);
    entry = '';
  }

  updateScreen();
}

function deleteLast() {
  if (justEvaluated) {
    clearAll();
    return;
  }

  if (entry === '') {
    tokens.pop();                // remove the operator
    entry = String(tokens.pop()); // bring the number back for editing
  } else {
    entry = entry.length > 1 ? entry.slice(0, -1) : '0';
  }

  updateScreen();
}

function clearAll() {
  tokens = [];
  entry = '0';
  justEvaluated = false;
  lastExpression = '';
  updateScreen();
}

function equals() {
  if (entry === '') {
    setMessage(messageEl, 'Type a number after the operator first.', 'bad');
    return;
  }

  if (tokens.length === 0) {
    setMessage(messageEl, 'Use at least one operation (+ − × ÷) to cast the spell.', 'bad');
    return;
  }

  const full = [...tokens, Number(entry)];
  const expressionText = full.join(' ');
  const usedOps = new Set(full.filter((_, i) => i % 2 === 1));
  const total = evaluate(full);

  if (total === null) {
    tokens = [];
    entry = '0';
    justEvaluated = false;
    lastExpression = '';
    expressionEl.textContent = expressionText;
    resultEl.textContent = '0';
    setMessage(messageEl, "You can't divide by zero, not even with a wand.", 'bad');
    return;
  }

  const result = cleanNumber(total);

  tokens = [];
  entry = formatNumber(result);
  justEvaluated = true;
  lastExpression = expressionText + ' =';
  updateScreen();

  checkTarget(result, usedOps, expressionText);
}

// ==========================================================
// Check the answer against the 8 numbers
// ==========================================================

function checkTarget(result, usedOps, expressionText) {
  const target = TARGETS.find(t => t.value === result);

  if (!target) {
    setMessage(messageEl, `${result} is not in the reminder. Check the list above and try again.`, 'bad');
    return;
  }

  if (target.done) {
    setMessage(messageEl, `${result} already has a check. Try one of the other numbers.`, 'bad');
    return;
  }

  // the number must be made with its own operation only
  if (usedOps.size !== 1 || !usedOps.has(target.op)) {
    setMessage(
      messageEl,
      `${result} must be made using ${opName(target.op)} only. Try again.`,
      'bad'
    );
    return;
  }

  target.done = true;
  renderTargets();
  burst(targetsEl.querySelector(`.target[data-index="${TARGETS.indexOf(target)}"]`));

  const left = TARGETS.filter(t => !t.done).length;

  if (left > 0) {
    setMessage(messageEl, `Checked! ${expressionText} = ${result}. ${left} to go.`, 'good');
    return;
  }

  // all 8 computed: the 8 numbers fly to the center, flip, and ask for the word
  setMessage(messageEl, 'All 8 numbers computed! Look at them...', 'good');
  clearTimeout(spellTimer);
  spellTimer = setTimeout(() => {
    if (!document.getElementById('slide-calc').hidden) startCalendarGuess();
  }, 1200);
}

// ==========================================================
// The CALENDAR guess game
// Behind each of the 8 given numbers hides one letter.
// She types the word. Wrong = the letters shake. Shuffle = a hint, as many times as she wants.
// ==========================================================
function startCalendarGuess() {
  // where each of the 8 given numbers sits right now (they fly from there to the center)
  const from = TARGETS.map((_, i) =>
    targetsEl.querySelector(`.target[data-index="${i}"]`).getBoundingClientRect());

  window.guessGame({
    word: WORD,                                                  // CALENDAR
    title: 'GUESS THE WORD',
    msg: 'Behind each number hides a letter. Type the 8-letter word they make. Stuck? Tap Shuffle for a hint (as many times as you like).',
    fronts: TARGETS.map((t) => String(t.value)),                 // the 8 given numbers
    from,                                                        // they start where the given numbers are
    hints: [
      'It has 8 letters.',
      'It starts with C and ends with R.',
      'It helps you keep track of the days.',
      'It has months, weeks and dates.',
      'Our whole story is inside it. Look at the title of the next page.',
    ],
    onDone: () => startOwl('memories'),                          // the owl brings the calendar
  });
}

// ==========================================================
// Reset everything
// ==========================================================

function resetSpell() {
  clearTimeout(spellTimer);
  randomizeTargets();
  buildTargets();
  clearAll();
  renderTargets();
  setMessage(messageEl, 'The spell is reset. Pick a number from the reminder and start again.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================================
// Events
// ==========================================================

keysEl.addEventListener('click', (event) => {
  const btn = event.target.closest('button');
  if (!btn) return;

  const { action, value } = btn.dataset;

  if (action === 'digit')         inputDigit(value);
  else if (action === 'dot')      inputDot();
  else if (action === 'operator') inputOperator(value);
  else if (action === 'equals')   equals();
  else if (action === 'delete')   deleteLast();
  else if (action === 'clear')    clearAll();
});

resetBtn.addEventListener('click', resetSpell);

// ==========================================================
// Slides
// ==========================================================
// Calendar song: plays (looping) as soon as the calendar opens and stops when the calendar ends.
// File: picture/calendarsong.m4a
const calMusic = new Audio('picture/calendarsong.m4a');
calMusic.loop = true;
calMusic.volume = 0.5;

// Sleepcall song: plays during the sleepcall pictures, stops when the owl appears.
// File: picture/sleepcallsong.mp4
const sleepMusic = new Audio('picture/sleepcallsong.mp4');
sleepMusic.loop = true;
sleepMusic.volume = 0.6;

function showSlide(id) {
  ['slide-lock', 'slide-load', 'slide-calc', 'slide-bird', 'slide-memories', 'slide-sleep'].forEach((s) => {
    document.getElementById(s).hidden = s !== id;
  });
  window.scrollTo({ top: 0 });

  // the calendar uses the whole screen
  caseEl.classList.toggle('full', id === 'slide-memories');

  // music: on while the calendar is open, off on every other slide
  if (id === 'slide-memories') {
    calMusic.play().catch(() => {});
  } else {
    calMusic.pause();
    calMusic.currentTime = 0;
  }

  // sleepcall song: plays with the sleepcall pictures, stops as soon as the owl appears
  if (id !== 'slide-sleep') {
    sleepMusic.pause();
    sleepMusic.currentTime = 0;
  }
}

// Keyboard support (handy when testing on a computer)
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (document.getElementById('slide-calc').hidden) return;
  if (event.target && /^(INPUT|TEXTAREA)$/.test(event.target.tagName)) return;

  const k = event.key;

  if (k >= '0' && k <= '9')        inputDigit(k);
  else if (k === '.')              inputDot();
  else if (k === '+')              inputOperator('+');
  else if (k === '-')              inputOperator('−');
  else if (k === '*' || k === 'x') inputOperator('×');
  else if (k === '/')              inputOperator('÷');
  else if (k === 'Enter' || k === '=') equals();
  else if (k === 'Backspace')      deleteLast();
  else if (k === 'Escape')         clearAll();
  else return;

  event.preventDefault();
});

// (the owl, the arrow and the envelope are in the "extras" block at the very bottom of this file)

// ==========================================================
// Sleepcall photos (in the "picture" folder)
// ==========================================================
const SLEEPCALL = [
  'picture/sleep1.jpg', 'picture/sleep2.jpg', 'picture/sleep3.jpg',
  'picture/sleepcall4.jpg', 'picture/sleepcall5.jpg', 'picture/sleepcall6.jpg', 'picture/sleepcall7.jpg',
  'picture/sleepcall8.jpg', 'picture/sleepcall9.jpg', 'picture/sleepcall10.jpg',
  'picture/sleepcalll11.jpg',                 // this file name has three L's
];
let scIndex = 0;
const scSeen = new Set();                     // which pictures were already shown

function renderSleepcall() {
  const src = SLEEPCALL[scIndex];
  const img = new Image();
  img.alt = `Sleepcall photo ${scIndex + 1}`;
  img.onerror = () => {
    // a file with three L's may have been renamed to the usual spelling: try that one
    if (!img.dataset.retry && src.includes('sleepcalll')) {
      img.dataset.retry = '1';
      img.src = src.replace('sleepcalll', 'sleepcall');
      return;
    }
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = `Add photo: ${src}`;
    img.replaceWith(empty);
  };
  img.src = src;
  document.getElementById('sc-photo').replaceChildren(img);
  document.getElementById('sc-count').textContent = `Photo ${scIndex + 1} of ${SLEEPCALL.length}`;

  scSeen.add(scIndex);

  const pol = document.getElementById('sc-polaroid');
  pol.classList.remove('swap');
  void pol.offsetWidth;
  pol.classList.add('swap');
}

function stepSleepcall(step) {
  scIndex = (scIndex + step + SLEEPCALL.length) % SLEEPCALL.length;
  renderSleepcall();
}

function showSleepcall() {
  scIndex = 0;
  scSeen.clear();
  showSlide('slide-sleep');
  sleepMusic.currentTime = 0;
  sleepMusic.play().catch(() => {});      // starts with the pictures
  renderSleepcall();
}

document.getElementById('sc-prev').addEventListener('click', () => stepSleepcall(-1));
document.getElementById('sc-next').addEventListener('click', () => stepSleepcall(1));

// ==========================================================
// Passcode: "Our first meet up" = Jan 25, 2026 -> 012526
// After the right code: the Slendrea house (full screen), the owl with a
// blank envelope, the typing game (CALCULATOR), then 3D loading and the calculator
// ==========================================================
const PASSCODE = '012526';
const dotsEl   = document.getElementById('pass-dots');
const passMsg  = document.getElementById('pass-msg');
const lockEl   = document.getElementById('slide-lock');
let entered  = '';
let passBusy = false;
let loadRun  = false;   // false = the loading animation is stopped

for (let i = 0; i < PASSCODE.length; i++) dotsEl.appendChild(document.createElement('i'));

function renderDots() {
  [...dotsEl.children].forEach((d, i) => d.classList.toggle('on', i < entered.length));
}

function passDigit(d) {
  if (passBusy || entered.length >= PASSCODE.length) return;
  entered += d;
  renderDots();
  if (entered.length === PASSCODE.length) checkPass();
}

function passDelete() {
  if (passBusy) return;
  entered = entered.slice(0, -1);
  renderDots();
}

function checkPass() {
  passBusy = true;

  if (entered === PASSCODE) {
    setMessage(passMsg, 'The door opens…', 'good');
    burst(dotsEl);
    // this runs right after her tap, so the browser allows full screen now (the house game is full screen)
    if (window.horrorFullscreen) window.horrorFullscreen();
    setTimeout(() => {
      if (lockEl.hidden) return;   // already skipped with the temp button
      showSlide('slide-load');
      startLoading();
    }, 700);
    return;
  }

  setMessage(passMsg, 'That is not the date. Try again.', 'bad');
  dotsEl.classList.add('wrong');
  setTimeout(() => {
    entered = '';
    renderDots();
    dotsEl.classList.remove('wrong');
    passBusy = false;
  }, 600);
}

document.getElementById('pad').addEventListener('click', (event) => {
  const btn = event.target.closest('button');
  if (!btn) return;
  const k = btn.dataset.k;

  if (k === 'del') passDelete();
  else if (k === 'ok') {
    if (entered.length < PASSCODE.length) setMessage(passMsg, 'Enter all 6 numbers (MMDDYY).', 'bad');
  } else passDigit(k);
});

// keyboard (handy on a computer)
document.addEventListener('keydown', (event) => {
  if (lockEl.hidden || event.ctrlKey || event.metaKey || event.altKey) return;
  if (/^\d$/.test(event.key)) passDigit(event.key);
  else if (event.key === 'Backspace') passDelete();
  else return;
  event.preventDefault();
});

// 3D loading animation: counts 1% to 100%
function startLoading() {
  const pctEl  = document.getElementById('load-pct');
  const fillEl = document.getElementById('load-fill');
  const textEl = document.getElementById('load-text');
  const DURATION = 5000; // total loading time in milliseconds
  const t0 = performance.now();
  loadRun = true;

  function step(now) {
    if (!loadRun) return;           // stopped (temp button)

    const p = Math.min(1, (now - t0) / DURATION);
    const n = Math.max(1, Math.round(p * 100));

    pctEl.textContent = n + '%';
    fillEl.style.width = n + '%';
    textEl.textContent =
      n < 35  ? 'Opening the door…' :
      n < 70  ? 'Gathering our memories…' :
      n < 100 ? 'Almost there…' : 'Unlocked!';

    if (p < 1) { requestAnimationFrame(step); return; }

    burst(pctEl);
    setTimeout(() => {
      if (!loadRun) return;
      loadRun = false;
      showSlide('slide-calc');
    }, 900);
  }
  requestAnimationFrame(step);
}

// ---- Start ----
randomizeTargets();
buildTargets();
updateScreen();


/* ==========================================================
   SLIDE 2
   ========================================================== */
(function () {
/* ==========================================================
   Our Calendar 2026
   - The dates open ONE BY ONE, in order. Only the next date
     glows. Opened dates get a check and can be read again.
   - Each date opens an envelope: a note on one side, a
     polaroid picture on the other.
   - Feb 14 leads to a sign-labeling task (Label Studio style)
     and the dates after it stay locked until it is done.
   ========================================================== */

// ---- 1. DATES: p = number of photos. Photos are loaded from picture/<name><n>.jpg
// Files are in the "picture" folder, named like jan25pic1.jpg (month + day + pic + number). Missing photos show a placeholder.
// Optional: title = heading of the note, caps = caption under each photo,
// video = a video that plays BEFORE the note and photos,
// pics = file name start of the photos (only if it is not the automatic one, e.g. 'march28pic' -> march28pic1.jpg).
// files = an exact list of photo file names (use it when a file name does not follow the pattern).
// p: 0 = video-only date (no photos: the note uses the full width).
const EVENTS = {
  '2026-01-25': { p: 2, title: 'Our first meet up' },
  '2026-01-29': { p: 4, title: 'MAO NI NGA TIME NAG START NA IMONG INTEREST NKO :>', game: true, video: 'picture/jan29vid1.mp4' },    // quick game + video first, then the letter and 4 photos
  '2026-02-14': { p: 2, title: 'Happy Valentines Day', label: true, video: 'picture/feb14vid.mp4' },   // after this one: the traffic sign task
  '2026-02-22': { p: 2, title: 'FIRST SALA NMO KAY HUBOG MN KA', caps: ['Church date', 'Movie date'] },
  '2026-03-28': { p: 1, title: 'IMBES PA CIT NAABUT NUON KAS CTU HAHAHAHAHA', pics: 'march28pic' },
  '2026-04-27': { p: 1, title: 'Burial ni mama', pics: 'april27pic' },                           // picture/april27pic1.jpg
  '2026-05-05': { p: 2, title: 'NAG FLEX KOS AKONG PROJECT NMO', pics: 'may5pic' },                              // picture/may5pic1.jpg, picture/may5pic2.jpg
  '2026-05-16': { p: 1, title: 'JOLLIBEE MANDAUE', pics: 'may16pic' },                             // picture/may16pic1.jpg
  '2026-05-21': { p: 2, title: "YOUR SOON TO BE BABY'S BIRTHDAY", video: 'picture/may21vid.mp4', pics: 'may21pic' }, // picture/may21pic1.jpg, picture/may21pic2.jpg
  '2026-06-28': { p: 2, title: 'NAG MIC CHECK KA PARA MAG SELPON RA' },
  '2026-07-21': { p: 2, title: 'CLINGY VERSION NMO SA PUBLIC' },
  '2026-08-06': { p: 1, title: 'FROM CAPITOL TO LAPULAPU' },                                         // august6pic1.jpg
  '2026-08-21': { p: 0, title: 'ULTERIOR MOTIVE ni ANDENG', video: 'picture/august21vid.mp4',      // 1st video, then the letter
    reminder: 'SHHH AYG ANGAL NAA KOY PROOF', videoAfter: 'picture/august21video.mp4' },   // then the reminder and the 2nd video
  '2026-09-06': { p: 3, title: 'BEST MEMORIES JD NI' },                                         // september6pic1-3.jpg
  '2026-09-09': { p: 2, title: 'FROM BUDLAAN TO SM CITY' },                                         // september9pic1-2.jpg
  '2026-09-13': { p: 0, title: 'BBQ FOR MY BABY', video: 'picture/september13pic1.mp4' },   // video only
  '2026-10-16': { p: 2, title: 'INTERN CHANNY', pics: 'oct16pic' },                       // oct16pic1-2.jpg
  '2026-10-17': { p: 3, title: 'FLOWERS FOR U CHANNY', pics: 'oct17pic' },                       // oct17pic1-3.jpg
  '2026-10-18': { p: 6, title: 'SPONTY SIMALA', files: [                                  // october 18 (photo 4 is spelled "poic4" in the folder)
    'october18pic1.jpg', 'october18pic2.jpg', 'october18pic3.jpg',
    'october18poic4.jpg', 'october18pic5.jpg', 'october18pic6.jpg',
  ] },
};

// ---- 2. NOTES: write your own note for any date here (placeholder used if missing)
// A note can be ONE text (shown for every photo of that date) or a LIST of texts:
// then the 1st photo shows the 1st letter, the 2nd photo the 2nd letter, and so on.
const LETTERS = {
  '2026-01-25': [
    `Hi deng, kani nga time kay you're kind of tipsy na HAHAAHAHAHAHA miss anna told me nga to check and bantayan ka kay murag wala naka namao, and since mabait mn ako so giampingan tka "eyy" i cant forget this line "Miss, permission to hold your hand po" then u answered it "okay" HAHAHAHAHAHA`,
    `SWERTIHA AHH GIPASAKAY MN SA MAXIM AND GIMAKESURE NGA SAFE JD NGA NAULI HAHAHAAHHAHAHA`,
  ],

  '2026-01-29':
    `Mag flex rmn takos "greenflag nga word oy" nainterested mn kag kalit nko HAHAHAAHAAHAHHA pero happy rasad ko <3 SALA NA NMO KAY GREENFLAG KAYKA HAHAHAHAA PLASTIC KAAYUG REACTIONS OY HAHAAHAHAHAHA`,

  '2026-02-14':
    `(naninda mn ko ani nga time) self love sa daw si channy pero basin next year nana koy kadate hoping nga free time ka HAAHAHAHHAA\n\nSa kani nga time kay mag patabang ta ko nmo ani sa among thesis HAHAHAAHA ikaw ang tig label pero wala na dayunn kay busy sad ka`,

  '2026-02-22': [
    `SO FAR MAO NI IMONG FIRST SALA NKO HAHAHA MAGKITA UNTA TA ANI OR MOAPAS KO IF ASA KA NAG TAGAY HAHHAAHAHA PERO NAHUBOG MN KA, DRUNKCHAT RABA KA NKO AHAHAHAHAHAHAHAHAHAHA SO MAO TO U WANT TO BAWI MN DAW KAY NAKASALA KA SO U SET A PLAN NGA MAG CHURCH AND CINEMA DATE TA HAHHAHAHAHA`,
    `EYY NAG COUPLE COLOR SHIRT TA ANI HAAHHA`,
  ],

  '2026-03-28':
    `MAO NI NGA TIME NGA NICHAT KA NKO IN THE MORNING HAHAHAHAHAHA IMBIS PA CIT NIADTO KAG CTU HAHAHAHAHAHAHAHAHA TAKA2 MN KAG BOOK`,

  '2026-04-27':
    `THIS TIME MAO NI KATONG NIDAKO AKONG VOICE NMO SA 7/11 NOT KNOWING NGA NA HURT DY KA ATO MAONG DIAYNG HILOM KAYKA KAY NASUKO NA DIAY PERO ATLEAST GIHATUD GIHAPON TIKA "EYYY" PERO IM SORRY POOOOOOOOOO`,

  '2026-05-05': [
    `THIS NAG FLEX KO SA FLOWERSHOP APP NKO HAHAHAHAHA NGA GI 1DAY RAG BUHAT HAAHAHAHAHAHAHHAA EYYY NALATE OG MAKE KAY NABUSY SA THESIS (ULTERIOR MOTIVE) PARA MA INLOVE KAG SAMOT NKO HAHAHAH JOKEEEE PERO SO FAR SINGKO (1sainyu) AKONG GRADO ANII`,
    `MAG FLEX RMN TAKO NA INLOVE NA NUON KAG SAMOT HAHHAHAHAHAH JOKE`,
  ],

  '2026-05-16':
    `THIS TIME NAKIGDINNER OUT KO NMO ANI SWERTIHA AHH GI BIYAHE MN NKO FROM CIT TO MANDAUE HAHAHAHAHAHAH NYA NAKULBAAN KO ANI NGA TIME KAY WAMAY ANDREA NGA NAGPAKITA HAHAHAHA PERO NALATE RA DIAYG ABUT. AND MAO SAD NI NGA TIME NAGKITA TA BEFORE MI MAG FINAL DEFENSE`,

  '2026-05-21': [
    `BEST BIRTHDAY EVER JD, THANKYOU SO MUCH SA GIFT AND ALSO SA IMO PRESENCE <3 AND YOU KNOW ALREADY THANKFUL KAYKO NMO ANI NGA TIME KAY LAMI KAY AKONG TULOG ANI HAHAHAHAHAHHA ANG NAG REMIND NGA DI MAG PALABI OG TAGAY KAY MAHUBOG MAO MN NUOY NAHUBOG HAHHAHAHAHA`,
    `MAO NANI NGA TIME NGA GA SIGE NAKOG HUG NMO HAHAHAHAHA YOUR SCENT MN GD IS VERY HUMOT JD COMFY KAAYU AKONG TUG ANA HAHAHAHAHA WANKO KABAW NGANU NAKATUG KO *CRY EMOJI*`,
  ],

  '2026-06-28': [
    `OJT DAYS NI NKO HAHAHAHAH NAG AYA SILA MIGUE OG KTV SO MAO TO GIDAMAY TIKAAA PERO NAG SELPON RA`,
    `SHY TYPE MANI NGA VERSION NI ANDENG OY HAHAHAA MURA RAG NAPUGOS OG KUYOG SA MIC CHECK`,
  ],

  '2026-07-21': [
    `MAO NI NGA TIME NGA CLINGY VERSION NMO SA PUBLIC (kay tipsy mn sya or hubog) naabut sa nivel nga hubog natumba raba kas bangko kita si daffy ato HAHAHAAHAAHAHAAH clingy kayka ani nga time nahan ka motapad ko nmo "NGEEEEEEEE" nashock rasad kos imong clingy version sa public" pinaana pa sya "DILI LAGI NA SYA MANAGAD NKO, DI LAGI NA MOTAPAD NKO" HAHAHAHHA PERO PESKOT JD SI KIM NAGMAOY PERO NAGPAKUHA SA EX`,
    `SAFE RA NIULI ANG HUBOG NGA VERSION NI ANDENG HHAHAAHAHHA`,
  ],

  '2026-08-06':
    `HAHAAHAHAHA funny sad ni ayy "hubog bako or di, di lagi maabli ang portahan" HAHAHAAAHHAHAA MAO SAD NI NGA TIME GIPAILA2 TIKAS AMONG PINAKA ELDEST NGA IGAGAW "EYYY" SO FAR LAMI ANG TAGAY ANI AYY HAHAHAHHA U KNOW WHAT HAPPY KO NGA BROWNOUT SA INYU ATO HAHAAHAAHAHAHAHA FROM CAPITOL -> LAPULAPU -> MANDUAE -> NIVEL (eyy sleep together yarn?) kita ra duha nag wash up after tagay`,

  '2026-08-21':
    `HAHAAHAHAHAHAHA PASUMANGIL NGA NALOCKON DAW HAHAAHA SO MAO TO NAABUT KAS AKONG ROOM :p :p :p ngeeeeeeeeeee char pero happy rmn ko ato murag mao ni nga time nag MATH ACTIVITY TAS ROOM NKO`,

  '2026-09-06': [
    `SO FAR MAO NI AKO PINAKA GANAHAN JD, HAPPY KAYKO ANI KAY SUCCESSFUL TANAN2 GIPANGUSGAN JD RABA KO NI NGA MADAYUN LNG NGA HAPPY ANG TANAN SO MAO TO WORTH IT TANAN2 +IMONG PRESENCE PAJUD "EYYYY" SA KANI NGA TIME MURA TAG UYAB JD ANI HAHAAHHA NAKUYAWAN LNG KAS PAG SHOWER NATO HAHAHAHA ABI NMOG KISSAN TIKA HAHHAHAHAHAHAHAHAHAHAHAHA`,
    `EYY MY BABY RIGHT THERE NICE OUTFIT MANA ANG BABY OYYYYY`,
    `EYY ANG NAPUGOS SA PICTURE`,
  ],

  '2026-09-09': [
    `NAABUT TAG SM ANI NGA TIME KAY NIPALIT KAG BOOKS SA NBS HAHAHHAHHA NYA KITA DUHA WLA KATUOD ASA DAPIT SA SM HAHAAHAHA MAKALIMOT MN KAS IMONG KUYOG BASTA MAKAKITA KAG BOOKS OY KANYA2 MN HAHHAHAHAHA`,
    `EYYY ICE CREAM TOGETHER+SOUNDTRIP`,
  ],

  '2026-09-13':
    `mao ni ang time nga nagkadlawn tas school ninyu, grabi jd nmo ka hardworking sobra kas trabaho pero kuwang kas tulog :<< HHAHAAHHAA mao sad ni nga nihigda nakas nko katong naa tas gsm pdung uli`,

  '2026-10-16': [
    `HHAHAHAHA PRESSURED KO ANI NGA TIME KAY FIRST TIME NKO MAG KURI2 SA LIBRARY WORKS HAHAAHHHA WAKOY ALAMAG :<< GRABI JD KA HARDWORKING NMO DRI AYYY IKAW RA ISA ANI NGA TIME RABA NAGSAMOK2 RKO HAHAHAHAH`,
    `EYYY CLINGY YARN, BISAG NAA TAS GSM NGA TAXI HAHAHAHAHAHAA`,
  ],

  '2026-10-17': [
    `EYY HAHAHAAHAH IKAW RAJUY NAKAPALAAG NKOG COLON NGA NAG PAMBALAY RA HAHAHAHAHAHAHA PERO ALL GOODS RMN KAY IKAW MN AKONG KUYOG EYYY FROM BUDLAAN TO COLON MAN REALQUICK HAHAHHA NIAPAS TANG NIKKI ANI SA STO NINO THEN NANGAON TAS NIGHT MARKET ANI HAAHAHHAA NAA PA RABA TAY UTANG ADTOOOOOO, THEN NA OPEN UP NKO ANG SPONTY SIMALA HAHAHHAA`,
    `EYYY LATEWALKS WITH U YARN? ON THE WAY TAS BALAY NINYU ANI KAY MAG PREP KAS IMONG CLOTHES FOR SIMALA`,
    `CLINGY KAYKO ANI NGA TIME ILA NIKKI PERO IMO MAN KONG GIBADLONG HHAAHAHAHAHAHAHAAHHAHAHAA SORRY POOOOOO`,
  ],

  '2026-10-18': [
    `SPONTY LAAG WITH MISS NIKKI HAHAHAHAHA BUDLAAN -> COLON -> SIMALA MN OY HAHAHHAAHA CUTIE KAYKA ANI NGA TIME NAG EXPLORE2 PAJUD KAS SULOD SA SIMALA AND HAPPY KO ANI KAY NAAY RED CANDLE JD HAHAHAHAA SIGN NABA NI PO?`,
    `SUPER INITTTT JD AYY`,
    `HAHHAHAHHA SMILE GUYS BAHALAG INIT`,
    `EYYY GALINYA NA PADUNG SAKA`,
    `SMILE SA KAY HAPIT NATA HAHAHAHA`,
    `KA CUTIES MGA BATA OYYY`,
  ],
};

const ORDER = Object.keys(EVENTS).sort();   // the order the dates open
const LOCK_UNTIL_LABELED = true; // dates after Feb 14 stay locked until the sign task is done
const LABEL_DATE = '2026-02-14';
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const $ = (id) => document.getElementById(id);

// title screen shown first when a date opens (then the letter + picture pop out)
const memIntro = document.createElement('div');
memIntro.id = 'mem-intro';
memIntro.hidden = true;
memIntro.innerHTML = '<h2 id="mem-intro-title"></h2><button class="pill" id="mem-intro-next" type="button">Next ▶</button>';
document.querySelector('#modal .sheet').appendChild(memIntro);
let introTimer = null, popTimer = null;

let introNext = null;   // what happens when Next is tapped on a title that comes BEFORE a video

// title screen only (used before a video): Next -> runs onNext
function showIntro(k, pretty, onNext) {
  clearTimeout(introTimer); clearTimeout(popTimer);
  $('mem-intro-title').textContent = EVENTS[k].title || 'A day to remember';
  memIntro.classList.remove('out');
  memIntro.hidden = false;
  $('letter').classList.remove('show', 'pop');
  $('letter').classList.add('intro');
  introNext = onNext;
  $('modal').hidden = false;
}

function popMemory() {
  clearTimeout(introTimer);
  if (introNext) {                                    // title before a video: go on to the video
    const f = introNext; introNext = null;
    memIntro.hidden = true;
    $('modal').hidden = true;
    f();
    return;
  }
  if (memIntro.hidden || memIntro.classList.contains('out')) return;
  memIntro.classList.add('out');
  $('letter').classList.remove('intro');
  $('letter').classList.add('pop');                   // letter flies left, picture flies right
  popTimer = setTimeout(() => { memIntro.hidden = true; }, 480);
}
memIntro.addEventListener('click', popMemory);        // Next button or a tap anywhere opens the letter

let month = 0;
let labelDone = false;
const opened = new Set();   // dates that were already opened
let newlyOpened = false;    // true when the modal shows a date for the first time

// the date that is open right now (first one not opened yet)
const nextKey = () => ORDER.find((k) => !opened.has(k));

// ==========================================================
// Calendar
// ==========================================================
function key(m, d) {
  return `2026-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function hint() {
  const n = nextKey();
  $('cal-continue').hidden = !!n;   // appears once every memory is opened
  $('note').textContent =
    !n ? 'You opened every memory. I love you.' :
    (LOCK_UNTIL_LABELED && n > LABEL_DATE && !labelDone) ? 'Open Feb 14 again and finish the traffic sign task to unlock the next date.' :
    `${opened.size} of ${ORDER.length} memories opened. Tap the glowing date.`;
}

function goToNext() {
  const n = nextKey();
  if (n) month = Number(n.slice(5, 7)) - 1;
  renderCalendar();
}

function renderCalendar() {
  $('month-name').textContent = `${MONTHS[month]} 2026`;
  $('prev').disabled = month === 0;
  $('next').disabled = month === 11;

  const grid = $('grid');
  grid.innerHTML = '';

  const first = new Date(2026, month, 1).getDay();
  const days = new Date(2026, month + 1, 0).getDate();
  const upNext = nextKey();

  for (let i = 0; i < first; i++) grid.appendChild(document.createElement('span'));

  for (let d = 1; d <= days; d++) {
    const k = key(month, d);
    const ev = EVENTS[k];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'day';
    b.textContent = d;
    b.style.setProperty('--i', d);

    if (!ev) {
      b.classList.add('off');
      b.disabled = true;
    } else {
      const isDone = opened.has(k);
      const isNext = k === upNext && (!LOCK_UNTIL_LABELED || k <= LABEL_DATE || labelDone);
      const locked = !isDone && !isNext;

      b.classList.add('has');
      if (isDone) b.classList.add('done');
      if (isNext) b.classList.add('next');
      if (locked) b.classList.add('locked');

      b.setAttribute('aria-label',
        `${MONTHS[month]} ${d}${locked ? ', locked' : isDone ? ', opened' : ', open now'}`);

      b.addEventListener('click', () => {
        if (locked) {
          $('note').textContent = (k > LABEL_DATE && !labelDone && opened.has(LABEL_DATE))
            ? 'Finish the traffic sign task after Feb 14 to unlock this one.'
            : 'Open the dates in order. Find the glowing one first.';
          return;
        }
        if (memoryBusy()) return;   // a memory, video or game is already open: ignore extra taps
        const pretty = `${MONTHS[month]} ${d}, 2026`;
        if (ev.game && !isDone) startGame(k, pretty);
        else if (ev.video) showIntro(k, pretty, () => { g.titled = true; showVideo(k, pretty); });   // title, then the video, then the note + photos
        else openEnvelope(k, pretty);
      });
    }
    grid.appendChild(b);
  }

  hint();
}

$('cal-continue').onclick = () => startOwl('sleep');

$('prev').onclick = () => { month--; renderCalendar(); };
$('next').onclick = () => { month++; renderCalendar(); };

// true while the memory popup, the video popup or the game is showing
// (stops a double tap from opening the same date twice)
function memoryBusy() {
  return !$('modal').hidden || !$('video-modal').hidden || !$('game-modal').hidden || !$('remind-modal').hidden;
}

// ==========================================================
// Envelope, then the note (left) + polaroid picture (right)
// ==========================================================
let shots = [], shotIdx = 0, shotCaps = [], shotPretty = '', shotKey = '';
const FLIPS = { '2026-10-16': { 0: 'picture/octoberflippic1.jpg' } };

// the letter for a photo: a list gives one letter per photo, a single text is used for all photos
function letterFor(k, idx) {
  const L = LETTERS[k];
  const fallback = `Dear you,\n\nThis is the note for ${shotPretty}. Write your own words for this day in script.js.\n\nLove, me`;
  if (Array.isArray(L)) return L[Math.min(idx, L.length - 1)] || fallback;
  return L || fallback;
}

function showShot(animate) {
  const src = shots[shotIdx];
  const box = $('pol-photo');
  box.innerHTML = '';

  const img = new Image();
  img.alt = `Photo ${shotIdx + 1} for ${shotPretty}`;
  img.src = src;
  img.onerror = () => {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = `Add photo: ${src}`;
    img.replaceWith(empty);
  };
   const backSrc = (FLIPS[shotKey] || {})[shotIdx];
  if (backSrc) {
    const card = document.createElement('div'); card.className = 'pf';
    const inner = document.createElement('div'); inner.className = 'pf-in';
    const fr = document.createElement('div'); fr.className = 'pf-front';
    const bk = document.createElement('div'); bk.className = 'pf-back';
    const bimg = new Image(); bimg.alt = 'Back of the photo'; bimg.src = backSrc;
    fr.appendChild(img); bk.appendChild(bimg);
    inner.append(fr, bk); card.appendChild(inner);
    card.onclick = () => card.classList.toggle('flipped');
    box.appendChild(card);
  } else {
    box.appendChild(img);
  }

  $('pol-cap').textContent = shotCaps[shotIdx] || shotPretty;
  $('pol-cap').textContent = ((FLIPS[shotKey] || {})[shotIdx] ? 'Tap the picture to flip it · ' : '') + (shotCaps[shotIdx] || shotPretty);
  $('pol-dots').innerHTML = shots.map((_, i) => `<i class="${i === shotIdx ? 'on' : ''}"></i>`).join('');
  $('pol-nav').hidden = shots.length < 2;

  // the letter changes together with the photo
  $('l-text').textContent = letterFor(shotKey, shotIdx);

  if (animate) {
    const pol = $('polaroid');
    pol.classList.remove('swap');
    void pol.offsetWidth;
    pol.classList.add('swap');

    const note = document.querySelector('#modal .note-card');
    note.classList.remove('swap');
    void note.offsetWidth;
    note.classList.add('swap');
  }
}

$('pol-prev').onclick = () => { shotIdx = (shotIdx - 1 + shots.length) % shots.length; showShot(true); };
$('pol-next').onclick = () => { shotIdx = (shotIdx + 1) % shots.length; showShot(true); };

function openEnvelope(k, pretty, skipIntro) {
  const ev = EVENTS[k];
  const env = $('env'), letter = $('letter');

  newlyOpened = !opened.has(k);
  opened.add(k);

  shotKey = k;
  shotPretty = pretty;

  // note (left side)
  $('l-title').textContent = ev.title || 'A day to remember';
  $('l-date').textContent = pretty;
  $('l-text').textContent = letterFor(k, 0);

  // picture (right side)
  // photos live in the "picture" folder: jan25pic1.jpg, jan25pic2.jpg, jan29pic1.jpg ...
  // automatic names: jan25pic1.jpg, feb14pic1.jpg, may5pic1.jpg, may21pic1.jpg (no zero before the day)
  const mi = Number(k.slice(5, 7)) - 1;
  const monthName = MONTHS[mi].toLowerCase();
  const auto = (mi < 2 ? monthName.slice(0, 3) : monthName) + Number(k.slice(8, 10)) + 'pic';
  const prefix = ev.pics || auto;
  shots = ev.files
    ? ev.files.map((f) => `picture/${f}`)
    : Array.from({ length: ev.p }, (_, i) => `picture/${prefix}${i + 1}.jpg`);
  shotCaps = ev.caps || [];
  shotIdx = 0;

  // video-only dates: hide the polaroid and let the note use the full width
  // (use the ones INSIDE the memory popup, not the ones on the sleepcall slide)
  document.querySelector('#modal .pol-wrap').hidden = shots.length === 0;
  document.querySelector('#modal .mem-grid').style.gridTemplateColumns = shots.length ? '' : '1fr';
  if (shots.length) showShot(false);
  letter.classList.toggle('nophoto', shots.length === 0);

  // Feb 14 continues to the labeling task (first time only)
  const btn = $('l-btn');
  const goLabel = ev.label && !labelDone;
  btn.textContent = goLabel || ev.videoAfter ? 'Continue' : 'Close';
  btn.onclick = () => {
    closeModal();
    if (goLabel) showReminder();
    else if (ev.videoAfter) showReminder(ev.reminder, 'Watch the proof', () => showVideo(k, pretty, ev.videoAfter));
  };

  clearTimeout(introTimer); clearTimeout(popTimer);
  introNext = null;
  env.classList.remove('open');
  letter.classList.remove('pop');
  if (skipIntro) {
    // the title was already shown before the video: pop the letter + picture right away
    memIntro.hidden = true;
    letter.classList.remove('intro');
    letter.classList.add('show');
    $('modal').hidden = false;
    void letter.offsetWidth;
    letter.classList.add('pop');
    return;
  }
  // 1) the title appears first (e.g. OUR FIRST MEET UP)
  $('mem-intro-title').textContent = ev.title || 'A day to remember';
  memIntro.classList.remove('out');
  memIntro.hidden = false;
  letter.classList.add('intro', 'show');
  $('modal').hidden = false;

  // 2) then the letter + picture pop out from the center
  // it waits here until you tap Next (or tap the screen)
}

function closeModal() {
  if ($('modal').hidden) return;   // already closed: never run twice
  clearTimeout(introTimer); clearTimeout(popTimer);
  introNext = null;
  memIntro.hidden = true;
  $('modal').hidden = true;
  if (newlyOpened) {          // a new date was just opened: move on to the next one
    newlyOpened = false;
    goToNext();
  } else {
    renderCalendar();         // an old date was read again: the calendar stays where it is
  }
}
$('close').onclick = closeModal;
$('modal').addEventListener('click', (e) => { if (e.target === $('modal')) closeModal(); });

// ==========================================================
// Mini game (Jan 29): Green Light, Red Light, then a video
// ==========================================================
const g = { titled: false, k: '', pretty: '', pos: 0, green: true, holding: false, blocked: false, run: false, last: 0, switchAt: 0, grace: 0 };
// Background music for the game (put the file in the "picture" folder next to index.html)
const GAME_MUSIC = 'picture/trafficlight.mp4';
const music = new Audio(GAME_MUSIC);
music.loop = true;
music.volume = 0.6;
const roadEl = document.querySelector('#game-modal .road');
const HINT = 'Hold the GO pedal when the light is green. Let go when it turns red!';

function setLight(t, green) {
  g.green = green;
  $('light').className = 'light ' + (green ? 'green' : 'red');
  $('game-modal').dataset.light = green ? 'green' : 'red'; // tints the whole light band
  if (!green) g.grace = t + 300; // short grace time to let go
  g.switchAt = t + (green ? 3500 + Math.random() * 2000 : 2500 + Math.random() * 1500);
}

function startGame(k, pretty) {
  Object.assign(g, { titled: false, k, pretty, pos: 0, holding: false, blocked: false, run: true, last: performance.now() });
  setLight(g.last, true);
  $('car').style.left = '0px';
  $('g-msg').textContent = HINT;
  $('game-modal').hidden = false;
  document.body.style.overflow = 'hidden'; // keep the screen fixed while playing
  music.currentTime = 0;
  calMusic.pause();                        // the calendar song waits during the game
  music.play().catch(() => {});            // starts right after the tap on the date
  requestAnimationFrame(tick);
}

function tick(t) {
  if (!g.run) return;
  const dt = (t - g.last) / 1000;
  g.last = t;
  if (t >= g.switchAt) setLight(t, !g.green);

  if (g.holding && !g.blocked) {
    if (g.green) {
      g.pos += dt * 5; // very slow: about 20 seconds of green to reach the finish
    } else if (t > g.grace) {
      g.pos = 0;
      g.holding = false; // the car stops
      $('g-msg').textContent = 'You moved on red! Back to the start. Press the pedal again to try again.';
    }
  }

  $('car').classList.toggle('driving', g.holding);
  roadEl.classList.toggle('driving', g.holding);
  $('car').style.left = `calc((100% - 1.5em) * ${Math.min(g.pos, 100) / 100})`;
  // timer: seconds left until the light changes (helps you time it)
  $('g-timer').textContent =
    `${g.green ? 'Green' : 'Red'} for ${Math.max(0, (g.switchAt - t) / 1000).toFixed(1)}s`;
  if (g.pos >= 100) { endGame(); return; }
  requestAnimationFrame(tick);
}

function endGame() {
  if (!g.run) return;
  g.run = false;
  music.pause();
  document.body.style.overflow = '';
  $('game-modal').hidden = true;
  showVideo(g.k, g.pretty);
}

// a date's video always plays BEFORE its note and photos
function showVideo(k, pretty, afterSrc) {      // afterSrc = a video that plays AFTER the letter
  g.k = k; g.pretty = pretty; g.after = !!afterSrc;
  document.querySelector('#video-modal h3').textContent = (k === '2026-08-21') ? 'HAHAHAHHAA NGEEE' : 'A little video for you';
  calMusic.pause();                        // the calendar song waits during the video
  const VIDEO_SRC = afterSrc || EVENTS[k].video || '';
  const box = $('video-box');
  box.innerHTML = '';
  const placeholder = () => { box.innerHTML = ''; box.textContent = '▶ Video not found. Put it at ' + VIDEO_SRC; };
  if (VIDEO_SRC) {
    const v = document.createElement('video');
    v.src = VIDEO_SRC; v.controls = true; v.playsInline = true; v.autoplay = true;
    v.onerror = placeholder;
    box.appendChild(v);
    v.play().catch(() => {});
  } else {
    box.textContent = '▶ Video template (replace it with your own video)';
  }
  $('video-modal').hidden = false;
}

$('v-btn').onclick = () => {
  if ($('video-modal').hidden) return;     // already continued: never run twice
  $('video-box').innerHTML = '';
  $('video-modal').hidden = true;
  calMusic.play().catch(() => {});         // the calendar song continues
  if (g.after) return;                     // the letter was already read: back to the calendar
  if (EVENTS[g.k].p === 0 && !LETTERS[g.k]) { // video-only date with no note: back to the calendar
    const first = !opened.has(g.k);
    opened.add(g.k);
    if (first) goToNext(); else renderCalendar();
    return;
  }
  openEnvelope(g.k, g.pretty, g.titled); // then the note + photos (no second title if it was shown before the video)
};


// GO pedal (like Hill Climb Racing): hold it to drive, let go to stop
function setMoving(on) {
  if (!g.run) return;
  g.holding = on;
  $('pedal').classList.toggle('down', on);
  $('g-msg').textContent = HINT;
}
const pedal = $('pedal');
pedal.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (pedal.setPointerCapture) pedal.setPointerCapture(e.pointerId);
  setMoving(true);
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => pedal.addEventListener(n, () => setMoving(false)));

// keyboard: hold Space or the Up / Right arrow
const isGas = (e) => e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'ArrowRight';
document.addEventListener('keydown', (e) => { if (g.run && isGas(e)) { e.preventDefault(); if (!e.repeat) setMoving(true); } });
document.addEventListener('keyup',   (e) => { if (g.run && isGas(e)) setMoving(false); });

// ==========================================================
// Label tool (Label Studio style): No Left / No Right / No U-Turn
// ==========================================================
const LABELS = [
  { name: 'No Left Turn',  color: '#e67e22', key: '1' },
  { name: 'No Right Turn', color: '#2980b9', key: '2' },
  { name: 'No U-Turn',     color: '#8e44ad', key: '3' },
];

// 3 sets (3 pictures). Each sign is [centerX, centerY, type] and type 0 = No Left, 1 = No Right, 2 = No U-Turn
const SCENES = [
  { sky: '#cfe8ff', grass: '#86c16b', road: '#4b5563', signs: [[180, 170, 0], [400, 170, 1], [620, 170, 2]] },
  { sky: '#ffe3c2', grass: '#a3c76a', road: '#5a4b4b', signs: [[150, 200, 2], [380, 150, 0], [640, 190, 1]] },
  { sky: '#d9d4f5', grass: '#7fb98a', road: '#3f4756', signs: [[220, 140, 1], [440, 210, 2], [650, 150, 0]] },
];
let setIdx = 0;
// the answer key of the current set
const truthOf = (sc) => sc.signs.map(([cx, cy, t]) => ({ label: t, x: cx - 50, y: cy - 50, w: 100, h: 100 }));

const cv = $('cv');
let active = 0, boxes = [], draft = null;

function signArt(cx, cy, type) {
  const arrow = [
    'M12 28V-6H-16M-6 -16L-18 -6L-6 4',          // turn left
    'M-12 28V-6H16M6 -16L18 -6L6 4',             // turn right
    'M-14 28V-8A14 14 0 0 1 14 -8V6M6 -2L14 8L22 -2' // U-turn
  ][type];
  return `
    <rect x="${cx - 4}" y="${cy + 45}" width="8" height="${415 - (cy + 45)}" fill="#6b7280"/>
    <g transform="translate(${cx} ${cy})">
      <circle r="50" fill="#fff" stroke="#d62828" stroke-width="10"/>
      <path d="${arrow}" fill="none" stroke="#111" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="-35" y1="-35" x2="35" y2="35" stroke="#d62828" stroke-width="9"/>
    </g>`;
}

function drawScene() {
  const sc = SCENES[setIdx];
  cv.innerHTML = `
    <rect width="800" height="450" fill="${sc.sky}"/>
    <rect y="380" width="800" height="70" fill="${sc.road}"/>
    <rect y="360" width="800" height="20" fill="${sc.grass}"/>
    ${sc.signs.map(([cx, cy, t]) => signArt(cx, cy, t)).join('')}
    <g id="layer"></g>`;
  renderBoxes();
}

function renderBoxes() {
  const layer = cv.querySelector('#layer');
  if (!layer) return;
  layer.innerHTML = boxes.map((b) => {
    const L = LABELS[b.label];
    return `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${L.color}" fill-opacity=".2" stroke="${L.color}" stroke-width="3"/>
      <text x="${b.x + 4}" y="${b.y - 6}" font-size="15" font-family="system-ui,sans-serif" font-weight="600" fill="${L.color}">${L.name}</text>`;
  }).join('') + (draft
    ? `<rect x="${draft.x}" y="${draft.y}" width="${draft.w}" height="${draft.h}" fill="${LABELS[active].color}" fill-opacity=".15" stroke="${LABELS[active].color}" stroke-width="3" stroke-dasharray="6"/>`
    : '');

  const list = $('regions');
  list.innerHTML = '';
  boxes.forEach((b, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span><i style="background:${LABELS[b.label].color}"></i>${LABELS[b.label].name}</span>`;
    const x = document.createElement('button');
    x.textContent = '×';
    x.setAttribute('aria-label', 'Delete region');
    x.onclick = () => { boxes.splice(i, 1); renderBoxes(); };
    li.appendChild(x);
    list.appendChild(li);
  });
}

function buildChips() {
  const wrap = $('chips');
  wrap.innerHTML = '';
  LABELS.forEach((L, i) => {
    const c = document.createElement('button');
    c.type = 'button';
    c.className = 'chip' + (i === active ? ' on' : '');
    c.style.background = L.color;
    c.innerHTML = `${L.name} <small>${L.key}</small>`;
    c.onclick = () => { active = i; buildChips(); };
    wrap.appendChild(c);
  });
}

function point(e) {
  // the picture is scaled to fit the box (keeping its shape), so remove the side/top margins first
  const r = cv.getBoundingClientRect();
  const sc = Math.min(r.width / 800, r.height / 450);
  const ox = (r.width - 800 * sc) / 2, oy = (r.height - 450 * sc) / 2;
  return { x: (e.clientX - r.left - ox) / sc, y: (e.clientY - r.top - oy) / sc };
}

let start = null;
cv.addEventListener('pointerdown', (e) => {
  start = point(e);
  draft = { x: start.x, y: start.y, w: 0, h: 0 };
  cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove', (e) => {
  if (!start) return;
  const p = point(e);
  draft = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
  renderBoxes();
});
cv.addEventListener('pointerup', () => {
  if (!start) return;
  if (draft && draft.w > 20 && draft.h > 20) {
    boxes.push({ label: active, x: Math.round(draft.x), y: Math.round(draft.y), w: Math.round(draft.w), h: Math.round(draft.h) });
  }
  start = null; draft = null;
  renderBoxes();
});

$('undo').onclick = () => { boxes.pop(); renderBoxes(); };

document.addEventListener('keydown', (e) => {
  if ($('view-label').hidden) return;
  const i = LABELS.findIndex((L) => L.key === e.key);
  if (i > -1) { active = i; buildChips(); }
});

function iou(a, b) {
  const w = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
  const h = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const inter = w * h;
  return inter / (a.w * a.h + b.w * b.h - inter);
}

$('submit').onclick = () => {
  const msg = $('ls-msg');
  const wrong = truthOf(SCENES[setIdx]).filter((t) => !boxes.some((b) => b.label === t.label && iou(b, t) >= 0.4));

  if (wrong.length) {
    msg.className = 'ls-help bad';
    msg.textContent = `Not yet. Check: ${wrong.map((t) => LABELS[t.label].name).join(', ')}. Draw a box tightly around that sign with the right label.`;
    return;
  }
  const last = setIdx === SCENES.length - 1;
  if (last) labelDone = true;
  msg.className = 'ls-help good';
  msg.textContent = last
    ? 'Annotation submitted. All 3 sets are labeled correctly.'
    : `Set ${setIdx + 1} of ${SCENES.length} done! Great job. Now the next set.`;
  $('ls-continue').textContent = last ? 'Continue to the calendar' : 'Next set ▶';
  $('ls-continue').hidden = false;
  $('submit').disabled = true;
};

$('ls-continue').onclick = () => {
  if (setIdx < SCENES.length - 1) { setIdx++; loadSet(); return; }   // next set of signs
  caseEl.classList.remove('wide');
  caseEl.classList.add('full');           // calendar covers the whole screen again
  $('view-label').hidden = true;
  $('view-cal').hidden = false;
  goToNext();                             // jumps to the next date, which is now open
};

// full screen reminder. No arguments = the Feb 14 one (then the label task starts)
const remindEl = document.querySelector('#remind-modal .remind-text');
const FEB14_REMINDER = remindEl.textContent;
let afterReminder = null;
function showReminder(text, button, next) {
  remindEl.textContent = text || FEB14_REMINDER;
  $('remind-btn').textContent = button || 'Haha okay';
  afterReminder = next || showLabel;
  $('remind-modal').hidden = false;
}
$('remind-btn').onclick = () => {
  if ($('remind-modal').hidden) return;
  $('remind-modal').hidden = true;
  afterReminder();
};

// shows the current set (picture + empty labels)
function loadSet() {
  boxes = []; draft = null; active = 0;
  document.querySelector('#view-label .ls-top span').textContent = `/ Traffic Signs / Set ${setIdx + 1} of ${SCENES.length}`;
  $('ls-continue').hidden = true;
  $('submit').disabled = false;
  $('ls-msg').className = 'ls-help';
  $('ls-msg').textContent = 'Pick a label (or press 1, 2, 3), then drag a box around each sign.';
  buildChips();
  drawScene();
}

function showLabel() {
  caseEl.classList.remove('wide');
  caseEl.classList.add('full');           // the label task covers the whole screen too
  setIdx = 0;
  $('view-cal').hidden = true;
  $('view-label').hidden = false;
  loadSet();
  window.scrollTo({ top: 0 });
}

// ---- Start ----
renderCalendar();

})();

// the pictures of the last slide (number 12 is spelled "lastslildepic12" in the folder)
function lastPic(n) {
  return `picture/${n === 12 ? 'lastslildepic' : 'lastslidepic'}${n}.jpg`;
}

/* ==========================================================
   FINAL SLIDE: tree of hearts + our letters

   - After the sleepcall pictures (and the owl), this slide opens.
   - The tree is BLURRY at first. A sign tells her to tap the red heart.
     Tapping it clears the tree, then the letters open.
   - Tap the red "Letter" heart (20 letters, 20 pictures):
       LEFT  = the letter is typed ONE CHARACTER AT A TIME
       RIGHT = the pictures drift right to left in a loop
   - Letters are read in order, one after another (all dates, Jan to Oct).
   - When a letter is finished, it waits a moment (HOLD_MS),
     then the next letter starts. After the last letter the question appears.
   ========================================================== */
(function () {
  // the counter starts on our first meet up
  const FIRST_MEET = new Date('2026-01-25T00:00:00');

  // exactly 20 letters for the 20 pictures: letter 1 = lastslidepic1.jpg, letter 2 = lastslidepic2.jpg ...
  // ONE letter only (the old letters for each month, January to October, were removed).
  // The 20 pictures keep drifting beside it.
  const LETTERS_FINAL = [
    { date: 'JANUARY 25, 2026', title: 'Our first meet-up',
      text: `Hi miss :> HAHAHAHAHA grabii 312 days with you namn almost 1year natang kaila <3 Akoa kay from miss to baby, imoha kay from Kristian to dear :<:< Kapaspas sa panahon oy HAHAHHA gigaan rmn ta tikag bangko pag fiesta not knowing ma inlove mn dy ko nmo HAHAHHA and funny pud tong permission to hold your hand kay nagbarag2 nakag lakaw HAHAHAHAHA pero mas funny jd tong line nko nga "Dont mind them po" bahalag nag patay nana sila dra HAHHAHA


ANYWAYSSSSSSSSSS HAHHAHAHAHAHAA AHHHH WHERE TO START FIRST, KUAN KANANG HAHAAHAHAHAHAHHAHAHAA WANKO KABAW :<<<< ANYWAYSSS UMHHHH, I WOULD LIKE TO SAY NA IM VERY MUCH THANKFUL JD DENG NGA NAGKAILA TA, NAGKAMEET TA, NAGKATAGPO TA. YOU'RE AWARE NAJUD IF UNSA KO KA HAPPY RIGHT NOW <3 YOU KNOW WHAT IM VERY HAPPY KAY NAG CHIKAHAN NATO ANG "GREENFLAG" NGA WORD HAHAAHA SANAOL GREENFLAG. NI OPEN UP RMN TAKOS AMONG THESIS NGA GREENLIGHT OY NA INTERESTED MN KAG KALIT HAHAHAHAHA. SO MAO TO NAGKADUGAY2 GI TAKE ADVANTAGE NLNG SAD NKO PARA LNG MAG LEVELUP IMONG PAG KAINTERESTED NKO. NAG SIGE NKOG FLEXING SAKONG MGA CODINGS ESP SAKONG MGA PROJECTS, BDAY WEBSITE, PERO NIHILAK JD KO ATONG KAY MISS NIKKI NAA RKOY REALIZATION ATO NGA TIME GD HAHAHAHA BUT ANYWAYS HAHAHAHAHA. AND ALSO IM VERY THANKFUL JD SA IMONG PAG HELP SA PAPERS SA AKONG THESIS PO GRABI HANDS DOWN KAAYU. USA KAS ACKNOWLEDGEMENT SA AKONG THESIS, IKAW AKONG GIRANTAN SA AKONG THESIS JOURNEY HAHHAHAHAAHAHA LIMAN KA ANANG AFTER MA THESIS DEFENDED NILAHUS NKOS MANDAUE WAY KAON2 HAHAHAHAHAHA TUBIG RAY GIPANGITA. AND AHH UNSA PMN OYYY KANANG KUAN IM AMAZED JD SA IMONG PAGKA HARD WORKING, IMONG PAGKA VERSATILE I KNOW ENGLISH MAJOR IMONG EXPERTISE PERO DIMN MAKITA OY HAHAHAAHA KUAN JD KANANG NAKAPACKAGE IMONG EXPERTISE KANA GANING BOX NYA ANG SULOD SA BOX KAY (TANANG SUBJECTS) HAHAHHHAHAHAAHA GRABI HANDS DOWN PO :<<< PERO IM SURE NAWORRY NKA KAY DI ENGLISH MAJOR AKONG PAG TAN AW NMO HAHAAHAHAHAHAHAHHA PERO MAO MN JD NA SYAAAA ALL AROUND KA MAM. HAHAHAAHAA SO MAO TO SYA I JUST WANNA SAY THANKYOU FOR EVEYRTHING LNG DENG HAHHAHAHA :>` },
  ];
  const N = LETTERS_FINAL.length;

  // ---------- extra styles for the final slide ----------
  // (added after the other styles, so these win)
  const finCss = document.createElement('style');
  finCss.textContent = `
/* tree: blurry until the heart is tapped */
#slide-final .fin-scene, #slide-final .fin-tree { filter: blur(14px); transition: filter 1.4s ease; }
#slide-final.revealed .fin-scene, #slide-final.revealed .fin-tree { filter: none; }

/* sign: bouncing text + pulsing ring around the heart */
.fin-tap { margin: 0 0 6px; font-weight: 800; font-size: clamp(1rem, 2.6vw, 1.5rem); color: #d1121f; animation: tapBob 1s ease-in-out infinite; }
.fin-tap::after { content: " 👇"; }
.fin-heart { position: relative; }
.fin-heart::after { content: ""; position: absolute; inset: -10px; border: 3px solid #ff4d5e; border-radius: 50%; pointer-events: none; animation: tapRing 1.4s ease-out infinite; }
#slide-final.revealed .fin-tap, #slide-final.revealed .fin-heart::after { display: none; }
@keyframes tapBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes tapRing { from { transform: scale(.75); opacity: .9; } to { transform: scale(1.4); opacity: 0; } }

/* question: boxes for the complete sentence */
.flip-slots { display: flex; flex-wrap: nowrap; justify-content: center; gap: 4px; max-width: 96vw; transition: gap .6s ease; }
.flip-slots.grouped { flex-wrap: wrap; gap: 8px 24px; }
.flip-word { display: inline-flex; align-items: center; gap: 4px; }
.flip-slot { width: min(44px, calc((94vw - 90px) / 20)); aspect-ratio: 1; padding: 0; border: 2px dashed #e63946; border-radius: 6px; background: rgba(255, 255, 255, .7);
  font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(.7rem, 2.6vw, 1.6rem); color: #7f0f2e; cursor: pointer; }
.flip-slot.filled { border-style: solid; background: #fff; box-shadow: 0 2px 0 #b0455f; }
.flip-slot.next { border-color: #ffb703; box-shadow: 0 0 10px #ffb703; }
.flip-qm { font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(1.2rem, 4vw, 2.2rem); color: #7f0f2e; }
.flip-slots.wrong .flip-slot { border-color: #c1121f; background: #ffd6dd; animation: shake .5s; }
.flip-grid .fc { cursor: pointer; }
.flip-grid .fc.used { opacity: .25; cursor: default; }
.flip-grid { width: min(96vw, calc((100dvh - 320px) / 1.12)); }
@media (min-aspect-ratio: 4/3) { .flip-grid { width: min(96vw, calc((100dvh - 300px) * 3.4)); } }
`;
  document.head.appendChild(finCss);

  // ---------- the slide ----------
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.id = 'slide-final';
  slide.hidden = true;
  slide.innerHTML = `
    <div class="fin-wrap">
      <section class="fin-left">
        <p class="fin-tap">Tap the red heart to begin</p>
        <button class="fin-heart" id="fin-heart" type="button" aria-label="Open our letters">
          <svg viewBox="0 0 100 90" aria-hidden="true">
            <defs><linearGradient id="finGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4d5e"/><stop offset="1" stop-color="#d1121f"/></linearGradient></defs>
            <path d="M50 88C-12 42 8 -2 50 26C92 -2 112 42 50 88Z" fill="url(#finGrad)"/>
            <text x="50" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">Letter</text>
          </svg>
        </button>
        <p class="fin-label">Our time together...</p>
        <p class="fin-count" id="fin-count"></p>
      </section>
      <section class="fin-tree" id="fin-tree" aria-hidden="true"></section>
    </div>

    <div class="fl-modal" id="fl-modal" hidden>
      <div class="fl-card" role="dialog" aria-label="Our letters">
        <button class="fl-close" id="fl-close" type="button" aria-label="Close">×</button>
        <article class="fl-letter" id="fl-letter">
          <p class="fl-date" id="fl-date"></p>
          <h3 class="fl-title" id="fl-title"></h3>
          <p class="fl-text" id="fl-text"></p>
        </article>
        <div class="fl-side">
          <div class="fl-stage" id="fl-stage"></div>
          <div class="fl-nav">
            <button id="fl-prev" type="button" aria-label="Previous letter">‹</button>
            <span id="fl-num"></span>
            <button id="fl-next" type="button" aria-label="Next letter">›</button>
          </div>
        </div>
      </div>
    </div>

    <div class="ask" id="ask" hidden>
      <div class="ask-owl" id="ask-owl" aria-hidden="true">${owlSVG()}</div>
      <div class="ask-envw" id="ask-envw">
        <button class="ask-env" id="ask-env" type="button" aria-label="Open the envelope: Can I ask you something deng?">
          <span class="env-scene">
            <span class="e-back"></span>
            <span class="e-letter"></span>
            <span class="e-left"></span><span class="e-right"></span><span class="e-bottom"></span>
            <span class="e-flap"></span>
            <span class="e-seal">♥</span>
            <span class="e-label">CAN I ASK YOU<br>SOMETHING DENG?</span>
          </span>
        </button>
      </div>
      <svg class="ask-arrow" id="ask-arrow" viewBox="0 0 170 24" width="170" height="24" aria-hidden="true">
        <line x1="8" y1="12" x2="152" y2="12" stroke="#f1d9a3" stroke-width="4" stroke-linecap="round"/>
        <path d="M150 2 L170 12 L150 22 Z" fill="#e63946"/>
        <path d="M2 12 L16 2 L26 2 L18 12 L26 22 L16 22 Z" fill="#ff758f"/>
      </svg>
      <p class="ask-hint" id="ask-hint" hidden>Tap the envelope</p>

      <div class="flip-stage" id="flip-stage" hidden>
        <p class="flip-msg" id="flip-msg"></p>
        <div class="flip-grid" id="flip-grid"></div>
        <p class="flip-phrase" id="flip-phrase"></p>
                  <div class="flip-actions" id="flip-actions" hidden>
          <button class="pill" id="flip-check" type="button">Check ♥</button>
          <button class="pill" id="flip-shuffle" type="button">Shuffle ♥</button>
          <button class="pill" id="flip-replay" type="button" hidden>Replay</button>
          <button class="pill" id="flip-close" type="button" hidden>Close</button>
        </div>
      </div>
    </div>`;
  document.querySelector('.case').appendChild(slide);
  const $f = (id) => slide.querySelector('#' + id);

   // ---------- sweet version: no tree. Floating hearts + a heart garland of pictures ----------
  const tree = $f('fin-tree');
  const wrap = slide.querySelector('.fin-wrap');
  const scene = document.createElement('div');          // soft background layer (blurry until the heart is tapped)
  scene.className = 'fin-scene';
  scene.setAttribute('aria-hidden', 'true');
  wrap.prepend(scene);

  const sweetCss = document.createElement('style');
  sweetCss.textContent = `
#slide-final { background: radial-gradient(ellipse at 12% 8%, #fff, transparent 55%), radial-gradient(ellipse at 88% 92%, #ffc2d6, transparent 55%), linear-gradient(180deg, #fff3f7, #ffdbe7 58%, #ffc2d6) !important; }
.fin-scene { overflow: hidden; pointer-events: none; }
.fin-bub { position: absolute; bottom: -30px; font-style: normal; line-height: 1; color: var(--c); font-size: var(--s); opacity: 0; animation: finRise var(--d) linear var(--w) infinite; }
@keyframes finRise { 0% { transform: translate(0, 0) rotate(0); opacity: 0; } 12% { opacity: .85; } 100% { transform: translate(var(--x), -105vh) rotate(var(--r)); opacity: 0; } }
.fin-string { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; overflow: visible; pointer-events: none; filter: drop-shadow(0 0 6px rgba(255, 120, 160, .5)); }
.fin-bulb { animation: finTwinkle 1.6s ease-in-out infinite alternate; }
@keyframes finTwinkle { from { opacity: .25; } to { opacity: 1; } }
.fin-left { background: rgba(255, 255, 255, .78) !important; border: 2px solid #ffc2d4; box-shadow: 0 14px 34px rgba(220, 70, 120, .25) !important; }
.fin-label { font-family: var(--font-hand, cursive); font-size: clamp(1.4rem, 3vw, 2rem) !important; color: #c2185b !important; }
.fin-count b { color: #c2185b !important; }
.fin-tree .tp { background: #fffafc; box-shadow: 0 8px 14px rgba(200, 60, 110, .35); }
.fin-tree .tp::after { background: linear-gradient(90deg, #ffb3c9, #ff7fa3); }
@media (prefers-reduced-motion: reduce) { .fin-bub, .fin-bulb { animation: none; } .fin-bub { opacity: .5; } }
`;
  document.head.appendChild(sweetCss);

  // floating hearts and sparkles
  const SWEET = ['#ff7fa3', '#ff4d7a', '#ffb3c6', '#f6c453', '#ffffff', '#ffa6c1'];
  for (let i = 0; i < 26; i++) {
    const h = document.createElement('i');
    h.className = 'fin-bub';
    h.textContent = i % 5 === 4 ? '✦' : '♥';
    h.style.cssText =
      `left:${Math.round(Math.random() * 100)}%;--c:${SWEET[i % SWEET.length]};--s:${12 + Math.round(Math.random() * 26)}px;` +
      `--d:${(9 + Math.random() * 9).toFixed(1)}s;--w:${(-Math.random() * 16).toFixed(1)}s;` +
      `--x:${Math.round((Math.random() - 0.5) * 180)}px;--r:${Math.round((Math.random() - 0.5) * 90)}deg`;
    scene.appendChild(h);
  }

  // a soft heart behind the pictures + a string of little lights they hang from
  // (same heart curve and size that the pictures use, so they line up)
  const HX = (t) => 16 * Math.pow(Math.sin(t), 3);
  const HY = (t) => 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  const heartPt = (i, n, dy) => { const t = i / n * Math.PI * 2; return [50 + HX(t) * 2.35, 36.2 + dy - HY(t) * 2.35]; };
  const heartPath = (dy) => {
    let d = '';
    for (let i = 0; i <= 120; i++) { const [x, y] = heartPt(i, 120, dy); d += (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2); }
    return d + 'Z';
  };
  let bulbs = '';
  for (let i = 0; i < 40; i++) {
    const [x, y] = heartPt(i, 40, -7);
    bulbs += `<circle class="fin-bulb" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r=".9" fill="${i % 2 ? '#ffd166' : '#fff'}" style="animation-delay:${(-Math.random() * 1.6).toFixed(2)}s"/>`;
  }
  tree.insertAdjacentHTML('afterbegin',
    `<svg class="fin-string" viewBox="0 0 100 100" aria-hidden="true">
       <defs><linearGradient id="finSoft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#ffc2d6" stop-opacity=".55"/></linearGradient></defs>
       <path d="${heartPath(0)}" fill="url(#finSoft)"/>
       <path d="${heartPath(-7)}" fill="none" stroke="#ff8fb1" stroke-width=".5" stroke-linecap="round" stroke-dasharray="1.2 1"/>
       ${bulbs}
     </svg>`);

  function paintScene() {
    const W = wrap.clientWidth, H = wrap.clientHeight;
    const S = tree.offsetWidth;                       // the tree box is a square
    if (!W || !H || !S) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    scene.width = W * dpr; scene.height = H * dpr;
    const c = scene.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    let seed = 7;                                     // same tree every time
    const R = (a = 0, b = 1) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const oval = (x, y, rx, ry, rot, fill) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 6.2832); c.fillStyle = fill; c.fill(); };
    const glow = (x, y, r, inner, outer) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, inner); g.addColorStop(1, outer);
      c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
    };

    const x0 = tree.offsetLeft, y0 = tree.offsetTop;
    const P = (x, y) => [x0 + x * S, y0 + y * S];     // tree coordinates (0..1) -> screen
    const [bx, by] = P(0.5, 0.95);                    // foot of the trunk
    const horizon = by - S * 0.13;

    // sky, sun and clouds
    let g = c.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, '#8fc1e8'); g.addColorStop(0.6, '#cfe4f1'); g.addColorStop(1, '#ffe3c4');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    glow(W * 0.09, H * 0.12, S * 0.55, 'rgba(255,248,214,1)', 'rgba(255,248,214,0)');
    [[0.22, 0.14, 1], [0.46, 0.08, 0.7], [0.9, 0.2, 0.85]].forEach(([cx, cy, k]) => {
      for (let i = 0; i < 14; i++) glow(W * cx + R(-0.14, 0.14) * S * k, H * cy + R(-0.025, 0.02) * S, R(0.05, 0.1) * S * k, 'rgba(255,255,255,.55)', 'rgba(255,255,255,0)');
    });

    // far hills
    [['#a9c3b4', 0.09], ['#8aab7c', 0.045]].forEach(([col, h], n) => {
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, horizon - S * h * (0.6 + 0.4 * Math.sin(x / (S * 0.35) + n * 2.4)));
      c.lineTo(W, H); c.fillStyle = col; c.fill();
    });

    // meadow with grass
    g = c.createLinearGradient(0, horizon, 0, H);
    g.addColorStop(0, '#9ab55c'); g.addColorStop(1, '#4f7430');
    c.fillStyle = g; c.fillRect(0, horizon, W, H - horizon);
    oval(bx + S * 0.05, by + S * 0.005, S * 0.34, S * 0.04, 0, 'rgba(30,45,15,.35)');   // shadow of the tree
    const grass = (x, y, len) => {
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + R(-3, 3), y - len * 0.6, x + R(-6, 6), y - len);
      c.strokeStyle = `hsl(${R(72, 98)},${R(40, 55)}%,${R(24, 52)}%)`; c.lineWidth = R(0.8, 1.8); c.stroke();
    };
    const blades = Math.min(5000, Math.round(W * (H - horizon) / 90));
    for (let i = 0; i < blades; i++) { const y = R(horizon, H); grass(R(0, W), y, S * 0.008 + (y - horizon) / (H - horizon) * S * 0.025); }

    // leaves: dark ones behind the branches, light ones in front
    const clumps = [[.5, .2, .2], [.3, .27, .18], [.7, .27, .18], [.17, .43, .15], [.83, .43, .15], [.38, .42, .2], [.62, .42, .2],
      [.28, .58, .15], [.72, .58, .15], [.5, .58, .17], [.5, .34, .2]];
    function leaves(count, light, spread) {
      clumps.forEach(([cx, cy, r]) => {
        for (let i = 0; i < count; i++) {
          const a = R(0, 6.2832), d = Math.sqrt(R()) * r * spread;
          const dx = Math.cos(a) * d, dy = Math.sin(a) * d * 0.82;
          const [x, y] = P(cx + dx, cy + dy);
          const sun = (-dy - dx * 0.6) / r;           // the sun comes from the upper left
          oval(x, y, R(0.008, 0.016) * S, R(0.004, 0.007) * S, R(0, 3.14), `hsl(${R(70, 105)},${R(38, 58)}%,${light + sun * 9 + R(-6, 6)}%)`);
        }
      });
    }
    clumps.forEach(([cx, cy, r]) => { const [x, y] = P(cx, cy); glow(x, y, r * S * 1.1, 'rgba(38,66,24,.9)', 'rgba(38,66,24,0)'); });
    leaves(420, 21, 1.08);

    // branches (they split into thinner and thinner twigs)
    function limb(x, y, ang, len, w, depth) {
      const bend = R(-0.25, 0.25);
      const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
      const mx = x + Math.cos(ang + bend) * len * 0.55, my = y + Math.sin(ang + bend) * len * 0.55;
      c.lineCap = 'round';
      const stroke = (col, lw, off) => { c.beginPath(); c.moveTo(x + off, y); c.quadraticCurveTo(mx + off, my, ex + off, ey); c.strokeStyle = col; c.lineWidth = lw; c.stroke(); };
      stroke('#3d2716', w, 0);
      stroke('#6b4a2c', w * 0.55, -w * 0.14);
      if (depth > 0) {
        limb(ex, ey, ang - R(0.3, 0.7), len * R(0.68, 0.82), w * 0.64, depth - 1);
        limb(ex, ey, ang + R(0.3, 0.7), len * R(0.68, 0.82), w * 0.64, depth - 1);
        if (depth > 2) limb(mx, my, ang + R(-0.9, 0.9), len * 0.55, w * 0.38, depth - 2);
      }
    }
    const [tx, ty] = P(0.5, 0.66);                    // where the trunk splits
    limb(tx, ty, -2.55, S * 0.17, S * 0.04, 3);
    limb(tx, ty, -1.9, S * 0.18, S * 0.05, 4);
    limb(tx, ty, -1.2, S * 0.18, S * 0.05, 4);
    limb(tx, ty, -0.6, S * 0.17, S * 0.04, 3);

    // trunk with roots and bark
    const trunk = () => {
      c.beginPath();
      c.moveTo(bx - S * 0.14, by + S * 0.012);
      c.bezierCurveTo(bx - S * 0.04, by - S * 0.02, bx - S * 0.055, by - S * 0.14, bx - S * 0.042, ty);
      c.quadraticCurveTo(bx, ty - S * 0.05, bx + S * 0.042, ty);
      c.bezierCurveTo(bx + S * 0.052, by - S * 0.14, bx + S * 0.04, by - S * 0.02, bx + S * 0.15, by + S * 0.014);
      c.quadraticCurveTo(bx + S * 0.05, by - S * 0.006, bx + S * 0.025, by + S * 0.02);
      c.quadraticCurveTo(bx, by - S * 0.01, bx - S * 0.04, by + S * 0.022);
      c.quadraticCurveTo(bx - S * 0.07, by - S * 0.004, bx - S * 0.14, by + S * 0.012);
    };
    g = c.createLinearGradient(bx - S * 0.06, 0, bx + S * 0.06, 0);
    g.addColorStop(0, '#8a6540'); g.addColorStop(0.45, '#5f4027'); g.addColorStop(1, '#2f1d10');
    trunk(); c.fillStyle = g; c.fill();
    c.save(); trunk(); c.clip();
    for (let i = 0; i < 260; i++) {
      const x = bx + R(-0.1, 0.1) * S, y = R(ty - S * 0.04, by + S * 0.02);
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + R(-4, 4), y + S * 0.02, x + R(-3, 3), y + R(0.02, 0.06) * S);
      c.strokeStyle = i % 3 ? 'rgba(30,16,6,.5)' : 'rgba(196,158,112,.35)'; c.lineWidth = R(0.8, 2.4); c.stroke();
    }
    c.restore();

    leaves(260, 36, 1);
    leaves(60, 52, 1.05);
    for (let i = 0; i < 220; i++) grass(bx + R(-0.2, 0.2) * S, by + R(0.008, 0.045) * S, R(0.015, 0.04) * S);
  }
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(paintScene);
    ro.observe(wrap); ro.observe(tree);
  } else {
    window.addEventListener('resize', paintScene);
  }

  // ---------- time together ----------
  const countEl = $f('fin-count');
  function tick() {
    if (slide.hidden) return;
    let s = Math.max(0, Math.floor((Date.now() - FIRST_MEET.getTime()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600);  s %= 3600;
    const m = Math.floor(s / 60);    s %= 60;
    countEl.innerHTML =
      `<b>${d}</b><small>days</small> <b>${h}</b><small>hrs</small> <b>${m}</b><small>min</small> <b>${s}</b><small>sec</small>`;
  }
  setInterval(tick, 1000);

  // ---------- letters: typed ONE CHARACTER AT A TIME ----------
  const modal = $f('fl-modal'), stage = $f('fl-stage'), textEl = $f('fl-text');
  const letterBox = $f('fl-letter');
  const dateEl = $f('fl-date'), titleEl = $f('fl-title'), numEl = $f('fl-num');
  const TYPE_MS = 48;     // speed of the typing (milliseconds per character): slow enough to read along
  const HOLD_MS = 8000;   // shortest pause after a letter is finished, then the next letter starts
  const READ_MS_PER_CHAR = 60;   // after a letter is finished it stays this long for every character (time to read it again)
  let lastTouch = 0, followTyping = true;   // followTyping: the box scrolls down by itself while typing, until she scrolls herself
  let idx = 0, typer = null, autoTimer = null, typedDone = false;
  const nextEl = $f('fl-next');
  const holdFor = (i) => Math.max(HOLD_MS, LETTERS_FINAL[i].text.length * READ_MS_PER_CHAR);   // longer letters stay longer

  // the letter is finished: the ribbon button appears and works (no automatic jump: she decides when she is done reading)
  function afterTyped() {
    textEl.classList.remove('typing');
    clearTimeout(autoTimer);
    typedDone = true;
    nextEl.hidden = false;
    nextEl.classList.remove('pop');
    void nextEl.offsetWidth;
    nextEl.classList.add('pop');
  }
  function goNext() {
    if (!typedDone) return;                       // only after the letter is finished typing
    if (idx === N - 1) showAsk(); else setLetter(idx + 1);
  }

  function setLetter(i) {
    idx = (i + N) % N;
    typedDone = false;
    nextEl.hidden = true;
    clearInterval(typer);
    clearTimeout(autoTimer);
    const L = LETTERS_FINAL[idx];
    const chars = Array.from(L.text);          // so an emoji counts as one character
    dateEl.textContent = L.date;
    titleEl.textContent = L.title;
    titleEl.hidden = !L.title;
    numEl.textContent = `${idx + 1} / ${N}`;
    $f('fl-next').textContent = idx === N - 1 ? 'Continue ♥' : 'Next letter ▶';
    textEl.textContent = '';
    textEl.classList.add('typing');
    letterBox.scrollTop = 0;
    followTyping = true;
    syncPics(chars.length * TYPE_MS + holdFor(idx));   // (only used when SYNC_PICS is true)
    let n = 0;
    typer = setInterval(() => {
      n += 1;                                  // one character at a time
      textEl.textContent = chars.slice(0, n).join('');
      if (followTyping) letterBox.scrollTop = letterBox.scrollHeight;   // follow the typing in long letters
      if (n >= chars.length) { clearInterval(typer); afterTyped(); }
    }, TYPE_MS);
  }

  // ---------- pictures: always drifting from RIGHT to LEFT, looping forever ----------
  // picture/lastslidepic1.jpg ... picture/lastslidepic20.jpg
  const PIC_COUNT = 20;      // lastslidepic1.jpg ... lastslidepic20.jpg (independent of how many letters there are)
  const SPEED = 0.3;          // how fast the pictures drift (pictures per second). Bigger = faster
  const SYNC_PICS = false;    // false = steady loop (default).  true = the picture in the middle follows the letter being read
  let pos = 0, raf = null, lastT = 0, running = false, sync = null;

  const pics = Array.from({ length: PIC_COUNT }, (_, i) => {
    const b = document.createElement('div');
    b.className = 'fl-pic';
    const img = new Image();
    img.alt = `Picture ${i + 1}`;
    img.draggable = false;
    img.onerror = () => { img.remove(); b.classList.add('missing'); b.dataset.name = lastPic(i + 1).slice(8); };
    img.src = lastPic(i + 1);
    b.appendChild(img);
    stage.appendChild(b);
    return b;
  });

  // every picture sits on a circle; "off" is its distance from the middle (negative = left)
  function placePics() {
    pics.forEach((el, i) => {
      const off = ((i - pos + PIC_COUNT * 1.5) % PIC_COUNT) - PIC_COUNT / 2;
      const a = Math.abs(off);
      const tilt = Math.max(-1, Math.min(1, off)) * -40;
      el.style.transform =
        `translateX(${off * 58}%) translateZ(${-a * 90}px) rotateY(${tilt}deg) scale(${Math.max(0.4, 1 - a * 0.07)})`;
      el.style.zIndex = String(100 - Math.round(a * 4));
      el.style.opacity = a <= 2.2 ? '1' : String(Math.max(0, (3.4 - a) / 1.2));
    });
  }

  // only used when SYNC_PICS is true: glide to the picture of this letter,
  // then keep drifting to the next picture while the letter is typed
  function syncPics(driftMs) {
    if (!SYNC_PICS) return;
    const move = ((idx - pos + PIC_COUNT * 1.5) % PIC_COUNT) - PIC_COUNT / 2;
    sync = { from: pos, move, glide: Math.abs(move) < 0.02 ? 0 : 900, drift: driftMs, t0: performance.now(), idx };
  }

  // pos only grows, so every picture keeps moving from the right side to the left side (and loops)
  function frame(t) {
    if (!running) return;
    if (SYNC_PICS && sync) {
      const el = t - sync.t0;
      pos = el < sync.glide
        ? sync.from + sync.move * (1 - Math.pow(1 - el / sync.glide, 3))
        : sync.idx + Math.min(1, (el - sync.glide) / sync.drift);
    } else {
      pos += Math.min(0.1, (t - lastT) / 1000) * SPEED;
    }
    lastT = t;
    pos = ((pos % PIC_COUNT) + PIC_COUNT) % PIC_COUNT;
    placePics();
    raf = requestAnimationFrame(frame);
  }
  function startPics() {
    if (running) return;
    running = true;
    lastT = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stopPics() { running = false; cancelAnimationFrame(raf); }

  function openLetters() { modal.hidden = false; pos = 0; sync = null; placePics(); startPics(); setLetter(0); }
  function closeLetters() { modal.hidden = true; stopPics(); clearInterval(typer); clearTimeout(autoTimer); }

  // the tree is blurry until the heart is tapped: the first tap clears the tree,
  // she gets a few seconds to look at it, then the letters open
  let revealed = false;
  const TREE_VIEW_MS = 2500;   // how long she can look at the clear tree
  $f('fin-heart').addEventListener('click', () => {
    if (revealed) { openLetters(); return; }
    revealed = true;
    slide.classList.add('revealed');                    // the tree becomes clear (1.4 s fade)
    setTimeout(openLetters, 1400 + TREE_VIEW_MS);       // fade + 2.5 s of looking, then the letters open
  });
  $f('fl-close').addEventListener('click', closeLetters);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeLetters(); });
  $f('fl-prev').addEventListener('click', () => setLetter(idx - 1));
  nextEl.addEventListener('click', goNext);
  // scrolling the letter yourself: the box stops following the typing and the next letter waits for you
  ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'keydown'].forEach((ev) =>
    letterBox.addEventListener(ev, () => { lastTouch = Date.now(); if (ev !== 'pointerdown') followTyping = false; }, { passive: true }));
  const flCss = document.createElement('style');
  flCss.textContent = '.fl-letter { overflow-y: auto !important; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; touch-action: pan-y; scrollbar-width: thin; scrollbar-color: #e63946 transparent; }'
    + ' .fl-letter::-webkit-scrollbar { width: 8px; } .fl-letter::-webkit-scrollbar-thumb { background: #e63946; border-radius: 8px; }';
  document.head.appendChild(flCss);
  $f('fl-letter').addEventListener('click', () => {          // tap the letter to show all of it
    clearInterval(typer);
    textEl.textContent = LETTERS_FINAL[idx].text;
    afterTyped();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeLetters();
    else if (e.key === 'ArrowRight') goNext();
  });

  // ---------- the question ----------
  // 1) the owl flies in carrying an envelope      2) an arrow hits the owl
  // 3) the owl is KILLED (it pops), THEN the envelope falls to the middle
  // 4) tap it: the 20 pictures flip one by one (slow motion)
  // Each picture has ONE letter on its back, but the letters are mixed up.
  // She types the question in a box under the letters.
  // The empty boxes are there from the start. SHUFFLE is infinite and every shuffle gives a hint.
  const QUESTION = 'CAN I BE YOUR MANLILIGAW?';
  const FLIP_LETTERS = QUESTION.replace(/[^A-Z]/g, '').split('');   // 20 letters for the 20 pictures
  const SOLUTION = FLIP_LETTERS.join('');
  const HINTS = [
    'It is a question for you: 5 words, with 3, 1, 2, 4 and 10 letters.',
    'The words start with: C, I, B, Y, M.',
    'The first four words are English. I am asking for your permission.',
    'The last word is Tagalog for a man who is courting someone.',
    'The last word starts with MAN and ends with AW.',
  ];
  const SHUFFLES_BEFORE_HINTS = 0;   // every shuffle gives a hint; the boxes are always there
  // endless hints: the written ones first, then it reveals more and more of the question
  const hintText = (n) => n < HINTS.length
    ? HINTS[n]
    : `It starts with: "${QUESTION.slice(0, Math.min(QUESTION.length - 1, 6 + (n - HINTS.length) * 3))}…"`;
  const COLORS = ['#ff4d6d', '#ffd60a', '#ff9e00', '#fff'];   // colors of the hearts that fly out of the owl
  const FLIP_START = 600;    // ms before the first picture starts to turn
  const FLIP_GAP = 700;      // ms between one picture starting to turn and the next one
  // how long ONE flip takes (slow motion) is in style.css: .fc-in { transition: transform 2.4s ... }

  function owlSVG() {
    return `<svg class="owl-svg" viewBox="0 0 300 220">
      <defs>
        <radialGradient id="aBody" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="#c79a66"/><stop offset=".6" stop-color="#8a5f37"/><stop offset="1" stop-color="#46290f"/></radialGradient>
        <radialGradient id="aBelly" cx="50%" cy="25%" r="80%"><stop offset="0" stop-color="#fbf0d6"/><stop offset="1" stop-color="#c9a574"/></radialGradient>
        <radialGradient id="aEye" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#f2a900"/><stop offset="1" stop-color="#b36200"/></radialGradient>
        <linearGradient id="aWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a77a4a"/><stop offset="1" stop-color="#3b220d"/></linearGradient>
        <g id="aWingShape">
          <path d="M122 96 C86 62 34 64 6 118 C26 108 40 112 50 124 C58 110 74 112 84 128 C92 114 106 118 114 134 C120 122 124 112 122 96Z" fill="url(#aWing)" stroke="#2c1708" stroke-width="1.5"/>
          <path d="M118 100 C84 84 46 90 26 116 M112 108 C84 98 58 106 46 122 M108 118 C90 112 76 118 68 128" fill="none" stroke="#e4c99a" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      </defs>
      <g class="wing wl"><use href="#aWingShape"/></g>
      <g class="wing wr"><use href="#aWingShape" transform="translate(300 0) scale(-1 1)"/></g>
      <path d="M132 188 l-8 14 M132 188 v16 M132 188 l8 14 M168 188 l-8 14 M168 188 v16 M168 188 l8 14" stroke="#e8962a" stroke-width="5" stroke-linecap="round" fill="none"/>
      <ellipse cx="150" cy="128" rx="46" ry="62" fill="url(#aBody)"/>
      <ellipse cx="150" cy="140" rx="30" ry="46" fill="url(#aBelly)"/>
      <path d="M132 120q6 6 12 0M148 120q6 6 12 0M124 136q6 6 12 0M140 136q6 6 12 0M156 136q6 6 12 0M132 152q6 6 12 0M148 152q6 6 12 0M140 168q6 6 12 0" stroke="#9a7442" fill="none" stroke-width="2" stroke-linecap="round"/>
      <path d="M118 52L110 20L142 40ZM182 52L190 20L158 40Z" fill="url(#aBody)"/>
      <circle cx="150" cy="74" r="42" fill="url(#aBody)"/>
      <circle cx="132" cy="76" r="23" fill="#f3e2bf"/><circle cx="168" cy="76" r="23" fill="#f3e2bf"/>
      <circle cx="132" cy="76" r="15" fill="url(#aEye)" stroke="#5a3a1e" stroke-width="2"/><circle cx="168" cy="76" r="15" fill="url(#aEye)" stroke="#5a3a1e" stroke-width="2"/>
      <circle cx="132" cy="77" r="7.5" fill="#111"/><circle cx="168" cy="77" r="7.5" fill="#111"/>
      <circle cx="128" cy="72" r="3" fill="#fff"/><circle cx="164" cy="72" r="3" fill="#fff"/>
      <path d="M150 84L142 100Q150 108 158 100Z" fill="#e8962a" stroke="#8a5210" stroke-width="1.5"/>
    </svg>`;
  }

  const askEl = $f('ask'), askOwl = $f('ask-owl'), askEnvW = $f('ask-envw'), askEnv = $f('ask-env');
  const askArrow = $f('ask-arrow'), askHint = $f('ask-hint');
  const flipStage = $f('flip-stage'), flipGrid = $f('flip-grid'), flipMsg = $f('flip-msg');
  const flipPhrase = $f('flip-phrase'), flipActions = $f('flip-actions');
    const shuffleBtn = $f('flip-shuffle'), replayBtn = $f('flip-replay'), closeBtn = $f('flip-close'), checkBtn = $f('flip-check');
  const hintBox = document.createElement('ul');     // the hints appear here
  hintBox.className = 'flip-hints';
  flipStage.appendChild(hintBox);                   // hints go below the buttons
  let flipTimers = [], askAnims = [], askFx = [], askRun = 0, askReady = false;

  const sleep = (ms) => new Promise((res) => flipTimers.push(setTimeout(res, ms)));   // never resolves if the screen is closed
  function play(el, frames, opts) {                 // Web Animations helper: resolves when it finishes
    const a = el.animate(frames, Object.assign({ fill: 'forwards' }, opts));
    askAnims.push(a);
    return new Promise((res) => { a.onfinish = () => res(a); });
  }
  function clearFlipTimers() { flipTimers.forEach(clearTimeout); flipTimers = []; }
  function clearAskAnims() {
    askAnims.forEach((a) => { try { a.cancel(); } catch (e) {} });
    askAnims = [];
    askFx.forEach((n) => n.remove());
    askFx = [];
  }

  // ----- part 1: the owl, the arrow and the falling envelope -----
  // feathers + hearts flying out of the owl (word = the big text: HOOT! when hit, POP! when it dies)
  function hitFx(x, y, word = 'HOOT!') {
    const hoot = document.createElement('div');
    hoot.className = 'ask-hoot';
    hoot.textContent = word;
    hoot.style.left = x + 'px';
    hoot.style.top = (y - 80) + 'px';
    askEl.appendChild(hoot);
    askFx.push(hoot);
    play(hoot, [
      { opacity: 0, transform: 'translate(-50%, 0) scale(.3)' },
      { opacity: 1, transform: 'translate(-50%, -14px) scale(1.2)', offset: 0.25 },
      { opacity: 1, transform: 'translate(-50%, -26px) scale(1)', offset: 0.7 },
      { opacity: 0, transform: 'translate(-50%, -50px) scale(1)' },
    ], { duration: 1300 });

    for (let i = 0; i < 20; i++) {
      const p = document.createElement('i');
      const heart = i % 2 === 0;
      p.className = 'ask-fx ' + (heart ? 'heart' : 'feather');
      if (heart) { p.textContent = '♥'; p.style.color = COLORS[Math.floor(Math.random() * COLORS.length)]; }
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      askEl.appendChild(p);
      askFx.push(p);
      const ang = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 150;
      play(p, [
        { opacity: 1, transform: 'translate(-50%, -50%) scale(.4) rotate(0deg)' },
        { opacity: 0, transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist + 90}px)) scale(1) rotate(${Math.round((Math.random() - 0.5) * 700)}deg)` },
      ], { duration: 900 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)' });
    }
  }

  async function runOwlScene() {
    const run = ++askRun;
    const alive = () => run === askRun;

    const W = askEl.clientWidth, H = askEl.clientHeight;
    const ow = Math.max(200, Math.min(330, W * 0.4));          // owl width
    const ewf = Math.max(260, Math.min(460, W * 0.62));        // envelope width when it lies in the middle
    const eh = ewf * 0.66;                                     // envelope height
    const carryW = ow * 0.5;                                   // envelope width while the owl carries it
    const s0 = carryW / ewf;                                   // ...so it is drawn at this scale
    const yO = H * 0.09;                                       // owl top
    const xC = W / 2 - ow / 2;                                 // owl left when it hovers in the middle
    const cxEnd = W / 2, cyEnd = H / 2 - 10;                   // where the envelope finally rests
    const cyCarry = yO + ow * 0.62 + (carryW * 0.66) / 2;      // the envelope hangs under the owl's feet
    const L = 170, AH = 24;                                    // arrow size
    const T = { x: W / 2, y: yO + ow * 0.425 };                // the arrow hits the owl's body
    const S = { x: W * 0.9, y: H + 24 };                       // the arrow comes from the bottom right
    const ang = Math.atan2(T.y - S.y, T.x - S.x);
    const arrowAt = (p, pre = '') => `${pre}translate(${p.x - L}px, ${p.y - AH / 2}px) rotate(${ang}rad)`;
    const envAt = (cx, cy, s, r = 0) => `translate(${cx - ewf / 2}px, ${cy - eh / 2}px) scale(${s}) rotate(${r}deg)`;
    const owlAt = (x, y, r = 0) => `translate(${x}px, ${y}px) rotate(${r}deg)`;

    // starting positions (off screen, on the left)
    const x0 = -ow * 1.2;
    askOwl.style.width = ow + 'px';
    askOwl.style.transform = owlAt(x0, yO);
    askEnvW.style.width = ewf + 'px';
    askEnvW.style.height = eh + 'px';
    askEnvW.style.transform = envAt(x0 + ow / 2, cyCarry, s0);
    askEnv.style.setProperty('--ew', ewf + 'px');
    askArrow.style.transform = arrowAt(S);
    askArrow.style.opacity = '0';

    // 1) the owl flies in, carrying the envelope
    const flyMs = 3300, flyEase = 'cubic-bezier(.3,.6,.4,1)';
    play(askOwl, [{ transform: owlAt(x0, yO) }, { transform: owlAt(xC, yO) }], { duration: flyMs, easing: flyEase });
    await play(askEnvW, [{ transform: envAt(x0 + ow / 2, cyCarry, s0) }, { transform: envAt(cxEnd, cyCarry, s0) }], { duration: flyMs, easing: flyEase });
    if (!alive()) return;

    // 2) the arrow flies up from the bottom right and hits the owl
    await sleep(500);
    if (!alive()) return;
    askArrow.style.opacity = '1';
    await play(askArrow, [{ transform: arrowAt(S) }, { transform: arrowAt(T) }], { duration: 650, easing: 'cubic-bezier(.35,0,.85,.55)' });
    if (!alive()) return;

    // 3) HIT: the owl shakes, feathers fly, the arrow drops
    askOwl.classList.add('hit');
    hitFx(T.x, T.y);
    play(askArrow, [{ transform: arrowAt(T), opacity: 1 }, { transform: arrowAt(T, 'translateY(140px) '), opacity: 0 }],
      { duration: 700, delay: 450, easing: 'ease-in' });

    // 3b) the owl is KILLED: it swells and POPS. Only after that the envelope falls.
    await sleep(900);                                   // the owl shakes from the hit
    if (!alive()) return;
    await play(askOwl, [
      { transform: owlAt(xC, yO, 0) + ' scale(1)', opacity: 1 },
      { transform: owlAt(xC, yO, 0) + ' scale(1.35)', opacity: 1, offset: 0.35 },
      { transform: owlAt(xC, yO, 0) + ' scale(0.1)', opacity: 0 },
    ], { duration: 650, easing: 'ease-in' });
    if (!alive()) return;
    hitFx(T.x, T.y, 'POP!');                            // the owl is dead
    await sleep(500);                                   // then the envelope lets go
    if (!alive()) return;

    // the envelope falls down to the middle of the screen (with a little bounce)
    askEnvW.classList.add('free');
    const frames = [], STEPS = 8;
    for (let k = 0; k <= STEPS; k++) {
      const t = k / STEPS;
      frames.push({
        offset: 0.7 * t,
        transform: envAt(
          cxEnd + 70 * Math.sin(t * Math.PI * 2) * (1 - t),
          cyCarry + (cyEnd - cyCarry) * t * t,
          s0 + (1 - s0) * t,
          26 * Math.sin(t * Math.PI * 2) * (1 - t)),
        easing: k === STEPS ? 'ease-out' : 'linear',
      });
    }
    frames.push({ offset: 0.86, transform: envAt(cxEnd, cyEnd - 34, 1, 3), easing: 'ease-in' });
    frames.push({ offset: 1, transform: envAt(cxEnd, cyEnd, 1, 0) });
    await play(askEnvW, frames, { duration: 1900 });
    if (!alive()) return;

    // 4) the envelope is in the middle: it glows and can be tapped
    askEnvW.style.transform = envAt(cxEnd, cyEnd, 1, 0);
    askReady = true;
    askEnvW.classList.add('ready');
    askEnv.classList.add('ready');
    askHint.hidden = false;
  }

  // ----- part 2: the 20 pictures flip, the letters are mixed up, she builds the sentence -----
  let arrangement = [], shuffleCount = 0, solved = false, busy = false;
  let placed = [];                                   // placed[box] = which picture's letter sits in that box (-1 = empty)

  const cards = FLIP_LETTERS.map((_, i) => {
    const c = document.createElement('div');
    c.className = 'fc';
    c.innerHTML = '<div class="fc-in"><div class="fc-front"></div><div class="fc-back"><span></span></div></div>';
    const front = c.querySelector('.fc-front');
    const img = new Image();
    img.alt = `Picture ${i + 1}`;
    img.draggable = false;
    img.onerror = () => { img.remove(); front.classList.add('missing'); front.dataset.name = lastPic(i + 1).slice(8); };
    img.src = lastPic(i + 1);
    front.appendChild(img);
    flipGrid.appendChild(c);
    return c;
  });

  // the empty boxes for the complete sentence, grouped by word: ___ _ __ ____ __________?
  // (hidden until the typing row appears, then they stay visible)
  const slotsEl = document.createElement('div');
  slotsEl.className = 'flip-slots';
  slotsEl.hidden = true;
  const slotEls = [];
  QUESTION.replace('?', '').split(' ').forEach((word) => {
    const w = document.createElement('span');
    w.className = 'flip-word';
    Array.from(word).forEach(() => {
      const s = document.createElement('button');
      s.type = 'button';
      s.className = 'flip-slot';
      w.appendChild(s);
      slotEls.push(s);
    });
    slotsEl.appendChild(w);
  });
  const qm = document.createElement('span');
  qm.className = 'flip-qm';
  qm.textContent = '?';
  slotsEl.lastChild.appendChild(qm);
  flipStage.insertBefore(slotsEl, flipPhrase);

  // ---- she TYPES her guess in a box under the letters (no tapping on the letters) ----
  const typeRow = document.createElement('div');
  typeRow.className = 'flip-type';
  typeRow.hidden = true;
  typeRow.innerHTML = '<input type="text" class="flip-type-input" placeholder="Type the question here..." autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="60" aria-label="Type the question">'
    + '<button type="button" class="flip-type-go pill">Check</button>';
  const typeInput = typeRow.querySelector('input'), typeGo = typeRow.querySelector('button');
  flipStage.insertBefore(typeRow, flipActions);
  const typedLetters = () => typeInput.value.toUpperCase().replace(/[^A-Z]/g, '');

  // the boxes show what she has typed so far
  function renderTyped() {
    const t = typedLetters();
    slotEls.forEach((sl, i) => { sl.textContent = t[i] || ''; sl.classList.toggle('filled', !!t[i]); sl.classList.toggle('next', i === Math.min(t.length, slotEls.length - 1)); });
  }
      typeInput.addEventListener('input', () => {
    // only the letters that are on the pictures work, and only as many times as they appear
    const pool = FLIP_LETTERS.slice();
    let refused = '';
    typeInput.value = typeInput.value.toUpperCase().replace(/[^A-Z]/g, '').split('').filter((c) => {
      const i = pool.indexOf(c);
      if (i < 0) { refused = c; return false; }
      pool.splice(i, 1);
      return true;
    }).join('').slice(0, SOLUTION.length);
    if (refused) flipMsg.textContent = FLIP_LETTERS.includes(refused) ? `No more ${refused} left in the pictures.` : `There is no ${refused} in the pictures.`;
    else if (/^(No more|There is no)/.test(flipMsg.textContent)) flipMsg.textContent = 'Stuck? Tap Shuffle for a hint (as many times as you like).';
    if (!slotsEl.hidden) renderTyped();
    slotsEl.classList.remove('wrong');
  });
  
  typeInput.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); submitTyped(); } });
  typeGo.addEventListener('click', submitTyped);
  checkBtn.addEventListener('click', submitTyped);
  // tap the boxes -> the phone keyboard opens
  slotsEl.addEventListener('click', () => { if (!typeRow.hidden && !solved) { try { typeInput.focus({ preventScroll: true }); } catch (e) {} } });
  // computer: any letter typed goes into the boxes
  document.addEventListener('keydown', (e) => {
    if (flipStage.hidden || flipActions.hidden || solved || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.activeElement !== typeInput && (/^[a-z]$/i.test(e.key) || e.key === 'Backspace')) typeInput.focus();
  });

  function wrongTyped(text) {                       // the letters, the boxes and the input flash red
    flipMsg.textContent = text;
    [flipGrid, slotsEl, typeRow].forEach((n) => n.classList.remove('wrong'));
    void flipGrid.offsetWidth;
    [flipGrid, slotsEl, typeRow].forEach((n) => n.classList.add('wrong'));
    flipTimers.push(setTimeout(() => [flipGrid, slotsEl, typeRow].forEach((n) => n.classList.remove('wrong')), 800));
    if (navigator.vibrate) navigator.vibrate(150);
  }

  async function submitTyped() {
    if (busy || solved || flipActions.hidden) return;
    const g = typedLetters();
    if (!g) { wrongTyped('Type your guess in the box first.'); return; }
    if (g !== SOLUTION) { wrongTyped('Not yet! Try again, or keep tapping Shuffle for a hint.'); return; }

    // right! the pictures turn once more and now spell the question
    busy = true;
    checkBtn.disabled = true;
    shuffleBtn.disabled = true;
    typeRow.hidden = true;
    hintBox.innerHTML = '';
    flipMsg.textContent = 'Yes!!! ♥';
    flipPhrase.textContent = '';
    flipGrid.classList.add('fast');
    cards.forEach((c, i) => flipTimers.push(setTimeout(() => c.classList.remove('flipped'), i * 40)));
    await sleep(cards.length * 40 + 950);
    arrangement = FLIP_LETTERS.slice();
    writeLetters();
    cards.forEach((c, i) => flipTimers.push(setTimeout(() => c.classList.add('flipped'), i * 70)));
    await sleep(cards.length * 70 + 950);
    solved = true;
    flipPhrase.classList.remove('mixed');
    flipPhrase.textContent = QUESTION;
    flipGrid.classList.add('solved');
    flipMsg.textContent = '';
    shuffleBtn.hidden = true;
    checkBtn.hidden = true;
    replayBtn.hidden = false;
    closeBtn.hidden = false;
    busy = false;
  }

  const writeLetters = () => cards.forEach((c, i) => { c.querySelector('.fc-back span').textContent = arrangement[i]; });

  function renderSlots() {
    const nx = placed.indexOf(-1);
    slotEls.forEach((s, i) => {
      s.textContent = placed[i] >= 0 ? arrangement[placed[i]] : '';
      s.classList.toggle('filled', placed[i] >= 0);
      s.classList.toggle('next', i === nx);
    });
    cards.forEach((c, i) => c.classList.toggle('used', placed.includes(i)));
    // no boxes yet: show what she tapped as a plain line
    if (!solved) {
      flipPhrase.textContent = slotsEl.hidden
        ? placed.filter((i) => i >= 0).map((i) => arrangement[i]).join(' ')
        : '';
    }
  }

  function mixed(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

     async function startPuzzle() {
    clearFlipTimers();
    shuffleCount = 0;
    hintBox.innerHTML = '';
    shuffleBtn.textContent = 'Shuffle ♥';
    typeRow.hidden = true;
    typeInput.value = '';
    solved = false;
    busy = true;
    placed = new Array(SOLUTION.length).fill(-1);
    slotsEl.hidden = true;
    slotsEl.classList.remove('wrong');
    slotsEl.classList.remove('grouped');
    flipPhrase.classList.add('mixed');
    flipGrid.classList.remove('solved');
    flipPhrase.textContent = '';
    flipMsg.textContent = 'What is hiding behind each picture?';
    flipActions.hidden = true;
    shuffleBtn.hidden = false;
    shuffleBtn.disabled = true;
    checkBtn.hidden = false;
    checkBtn.disabled = true;
    replayBtn.hidden = true;
    closeBtn.hidden = true;
    renderSlots();

    if (cards.some((c) => c.classList.contains('flipped'))) {
      flipGrid.classList.add('fast');
      cards.forEach((c) => c.classList.remove('flipped'));
      await sleep(1100);
    }
    do { arrangement = mixed(FLIP_LETTERS); } while (arrangement.join('') === SOLUTION);
    writeLetters();
    flipGrid.classList.remove('fast');

    cards.forEach((c, i) => flipTimers.push(setTimeout(() => c.classList.add('flipped'), FLIP_START + i * FLIP_GAP)));
    await sleep(FLIP_START + (cards.length - 1) * FLIP_GAP + 2800);
    flipMsg.textContent = 'Stuck? Tap Shuffle for a hint (as many times as you like).';
    typeRow.hidden = false;
    slotsEl.hidden = false;
    renderTyped();
    flipActions.hidden = false;
    shuffleBtn.disabled = false;
    checkBtn.disabled = false;
    busy = false;
  }

  // slide the letter cards from where they were (from[i] = old place of the card now at i)
  function glide(spots, from) {
    cards.forEach((card, i) => {
      const dx = spots[from[i]].left - spots[i].left, dy = spots[from[i]].top - spots[i].top;
      if (dx || dy) card.animate(
        [{ transform: `translate(${dx}px, ${dy}px)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }],
        { duration: 600, easing: 'ease-in-out' });
    });
  }

  function checkSolved() {
    const guess = placed.map((c) => arrangement[c]).join('');
    if (guess !== SOLUTION) {                                       // wrong: the boxes flash red
      slotsEl.classList.remove('wrong');
      void slotsEl.offsetWidth;
      slotsEl.classList.add('wrong');
      flipMsg.textContent = 'Not yet! Take a letter back, or keep shuffling.';
      if (navigator.vibrate) navigator.vibrate(150);
      return;
    }
    solved = true;
    slotsEl.hidden = true;
    flipPhrase.classList.remove('mixed');
    flipPhrase.textContent = QUESTION;
    flipGrid.classList.add('solved');
    flipMsg.textContent = '';
    hintBox.innerHTML = '';
    burst(flipPhrase);
    shuffleBtn.hidden = true;
    replayBtn.hidden = false;
    closeBtn.hidden = false;
  }

  // Shuffle: infinite. It mixes the letters that are NOT placed yet, and every shuffle gives a hint.
  function doShuffle() {
    if (busy || solved) return;
    const spots = cards.map((card) => card.getBoundingClientRect());
    const free = arrangement.map((_, i) => i).filter((i) => !placed.includes(i));
    if (free.length > 1) {
      const order = mixed(free);
      const next = arrangement.slice(), from = arrangement.map((_, i) => i);
      free.forEach((to, n) => { next[to] = arrangement[order[n]]; from[to] = order[n]; });
      arrangement = next;
      writeLetters();
      glide(spots, from);
    }
       shuffleCount++;
    slotsEl.classList.add('grouped');                      // the boxes spread into the words
    if (shuffleCount === SHUFFLES_BEFORE_HINTS) {          // (not used while SHUFFLES_BEFORE_HINTS = 0)
      slotsEl.hidden = false;
      renderSlots();
      renderTyped();
      flipMsg.textContent = 'Here are the boxes to help you: one box for every letter of the question.';
    } else if (shuffleCount > SHUFFLES_BEFORE_HINTS) {     // every shuffle gives a hint (infinite)
      const li = document.createElement('li');
      li.textContent = hintText(shuffleCount - SHUFFLES_BEFORE_HINTS - 1);
      hintBox.appendChild(li);
      hintBox.scrollTop = hintBox.scrollHeight;            // scrolls inside the hint box only, the page never jumps
    }
  }

  // tap a letter -> it goes into the next empty box. tap a filled box -> the letter goes back
  const canMove = () => !busy && !solved && !flipActions.hidden;
  function tapCard(i) {
    if (!canMove() || placed.includes(i)) return;
    const s = placed.indexOf(-1);
    if (s < 0) return;
    slotsEl.classList.remove('wrong');
    placed[s] = i;
    renderSlots();
    if (!placed.includes(-1)) checkSolved();
  }
  // (the letters are NOT tapped any more: she types in the box)

  // tap a filled box -> that letter goes back
  slotEls.forEach((s, i) => s.addEventListener('click', () => {
    if (!canMove() || placed[i] < 0) return;
    placed[i] = -1;
    slotsEl.classList.remove('wrong');
    renderSlots();
  }));

  // boxes hidden: tap the line of letters -> the last letter goes back
  flipPhrase.addEventListener('click', () => {
    if (!canMove() || !slotsEl.hidden) return;
    let k = placed.length - 1;
    while (k >= 0 && placed[k] < 0) k--;
    if (k >= 0) { placed[k] = -1; renderSlots(); }
  });

  function resetAsk() {
    askRun++;                                                // stops a scene that is still running
    clearFlipTimers();
    clearAskAnims();
    askReady = false;
    busy = false;
    askEnv.classList.remove('opened', 'ready');
    askEnvW.classList.remove('free', 'ready');
    askOwl.classList.remove('hit');
    askArrow.style.opacity = '0';
    askHint.hidden = true;
    flipStage.hidden = true;
    flipGrid.classList.remove('fast', 'solved');
    cards.forEach((c) => c.classList.remove('flipped'));
    flipPhrase.textContent = '';
    typeRow.hidden = true;
    flipActions.hidden = true;
  }

  function showAsk() { closeLetters(); resetAsk(); askEl.hidden = false; startOwl('ask'); }
  function closeAsk() { askEl.hidden = true; askRun++; clearFlipTimers(); clearAskAnims(); if (window.stopHunt) window.stopHunt(); }
  window.askOpen = () => { flipStage.hidden = false; startPuzzle(); };   // called when the envelope of the last owl is opened

  askEnv.addEventListener('click', () => {
    if (!askReady || askEnv.classList.contains('opened')) return;
    askEnv.classList.add('opened');                          // the flap opens, the letter rises
    askHint.hidden = true;
    flipTimers.push(setTimeout(() => { flipStage.hidden = false; startPuzzle(); }, 1500));
  });
  shuffleBtn.addEventListener('click', doShuffle);
  replayBtn.addEventListener('click', startPuzzle);
  closeBtn.addEventListener('click', closeAsk);

  // ---------- connect it to the other slides ----------
  const baseShowSlide = showSlide;
  showSlide = function (id) {
    baseShowSlide(id);                       // hides the old slides (and this one is not in its list)
    slide.hidden = id !== 'slide-final';
    if (id === 'slide-final') tick(); else { closeLetters(); closeAsk(); }
  };
})();



/* ==========================================================
   extras  (the owl + archer game, always at the very bottom of script.js)
   1) Archer + owl game: hold to stretch the bow, release to shoot
   2) Owl POPS when hit, then the envelope drops to the exact center
   3) Owl envelopes (startOwl(mode)):
        'blank'    : NOTHING is written on the envelope. Used after the house game,
                     then the typing game for CALCULATOR starts.
        'guess'    : the envelope says GUESS THE WORD (not used any more: the numbers fly to the center instead)
        'memories' : opens the calendar        'sleep' : the sleepcall pictures
        'tree'     : the tree of hearts (final slide)  [it used to be the Tower of Hanoi]
   4) Big full-screen cards (owl card + Feb 14 reminder)
   5) Calendar: no "next" arrow on the last picture
   6) Final slide: all 20 pictures inside the heart tree
   ========================================================== */
(function () {
  const $ = (id) => document.getElementById(id);

  const css = document.createElement('style');
  css.textContent = `
.cal-continue { display: none !important; }

/* ---- Feb 14 reminder: full screen ---- */
#remind-modal .sheet.remind { max-width: none; width: 100%; height: 100%; max-height: none; border: 0; border-radius: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6vh; padding: 6vw; }
#remind-modal .sheet .remind-text { margin: 0; min-height: 0; max-width: 1100px; font-size: clamp(2rem, 6vw, 4.6rem); line-height: 1.35; }
#remind-modal #remind-btn { padding: 16px 52px; font-size: clamp(1.4rem, 3.6vw, 2.4rem); }

/* ---- owl hunt ---- */
#hunt { position: fixed; inset: 0; z-index: 40; overflow: hidden; touch-action: none; cursor: crosshair; user-select: none; -webkit-user-select: none;
  background: radial-gradient(2px 2px at 12% 18%, #fff, transparent), radial-gradient(2px 2px at 78% 12%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 40% 36%, #fff, transparent), radial-gradient(2px 2px at 90% 52%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 22% 68%, #fff, transparent), radial-gradient(1.5px 1.5px at 62% 80%, #fff, transparent),
    linear-gradient(180deg, #05081a, #1b0b24 60%, #3a0d12); }
#hunt .h-owl, #hunt .h-env, #hunt .h-arrow, #hunt .h-bow { position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform; }
#hunt .h-owl { z-index: 3; }
#hunt .h-archer { position: absolute; bottom: 0; z-index: 4; pointer-events: none; }
#hunt .h-bow { z-index: 5; }
#hunt .h-env { z-index: 2; border-radius: 6px; background: linear-gradient(160deg, #e8d5a8, #c9ad78); box-shadow: 0 18px 16px rgba(0, 0, 0, .55);
  display: flex; align-items: flex-end; justify-content: center; padding-bottom: 7%; }
#hunt .h-env::before { content: ""; position: absolute; inset: 0 0 42% 0; clip-path: polygon(0 0, 100% 0, 50% 100%); background: linear-gradient(180deg, #d6bd86, #f1e2bc); }
#hunt .h-seal { position: absolute; left: 50%; top: 40%; width: 14%; aspect-ratio: 1; margin: -7% 0 0 -7%; border-radius: 50%; z-index: 2; font-style: normal; text-align: center;
  background: radial-gradient(circle at 35% 30%, #e04040, #7f0909 70%); color: #f6d36b; font-size: calc(var(--ew) * .07); line-height: calc(var(--ew) * .1); }
#hunt .h-env b { position: relative; z-index: 3; text-align: center; font-family: var(--font-display); font-size: calc(var(--ew) * .085); line-height: 1.2; color: var(--crimson-deep); }
#hunt .h-env.ready { pointer-events: auto; cursor: pointer; z-index: 6; animation: hGlow .9s ease-in-out infinite alternate; }
@keyframes hGlow { from { filter: drop-shadow(0 0 8px rgba(255, 90, 110, .6)); } to { filter: drop-shadow(0 0 30px rgba(255, 90, 110, 1)); } }
#hunt .h-env.open { transition: opacity .6s; opacity: 0; pointer-events: none; }
#hunt .h-arrow { z-index: 5; transform-origin: 100% 50%; filter: drop-shadow(0 0 6px rgba(255, 220, 160, .7)); }
#hunt .h-hint { display: none; position: absolute; left: 0; right: 0; top: 3vh; margin: 0; z-index: 6; text-align: center; font-style: italic; font-size: clamp(1.1rem, 3vw, 1.9rem); color: var(--gold); pointer-events: none; }
#hunt .h-skip { top: calc(12px + env(safe-area-inset-top)); bottom: auto; z-index: 50; }

/* pop effect */
#hunt .h-ring { position: absolute; z-index: 8; width: 120px; height: 120px; border-radius: 50%; border: 6px solid #fff3b0; box-shadow: 0 0 30px #ff3b57; pointer-events: none; }
#hunt .h-boom { position: absolute; z-index: 9; font-family: var(--font-display); font-weight: 700; font-style: normal; font-size: clamp(2.6rem, 9vw, 5.5rem); color: #fff3b0; text-shadow: 0 0 18px #ff3b57, 0 4px 0 #7f0f2e; pointer-events: none; }
#hunt .h-p { position: absolute; z-index: 8; pointer-events: none; font-style: normal; line-height: 1; }
#hunt .h-p.heart { font-size: 1.8rem; }
#hunt .h-p.feather { width: 10px; height: 24px; border-radius: 50% 50% 50% 50% / 70% 70% 30% 30%; background: linear-gradient(#e4c99a, #8a5f37); }
#hunt .h-p.spark { width: 12px; height: 12px; border-radius: 50%; background: radial-gradient(circle, #fff, #eeba30 60%, transparent 72%); }

/* big full-screen card */
#hunt .h-card { position: absolute; inset: 0; z-index: 20; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4vh; padding: 6vw; text-align: center; cursor: default;
  color: var(--ink); background: radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, .45), transparent 60%), linear-gradient(160deg, var(--parchment), var(--parchment-2)); animation: fadeIn .6s both; }
#hunt .h-card h2 { margin: 0; font-family: var(--font-display); font-weight: 700; font-size: clamp(2.4rem, 8vw, 6.5rem); line-height: 1.1; color: var(--crimson-deep); }
#hunt .h-card p { margin: 0; font-family: var(--font-display); font-size: clamp(1.3rem, 4vw, 3rem); letter-spacing: .05em; }
#hunt .h-btn { padding: 16px 48px; font-family: var(--font-display); font-weight: 700; font-style: normal; font-size: clamp(1.3rem, 3.4vw, 2.2rem); color: var(--gold); background: var(--crimson); border: 2px solid var(--gold); border-radius: 999px; cursor: pointer; }

/* ---- pictures hanging in the tree (tied with a string) ---- */
.fin-tree .tp { position: absolute; z-index: 3; width: 10.5%; aspect-ratio: 5 / 6; box-sizing: border-box; padding: .8% .8% 2.6%; background: #fdfaf3; border-radius: 2px;
  box-shadow: 0 8px 14px rgba(15, 30, 5, .5); transform-origin: 50% -22%; translate: -50% -50%; transform: rotate(var(--r)) scale(var(--k, 1));
  animation: tpIn .7s var(--d) backwards, tpSwing 5s var(--s) ease-in-out infinite alternate; }
.fin-tree .tp::before { content: ""; position: absolute; left: 50%; bottom: 100%; width: 1px; height: 18%; background: rgba(240, 228, 200, .9); }
.fin-tree .tp::after { content: ""; position: absolute; left: 50%; top: -5px; width: 7px; height: 14px; margin-left: -3.5px; border-radius: 2px; background: linear-gradient(90deg, #d9ad74, #a97b46); }
.fin-tree .tp:hover { --k: 1.9; z-index: 9; animation: none; }
.fin-tree .tp img { display: block; width: 100%; height: 100%; object-fit: cover; }
.fin-tree .tp.missing img { visibility: hidden; }
@keyframes tpIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes tpSwing { from { transform: rotate(calc(var(--r) - 2.5deg)); } to { transform: rotate(calc(var(--r) + 2.5deg)); } }
`;
  document.head.appendChild(css);

  /* ======================================================
     1) ARCHER + OWL GAME
     ====================================================== */
  const MODES = {
    // nothing is written on this envelope; after it opens, the caller's function runs (the typing game)
    blank:    { direct: true, go: () => {} },
    // the LAST owl (CAN I ASK YOU SOMETHING DENG?): she has to shoot it herself, then the envelope opens the flipping pictures
    ask:      { overlay: true, title: 'CAN I ASK YOU SOMETHING PO?', sub: '', auto: true, go: () => { if (window.askOpen) window.askOpen(); } },
    // nothing is written on this envelope; after it opens, the CALENDAR typing game starts
    guess:    { direct: true, go: () => startCalendarGuess() },
    memories: { title: 'OUR MEMORIES SO FAR', sub: 'STARTING OUR FIRST MEET AND COUNTING', btn: 'Open the calendar',
      go: () => showSlide('slide-memories') },
    sleep:    { title: 'OUR SLEEPCALL', sub: '', auto: true, go: () => showSleepcall() },
    // after the sleepcall pictures: the tree of hearts (this used to be the Tower of Hanoi)
    tree:     { title: 'ONE LAST THING...', sub: 'Every Memory, A Piece of My Heart', auto: true,
      go: () => showSlide('slide-final') },
  };

  let hunt = null;
  window.stopHunt = () => stopHunt();
  function stopHunt() {
    if (!hunt) return;
    cancelAnimationFrame(hunt.raf);
    if (hunt.off) hunt.off();
    hunt.el.remove();
    hunt = null;
  }

  const bounce = (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  };

  // startOwl(mode)            : the owl brings the envelope of that mode
  // startOwl(mode, afterOpen) : same, but afterOpen() runs when the envelope is opened
  function startOwl(mode, after) {
    stopHunt();
    if (window.courierStop) window.courierStop();                       // NEW (line 1)
    const M = MODES[mode] || MODES.memories;
    const go = typeof after === 'function' ? after : M.go;
    if (!M.overlay) showSlide('slide-bird');      // (the question owl flies over the tree slide)
    if (window.courierRun && window.courierRun(mode, M, go)) return;   // NEW (line 2)

    const owlHTML = document.querySelector('#slide-bird .owl-svg').outerHTML
      .replace(/gBody|gBelly|gEye|gWing|wingShape/g, (m) => 'h' + m);

    const el = document.createElement('div');
    el.id = 'hunt';
    el.innerHTML =
      `<div class="h-owl">${owlHTML}</div>
       <div class="h-env"><i class="h-seal">♥</i>${M.showLabel ? `<b>${M.label}</b>` : ''}</div>
       <svg class="h-archer" viewBox="0 0 100 150" width="100" height="150"><g stroke="#f1d9a3" stroke-width="5" stroke-linecap="round" fill="none"><line x1="50" y1="42" x2="50" y2="100"/><line x1="50" y1="100" x2="36" y2="146"/><line x1="50" y1="100" x2="64" y2="146"/><line x1="50" y1="54" x2="28" y2="68"/><line x1="50" y1="54" x2="72" y2="68"/></g><circle cx="50" cy="26" r="14" fill="#f1d9a3"/></svg>
       <svg class="h-bow" viewBox="-60 -60 120 120" width="120" height="120"><path d="M0,-46 Q30,0 0,46" stroke="#c79a66" stroke-width="6" fill="none" stroke-linecap="round"/><polyline class="h-str" points="0,-46 0,0 0,46" stroke="#fff3b0" stroke-width="2" fill="none"/></svg>
       <div class="h-arrow"><svg viewBox="0 0 170 24" width="100%" height="100%" preserveAspectRatio="none">
         <line x1="8" y1="12" x2="152" y2="12" stroke="#f1d9a3" stroke-width="4" stroke-linecap="round"/>
         <path d="M150 2 L170 12 L150 22 Z" fill="#e63946"/><path d="M2 12 L16 2 L26 2 L18 12 L26 22 L16 22 Z" fill="#ff758f"/></svg></div>
       <p class="h-hint"></p>
       ${M.direct ? '' : `<div class="h-card" hidden><h2>${M.title}</h2>${M.sub ? `<p>${M.sub}</p>` : ''}${M.btn ? `<button class="h-btn" type="button">${M.btn}</button>` : ''}</div>`}`;
    document.body.appendChild(el);

    const q = (s) => el.querySelector(s);
    const owlEl = q('.h-owl'), envEl = q('.h-env'), arEl = q('.h-arrow'), hint = q('.h-hint'), card = q('.h-card');
    const archerEl = q('.h-archer'), bowEl = q('.h-bow'), strEl = q('.h-str');
    let W = el.clientWidth, H = el.clientHeight;
    const ow = Math.max(190, Math.min(320, W * 0.34)), oh = ow * 220 / 300;
    const ew = ow * 0.7, eh = ew * 0.62, AL = 120;
    owlEl.style.width = ow + 'px';
    envEl.style.width = ew + 'px'; envEl.style.height = eh + 'px'; envEl.style.setProperty('--ew', ew + 'px');
    arEl.style.width = AL + 'px'; arEl.style.height = '17px';

    const now0 = performance.now();
    const S = { el, phase: 'in', t0: now0, last: now0, ox: -ow, oy: H * 0.28, wa: Math.random() * 6.28,
      ex: -ow, ey: 0, er: 0, ar: 'ready', ax: 0, ay: 0, aa: -Math.PI / 2, ba: -Math.PI / 2, tx: W / 2, ty: H * 0.3,
      fireT: 0, spd: 500, drawing: false, drawT0: 0, raf: 0 };
    hunt = S;

    const finish = () => { if (hunt !== S) return; stopHunt(); go(); };
    const btn = q('.h-btn');
    if (btn) btn.addEventListener('click', finish);

    const bowPos = () => ({ x: 70, y: H - 96 });   // the archer's hand (left side)
    const aim = () => {
      const b = bowPos();
      let a = Math.atan2(S.ty - b.y, S.tx - b.x);
      if (a > 0) a = -0.08;
      return Math.max(-1.75, Math.min(-0.08, a));
    };
    const power = (t) => S.drawing ? Math.min(1, (t - S.drawT0) / 900) : 0;

    function fire(t) {
      const b = bowPos(), p = power(t), pull = 6 + p * 50;
      S.aa = aim();
      S.ax = b.x + Math.cos(S.aa) * (AL - pull);
      S.ay = b.y + Math.sin(S.aa) * (AL - pull);
      S.spd = 460 + p * 260;
      S.fireT = t; S.ar = 'fly'; S.drawing = false;
    }

    // stretch the bow by holding, shoot by letting go
    el.addEventListener('pointermove', (e) => { S.tx = e.clientX; S.ty = e.clientY; });
    el.addEventListener('pointerdown', (e) => {
      S.tx = e.clientX; S.ty = e.clientY;
      if (S.phase === 'play' && S.ar === 'ready') { S.drawing = true; S.drawT0 = performance.now(); }
    });
    const up = () => { if (hunt === S && S.phase === 'play' && S.ar === 'ready' && S.drawing) fire(performance.now()); };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    S.off = () => { window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };

    envEl.addEventListener('click', () => {
      if (S.phase !== 'ready') return;
      S.phase = 'opened';
      hint.textContent = '';
      envEl.classList.remove('ready');
      envEl.classList.add('open');
      setTimeout(() => {
        if (hunt !== S) return;
        if (M.direct) { finish(); return; }          // no card, no words: straight to the next step
        card.hidden = false;
        if (M.auto) setTimeout(finish, 3200);
      }, 700);
    });

    // BOOM: ring, "POP!", feathers, hearts and sparks
    function pop(x, y) {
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
      const bm = mk('h-boom', 'POP!');
      bm.animate([
        { transform: 'translate(-50%,-50%) scale(.3) rotate(-10deg)', opacity: 1 },
        { transform: 'translate(-50%,-90%) scale(1.5) rotate(6deg)', opacity: 1, offset: 0.5 },
        { transform: 'translate(-50%,-130%) scale(1.6)', opacity: 0 }], { duration: 1100 }).onfinish = () => bm.remove();
      for (let i = 0; i < 32; i++) {
        const heart = i % 3 === 0, feather = i % 3 === 1;
        const p = mk('h-p ' + (heart ? 'heart' : feather ? 'feather' : 'spark'), heart ? '♥' : '');
        if (heart) p.style.color = ['#ff4d6d', '#ffd60a', '#ff9e00', '#fff'][i % 4];
        const ang = Math.random() * 6.283, d = 90 + Math.random() * 240;
        p.animate([
          { transform: 'translate(-50%,-50%) scale(.5)', opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(ang) * d}px),calc(-50% + ${Math.sin(ang) * d}px)) scale(1.2) rotate(${Math.round(Math.random() * 720 - 360)}deg)`, opacity: 0 }],
          { duration: 700 + Math.random() * 600, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => p.remove();
      }
    }

    function frame(t) {
      if (hunt !== S) return;
      const dt = Math.min(0.05, (t - S.last) / 1000);
      S.last = t;
      W = el.clientWidth; H = el.clientHeight;
      const b = bowPos();

      if (S.phase === 'in') {
        const p = Math.min(1, (t - S.t0) / 2400), e = 1 - Math.pow(1 - p, 3);
        S.ox = -ow + (W / 2 + ow) * e;
        S.oy = H * 0.28 + Math.sin(p * Math.PI * 2) * 10;
        S.ex = S.ox; S.ey = S.oy + oh * 0.5 + eh * 0.35;
        if (p >= 1) { S.phase = 'play'; hint.textContent = ''; }
      } else if (S.phase === 'play') {
        let vx = Math.cos(S.wa) * 60, vy = Math.sin(S.wa) * 40;
        S.wa += (Math.random() - 0.5) * dt * 5;
        if (S.ar === 'fly') {
          const dx = S.ox - S.ax, dy = S.oy - S.ay, d = Math.hypot(dx, dy) || 1, R = 300;
          if (d < R) {
            const s = 1 - d / R, ux = dx / d, uy = dy / d, px = -Math.sin(S.aa), py = Math.cos(S.aa);
            const side = Math.sign(dx * px + dy * py) || 1;
            vx += (ux * 0.7 + px * side * 0.9) * 240 * (0.35 + s);
            vy += (uy * 0.7 + py * side * 0.9) * 240 * (0.35 + s);
          }
        }
        const sp = Math.hypot(vx, vy);
        if (sp > 340) { vx *= 340 / sp; vy *= 340 / sp; }
        S.ox += vx * dt; S.oy += vy * dt;
        const minX = ow * 0.45, maxX = W - ow * 0.45, minY = oh * 0.5 + 10, maxY = H * 0.6;
        if (S.ox < minX || S.ox > maxX || S.oy < minY || S.oy > maxY) {
          S.ox = Math.max(minX, Math.min(maxX, S.ox));
          S.oy = Math.max(minY, Math.min(maxY, S.oy));
          S.wa = Math.atan2(H * 0.3 - S.oy, W / 2 - S.ox);
        }

        if (S.ar === 'fly') {
          // the arrow flies STRAIGHT (no steering after the shot)
          S.ax += Math.cos(S.aa) * S.spd * dt;
          S.ay += Math.sin(S.aa) * S.spd * dt;
          const hitR = ow * 0.38;
          const hit = [[S.ax, S.ay], [S.ax - Math.cos(S.aa) * 45, S.ay - Math.sin(S.aa) * 45]]
            .some(([x, y]) => Math.hypot(x - S.ox, y - S.oy) < hitR);
          if (hit) {
            S.phase = 'hit'; S.t0 = t; S.fx = S.ex; S.fy = S.ey;
            arEl.style.opacity = '0';
            hint.textContent = '';
            pop(S.ox, S.oy);                 // BOOM
            owlEl.style.display = 'none';    // the owl pops away
          } else if (t - S.fireT > 3800 || S.ax < -60 || S.ax > W + 60 || S.ay < -60 || S.ay > H + 60) {
            S.ar = 'ready';
          }
        }
        if (S.phase === 'play') { S.ex = S.ox; S.ey = S.oy + oh * 0.5 + eh * 0.35; }
      } else if (S.phase === 'hit') {
        // the envelope falls to the exact center of the screen
        const p = Math.min(1, (t - S.t0) / 1300), cx = W / 2, cy = H / 2;
        S.ex = S.fx + (cx - S.fx) * p;
        S.ey = S.fy + (cy - S.fy) * bounce(p);
        S.er = Math.sin(p * 9) * 14 * (1 - p);
        if (p >= 1) {
          S.phase = 'ready'; S.er = 0; S.ex = cx; S.ey = cy;
          envEl.classList.add('ready');
          hint.textContent = '';
        }
      } else if (S.phase === 'ready') {
        S.ex = W / 2; S.ey = H / 2;           // stays in the center when the window changes
      }

      // aim + stretch
      if (S.ar === 'ready' && S.phase !== 'hit') { S.aa = aim(); S.ba = S.aa; }
      const pull = S.ar === 'ready' ? 6 + power(t) * 50 : 0;
      if (S.ar === 'ready') {
        S.ax = b.x + Math.cos(S.aa) * (AL - pull);
        S.ay = b.y + Math.sin(S.aa) * (AL - pull);
      }

      // draw
      owlEl.style.transform = `translate(${S.ox - ow / 2}px,${S.oy - oh / 2}px)`;
      envEl.style.transform = `translate(${S.ex - ew / 2}px,${S.ey - eh / 2}px) rotate(${S.er || 0}deg)`;
      archerEl.style.left = '20px';
      bowEl.style.transform = `translate(${b.x - 60}px,${b.y - 60}px) rotate(${S.ba}rad)`;
      strEl.setAttribute('points', `0,-46 ${-pull},0 0,46`);
      arEl.style.transform = `translate(${S.ax - AL}px,${S.ay - 8}px) rotate(${S.aa}rad)`;
      S.raf = requestAnimationFrame(frame);
    }
    S.raf = requestAnimationFrame(frame);
  }
  window.startOwl = startOwl;

  $('sc-continue').addEventListener('click', (e) => { e.stopImmediatePropagation(); startOwl('tree'); }, true);

  const cc = $('cal-continue');
  let went = false;
  new MutationObserver(() => {
    if (!cc.hidden && !went) { went = true; setTimeout(() => startOwl('sleep'), 900); }
  }).observe(cc, { attributes: true, attributeFilter: ['hidden'] });

  /* ======================================================
     5) Calendar picture arrows: no "next" on the last picture
     ====================================================== */
  const dots = $('pol-dots');
  function arrows() {
    const kids = [...dots.children], on = kids.findIndex((i) => i.classList.contains('on'));
    $('pol-next').style.visibility = kids.length && on === kids.length - 1 ? 'hidden' : 'visible';
    $('pol-prev').style.visibility = on === 0 ? 'hidden' : 'visible';
  }
  new MutationObserver(arrows).observe(dots, { childList: true });
  arrows();

  
    const tree = document.getElementById('fin-tree');
  if (tree) {
    // the 20 pictures hang in the shape of a HEART (spaced evenly along a heart curve)
    const COUNT = 20, SAMPLES = 800, TWO_PI = Math.PI * 2;
    const hx = (t) => 16 * Math.pow(Math.sin(t), 3);
    const hy = (t) => 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const acc = [0];
    for (let i = 1; i <= SAMPLES; i++) {
      const a = (i - 1) / SAMPLES * TWO_PI, b = i / SAMPLES * TWO_PI;
      acc.push(acc[i - 1] + Math.hypot(hx(b) - hx(a), hy(b) - hy(a)));
    }
    for (let n = 0; n < COUNT; n++) {
      const want = acc[SAMPLES] * n / COUNT;
      let i = 1;
      while (i < SAMPLES && acc[i] < want) i++;
      const t = i / SAMPLES * TWO_PI;
      const x = 50 + hx(t) * 2.35, y = 36.2 - hy(t) * 2.35;
      const d = document.createElement('div');
      d.className = 'tp';
      d.style.cssText =
        `left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--r:${((Math.random() - 0.5) * 9).toFixed(1)}deg;` +
        `--d:${(0.3 + n * 0.08).toFixed(2)}s;--s:${(-Math.random() * 5).toFixed(2)}s`;
      const img = new Image();
      img.alt = `Picture ${n + 1}`;
      img.draggable = false;
      img.onerror = () => d.classList.add('missing');
      img.src = lastPic(n + 1);
      d.appendChild(img);
      tree.appendChild(d);
    }
  }
  /* ======================================================
     7) Sleepcall: after the LAST picture the owl comes by itself
        (no Next slide button, no "next" arrow on the last picture)
     ====================================================== */
  const scCss = document.createElement('style');
  scCss.textContent = '#sc-continue { display: none !important; }';
  document.head.appendChild(scCss);

  const scCount = $('sc-count');
  let scTimer = null;
  new MutationObserver(() => {
    clearTimeout(scTimer);
    const m = /(\d+)\D+(\d+)/.exec(scCount.textContent);
    const last = !!m && m[1] === m[2];
    $('sc-next').style.visibility = last ? 'hidden' : 'visible';
    if (last) {
      scTimer = setTimeout(() => {
        if (!$('slide-sleep').hidden) startOwl('tree');   // owl brings the envelope to the tree of hearts
      }, 3500);
    }
  }).observe(scCount, { childList: true, characterData: true, subtree: true });
})();

;
/* ==========================================================
   GUESS THE WORD  (used by the calendar word AND by horror.js for the CALCULATOR word)

   window.guessGame({
     word:   'CALCULATOR',            // the word to guess
     title:  'GUESS THE WORD',
     msg:    'text under the title',
     hints:  ['hint 1', 'hint 2'],    // one hint per Shuffle
     fronts: ['12', '45', ...],       // optional: what is written on the front of each tile
                                      //   (the tiles flip over and show the letters behind them)
     from:   [rect, rect, ...],       // optional: where each tile starts (they fly to the center)
     final:  'I MADE A CALCULATOR FOR MY BABY',   // optional big text after the right answer
     onDone: () => {}                 // called when she is right (and tapped Continue)
   });

   - the user TYPES the word (phone keyboard or computer keyboard)
   - the empty boxes are visible from the start and fill as she types
   - when a letter is typed, its tile disappears (it comes back if she deletes the letter)
   - a wrong word makes the letters SHAKE (red)
   - Shuffle is INFINITE and every Shuffle gives a hint
     (after the written hints are used up, it slowly reveals the first letters)
   ========================================================== */
(function () {
  const css = document.createElement('style');
  css.textContent = `
#gg { position: fixed; inset: 0; z-index: 80; overflow-y: auto; display: flex;
  padding: max(16px, env(safe-area-inset-top)) 14px max(20px, env(safe-area-inset-bottom));
  background:
    radial-gradient(ellipse at 50% -10%, rgba(238, 186, 48, .22), transparent 55%),
    radial-gradient(ellipse at 50% 110%, rgba(127, 9, 9, .5), transparent 60%),
    var(--night, #120a0c);
  color: var(--parchment, #f1e3c0); font-family: var(--font-body, Georgia, serif);
  animation: ggFade .4s both; }
@keyframes ggFade { from { opacity: 0; } to { opacity: 1; } }
#gg[hidden] { display: none; }
.gg-box { margin: auto; width: min(100%, 580px); display: flex; flex-direction: column; gap: 14px; text-align: center; }
.gg-title { margin: 0; font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(1.7rem, 7vw, 2.7rem); letter-spacing: .05em; color: var(--gold, #eeba30); text-shadow: 0 0 18px rgba(238, 186, 48, .4); }
.gg-msg { margin: 0; font-style: italic; font-size: clamp(1rem, 3.4vw, 1.25rem); line-height: 1.4; color: var(--parchment-2, #e4d1a2); }

.gg-tiles { display: flex; justify-content: center; gap: clamp(3px, 1.2vw, 8px); margin: 4px 0; }
.gg-tile { flex: 0 1 68px; min-width: 0; aspect-ratio: 1; perspective: 600px; }
.gg-in { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 1.1s cubic-bezier(.45, .05, .25, 1); }
.gg-tile.flipped .gg-in { transform: rotateY(180deg); }
.gg-front, .gg-back { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; border-radius: 8px;
  backface-visibility: hidden; -webkit-backface-visibility: hidden; font-family: var(--font-display, Georgia, serif); font-weight: 700; }
.gg-front { background: linear-gradient(160deg, var(--crimson, #7f0909), var(--crimson-deep, #5a0606)); border: 2px solid var(--gold, #eeba30); color: var(--gold, #eeba30); font-size: clamp(1rem, 4.2vw, 1.5rem); box-shadow: 0 3px 0 #1a0b07; }
.gg-back { transform: rotateY(180deg); background: linear-gradient(160deg, #f3e2b4, #dcc184); border: 1.5px solid #8a6a2a; color: var(--ink, #2a1a0a); font-size: clamp(1.4rem, 6vw, 2.1rem); box-shadow: 0 3px 0 #7a5a22; }

.gg-slotswrap { position: relative; width: 100%; cursor: text; }
.gg-slots { display: flex; justify-content: center; gap: 6px; }
.gg-slots span { flex: 1 1 0; min-width: 0; max-width: 54px; aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
  border: 1.5px dashed var(--gold-soft, #c99a2e); border-radius: 6px; background: rgba(0, 0, 0, .35);
  font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(1rem, 5.4vw, 1.7rem); color: var(--gold, #eeba30); }
.gg-slots span.filled { border-style: solid; background: linear-gradient(160deg, #f3e2b4, #dcc184); color: var(--ink, #2a1a0a); box-shadow: 0 2px 0 #7a5a22; }
.gg-slots span.cur { border-color: #fff3b0; box-shadow: 0 0 12px rgba(238, 186, 48, .8); }
.gg-slots.wrong span { border-color: #ff6b57; background: linear-gradient(160deg, #ffb4a8, #ff8a78); color: #5a0606; animation: ggShake .5s; }
.gg-slots.solved span { background: linear-gradient(160deg, #ffe58a, var(--gold, #eeba30)); border-color: #fff2bf; color: var(--ink, #2a1a0a); box-shadow: 0 0 14px rgba(238, 186, 48, .85); animation: ggPop .5s both; }
@keyframes ggShake { 0%, 100% { transform: translateX(0); } 15% { transform: translateX(-9px) rotate(-3deg); } 35% { transform: translateX(9px) rotate(3deg); } 55% { transform: translateX(-7px) rotate(-2deg); } 75% { transform: translateX(6px) rotate(2deg); } }
@keyframes ggPop { 0% { transform: scale(.8); } 60% { transform: scale(1.14); } 100% { transform: scale(1); } }
.gg-input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; font-size: 16px; border: 0; background: transparent; color: transparent; caret-color: transparent; cursor: text; }

.gg-status { margin: 0; min-height: 1.5em; font-style: italic; font-size: 1.05rem; color: var(--parchment-2, #e4d1a2); }
.gg-status.bad { color: #ff9d8a; }
.gg-status.good { color: var(--gold, #eeba30); }
.gg-actions { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
.gg-btn { padding: 11px 26px; font-family: var(--font-body, Georgia, serif); font-size: 1.1rem; font-style: italic; color: var(--gold, #eeba30);
  background: var(--crimson, #7f0909); border: 1.5px solid var(--gold, #eeba30); border-radius: 999px; cursor: pointer; touch-action: manipulation; }
.gg-btn:hover { filter: brightness(1.2); }
.gg-btn:disabled { opacity: .4; cursor: not-allowed; }
.gg-btn:focus-visible { outline: 3px solid var(--gold, #eeba30); outline-offset: 2px; }
.gg-hints { list-style: none; margin: 0; padding: 0; max-height: 26vh; overflow-y: auto; text-align: left; font-size: clamp(.95rem, 3vw, 1.15rem); line-height: 1.5; }
.gg-hints li { padding: 4px 10px; margin-bottom: 4px; border-radius: 6px; background: rgba(238, 186, 48, .08); }
.gg-hints li::before { content: "💡 "; }
.gg-hints li.new { background: rgba(238, 186, 48, .22); animation: ggPop .5s both; }

.gg-final { margin: auto; display: flex; flex-direction: column; align-items: center; gap: 28px; text-align: center; padding: 20px; }
.gg-final[hidden] { display: none; }
.gg-final h1 { margin: 0; font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(2rem, 9vw, 5rem); line-height: 1.15; letter-spacing: .05em;
  color: var(--gold, #eeba30); text-shadow: 0 0 28px rgba(238, 186, 48, .6); animation: ggPop .8s both; }
.gg-final .gg-btn { font-size: 1.3rem; padding: 14px 40px; }
/* the 8 number boxes: same look as the checked boxes, then they flip to show a letter */
.gg-tiles.gg-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(2, auto); grid-auto-flow: column; gap: 10px; width: 100%; }
.gg-grid .gg-tile { flex: none; width: auto; aspect-ratio: 3 / 2; }
.gg-grid .gg-front { background: linear-gradient(180deg, var(--crimson, #7f0909), var(--crimson-deep, #5a0606)); border: 1.5px solid var(--gold, #eeba30); color: var(--parchment, #f1e3c0);
  font-size: clamp(1.1rem, 4.6vw, 1.7rem); box-shadow: 0 3px 8px rgba(0, 0, 0, .45); }
.gg-grid .gg-back { color: var(--crimson-deep, #5a0606); font-size: clamp(1.8rem, 7.5vw, 2.8rem); }
/* a tile whose letter was typed disappears (it comes back if she deletes the letter) */
.gg-tile { transition: opacity .25s ease, transform .25s ease; }
.gg-tile.used { opacity: 0; transform: scale(.6); pointer-events: none; }
@media (prefers-reduced-motion: reduce) { #gg *, #gg { animation: none !important; } }
`;
  document.head.appendChild(css);

  let cur = null;

  const mix = (a) => {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };

  window.guessGame = function (opts) {
    if (cur) cur.destroy();

    const word = String(opts.word).toUpperCase();
    const N = word.length;
    const hints = opts.hints || [];
    const fronts = opts.fronts || null;

    const el = document.createElement('div');
    el.id = 'gg';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Guess the word');
    el.innerHTML = `
      <div class="gg-box">
        <h2 class="gg-title"></h2>
        <p class="gg-msg"></p>
        <div class="gg-tiles" aria-label="Letter tiles"></div>
        <div class="gg-slotswrap">
          <div class="gg-slots" aria-hidden="true"></div>
          <input class="gg-input" type="text" inputmode="text" autocapitalize="characters" autocomplete="off"
                 autocorrect="off" spellcheck="false" maxlength="${N}" aria-label="Type your guess (${N} letters)" disabled>
        </div>
        <p class="gg-status" role="status" aria-live="polite"></p>
        <div class="gg-actions">
          <button class="gg-btn" type="button" data-a="check" disabled>Check</button>
          <button class="gg-btn" type="button" data-a="shuffle" disabled>Shuffle + hint</button>
        </div>
        <ul class="gg-hints" aria-live="polite"></ul>
      </div>
      <div class="gg-final" hidden>
        <h1></h1>
        <button class="gg-btn" type="button">Continue</button>
      </div>`;
    document.body.appendChild(el);

    const q = (s) => el.querySelector(s);
    const box = q('.gg-box'), finalEl = q('.gg-final');
    const tilesEl = q('.gg-tiles'), slotsEl = q('.gg-slots'), input = q('.gg-input');
    if (opts.from) tilesEl.classList.add('gg-grid');   // same 4 x 2 layout as the number boxes
    const status = q('.gg-status'), hintList = q('.gg-hints');
    const checkBtn = q('[data-a="check"]'), shuffleBtn = q('[data-a="shuffle"]');
    q('.gg-title').textContent = opts.title || 'GUESS THE WORD';
    q('.gg-msg').textContent = opts.msg || `Type the ${N}-letter word. Stuck? Tap Shuffle for a hint.`;

    const timers = [];
    let ready = false, solved = false, focused = false, hintN = 0;

    // ----- slots (the empty boxes are visible from the start; they show what is typed) -----
    const slotEls = Array.from({ length: N }, () => slotsEl.appendChild(document.createElement('span')));
    function renderSlots() {
      const v = input.value;
      slotEls.forEach((s, i) => {
        s.textContent = v[i] || '';
        s.classList.toggle('filled', !!v[i]);
        s.classList.toggle('cur', focused && !solved && i === Math.min(v.length, N - 1));
      });
    }

    // ----- tiles (scrambled letters, optionally flipping over numbers) -----
    let first, tries = 0;
    do { first = mix(word.split('')); } while (first.join('') === word && ++tries < 50);
    let tiles = first.map((ch, i) => {
      const t = document.createElement('div');
      t.className = 'gg-tile';
      t.innerHTML = '<div class="gg-in"><div class="gg-front"></div><div class="gg-back"></div></div>';
      t.querySelector('.gg-back').textContent = ch;
      t.querySelector('.gg-front').textContent = fronts ? (fronts[i] !== undefined ? fronts[i] : '?') : '';
      if (!fronts) t.classList.add('flipped');
      tilesEl.appendChild(t);
      return { el: t, ch };
    });

    function enable() {
      ready = true;
      input.disabled = false;
      checkBtn.disabled = false;
      shuffleBtn.disabled = false;
      status.textContent = '';
      status.className = 'gg-status';
      try { input.focus({ preventScroll: true }); } catch (e) {}
    }

    // the numbers fly from where they were (opts.from) to the center, one after another
    const lead = opts.from ? 1500 : 500;               // wait for the flight before flipping
    if (opts.from) {
      tiles.forEach((t, i) => {
        const a = opts.from[i], b = t.el.getBoundingClientRect();
        if (!a || !b.width) return;
        const dx = (a.left + a.width / 2) - (b.left + b.width / 2);
        const dy = (a.top + a.height / 2) - (b.top + b.height / 2);
        t.el.animate(
          [{ transform: `translate(${dx}px, ${dy}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0.9 },
           { transform: 'none', opacity: 1 }],
          { duration: 1000, delay: i * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      });
    }

    if (fronts) {
      status.textContent = opts.from ? 'The numbers are moving to the center…' : 'Look what is hiding behind the numbers…';
      tiles.forEach((t, i) => timers.push(setTimeout(() => t.el.classList.add('flipped'), lead + i * 380)));
      timers.push(setTimeout(() => { status.textContent = 'Look what is hiding behind the numbers…'; }, lead));
      timers.push(setTimeout(enable, lead + N * 380 + 1200));
    } else {
      enable();
    }

    function say(text, type) {
      status.textContent = text;
      status.className = 'gg-status' + (type ? ' ' + type : '');
    }

    // ----- Shuffle: infinite, one hint every time -----
    function nextHint() {
      let text;
      if (hintN < hints.length) {
        text = hints[hintN];
      } else {
        const k = Math.min(Math.max(1, N - 2), 1 + (hintN - hints.length));
        text = `It starts with ${word.slice(0, k)}…`;
      }
      const li = document.createElement('li');
      li.className = 'new';
      li.textContent = `Hint ${hintN + 1}: ${text}`;
      hintList.querySelectorAll('li.new').forEach((n) => n.classList.remove('new'));
      hintList.appendChild(li);
      hintList.scrollTop = hintList.scrollHeight;
      hintN++;
    }

    // ----- the tiles whose letters were typed disappear -----
    // (a letter that appears twice hides two tiles; if she deletes a letter the tile comes back)
    function updateUsed() {
      const pool = input.value.split('');
      tiles.forEach((t) => {
        const i = pool.indexOf(t.ch);
        if (i >= 0) { pool.splice(i, 1); t.el.classList.add('used'); }
        else t.el.classList.remove('used');
      });
    }

    function doShuffle() {
      if (!ready || solved) return;
      const oldOrder = tiles.map((t) => t.ch).join('');
      let next, n = 0;
      do { next = mix(tiles); } while ((next.map((t) => t.ch).join('') === oldOrder || next.map((t) => t.ch).join('') === word) && ++n < 60);
      tiles.forEach((t) => { t.r = t.el.getBoundingClientRect(); });
      tiles = next;
      tiles.forEach((t) => tilesEl.appendChild(t.el));
      tiles.forEach((t) => {
        const r = t.el.getBoundingClientRect(), dx = t.r.left - r.left, dy = t.r.top - r.top;
        if (dx || dy) t.el.animate(
          [{ transform: `translate(${dx}px, ${dy}px) rotate(-10deg)` }, { transform: 'none' }],
          { duration: 650, easing: 'ease-in-out' });
      });
      updateUsed();
      nextHint();
      say('Shuffled! Read the new hint below.', '');
    }

    // ----- typing and checking -----
    function wrong(text) {
      slotsEl.classList.remove('wrong');
      void slotsEl.offsetWidth;                       // restart the shake
      slotsEl.classList.add('wrong');
      timers.push(setTimeout(() => slotsEl.classList.remove('wrong'), 700));
      say(text, 'bad');
      if (navigator.vibrate) navigator.vibrate(150);
    }

    function success() {
      solved = true;
      input.disabled = true; checkBtn.disabled = true; shuffleBtn.disabled = true;
      slotsEl.classList.remove('wrong');
      slotsEl.classList.add('solved');
      renderSlots();
      say('Yes! That is the word!', 'good');
      try { if (typeof burst === 'function') burst(slotsEl); } catch (e) {}
      if (opts.final) {
        timers.push(setTimeout(() => {
          box.hidden = true;
          finalEl.hidden = false;
          finalEl.querySelector('h1').textContent = opts.final;
          try { if (typeof burst === 'function') burst(finalEl.querySelector('h1')); } catch (e) {}
        }, 1300));
      } else {
        timers.push(setTimeout(done, 1700));
      }
    }

    function check() {
      if (!ready || solved) return;
      const v = input.value;
      if (v.length < N) { wrong(`The word has ${N} letters. You typed ${v.length}.`); return; }
          if (v === word) success();
      else {
        wrong('Not that word. Try again, or tap Shuffle for another hint.');
        timers.push(setTimeout(() => {          // clear the boxes so she can type again (no deleting one by one)
          if (solved || input.value !== v) return;
          input.value = '';
          renderSlots();
          updateUsed();                         // the letter tiles come back
        }, 700));
      }
    }

    input.addEventListener('input', () => {
      // only the letters on the tiles work, and only as many times as they appear
      const pool = word.split('');
      let refused = '';
      input.value = input.value.toUpperCase().replace(/[^A-Z]/g, '').split('').filter((c) => {
        const i = pool.indexOf(c);
        if (i < 0) { refused = c; return false; }
        pool.splice(i, 1);
        return true;
      }).join('').slice(0, N);
      if (refused) say(word.includes(refused) ? `No more ${refused} left in the letters.` : `There is no ${refused} in the letters.`, 'bad');
      else say('', '');
      renderSlots();
      updateUsed();                                  // the typed letters disappear from the tiles
      if (input.value.length === N) check();
    });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    input.addEventListener('focus', () => { focused = true; renderSlots(); });
    input.addEventListener('blur', () => { focused = false; renderSlots(); });
    q('.gg-slotswrap').addEventListener('click', () => { if (!input.disabled) input.focus(); });
    checkBtn.addEventListener('click', check);
    shuffleBtn.addEventListener('click', doShuffle);

    // a key pressed anywhere goes to the box (computer)
    const onKey = (e) => {
      if (!ready || solved || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.activeElement !== input && (/^[a-z]$/i.test(e.key) || e.key === 'Backspace')) input.focus();
    };
    document.addEventListener('keydown', onKey);

    function done() {
      const cb = opts.onDone;
      destroy();
      if (cb) cb();
    }
    finalEl.querySelector('.gg-btn').addEventListener('click', done);

    function destroy() {
      timers.forEach(clearTimeout);
      document.removeEventListener('keydown', onKey);
      el.remove();
      if (cur && cur.el === el) cur = null;
    }

    renderSlots();
    cur = { el, destroy };
  };
})();


/* ==========================================================
   FULL SCREEN while a game is on (owl game, guess-the-word game)
   - the browser goes full screen by itself when a game starts (if it allows it)
   - any tap inside a game also does it (browsers need a tap)
   - a small button (top left) switches full screen on / off
   ========================================================== */
(function fullScreenGames() {
  const root = document.documentElement;
  const can = !!(root.requestFullscreen && document.fullscreenEnabled);
  function goFull() {
    try {
      if (can && !document.fullscreenElement) {
        const p = root.requestFullscreen();
        if (p && p.catch) p.catch(() => {});
      }
    } catch (e) {}
  }
  const css = document.createElement('style');
  css.textContent = `.fs-btn { position: absolute; top: calc(10px + env(safe-area-inset-top)); left: 10px; z-index: 60; width: 44px; height: 44px; padding: 0; border-radius: 50%;
  font-size: 1.35rem; line-height: 1; color: #fff; background: rgba(0, 0, 0, .5); border: 1px solid rgba(255, 255, 255, .45); cursor: pointer; }
.fs-btn:hover { background: rgba(0, 0, 0, .75); }`;
  document.head.appendChild(css);

  const games = '#hunt, #gg';
  function decorate(el) {
    if (!can || el.querySelector(':scope > .fs-btn')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fs-btn';
    b.setAttribute('aria-label', 'Full screen');
    const icon = () => { b.textContent = document.fullscreenElement ? '✕' : '⛶'; };
    icon();
    b.addEventListener('pointerdown', (e) => e.stopPropagation());
    b.addEventListener('click', () => {
      try { if (document.fullscreenElement) document.exitFullscreen(); else goFull(); } catch (e) {}
    });
    document.addEventListener('fullscreenchange', icon);
    el.appendChild(b);
  }
  new MutationObserver((list) => {
    for (const m of list) m.addedNodes.forEach((n) => {
      if (n.nodeType === 1 && n.matches && n.matches(games)) { goFull(); decorate(n); }
    });
  }).observe(document.body, { childList: true });

  // browsers only allow full screen after a tap: the first tap inside a game does it
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest && e.target.closest(games)) goFull();
  }, true);
})();


/* ==========================================================
   Letters: the "1 / 20" counter and the little arrows are gone.
   One ribbon button goes on to the next letter (the last one goes on to the owl).
   The last owl is shot by the player (the archer game) like all the others.
   ========================================================== */
(function ribbonAndAsk() {
  const css = document.createElement('style');
  css.textContent = `
#fl-prev, #fl-num { display: none !important; }
.fl-nav { justify-content: center !important; }
#fl-next { width: auto !important; height: auto !important; min-width: 0 !important; padding: 14px 54px 14px 40px !important; border: 0 !important; border-radius: 0 !important;
  font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(1.05rem, 2.6vw, 1.4rem) !important; letter-spacing: .05em; color: #fff !important; cursor: pointer;
  background: linear-gradient(#f0505f, #b0122b) !important; filter: drop-shadow(0 4px 6px rgba(120, 10, 30, .45));
  clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 18px 50%); }
@keyframes letterShake {
  0%, 100% { transform: translateX(0) rotate(0); }
  15% { transform: translateX(-8px) rotate(-7deg); } 30% { transform: translateX(8px) rotate(7deg); }
  45% { transform: translateX(-6px) rotate(-5deg); } 60% { transform: translateX(6px) rotate(5deg); }
  75% { transform: translateX(-3px) rotate(-2deg); } 90% { transform: translateX(3px) rotate(2deg); }
}
.flip-type { display: flex; gap: 8px; width: min(94vw, 560px); margin: 6px 0; }
.flip-type[hidden] { display: none; }
.flip-type-input { flex: 1; min-width: 0; padding: 12px 18px; font-size: clamp(1rem, 2.6vw, 1.3rem); letter-spacing: .06em; text-transform: uppercase; color: #5b0d0d; background: #fffbe9; border: 2px solid #e63946; border-radius: 999px; outline: none; }
.flip-type-input:focus { box-shadow: 0 0 0 3px rgba(230, 57, 70, .3); }
.flip-type-go { background: #e63946 !important; color: #fff !important; border-color: #fff !important; }
.flip-type.wrong .flip-type-input { animation: letterShake .6s both; border-color: #b00020; background: #ffe3e6; }
.flip-grid.wrong .fc-back span { display: inline-block; animation: letterShake .65s both; }
.flip-grid .fc { cursor: default; }
#fl-next[hidden] { display: none !important; }
#fl-next.pop { animation: pop .5s both; }
#fl-next:hover { background: linear-gradient(#ff6573, #c4152f) !important; }
.ask-owl, .ask-envw, .ask-arrow, .ask-hint { display: none !important; }
#hunt .h-env b { position: absolute; left: 0; right: 0; bottom: 7%; opacity: 0; transition: opacity .6s; font-size: calc(var(--ew) * .066) !important; }
#hunt .h-env.ready b { opacity: 1; }
`;
  document.head.appendChild(css);
})();

/* ==========================================================
   SWEET PROPOSAL THEME + tiles disappear while she types
   ========================================================== */
(function sweetAsk() {
  const css = document.createElement('style');
  css.textContent = `
.flip-stage { background: radial-gradient(ellipse at 50% 0%, #fff8f0, transparent 60%), linear-gradient(160deg, #ffeef3, #ffd3e1 55%, #f9b8cf) !important; }
.flip-stage > *:not(.lv-heart) { position: relative; z-index: 1; }
.flip-msg { font-family: var(--font-hand, cursive) !important; font-style: normal !important; font-weight: 700; font-size: clamp(1.5rem, 3.6vw, 2.4rem) !important; color: #a3254b !important; text-shadow: 0 2px 0 rgba(255, 255, 255, .8); }

/* the pictures and their letters */
.fc-front { border: 3px solid #fff; box-shadow: 0 8px 18px rgba(190, 50, 90, .3); }
.fc-back { background: linear-gradient(160deg, #fffaf3, #ffe3ea) !important; border: 2px solid #f4b3c5 !important; box-shadow: 0 8px 18px rgba(190, 50, 90, .3); }
.fc-back span { color: #c2185b !important; text-shadow: none !important; }
.flip-grid.solved .fc-back { background: linear-gradient(160deg, #fff1b8, #f6c453) !important; border-color: #fff !important; }
.flip-grid.solved .fc-back span { color: #8a1c3c !important; }

/* a typed letter makes its tile disappear (it comes back if she deletes it) */
.flip-grid .fc { transition: opacity .25s ease, transform .25s ease; }
.flip-grid .fc.used { opacity: 0; transform: scale(.6); pointer-events: none; }

/* the typing box is invisible: she types straight into the empty boxes */
.flip-stage .flip-type.flip-type { position: absolute; left: 50%; top: 0; width: 1px; height: 1px; margin: 0; opacity: 0; overflow: hidden; pointer-events: none; }
.flip-stage .flip-type.flip-type .flip-type-input { font-size: 16px; }
.flip-slots { cursor: text; }

/* typing box + buttons */
.flip-type-input { border-color: #f08aa8 !important; background: #fffafc !important; color: #8a1c3c !important; }
.flip-type-input:focus { box-shadow: 0 0 0 4px rgba(240, 138, 168, .35) !important; }
.flip-actions .pill, .flip-type-go { background: linear-gradient(#ff7fa3, #e63a6b) !important; color: #fff !important; border: 2px solid #fff !important; box-shadow: 0 6px 14px rgba(200, 40, 90, .35); }

/* hints */
.flip-hints { width: min(94vw, 620px); }
.flip-hints li { margin-bottom: 6px; padding: 8px 14px; border-radius: 12px; background: rgba(255, 255, 255, .7); color: #8a1c3c; }

/* the final sentence */
.flip-phrase { color: #b0123f !important; text-shadow: 0 3px 0 rgba(255, 255, 255, .9), 0 0 24px rgba(255, 120, 160, .6); }

/* floating hearts behind everything */
.lv-heart { position: fixed; bottom: -30px; z-index: 0; pointer-events: none; font-style: normal; line-height: 1; opacity: 0; color: var(--c); font-size: var(--s);
  animation: lvFloat var(--d) linear var(--w) infinite; }
@keyframes lvFloat { 0% { transform: translate(0, 0) rotate(0); opacity: 0; } 10% { opacity: .75; } 100% { transform: translate(var(--x), -112vh) rotate(var(--r)); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .lv-heart { display: none; } }
`;
  document.head.appendChild(css);

  const stage = document.getElementById('flip-stage');
  const grid  = document.getElementById('flip-grid');
  const input = stage.querySelector('.flip-type-input');

  // floating hearts (8 = light on the phone)
  const cols = ['#ff7fa3', '#ff4d7a', '#ffb3c6', '#f6c453', '#ffffff'];
  for (let i = 0; i < 8; i++) {
    const h = document.createElement('i');
    h.className = 'lv-heart';
    h.textContent = '♥';
    h.style.cssText =
      `left:${Math.round(Math.random() * 100)}%;--c:${cols[i % cols.length]};--s:${14 + Math.round(Math.random() * 22)}px;` +
      `--d:${(9 + Math.random() * 8).toFixed(1)}s;--w:${(-Math.random() * 14).toFixed(1)}s;` +
      `--x:${Math.round((Math.random() - 0.5) * 160)}px;--r:${Math.round((Math.random() - 0.5) * 80)}deg`;
    stage.appendChild(h);
  }

  // tiles whose letters were typed disappear
  function updateUsed() {
    const pool = input.value.toUpperCase().replace(/[^A-Z]/g, '').split('');
    const solved = grid.classList.contains('solved');
    grid.querySelectorAll('.fc').forEach((c) => {
      const ch = c.querySelector('.fc-back span').textContent;
      const i = pool.indexOf(ch);
      if (!solved && ch && i >= 0) { pool.splice(i, 1); c.classList.add('used'); }
      else c.classList.remove('used');
    });
  }
  input.addEventListener('input', updateUsed);
  new MutationObserver(updateUsed).observe(grid, { childList: true, characterData: true, subtree: true });   // after a shuffle or a replay
  new MutationObserver(updateUsed).observe(grid, { attributes: true, attributeFilter: ['class'] });         // when it is solved
})();

/* ==========================================================
   STEADY + SMOOTH question screen
   ========================================================== */
(function steadyAsk() {
  const css = document.createElement('style');
  css.textContent = `
/* stop everything behind the question screen (no hidden tree, leaves, sparks) */
#slide-final:has(#ask:not([hidden])) .fin-wrap { display: none !important; }
body:has(#ask:not([hidden])) #magic { display: none !important; }

/* content grows downward only, nothing above it moves */
.flip-stage { justify-content: flex-start !important; padding-top: clamp(64px, 9vh, 100px) !important; overscroll-behavior: contain; }

/* the grid size no longer changes when the browser bar or keyboard moves */
.flip-grid { width: min(96vw, calc((100svh - 330px) / 1.12)) !important; }
@media (min-aspect-ratio: 4/3) { .flip-grid { width: min(96vw, calc((100svh - 310px) * 3.4)) !important; } }

/* hints scroll inside their own box, so the page never jumps */
.flip-hints { max-height: 24vh; overflow-y: auto; overscroll-behavior: contain; }

/* no shaking on a wrong answer: a soft red flash instead */
.flip-grid.wrong .fc-back span, .flip-type.wrong .flip-type-input, .flip-slots.wrong .flip-slot { animation: none !important; }
.flip-type.wrong .flip-type-input, .flip-slots.wrong .flip-slot { border-color: #e0245e !important; background: #ffe0e8 !important; }

/* lighter shadows and layers = smoother flips */
.fc-front, .fc-back { box-shadow: 0 3px 8px rgba(190, 50, 90, .25) !important; }
.lv-heart { will-change: transform, opacity; }
`;
  document.head.appendChild(css);
})();




/* ==========================================================
   heart.js  (load it AFTER script.js and horror.js)

   Replaces the TREE on the final slide with the heart collage
   from the template picture (18 tiles):

   - at first the whole heart is BLACK (every tile is black)
   - when she taps the red "Letter" heart, the tiles flip one by one
     and show our pictures. The BIG CENTER tile is picture/september6pic1.jpg
     and it flips last.
   - the other 17 tiles use picture/lastslidepic1.jpg ... lastslidepic17.jpg
   - then the letters open (that part is still in script.js)
   ========================================================== */
(function heartCollage() {
  const slide = document.getElementById('slide-final');
  const tree  = document.getElementById('fin-tree');
  if (!slide || !tree) return;

  // the picture in the BIG CENTER tile
  const CENTER_PIC = 'picture/september6pic1.jpg';

  /* ---------- remove the tree (hanging pictures + the string of lights) ---------- */
  tree.querySelectorAll('.tp, .fin-string, .fall').forEach((n) => n.remove());

  /* ---------- the template: x, y, w, h in a 325 x 247 box ---------- */
  const BW = 325, BH = 247;
  const mirror = ([x, y, w, h]) => [BW - (x + w), y, w, h];      // right half = mirror of the left half

  const LEFT = [
    [25, 14, 29, 20],     // small, top left
    [54, 0, 55, 34],      // top
    [109, 24, 37, 33],    // next to the dip of the heart
    [1, 36, 64, 72],      // big, far left
    [65, 36, 44, 72],
    [17, 109, 23, 34],    // small, lower left
    [41, 109, 68, 51],
    [73, 161, 36, 36],    // lower
  ];
  const CENTER = [109, 57, 107, 158];                            // the big picture of us
  const BOTTOM = [137, 218, 54, 28];                             // the tip of the heart

  // order the tiles flip: left and right together from the top, the tip, then the CENTER last
  const tiles = [];
  LEFT.forEach((r, i) => { tiles.push({ r, order: i }); tiles.push({ r: mirror(r), order: i }); });
  tiles.push({ r: BOTTOM, order: LEFT.length });
  tiles.push({ r: CENTER, order: LEFT.length + 3, center: true });

  /* ---------- styles ---------- */
  const css = document.createElement('style');
  css.textContent = `
/* no more blur: the heart is shown sharp, but black until the red heart is tapped */
#slide-final .fin-tree { filter: none !important; display: flex; align-items: center; justify-content: center; }
.hc { position: relative; width: 100%; aspect-ratio: ${BW} / ${BH}; z-index: 2; filter: drop-shadow(0 12px 22px rgba(120, 30, 60, .28)); }
.hc-tile { position: absolute; perspective: 800px; }
.hc-in { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 1s cubic-bezier(.45, .05, .25, 1); transition-delay: var(--dl, 0s); }
#slide-final.revealed .hc-in { transform: rotateY(180deg); }
.hc-front, .hc-back { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; }
.hc-front { background: #000; }
.hc-back { transform: rotateY(180deg); background: #e9dfe3; }
.hc-back img { display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none; }
.hc-tile.center .hc-back img { object-position: 50% 60%; }
.hc-tile.center .hc-in { transition-duration: 1.4s; }
.hc-tile.missing .hc-back::after { content: attr(data-name); position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 2px; font: 600 9px system-ui, sans-serif; color: #b0455f; word-break: break-all; text-align: center; }
/* a little glow on the center picture when it appears */
#slide-final.revealed .hc-tile.center { animation: hcGlow 1.6s ease-out calc(var(--dl, 0s) + 1s) both; }
@keyframes hcGlow { 0% { filter: drop-shadow(0 0 0 rgba(255, 120, 160, 0)); } 50% { filter: drop-shadow(0 0 22px rgba(255, 120, 160, .95)); } 100% { filter: none; } }
@media (prefers-reduced-motion: reduce) { .hc-in { transition-duration: .01s !important; transition-delay: 0s !important; } }
`;
  document.head.appendChild(css);

  /* ---------- build the heart ---------- */
  const hc = document.createElement('div');
  hc.className = 'hc';
  hc.setAttribute('aria-label', 'A heart of our pictures');

  let n = 0;                                    // lastslidepic number for the non-center tiles
  tiles.forEach((t) => {
    const [x, y, w, h] = t.r;
    const el = document.createElement('div');
    el.className = 'hc-tile' + (t.center ? ' center' : '');
    el.style.cssText =
      `left:${(x / BW * 100).toFixed(3)}%;top:${(y / BH * 100).toFixed(3)}%;` +
      `width:${(w / BW * 100).toFixed(3)}%;height:${(h / BH * 100).toFixed(3)}%;` +
      `--dl:${(0.15 + t.order * 0.14).toFixed(2)}s`;
    el.innerHTML = '<div class="hc-in"><div class="hc-front"></div><div class="hc-back"></div></div>';

    const src = t.center ? CENTER_PIC : lastPic(++n);          // lastPic() is in script.js
    const back = el.querySelector('.hc-back');
    const img = new Image();
    img.alt = t.center ? 'Us together' : `Picture ${n}`;
    img.draggable = false;
    img.onerror = () => { img.remove(); el.classList.add('missing'); back.dataset.name = src.replace('picture/', ''); };
    img.src = src;
    back.appendChild(img);

    hc.appendChild(el);
  });
  tree.appendChild(hc);
})();


/* ==========================================================
   heart.js  (load it AFTER script.js and horror.js, ONCE only)

   FINAL SLIDE
   - only the HEART PICTURE is shown, as BIG as the screen allows
   - the heart is all BLACK at first. Tap the heart: the tiles flip and show our
     pictures (the BIG CENTER tile is picture/september6pic1.jpg, it flips last)
   - under the heart: the time together (days, hrs, min, sec) and a NEXT button
   - the letters open only when NEXT is tapped (they do not open by themselves)
   - when the word is solved, the letter cards BREAK, then the question
     CAN I BE YOUR MANLILIGAW? shows big in the center
   ========================================================== */
(function () {
  if (window.__heartLoaded) return;          // if this file is loaded twice, the second copy does nothing
  window.__heartLoaded = true;

  /* ----------------------------------------------------------
     1) HEART COLLAGE + BIG LAYOUT
     ---------------------------------------------------------- */
  (function heartCollage() {
    const slide = document.getElementById('slide-final');
    const tree  = document.getElementById('fin-tree');
    if (!slide || !tree) return;

    // the picture in the BIG CENTER tile
    const CENTER_PIC = 'picture/september6pic1.jpg';

    // remove the tree, and any heart that an older copy of this code made
    tree.querySelectorAll('.tp, .fin-string, .fall, .hc').forEach((n) => n.remove());

    // the template: x, y, w, h in a 325 x 247 box
    const BW = 325, BH = 247;
    const mirror = ([x, y, w, h]) => [BW - (x + w), y, w, h];      // right half = mirror of the left half

    const LEFT = [
      [25, 14, 29, 20],     // small, top left
      [54, 0, 55, 34],      // top
      [109, 24, 37, 33],    // next to the dip of the heart
      [1, 36, 64, 72],      // big, far left
      [65, 36, 44, 72],
      [17, 109, 23, 34],    // small, lower left
      [41, 109, 68, 51],
      [73, 161, 36, 36],    // lower
    ];
    const CENTER = [109, 57, 107, 158];                            // the big picture of us
    const BOTTOM = [137, 218, 54, 28];                             // the tip of the heart

    // order the tiles flip: left and right together from the top, the tip, then the CENTER last
    const tiles = [];
    LEFT.forEach((r, i) => { tiles.push({ r, order: i }); tiles.push({ r: mirror(r), order: i }); });
    tiles.push({ r: BOTTOM, order: LEFT.length });
    tiles.push({ r: CENTER, order: LEFT.length + 3, center: true });

    const css = document.createElement('style');
    css.textContent = `
/* ---- layout: ONLY the heart, super big, with the time + Next button under it ---- */
#slide-final .fin-left { display: none !important; }
#slide-final .fin-wrap { display: flex !important; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 6px 8px; }
#slide-final .fin-tree { order: 0 !important; filter: none !important; display: flex; align-items: center; justify-content: center; aspect-ratio: auto !important;
  width: min(98vw, calc((100vh - 180px) * 1.316)) !important; width: min(98vw, calc((100dvh - 180px) * 1.316)) !important; }

.hc { position: relative; width: 100%; aspect-ratio: ${BW} / ${BH}; z-index: 2; cursor: pointer; filter: drop-shadow(0 12px 22px rgba(120, 30, 60, .28)); }
/* before the tap the black heart beats softly: tap it */
#slide-final:not(.revealed) .hc { animation: hcBeat 1.4s ease-in-out infinite; }
@keyframes hcBeat { 0%, 100% { transform: scale(1); } 20% { transform: scale(1.025); } 40% { transform: scale(1); } 60% { transform: scale(1.018); } }
.hc-tile { position: absolute; perspective: 800px; }
.hc-in { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 1s cubic-bezier(.45, .05, .25, 1); transition-delay: var(--dl, 0s); }
#slide-final.revealed .hc-in { transform: rotateY(180deg); }
.hc-front, .hc-back { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; }
.hc-front { background: #000; }
.hc-back { transform: rotateY(180deg); background: #e9dfe3; }
.hc-back img { display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none; }
.hc-tile.center .hc-back img { object-position: 50% 60%; }
.hc-tile.center .hc-in { transition-duration: 1.4s; }
.hc-tile.missing .hc-back::after { content: attr(data-name); position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 2px; font: 600 9px system-ui, sans-serif; color: #b0455f; word-break: break-all; text-align: center; }
#slide-final.revealed .hc-tile.center { animation: hcGlow 1.6s ease-out calc(var(--dl, 0s) + 1s) both; }
@keyframes hcGlow { 0% { filter: drop-shadow(0 0 0 rgba(255, 120, 160, 0)); } 50% { filter: drop-shadow(0 0 22px rgba(255, 120, 160, .95)); } 100% { filter: none; } }

/* ---- under the heart: time together + Next ---- */
.hc-below { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.hc-below .fin-count { text-shadow: 0 2px 0 rgba(255, 255, 255, .85); }
.hc-next { visibility: hidden; padding: 12px 38px; font-family: var(--font-display, Georgia, serif); font-weight: 700; font-size: clamp(1.1rem, 2.6vw, 1.5rem); letter-spacing: .05em; color: #fff;
  background: linear-gradient(#ff7fa3, #e63a6b); border: 2px solid #fff; border-radius: 999px; box-shadow: 0 8px 18px rgba(200, 40, 90, .4); cursor: pointer; }
.hc-next.on { visibility: visible; animation: hcNextIn .6s cubic-bezier(.2, .9, .3, 1.2) both; }
.hc-next:hover { filter: brightness(1.08); }
@keyframes hcNextIn { from { opacity: 0; transform: scale(.5); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .hc-in { transition-duration: .01s !important; transition-delay: 0s !important; } .hc { animation: none !important; } }
`;
    document.head.appendChild(css);

    const hc = document.createElement('div');
    hc.className = 'hc';
    hc.setAttribute('aria-label', 'A heart of our pictures. Tap it.');

    let n = 0;                                    // lastslidepic number for the non-center tiles
    tiles.forEach((t) => {
      const [x, y, w, h] = t.r;
      const el = document.createElement('div');
      el.className = 'hc-tile' + (t.center ? ' center' : '');
      el.style.cssText =
        `left:${(x / BW * 100).toFixed(3)}%;top:${(y / BH * 100).toFixed(3)}%;` +
        `width:${(w / BW * 100).toFixed(3)}%;height:${(h / BH * 100).toFixed(3)}%;` +
        `--dl:${(0.15 + t.order * 0.14).toFixed(2)}s`;
      el.innerHTML = '<div class="hc-in"><div class="hc-front"></div><div class="hc-back"></div></div>';

      const src = t.center ? CENTER_PIC : lastPic(++n);          // lastPic() is in script.js
      const back = el.querySelector('.hc-back');
      const img = new Image();
      img.alt = t.center ? 'Us together' : `Picture ${n}`;
      img.draggable = false;
      img.onerror = () => { img.remove(); el.classList.add('missing'); back.dataset.name = src.replace('picture/', ''); };
      img.src = src;
      back.appendChild(img);

      hc.appendChild(el);
    });
    tree.appendChild(hc);
  })();


  /* ----------------------------------------------------------
     2) TIME + NEXT BUTTON under the heart, and the taps

     1st tap on the heart -> the tiles flip, then the Next button shows
     Next (or the heart)  -> the letters open (they never open by themselves)
     ---------------------------------------------------------- */
  (function belowAndTaps() {
    const slide = document.getElementById('slide-final');
    const heart = document.getElementById('fin-heart');        // the hidden red heart that script.js listens to
    const count = document.getElementById('fin-count');
    const wrap  = slide && slide.querySelector('.fin-wrap');
    if (!slide || !heart || !count || !wrap) return;

    wrap.querySelectorAll('.hc-below').forEach((n) => n.remove());

    const below = document.createElement('div');
    below.className = 'hc-below';
    below.appendChild(count);                                   // script.js keeps updating it, wherever it is

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hc-next';
    btn.textContent = 'Next ▶';
    below.appendChild(btn);
    wrap.appendChild(below);

    let stage = 0;              // 0 = black heart, 1 = pictures shown (waiting for Next), 2 = letters allowed
    const SHOW_NEXT_MS = 3300;  // the tiles need about 3 seconds to flip

    // runs BEFORE the handler in script.js
    slide.addEventListener('click', (e) => {
      const t = e.target.closest ? e.target.closest('#fin-heart, .hc') : null;
      if (!t) return;
      if (stage === 2) {                                         // letters are allowed now
        if (t.classList.contains('hc')) heart.click();           // tapping the picture heart opens them again
        return;
      }
      e.stopPropagation();                                       // script.js must not open them by itself
      if (stage === 0) {
        stage = 1;
        slide.classList.add('revealed');                         // the tiles flip
        setTimeout(() => { btn.classList.add('on'); }, SHOW_NEXT_MS);
      } else if (btn.classList.contains('on')) {
        goNext();                                                // tapping the heart again works like Next
      }
    }, true);

    function goNext() {
      stage = 2;
      // script.js opens the letters 3.9 s after its first heart tap: make that delay 0 for this one click
      const real = window.setTimeout;
      window.setTimeout = function (fn, ms, ...args) { return real(fn, ms >= 3000 ? 0 : ms, ...args); };
      try { heart.click(); } finally { window.setTimeout = real; }
    }
    btn.addEventListener('click', goNext);
  })();


  /* ----------------------------------------------------------
     3) THE QUESTION: when the word is solved the letter cards BREAK,
        then the question shows big in the center
     ---------------------------------------------------------- */
  (function shatterQuestion() {
    const stage  = document.getElementById('flip-stage');
    const grid   = document.getElementById('flip-grid');
    const phrase = document.getElementById('flip-phrase');
    if (!stage || !grid || !phrase) return;

    const css = document.createElement('style');
    css.textContent = `
.flip-stage.broken .fc, .flip-stage.broken .flip-slots { visibility: hidden; }
.flip-stage.q-final { justify-content: center !important; padding-top: 0 !important; }
.flip-stage.q-final .flip-grid, .flip-stage.q-final .flip-slots { display: none !important; }
.flip-stage.q-final .flip-phrase { font-size: clamp(2.6rem, 10vw, 7.5rem) !important; line-height: 1.15; max-width: 94vw; animation: qPop .9s cubic-bezier(.2, .9, .3, 1.2) both; }
.flip-stage.q-final .flip-actions { margin-top: 4vh; animation: qFade .6s .9s both; }
@keyframes qPop  { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }
@keyframes qFade { from { opacity: 0; } to { opacity: 1; } }
.hc-shard { position: fixed; z-index: 9999; pointer-events: none; display: flex; align-items: center; justify-content: center; will-change: transform, opacity;
  background: linear-gradient(160deg, #fff1b8, #f6c453); }
.hc-shard b { font-family: var(--font-display, Georgia, serif); font-weight: 700; color: #8a1c3c; line-height: 1; }
`;
    document.head.appendChild(css);

    const rnd = (a, b) => a + Math.random() * (b - a);
    let token = 0, pending = false;

    function reset() {                                   // Replay: bring everything back
      token++; pending = false;
      stage.classList.remove('broken', 'q-final');
      document.querySelectorAll('.hc-shard').forEach((n) => n.remove());
    }

    // every card breaks into 4 pieces that fly out and fall
    function spawnShards() {
      const cx0 = innerWidth / 2, cy0 = innerHeight / 2, made = [];
      grid.querySelectorAll('.fc').forEach((card) => {
        const r = card.getBoundingClientRect();
        if (!r.width) return;
        const span = card.querySelector('.fc-back span');
        const letter = span ? span.textContent : '';
        const fs = span ? getComputedStyle(span).fontSize : '32px';
        let ox = (r.left + r.width / 2) - cx0, oy = (r.top + r.height / 2) - cy0;
        const m = Math.hypot(ox, oy) || 1; ox /= m; oy /= m;

        const px = 50 + rnd(-12, 12), py = 50 + rnd(-12, 12);
        const tris = [[0, 0, 100, 0], [100, 0, 100, 100], [100, 100, 0, 100], [0, 100, 0, 0]];
        tris.forEach(([ax, ay, bx, by]) => {
          const s = document.createElement('div');
          s.className = 'hc-shard';
          s.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:8px;` +
            `clip-path:polygon(${ax}% ${ay}%,${bx}% ${by}%,${px}% ${py}%)`;
          s.innerHTML = `<b style="font-size:${fs}">${letter}</b>`;
          document.body.appendChild(s);
          const tx = (ax + bx + px) / 3 - 50, ty = (ay + by + py) / 3 - 50;
          const dx = ox * rnd(80, 220) + tx * rnd(2, 5);
          const dy = oy * rnd(60, 160) + ty * rnd(2, 5) + rnd(160, 440);
          s.animate(
            [{ transform: 'none', opacity: 1 },
             { transform: `translate(${dx}px, ${dy}px) rotate(${rnd(-260, 260)}deg)`, opacity: 0 }],
            { duration: rnd(1100, 1700), easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'forwards' });
          made.push(s);
        });
      });
      return made;
    }

    function shatter() {
      const my = ++token;
      const alive = () => my === token && grid.classList.contains('solved');

      // 1) the word is solved: let her read the letters for a moment
      setTimeout(() => {
        if (!alive()) return;
        // 2) the cards tremble
        grid.querySelectorAll('.fc').forEach((c) => c.animate(
          [{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(-5px,2px) rotate(-2deg)' },
           { transform: 'translate(5px,-2px) rotate(2deg)' }, { transform: 'translate(-4px,-2px) rotate(-1.5deg)' },
           { transform: 'translate(0,0) rotate(0)' }], { duration: 450 }));
        // 3) they break
        setTimeout(() => {
          if (!alive()) return;
          const shards = spawnShards();
          stage.classList.add('broken');
          if (navigator.vibrate) navigator.vibrate([60, 30, 120]);
          // 4) the question shows in the center
          setTimeout(() => {
            shards.forEach((s) => s.remove());
            if (!alive()) return;
            stage.classList.add('q-final');
            requestAnimationFrame(() => { try { burst(phrase); } catch (e) {} });
          }, 1300);
        }, 450);
      }, 1800);
    }

    new MutationObserver(() => {
      const solved = grid.classList.contains('solved');
      if (solved && !pending) { pending = true; shatter(); }
      else if (!solved && (pending || stage.classList.contains('broken') || stage.classList.contains('q-final'))) reset();
    }).observe(grid, { attributes: true, attributeFilter: ['class'] });
  })();
})();

