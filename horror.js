/* ==========================================================
   horror.js  (load it AFTER script.js)

   After the right passcode (the secret door) a SLENDREA game starts
   in a creepy TWO-STOREY house (like Slendrina):
   - GROUND FLOOR: dining room, kitchen, living room, CR, classroom,
     bathroom, library, storeroom
   - 2ND FLOOR: bedroom, kids bedroom, nursery, study, picture gallery,
     master bedroom, sewing room, attic
   - walk into the STAIRS (in the middle of the hallway): you now WALK UP / DOWN
     them (the view tilts, the camera bobs, heavy footsteps) before you arrive
   - every room has a name sign above its door, furniture, painted walls,
     its own floor (wood, tiles, carpet, school floor), windows with moonlight,
     a creepy FAMILY PORTRAIT gallery (Slendrina, the father, the nun, grandma...),
     a chalkboard, mirrors
   - THE NUN FRAME: picture/valakpic1.gif fills the nun frames. 2 of them always
     hang in each hallway. When you are close, her eyes glow, the picture
     trembles and picture/valakeffect.m4a fades in (normal background volume).
   - find the 10 glowing letters of C A L C U L A T O R
     (5 on the ground floor, 5 on the 2nd floor, random rooms each time)
   - after the 10th letter a GOLDEN KEY appears in a room UPSTAIRS
   - with the key, go back down: walking toward the green door (east end of the
     ground floor hallway) makes it open BY ITSELF. Walk into the opening to escape.
   - FOOTSTEPS: your steps AND Slendrea's steps are loud and easy to hear
   - EXTREME: if you look at her face your HP drains fast and she KILLS you.
     Look at the floor or ceiling (arrow Up / Down) to avoid her face.
   - walking without stopping slowly heals your HP
   - automatic hint: glowing footprints on the floor + an arrow
     (it also leads you to the stairs when what you need is on the other floor)
   - creepy music: generated sounds + picture/slendreasong.m4a (loops)
   - REALISM: head bob, flashlight cone, film grain, red aura around her,
     camera shake + faded colors when she is close
   - the whole game runs FULL SCREEN
   - after the green door: the OWL brings a BLANK envelope (no text),
     then the typing game (in script.js) asks for the word CALCULATOR
   ========================================================== */
(function () {
  const WORD = 'CALCULATOR';

  /* ---------- page: html + css ---------- */
  const css = document.createElement('style');
  css.textContent = `
#horror { position: fixed; inset: 0; width: 100vw; height: 100vh; height: 100dvh; z-index: 60; background: #000; color: #e8dcc8; font-family: var(--font-body); touch-action: none; user-select: none; -webkit-user-select: none; overflow: hidden; }
#horror canvas { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; }
#hz-vig { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,.65) 100%); }
#hz-grain { position: absolute; inset: 0; pointer-events: none; opacity: .07; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");
  animation: hzGrain .5s steps(4) infinite; }
@keyframes hzGrain { 0% { background-position: 0 0; } 25% { background-position: -40px 20px; } 50% { background-position: 30px -30px; } 75% { background-position: -20px -40px; } 100% { background-position: 0 0; } }
#hz-fear { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse at center, transparent 30%, rgba(150,0,0,.9) 100%); opacity: 0; }
#hz-fade { position: absolute; inset: 0; z-index: 8; background: #000; opacity: 0; pointer-events: none; transition: opacity .5s ease; }
#hz-hud { position: absolute; z-index: 5; top: env(safe-area-inset-top, 0px); left: 0; right: 0; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; pointer-events: none; text-shadow: 0 0 6px #000; }
#hz-bk { display: flex; gap: 5px; }
#hz-bk b { width: 28px; height: 36px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #e8d29a; border: 2px solid rgba(232,220,200,.45); border-radius: 4px; background: rgba(0,0,0,.5); }
#hz-bk b.e { color: rgba(232,220,200,.25); border-style: dashed; }
@media (max-width: 560px) { #hz-bk { gap: 3px; } #hz-bk b { width: 22px; height: 30px; font-size: 15px; border-width: 1px; } }
#hz-mute { pointer-events: auto; font: inherit; font-size: 22px; color: #e8dcc8; padding: 4px 12px; border: 1px solid rgba(232,220,200,.3); border-radius: 8px; background: rgba(0,0,0,.4); cursor: pointer; }
#hz-toast { position: absolute; left: 0; right: 0; bottom: 22%; text-align: center; font-size: 22px; font-weight: 700; background: rgba(0,0,0,.55); padding: 8px 14px; border-radius: 8px; width: fit-content; margin: 0 auto; opacity: 0; transition: opacity .4s; pointer-events: none; text-shadow: 0 0 8px #000; padding: 0 20px; }
.hz-zone { position: absolute; top: 0; bottom: 0; width: 50%; z-index: 2; }
#hz-zl { left: 0; } #hz-zr { right: 0; }
.hz-stick { position: absolute; z-index: 3; width: 90px; height: 90px; margin: -45px 0 0 -45px; border: 2px solid rgba(232,220,200,.35); border-radius: 50%; display: none; pointer-events: none; }
.hz-stick i { position: absolute; left: 50%; top: 50%; width: 38px; height: 38px; margin: -19px; border-radius: 50%; background: rgba(232,220,200,.35); }
.hz-screen { position: absolute; inset: 0; z-index: 10; background: rgba(0,0,0,.84); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 24px; gap: 14px; }
.hz-screen h1 { margin: 0; font-size: clamp(34px, 9vw, 64px); letter-spacing: .08em; color: #b01818; font-weight: 400; text-shadow: 0 0 18px #500; }
.hz-screen h1 small { display: block; font-size: .4em; color: #e8dcc8; letter-spacing: .3em; }
.hz-screen p { max-width: 460px; margin: 0; line-height: 1.5; opacity: .9; }
.hz-screen button { font: inherit; font-size: 22px; color: #e8dcc8; background: transparent; border: 2px solid #b01818; padding: 12px 40px; border-radius: 4px; letter-spacing: .15em; cursor: pointer; }
.hz-screen button:active { background: #b01818; }
#hz-menu { background: linear-gradient(rgba(0,0,0,.62), rgba(0,0,0,.88)), url('picture/slendreapic.jpg') center / cover no-repeat, #000; }
#hz-scare { z-index: 20; background: #000; padding: 0; gap: 0; }
#hz-scare img { width: 100%; height: 100%; object-fit: contain; animation: hzShk .07s infinite; filter: contrast(1.15) brightness(1.15); }
#hz-scare.flash { animation: hzFlash .25s steps(2) infinite; }
@keyframes hzShk { 0% { transform: translate(5px, 3px) scale(1.03); } 50% { transform: translate(-5px, -4px) scale(1.07); } 100% { transform: translate(3px, -3px) scale(1.05); } }
@keyframes hzFlash { 0% { background: #000; } 50% { background: #600; } }
.hz-hide { display: none !important; }
#horror .temp-next { top: calc(12px + env(safe-area-inset-top)); bottom: auto; z-index: 50; }

#hz-hp { position: absolute; z-index: 5; left: 16px; top: calc(66px + env(safe-area-inset-top, 0px)); width: 150px; pointer-events: none; color: #e8dcc8; font-size: 13px; letter-spacing: .15em; text-shadow: 0 0 6px #000; }
#hz-hp div { margin-top: 3px; height: 12px; border: 2px solid rgba(232,220,200,.55); border-radius: 3px; background: rgba(0,0,0,.55); overflow: hidden; }
#hz-hpf { display: block; height: 100%; width: 100%; background: linear-gradient(#ff4040, #a00); transition: width .2s; }
#hz-floor { position: absolute; z-index: 5; right: 16px; top: calc(66px + env(safe-area-inset-top, 0px)); pointer-events: none; color: #e8dcc8; font-size: 13px; letter-spacing: .15em; text-shadow: 0 0 6px #000; }
#hz-arrow { position: absolute; z-index: 5; left: 50%; top: calc(58px + env(safe-area-inset-top, 0px)); width: 46px; height: 46px; margin-left: -23px; pointer-events: none; }
#hz-arrow svg { display: block; filter: drop-shadow(0 0 6px #ffb300); }
#hz-arrow small { position: absolute; left: -22px; right: -22px; top: 48px; text-align: center; font-size: 12px; line-height: 1; color: #e8dcc8; text-shadow: 0 0 6px #000; }
`;
  document.head.appendChild(css);

  const root = document.createElement('div');
  root.id = 'horror';
  root.hidden = true;
  root.innerHTML = `
<canvas id="hz-c"></canvas>
<div id="hz-vig"></div><div id="hz-grain"></div><div id="hz-fear"></div><div id="hz-fade"></div>
<div id="hz-hud"><span id="hz-bk"></span><button id="hz-mute" type="button" aria-label="Sound">🔊</button></div>
<div id="hz-hp">HP<div><i id="hz-hpf"></i></div></div>
<div id="hz-floor">GROUND FLOOR</div>
<div id="hz-arrow"><svg viewBox="0 0 40 40" width="46" height="46"><path d="M20 3 L35 33 L20 26 L5 33 Z" fill="#ffd45a" stroke="#7a5a10" stroke-width="2" stroke-linejoin="round"/></svg><small></small></div>
<div id="hz-toast"></div>
<div class="hz-zone" id="hz-zl"></div><div class="hz-zone" id="hz-zr"></div>
<div class="hz-stick" id="hz-sl"><i></i></div><div class="hz-stick" id="hz-sr"><i></i></div>
<div class="hz-screen" id="hz-menu">
  <h1>SLENDREA<small>THE HOUSE</small></h1>
  <p>You opened the secret door and woke up in a haunted TWO-STOREY house. Search the rooms on BOTH floors for the 10 cursed letters of our word. When you have them all, a golden key appears UPSTAIRS. Take it, come back down and open the green door at the end of the ground floor hallway. EXTREME LEVEL: <b style="color:#ff5a5a">if you look at her face, she will kill you.</b> </p>
  <p style="font-size:14px;opacity:.7">Phone: left side drag to move · right side drag to look around, up and down<br>Computer: W A S D = walk · ← → = turn · ↑ = look at ceiling · ↓ = look at floor<br>The STAIRS are in the middle of the hallway: walk into them and you will climb them step by step<br>Follow the glowing footprints and the golden arrow<br>The game plays FULL SCREEN</p>
  <button id="hz-go" type="button">ENTER</button>
</div>
<div class="hz-screen hz-hide" id="hz-scare"><img id="hz-gimg" alt="Slendrea"></div>
<div class="hz-screen hz-hide" id="hz-dead"><h1>YOU DIED</h1><p>You looked at her. Look at the floor or ceiling next time. The letters you found are still yours.</p><button id="hz-retry" type="button">TRY AGAIN</button></div>
<div class="hz-screen hz-hide" id="hz-win"><h1>YOU ESCAPED</h1><p id="hz-wt"></p><button id="hz-next" type="button">CONTINUE</button></div>`;
  document.body.appendChild(root);

  const $ = (id) => document.getElementById(id);
  const cv = $('hz-c'), g = cv.getContext('2d');

  /* ---------- looping Slendrea song (put the file in the "picture" folder) ---------- */
  const slendreaSong = new Audio('picture/slendreasong.m4a');
  slendreaSong.loop = true;
  slendreaSong.volume = 0.6;

  /* ---------- the nun frame sound: fades in when you are near a nun frame ---------- */
  const valakSound = new Audio('picture/valakeffect.m4a');
  valakSound.loop = true; valakSound.volume = 0;
  const VALAK_VOL = 0.5;      // normal background level (the Slendrea song is 0.6)
  const VALAK_NEAR = 4.5;     // how close (in cells) you must be to a nun frame
  let valakVol = 0, lastGlow = 0;
  function valakNear(dt) {
    let d = 99;
    if (state === 'play') for (const s of nunSpots) if (s.f === fl) d = Math.min(d, Math.hypot(s.x - px, s.y - py));
    const prox = Math.max(0, Math.min(1, 1 - d / VALAK_NEAR));
    const target = VALAK_VOL * Math.min(1, prox * 2.5);
    valakVol += (target - valakVol) * Math.min(1, dt * 3);
    valakSound.volume = Math.max(0, Math.min(1, valakVol));
    if (valakVol > 0.01 && valakSound.paused) valakSound.play().catch(() => {});
    else if (target === 0 && valakVol < 0.01 && !valakSound.paused) valakSound.pause();
    if (nunPaint && (prox > 0 || lastGlow > 0)) { nunPaint(prox); lastGlow = prox; }   // eyes glow + picture trembles when close
  }

  let hp = 100;                     // 0 = she kills you
  const drawHp = () => { $('hz-hpf').style.width = hp + '%'; };

  /* ==========================================================
     THE HOUSE: 2 floors, each with a hallway and 8 rooms
     ========================================================== */
  const MW = 29, MH = 21, H = 270;
  const COLS = [[1, 6], [8, 13], [15, 20], [22, 27]];
  // room names / kinds: index 0-3 = north side (left to right), 4-7 = south side
  const NAMES = [
    ['DINING ROOM', 'KITCHEN', 'LIVING ROOM', 'CR', 'CLASSROOM', 'BATHROOM', 'LIBRARY', 'STOREROOM'],
    ['BEDROOM', 'KIDS BEDROOM', 'NURSERY', 'STUDY', 'PICTURE GALLERY', 'MASTER BEDROOM', 'SEWING ROOM', 'ATTIC'],
  ];
  const KINDS = [
    ['dining', 'kitchen', 'living', 'cr', 'classroom', 'bath', 'library', 'store'],
    ['bedroom', 'kids', 'nursery', 'study', 'gallery', 'master', 'sewing', 'attic'],
  ];
  // [floor texture, wall texture] of every kind of room
  // floors: 0 wood, 1 tiles, 2 carpet, 3 school floor.   walls: 0 hall paper, 1 tiles, 2 school green, 3 red damask, 4 wood panels, 5 old brick, 6 flowers
  const KSTYLE = {
    dining: [0, 3], kitchen: [1, 1], living: [2, 3], cr: [1, 1], classroom: [3, 2], bath: [1, 1], library: [0, 4], store: [0, 5],
    bedroom: [2, 6], kids: [2, 6], nursery: [2, 6], study: [0, 4], gallery: [2, 3], master: [2, 3], sewing: [2, 6], attic: [0, 5],
  };
  const WINDOWS = ['dining', 'kitchen', 'living', 'classroom', 'library', 'bedroom', 'kids', 'nursery', 'study', 'master', 'sewing'];
  const LIGHT = [62, 52];                              // how far the dark reaches (upstairs is darker)
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // map cells: 0 floor, 1 wall, 2 green exit door, 3 wooden door, 4 stairs UP (ground floor), 5 stairs DOWN (2nd floor)
  const passable = (v) => v === 0 || v === 3;

  let W = 320, zb = [], plane = 0.66, imgD, buf;
  function resize() {
    const r = innerWidth / innerHeight;
    W = Math.round(Math.max(200, Math.min(600, H * r)));
    cv.width = W; cv.height = H;
    plane = Math.max(0.4, Math.min(0.8, 0.66 * r / 1.6));
    g.imageSmoothingEnabled = false;
    imgD = g.createImageData(W, H);
    buf = new Uint32Array(imgD.data.buffer);
    buf.fill(0xff000000);
  }
  addEventListener('resize', resize);
  resize();

  /* ---------- textures ---------- */
  function tex(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return c; }
  const texData = (c) => c.getContext('2d').getImageData(0, 0, c.width, c.height).data;

  // ----- walls -----
  const wallT = tex(64, 64, (x) => {                              // hallway wallpaper with a wooden lower panel
    x.fillStyle = '#4a3a30'; x.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 64; i += 8) { x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(i, 0, 4, 44); }
    x.fillStyle = 'rgba(120,90,70,.35)';
    for (let j = 6; j < 44; j += 12) for (let i = 2; i < 64; i += 16) { x.beginPath(); x.moveTo(i, j - 3); x.lineTo(i + 3, j); x.lineTo(i, j + 3); x.lineTo(i - 3, j); x.fill(); }
    x.fillStyle = 'rgba(0,0,0,.28)'; for (let i = 0; i < 14; i++) x.fillRect(Math.random() * 64, Math.random() * 30, 2 + Math.random() * 2, 10 + Math.random() * 30);
    x.fillStyle = '#2a1a10'; x.fillRect(0, 44, 64, 20);
    x.fillStyle = '#1a0f08'; x.fillRect(0, 44, 64, 2); x.fillRect(0, 62, 64, 2); for (let i = 0; i < 64; i += 16) x.fillRect(i, 46, 1, 16);
    x.fillStyle = '#3a2615'; x.fillRect(0, 46, 64, 1);
  });
  const tileWallT = tex(64, 64, (x) => {                          // dirty white tiles (bathroom, CR, kitchen)
    x.fillStyle = '#b9bdb5'; x.fillRect(0, 0, 64, 64);
    x.fillStyle = 'rgba(60,70,60,.55)'; for (let i = 0; i < 64; i += 16) { x.fillRect(i, 0, 1, 64); x.fillRect(0, i, 64, 1); }
    x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, 44, 64, 20);
    x.fillStyle = 'rgba(90,10,10,.35)'; for (let i = 0; i < 6; i++) x.fillRect(Math.random() * 64, Math.random() * 20, 1 + Math.random() * 2, 10 + Math.random() * 34);
  });
  const greenWallT = tex(64, 64, (x) => {                         // classroom
    x.fillStyle = '#6d8266'; x.fillRect(0, 0, 64, 64);
    x.fillStyle = '#3b4a38'; x.fillRect(0, 40, 64, 24);
    x.fillStyle = '#c9c3a8'; x.fillRect(0, 40, 64, 2);
    x.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 12; i++) x.fillRect(Math.random() * 64, Math.random() * 64, 1, 4 + Math.random() * 10);
  });
  const damaskT = tex(64, 64, (x) => {                            // dark red damask
    x.fillStyle = '#4a1519'; x.fillRect(0, 0, 64, 64);
    x.fillStyle = 'rgba(150,60,60,.45)';
    for (let j = 8; j < 44; j += 16) for (let i = 0; i < 64; i += 16) { x.beginPath(); x.moveTo(i + 8, j - 6); x.lineTo(i + 14, j); x.lineTo(i + 8, j + 6); x.lineTo(i + 2, j); x.fill(); }
    x.fillStyle = '#24140c'; x.fillRect(0, 44, 64, 20);
    x.fillStyle = '#120a05'; x.fillRect(0, 44, 64, 2);
  });
  const woodPanelT = tex(64, 64, (x) => {                         // library / study panels
    for (let i = 0; i < 64; i += 8) {
      x.fillStyle = `hsl(25,${35 + Math.random() * 10}%,${16 + Math.random() * 8}%)`; x.fillRect(i, 0, 7, 64);
      x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(i + 7, 0, 1, 64);
    }
    x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, 30, 64, 3);
  });
  const brickT = tex(64, 64, (x) => {                             // storeroom / attic
    x.fillStyle = '#2c2420'; x.fillRect(0, 0, 64, 64);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) {
      x.fillStyle = `hsl(12,${25 + Math.random() * 12}%,${18 + Math.random() * 12}%)`;
      x.fillRect((c * 16 + (r % 2 ? 8 : 0)) % 64, r * 8, 14, 6);
    }
  });
  const floralT = tex(64, 64, (x) => {                            // bedrooms
    x.fillStyle = '#7b8497'; x.fillRect(0, 0, 64, 64);
    x.fillStyle = 'rgba(215,225,240,.45)';
    for (let j = 6; j < 44; j += 12) for (let i = 4; i < 64; i += 12) { x.beginPath(); x.arc(i + (j % 24 ? 6 : 0), j, 2, 0, 7); x.fill(); }
    x.fillStyle = '#2b3345'; x.fillRect(0, 44, 64, 20);
    x.fillStyle = '#161b27'; x.fillRect(0, 44, 64, 2);
    x.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 8; i++) x.fillRect(Math.random() * 64, Math.random() * 40, 2, 8 + Math.random() * 20);
  });
  const WT = [wallT, tileWallT, greenWallT, damaskT, woodPanelT, brickT, floralT];

  // ----- doors -----
  const woodDoorT = tex(64, 64, (x) => {
    x.fillStyle = '#4a2f1a'; x.fillRect(0, 0, 64, 64);
    x.fillStyle = '#2f1c0f'; x.fillRect(0, 0, 3, 64); x.fillRect(61, 0, 3, 64); x.fillRect(0, 0, 64, 3);
    x.fillStyle = '#3b2415'; x.fillRect(9, 8, 20, 22); x.fillRect(35, 8, 20, 22); x.fillRect(9, 36, 20, 22); x.fillRect(35, 36, 20, 22);
    x.strokeStyle = '#25150a'; x.lineWidth = 2; x.strokeRect(9, 8, 20, 22); x.strokeRect(35, 8, 20, 22); x.strokeRect(9, 36, 20, 22); x.strokeRect(35, 36, 20, 22);
    x.fillStyle = '#c9a54a'; x.beginPath(); x.arc(54, 34, 3, 0, 7); x.fill();
  });
  const exitT = tex(64, 64, (x) => {                              // the green exit door
    x.fillStyle = '#3a2a1a'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#241810'; for (let i = 0; i < 64; i += 16) x.fillRect(i, 0, 2, 64);
    x.fillStyle = '#8a7a30'; x.fillRect(46, 30, 6, 6); x.fillStyle = 'rgba(60,200,90,.35)'; x.fillRect(0, 0, 64, 64);
  });

  // ----- stairs (they are special wall cells: walk into them) - 3D steps with hand rails -----
  const stairsTex = (up) => tex(64, 64, (x) => {
    x.fillStyle = '#1a0f08'; x.fillRect(0, 0, 64, 64);                       // wall frame
    const bg = x.createLinearGradient(0, 0, 0, 64);
    bg.addColorStop(0, up ? '#000' : '#0b0604'); bg.addColorStop(1, up ? '#2a1a10' : '#000');
    x.fillStyle = bg; x.fillRect(8, 3, 48, 61);                              // the dark opening
    for (let i = 0; i < 10; i++) {
      const k = i / 10;
      const y = up ? 58 - i * 5.4 : 12 + i * 5, w = up ? 46 - i * 3.6 : 14 + i * 3.6;
      const shade = up ? 1 - k * 0.85 : 0.15 + k * 0.85;
      x.fillStyle = `rgb(${130 * shade | 0},${92 * shade | 0},${56 * shade | 0})`; x.fillRect(32 - w / 2, y, w, 2.6);          // tread (lit)
      x.fillStyle = `rgb(${60 * shade | 0},${38 * shade | 0},${22 * shade | 0})`; x.fillRect(32 - w / 2, y + 2.6, w, 2.8);    // riser (shadow)
      x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(32 - w / 2, y + 5, w, 0.6);
    }
    x.strokeStyle = '#7a5530'; x.lineWidth = 3; x.lineCap = 'round';          // hand rails in perspective
    x.beginPath(); x.moveTo(5, 62); x.lineTo(up ? 16 : 22, 8); x.moveTo(59, 62); x.lineTo(up ? 48 : 42, 8); x.stroke();
    x.strokeStyle = 'rgba(40,24,12,.9)'; x.lineWidth = 1;
    for (let i = 0; i < 6; i++) { const t = i / 6; x.beginPath(); x.moveTo(6 + t * 9, 62 - t * 50); x.lineTo(6 + t * 9, 66 - t * 50 + 10); x.moveTo(58 - t * 9, 62 - t * 50); x.lineTo(58 - t * 9, 76 - t * 50); x.stroke(); }
    x.fillStyle = '#e8d29a'; x.beginPath();                                   // arrow sign
    if (up) { x.moveTo(32, 2); x.lineTo(40, 12); x.lineTo(24, 12); } else { x.moveTo(32, 12); x.lineTo(40, 2); x.lineTo(24, 2); }
    x.fill();
  });
  const stairsUpT = stairsTex(true), stairsDownT = stairsTex(false);

  // ----- floors (used by the floor casting) -----
  const woodFloorTex = texData(tex(64, 64, (x) => {
    for (let r = 0; r < 4; r++) for (let b = 0; b < 2; b++) {
      const o = r % 2 ? 16 : 0;
      x.fillStyle = `hsl(24,${28 + Math.random() * 12}%,${13 + Math.random() * 9}%)`; x.fillRect((b * 32 + o) % 64, r * 16, 31, 15);
      x.fillStyle = `hsl(24,30%,${10 + Math.random() * 6}%)`; x.fillRect((b * 32 + o) % 64 + 6, r * 16 + 4 + Math.random() * 6, 14, 1);
    }
    x.fillStyle = 'rgba(0,0,0,.55)'; for (let r = 0; r < 4; r++) x.fillRect(0, r * 16 + 15, 64, 1);
    for (let i = 0; i < 8; i++) x.fillRect(((i * 17) + 5) % 64, Math.floor(i / 2) * 16, 1, 15);
  }));
  const tileFloorTex = texData(tex(64, 64, (x) => {               // black and white bathroom tiles
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r + c) % 2 ? '#c4c0b3' : '#35353a'; x.fillRect(c * 16, r * 16, 16, 16); }
    x.fillStyle = 'rgba(0,0,0,.45)'; for (let i = 0; i < 64; i += 16) { x.fillRect(i, 0, 1, 64); x.fillRect(0, i, 64, 1); }
    x.fillStyle = 'rgba(70,0,0,.35)'; for (let i = 0; i < 10; i++) x.fillRect(Math.random() * 64, Math.random() * 64, 2 + Math.random() * 4, 2 + Math.random() * 4);
  }));
  const carpetFloorTex = texData(tex(64, 64, (x) => {             // old red carpet
    x.fillStyle = '#4a1519'; x.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${Math.random() < 0.5 ? 110 : 20},10,15,.25)`; x.fillRect(Math.random() * 64, Math.random() * 64, 2, 2); }
    x.strokeStyle = 'rgba(200,160,70,.35)'; x.lineWidth = 2; x.strokeRect(6, 6, 52, 52); x.strokeRect(14, 14, 36, 36);
  }));
  const linoFloorTex = texData(tex(64, 64, (x) => {               // school floor
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { x.fillStyle = (r + c) % 2 ? '#6e7a68' : '#59655a'; x.fillRect(c * 32, r * 32, 32, 32); }
    x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(0, 0, 64, 1); x.fillRect(0, 32, 64, 1); x.fillRect(0, 0, 1, 64); x.fillRect(32, 0, 1, 64);
    x.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 10; i++) x.fillRect(Math.random() * 64, Math.random() * 64, 5, 1);
  }));
  const FT = [woodFloorTex, tileFloorTex, carpetFloorTex, linoFloorTex];
  const ceilTex = texData(tex(64, 64, (x) => {
    x.fillStyle = '#17120f'; x.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? 0 : 60},${Math.random() < .5 ? 0 : 40},0,.18)`; x.fillRect(Math.random() * 64, Math.random() * 64, 2 + Math.random() * 6, 2 + Math.random() * 4); }
    x.fillStyle = '#0c0907'; x.fillRect(0, 30, 64, 4);
  }));

  // ----- furniture (sprites that stand on the floor) -----
  const cribT = tex(64, 64, (x) => {
    x.strokeStyle = '#6b4a2a'; x.lineWidth = 3; x.strokeRect(6, 24, 52, 32);
    x.lineWidth = 2; for (let i = 12; i < 58; i += 6) { x.beginPath(); x.moveTo(i, 24); x.lineTo(i, 56); x.stroke(); }
    x.fillStyle = '#d8d0c0'; x.fillRect(8, 42, 48, 12);
    x.fillStyle = '#6b4a2a'; x.fillRect(4, 24, 5, 40); x.fillRect(55, 24, 5, 40);
  });
  const bedT = tex(64, 64, (x) => {
    x.fillStyle = '#3b2a1c'; x.fillRect(3, 30, 6, 33); x.fillRect(55, 40, 6, 23); x.fillRect(4, 42, 56, 12);
    x.fillStyle = '#8c8578'; x.fillRect(8, 36, 48, 10);
    x.fillStyle = '#c9c3b5'; x.fillRect(10, 32, 16, 6);
    x.fillStyle = '#5a2a2a'; x.fillRect(28, 34, 28, 10);
  });
  const wardrobeT = tex(64, 64, (x) => {
    x.fillStyle = '#3a2515'; x.fillRect(14, 4, 36, 59);
    x.fillStyle = '#2a190d'; x.fillRect(31, 6, 2, 55); x.fillRect(17, 8, 12, 24); x.fillRect(35, 8, 12, 24); x.fillRect(17, 36, 12, 22); x.fillRect(35, 36, 12, 22);
    x.fillStyle = '#c9a54a'; x.fillRect(28, 32, 3, 5); x.fillRect(34, 32, 3, 5);
  });
  const tableT = tex(64, 64, (x) => {
    x.fillStyle = '#4a321d'; x.fillRect(8, 36, 48, 5); x.fillRect(12, 41, 4, 22); x.fillRect(48, 41, 4, 22);
    x.fillStyle = '#d9d2b0'; x.fillRect(30, 26, 4, 10);
    x.shadowColor = '#ffcf5a'; x.shadowBlur = 8; x.fillStyle = '#ffcf5a'; x.beginPath(); x.ellipse(32, 23, 2, 4, 0, 0, 7); x.fill();
  });
  const shelfT = tex(64, 64, (x) => {
    x.fillStyle = '#3a2515'; x.fillRect(10, 4, 44, 59);
    x.fillStyle = '#1b1008'; for (let r = 0; r < 4; r++) x.fillRect(13, 8 + r * 14, 38, 11);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { x.fillStyle = `hsl(${Math.random() * 360},25%,${20 + Math.random() * 15}%)`; x.fillRect(14 + i * 4, 9 + r * 14 + Math.random() * 3, 3, 9); }
  });
  const chairT = tex(64, 64, (x) => {
    x.fillStyle = '#4a321d'; x.fillRect(20, 30, 24, 5); x.fillRect(21, 35, 4, 26); x.fillRect(39, 35, 4, 26);
    x.fillRect(20, 8, 4, 24); x.fillRect(40, 8, 4, 24); x.fillRect(20, 12, 24, 4); x.fillRect(20, 20, 24, 3);
  });
  const dineT = tex(64, 64, (x) => {                              // long dining table with candle and plates
    x.fillStyle = '#3d2616'; x.fillRect(2, 34, 60, 6); x.fillRect(6, 40, 5, 22); x.fillRect(53, 40, 5, 22);
    x.fillStyle = '#7a1c1c'; x.fillRect(2, 33, 60, 2);
    x.fillStyle = '#e6dfc8'; x.fillRect(10, 30, 10, 3); x.fillRect(44, 30, 10, 3);
    x.fillStyle = '#d9d2b0'; x.fillRect(30, 20, 4, 13);
    x.shadowColor = '#ffcf5a'; x.shadowBlur = 8; x.fillStyle = '#ffcf5a'; x.beginPath(); x.ellipse(32, 17, 2, 4, 0, 0, 7); x.fill();
  });
  const fridgeT = tex(64, 64, (x) => {
    x.fillStyle = '#b8bcc0'; x.fillRect(16, 4, 32, 58);
    x.fillStyle = '#8e9296'; x.fillRect(16, 24, 32, 2); x.fillRect(42, 10, 3, 10); x.fillRect(42, 30, 3, 14);
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(16, 4, 4, 58);
  });
  const counterT = tex(64, 64, (x) => {
    x.fillStyle = '#4a3a2c'; x.fillRect(2, 34, 60, 28);
    x.fillStyle = '#262626'; x.fillRect(0, 30, 64, 6);
    x.fillStyle = '#2a2018'; x.fillRect(6, 40, 22, 18); x.fillRect(36, 40, 22, 18);
    x.fillStyle = '#c9a54a'; x.fillRect(26, 44, 3, 6); x.fillRect(34, 44, 3, 6);
  });
  const stoveT = tex(64, 64, (x) => {
    x.fillStyle = '#8c8f92'; x.fillRect(4, 30, 56, 32);
    x.fillStyle = '#1c1c1c'; x.fillRect(4, 28, 56, 4);
    [18, 46].forEach((cx) => { x.beginPath(); x.arc(cx, 26, 6, 0, 7); x.fill(); });
    x.fillStyle = '#222'; x.fillRect(12, 42, 40, 16);
    x.fillStyle = '#aaa'; x.fillRect(14, 36, 36, 2);
  });
  const sofaT = tex(64, 64, (x) => {
    x.fillStyle = '#4a1a1a'; x.fillRect(6, 18, 52, 22);
    x.fillStyle = '#5e2424'; x.fillRect(4, 34, 56, 16);
    x.fillStyle = '#3a1212'; x.fillRect(2, 26, 9, 26); x.fillRect(53, 26, 9, 26);
    x.fillStyle = '#2a1a10'; x.fillRect(6, 52, 4, 8); x.fillRect(54, 52, 4, 8);
    x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(31, 34, 2, 16);
  });
  const toiletT = tex(64, 64, (x) => {
    x.fillStyle = '#d9dcd8'; x.fillRect(22, 14, 20, 18);
    x.fillStyle = '#c4c8c4'; x.beginPath(); x.ellipse(32, 44, 15, 10, 0, 0, 7); x.fill();
    x.fillStyle = '#d9dcd8'; x.fillRect(26, 48, 12, 12);
    x.fillStyle = '#8c908c'; x.fillRect(38, 18, 3, 3);
  });
  const sinkT = tex(64, 64, (x) => {
    x.fillStyle = '#d9dcd8'; x.fillRect(14, 26, 36, 10); x.fillRect(27, 36, 10, 26);
    x.fillStyle = '#9ea29e'; x.fillRect(18, 28, 28, 4);
    x.fillStyle = '#a8aca8'; x.fillRect(30, 18, 4, 9); x.fillRect(26, 18, 12, 2);
  });
  const tubT = tex(64, 64, (x) => {
    x.fillStyle = '#d9dcd8'; x.fillRect(2, 34, 60, 22);
    x.fillStyle = '#7a1010'; x.fillRect(8, 36, 48, 8);           // old dried blood
    x.fillStyle = '#b8bcb8'; x.fillRect(2, 34, 60, 3);
    x.fillStyle = '#6a6a6a'; x.fillRect(6, 56, 6, 5); x.fillRect(52, 56, 6, 5);
    x.fillStyle = '#a8aca8'; x.fillRect(54, 22, 3, 12);
  });
  const deskT = tex(64, 64, (x) => {                              // school desk with a chair
    x.fillStyle = '#6a5030'; x.fillRect(10, 26, 44, 6);
    x.fillStyle = '#3a3a3a'; x.fillRect(12, 32, 3, 30); x.fillRect(49, 32, 3, 30);
    x.fillStyle = '#4a321d'; x.fillRect(22, 44, 20, 4); x.fillRect(24, 48, 3, 14); x.fillRect(37, 48, 3, 14);
  });
  const boxT = tex(64, 64, (x) => {
    x.fillStyle = '#6b5030'; x.fillRect(10, 36, 26, 24); x.fillRect(32, 26, 24, 34);
    x.strokeStyle = '#3a2a18'; x.lineWidth = 2; x.strokeRect(10, 36, 26, 24); x.strokeRect(32, 26, 24, 34);
    x.fillStyle = '#3a2a18'; x.fillRect(10, 46, 26, 2); x.fillRect(32, 40, 24, 2);
  });
  const bearT = tex(64, 64, (x) => {                              // a lost teddy bear
    x.fillStyle = '#6b4a2a'; x.beginPath(); x.ellipse(32, 48, 11, 13, 0, 0, 7); x.fill();
    x.beginPath(); x.arc(32, 32, 9, 0, 7); x.fill(); x.beginPath(); x.arc(25, 25, 4, 0, 7); x.fill(); x.beginPath(); x.arc(39, 25, 4, 0, 7); x.fill();
    x.fillStyle = '#000'; x.fillRect(28, 30, 2, 2); x.fillStyle = '#c01010'; x.fillRect(35, 30, 3, 3);
  });
  // [texture, size, collision radius]
  const PROPT = {
    dine: { t: dineT, s: 0.55, r: 0.8 }, chair: { t: chairT, s: 0.5, r: 0.25 }, shelf: { t: shelfT, s: 0.95, r: 0.38 },
    table: { t: tableT, s: 0.5, r: 0.35 }, fridge: { t: fridgeT, s: 1, r: 0.38 }, counter: { t: counterT, s: 0.5, r: 0.4 },
    stove: { t: stoveT, s: 0.5, r: 0.4 }, sofa: { t: sofaT, s: 0.55, r: 0.45 }, toilet: { t: toiletT, s: 0.5, r: 0.3 },
    sink: { t: sinkT, s: 0.6, r: 0.3 }, tub: { t: tubT, s: 0.5, r: 0.45 }, desk: { t: deskT, s: 0.5, r: 0.3 },
    box: { t: boxT, s: 0.5, r: 0.35 }, bear: { t: bearT, s: 0.3, r: 0.2 }, bed: { t: bedT, s: 0.55, r: 0.75 },
    crib: { t: cribT, s: 0.5, r: 0.4 }, wardrobe: { t: wardrobeT, s: 1, r: 0.4 },
  };
  // what stands in each kind of room: [column 0-5, row 0-6 (0 = back wall, 6 = the door row), prop]
  const FURN = {
    dining: [[2.5, 3, 'dine'], [1, 3, 'chair'], [4, 3, 'chair'], [0, 0, 'shelf'], [5, 0, 'shelf']],
    kitchen: [[0, 0, 'fridge'], [1, 0, 'counter'], [2, 0, 'stove'], [3, 0, 'counter'], [4, 0, 'counter'], [3, 3, 'table'], [1, 4, 'chair'], [5, 2, 'box']],
    living: [[2, 0, 'sofa'], [3, 0, 'sofa'], [2.5, 2, 'table'], [0, 0, 'shelf'], [5, 0, 'shelf'], [0, 5, 'chair'], [5, 3, 'chair']],
    cr: [[1, 0, 'toilet'], [3, 0, 'toilet'], [5, 0, 'sink']],
    classroom: [[1, 2, 'desk'], [3, 2, 'desk'], [5, 2, 'desk'], [1, 4, 'desk'], [3, 4, 'desk'], [5, 4, 'desk'], [1, 0, 'desk'], [5, 0, 'shelf']],
    bath: [[1, 0, 'tub'], [3, 0, 'sink'], [5, 0, 'toilet']],
    library: [[0, 0, 'shelf'], [1, 0, 'shelf'], [2, 0, 'shelf'], [4, 0, 'shelf'], [5, 0, 'shelf'], [0, 2, 'shelf'], [0, 4, 'shelf'], [3, 3, 'table']],
    store: [[0, 0, 'box'], [1, 0, 'box'], [5, 0, 'box'], [0, 2, 'box'], [5, 3, 'box'], [2, 3, 'box'], [3, 0, 'wardrobe']],
    bedroom: [[2.5, 0, 'bed'], [0, 0, 'wardrobe'], [4, 0, 'table'], [0, 3, 'chair']],
    kids: [[1, 0, 'bed'], [5, 0, 'wardrobe'], [3, 0, 'shelf'], [3, 3, 'bear']],
    nursery: [[1, 0, 'crib'], [4, 0, 'crib'], [2.5, 3, 'chair'], [3, 4, 'bear'], [0, 2, 'shelf']],
    study: [[3, 0, 'desk'], [0, 0, 'shelf'], [1, 0, 'shelf'], [5, 0, 'shelf'], [3, 1, 'chair'], [1, 4, 'chair']],
    gallery: [[3, 3, 'sofa'], [1, 5, 'table'], [4, 5, 'table']],
    master: [[2.5, 0, 'bed'], [0, 0, 'wardrobe'], [5, 0, 'wardrobe'], [4, 3, 'table']],
    sewing: [[2, 2, 'table'], [3, 2, 'chair'], [0, 0, 'wardrobe'], [5, 0, 'box'], [5, 3, 'box']],
    attic: [[0, 0, 'box'], [1, 0, 'box'], [4, 0, 'box'], [5, 0, 'box'], [0, 3, 'crib'], [5, 4, 'wardrobe'], [3, 3, 'box']],
  };

  // ----- things hanging on the walls (drawn on the wall itself): signs, windows, mirrors, chalkboard, clock, paintings -----
  function signTex(txt) {                                         // brass name plate above a door
    return tex(192, 32, (x) => {
      x.fillStyle = '#2a1c10'; x.fillRect(0, 0, 192, 32);
      x.strokeStyle = '#c9a54a'; x.lineWidth = 2; x.strokeRect(2, 2, 188, 28);
      let fs = 22; x.font = `bold ${fs}px Georgia, serif`;
      while (x.measureText(txt).width > 176 && fs > 8) { fs--; x.font = `bold ${fs}px Georgia, serif`; }
      x.fillStyle = '#e8d29a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 96, 17);
    });
  }
  const windowT = tex(80, 50, (x) => {                            // night window with moon and trees
    const gr = x.createLinearGradient(0, 0, 0, 50); gr.addColorStop(0, '#070d26'); gr.addColorStop(1, '#1d2c55');
    x.fillStyle = gr; x.fillRect(0, 0, 80, 50);
    x.fillStyle = 'rgba(180,200,255,.22)'; x.beginPath(); x.arc(52, 16, 15, 0, 7); x.fill();
    x.fillStyle = '#e9eeff'; x.beginPath(); x.arc(52, 16, 6, 0, 7); x.fill();
    x.fillStyle = '#03050c'; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(i * 11 - 4, 50); x.lineTo(i * 11 + 6, 26 + (i % 3) * 4); x.lineTo(i * 11 + 16, 50); x.fill(); }
    x.fillStyle = '#3a2616'; x.fillRect(0, 0, 80, 4); x.fillRect(0, 46, 80, 4); x.fillRect(0, 0, 4, 50); x.fillRect(76, 0, 4, 50); x.fillRect(38, 0, 4, 50); x.fillRect(0, 23, 80, 4);
    x.fillStyle = '#5a1414'; x.fillRect(4, 4, 9, 42); x.fillRect(67, 4, 9, 42);
  });
  const mirrorT = tex(56, 50, (x) => {
    const gr = x.createLinearGradient(0, 0, 56, 50); gr.addColorStop(0, '#a9bcc4'); gr.addColorStop(1, '#5d6e76');
    x.fillStyle = gr; x.fillRect(0, 0, 56, 50);
    x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(30, 0); x.lineTo(24, 20); x.lineTo(34, 34); x.lineTo(28, 50); x.moveTo(24, 20); x.lineTo(8, 26); x.stroke();
    x.fillStyle = 'rgba(120,10,10,.5)'; x.fillRect(38, 8, 3, 22); x.fillRect(12, 12, 2, 14);
    x.strokeStyle = '#8a6a2a'; x.lineWidth = 4; x.strokeRect(2, 2, 52, 46);
  });
  const clockT = tex(48, 48, (x) => {
    x.fillStyle = '#e8dfc4'; x.beginPath(); x.arc(24, 24, 20, 0, 7); x.fill();
    x.strokeStyle = '#3a2615'; x.lineWidth = 4; x.stroke();
    x.strokeStyle = '#111'; x.lineWidth = 2; x.beginPath(); x.moveTo(24, 24); x.lineTo(24, 10); x.moveTo(24, 24); x.lineTo(34, 28); x.stroke();
  });
  const chalkBig = tex(256, 64, (x) => {                          // the classroom blackboard (2 cells wide)
    x.fillStyle = '#1f3b2e'; x.fillRect(0, 0, 256, 64);
    x.strokeStyle = '#6b4a2a'; x.lineWidth = 5; x.strokeRect(2, 2, 252, 60);
    x.fillStyle = 'rgba(235,235,225,.85)'; x.font = 'bold 22px cursive'; x.fillText('1 + 1 = ?', 20, 26); x.fillText('DON\'T LOOK AT HER', 56, 50);
    x.fillStyle = 'rgba(200,40,40,.9)'; x.font = 'bold 18px cursive'; x.fillText('SHE SEES YOU', 150, 22);
  });
  const chalkL = tex(128, 64, (x) => x.drawImage(chalkBig, 0, 0, 128, 64, 0, 0, 128, 64));
  const chalkR = tex(128, 64, (x) => x.drawImage(chalkBig, 128, 0, 128, 64, 0, 0, 128, 64));
  const framed = (w, h, paint) => tex(w, h, (x) => {
    paint(x);
    x.strokeStyle = '#8a6a2a'; x.lineWidth = 5; x.strokeRect(2.5, 2.5, w - 5, h - 5);
    x.strokeStyle = '#2b1a0e'; x.lineWidth = 2; x.strokeRect(1, 1, w - 2, h - 2);
  });
  const portraitBg = (x, a, b) => { const gr = x.createRadialGradient(32, 34, 4, 32, 34, 48); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, 64, 80); };
  const ART = [
    { land: false, t: framed(64, 80, (x) => {                     // old woman
      portraitBg(x, '#6b5a40', '#18120c');
      x.fillStyle = '#0c0a08'; x.beginPath(); x.ellipse(32, 36, 19, 25, 0, 0, 7); x.fill();
      x.fillStyle = '#d8c9b0'; x.beginPath(); x.ellipse(32, 38, 12, 16, 0, 0, 7); x.fill();
      x.fillStyle = '#000'; x.fillRect(25, 33, 5, 6); x.fillRect(35, 33, 5, 6);
      x.fillStyle = '#3a1010'; x.fillRect(29, 46, 6, 2); x.fillStyle = '#1b2a3a'; x.fillRect(12, 58, 40, 22);
    }) },
    { land: false, t: framed(64, 80, (x) => {                     // child with a red ribbon
      portraitBg(x, '#5a6a5a', '#10160f');
      x.fillStyle = '#14100c'; x.beginPath(); x.ellipse(32, 40, 15, 19, 0, 0, 7); x.fill();
      x.fillStyle = '#e0d2bc'; x.beginPath(); x.ellipse(32, 42, 10, 13, 0, 0, 7); x.fill();
      x.fillStyle = '#000'; x.fillRect(27, 40, 3, 5); x.fillRect(35, 40, 3, 5);
      x.fillStyle = '#b01818'; x.fillRect(24, 26, 16, 4); x.fillStyle = '#d8d0c0'; x.fillRect(16, 60, 32, 20);
    }) },
    { land: false, t: framed(64, 80, (x) => {                     // the big black eyes
      x.fillStyle = '#0c0c10'; x.fillRect(0, 0, 64, 80);
      x.fillStyle = '#cfc8b8'; x.beginPath(); x.ellipse(32, 40, 22, 30, 0, 0, 7); x.fill();
      x.fillStyle = '#000'; x.beginPath(); x.ellipse(23, 36, 7, 11, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(41, 36, 7, 11, 0, 0, 7); x.fill();
      x.fillRect(30, 52, 4, 14);
    }) },
    { land: false, t: framed(64, 80, (x) => {                     // a tall faceless man in the forest
      x.fillStyle = '#0c1a12'; x.fillRect(0, 0, 64, 80);
      x.fillStyle = '#050a07'; for (let i = 0; i < 5; i++) x.fillRect(4 + i * 14, 0, 4, 80);
      x.fillStyle = '#e6e3da'; x.fillRect(29, 14, 7, 9);
      x.fillStyle = '#050505'; x.fillRect(27, 23, 11, 34); x.fillRect(22, 26, 4, 26); x.fillRect(39, 26, 4, 26); x.fillRect(28, 57, 3, 18); x.fillRect(34, 57, 3, 18);
    }) },
    { land: true, t: framed(80, 56, (x) => {                      // house under the moon
      const gr = x.createLinearGradient(0, 0, 0, 56); gr.addColorStop(0, '#0a1230'); gr.addColorStop(1, '#2a3a4a');
      x.fillStyle = gr; x.fillRect(0, 0, 80, 56);
      x.fillStyle = '#e8ecff'; x.beginPath(); x.arc(60, 14, 6, 0, 7); x.fill();
      x.fillStyle = '#0a0f0a'; x.fillRect(0, 40, 80, 16); x.fillRect(20, 26, 22, 16);
      x.beginPath(); x.moveTo(18, 26); x.lineTo(31, 14); x.lineTo(44, 26); x.fill();
      x.fillStyle = '#ffcf5a'; x.fillRect(28, 30, 4, 5);
    }) },
    { land: false, t: framed(64, 80, (x) => {                     // red smears
      x.fillStyle = '#d9cfb8'; x.fillRect(0, 0, 64, 80);
      x.fillStyle = '#7a0c0c'; x.beginPath(); x.ellipse(32, 40, 16, 20, 0.3, 0, 7); x.fill();
      for (let i = 0; i < 7; i++) x.fillRect(16 + i * 5, 48, 2, 10 + Math.random() * 22);
      x.fillStyle = '#3a0606'; x.fillRect(26, 34, 4, 4); x.fillRect(36, 34, 4, 4);
    }) },
  ];

  /* ---------- CREEPY FAMILY PORTRAITS (Slendrina and her family) ---------- */
  const portrait = (w, h, o) => framed(w, h, (x) => {
    const cx = w / 2, R = (a, b) => a + Math.random() * (b - a);
    const bg = x.createRadialGradient(cx, h * .4, 4, cx, h * .4, h * .85);
    bg.addColorStop(0, o.bg[0]); bg.addColorStop(1, o.bg[1]); x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.fillStyle = o.cloth;                                                              // shoulders
    x.beginPath(); x.moveTo(w * .06, h); x.lineTo(w * .1, h * .8); x.quadraticCurveTo(w * .16, h * .64, cx, h * .62);
    x.quadraticCurveTo(w * .84, h * .64, w * .9, h * .8); x.lineTo(w * .94, h); x.fill();
    if (o.hair) {                                                                       // hair behind
      x.fillStyle = o.hair; x.beginPath(); x.ellipse(cx, h * .4, w * .27, h * .27, 0, 0, 7); x.fill();
      if (o.long) {
        x.beginPath(); x.moveTo(w * .22, h * .4); x.bezierCurveTo(w * .14, h * .62, w * .2, h * .82, w * .16, h * .92); x.lineTo(w * .34, h * .8); x.lineTo(w * .34, h * .4); x.fill();
        x.beginPath(); x.moveTo(w * .78, h * .4); x.bezierCurveTo(w * .86, h * .62, w * .8, h * .82, w * .84, h * .92); x.lineTo(w * .66, h * .8); x.lineTo(w * .66, h * .4); x.fill();
      }
    }
    x.fillStyle = o.skin; x.fillRect(cx - w * .06, h * .55, w * .12, h * .12);          // neck
    x.beginPath(); x.ellipse(cx, h * .41, w * .18 * (o.fw || 1), h * .19 * (o.fh || 1), 0, 0, 7); x.fill();
    const sh = x.createRadialGradient(cx, h * .41, w * .05, cx, h * .41, w * .24);       // face shadow
    sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = sh; x.fillRect(0, 0, w, h * .7);
    if (o.hair) { x.fillStyle = o.hair; x.beginPath(); x.ellipse(cx, h * .26, w * .2, h * .08, 0, Math.PI, 0); x.fill(); }   // fringe
    const ey = h * .4, ex = w * .085, er = w * .05;
    [-1, 1].forEach((s) => {                                                              // eyes
      if (o.eyes === 'hollow') { x.fillStyle = '#000'; x.beginPath(); x.ellipse(cx + s * ex, ey, er, er * 1.35, 0, 0, 7); x.fill(); }
      else if (o.eyes === 'white') { x.fillStyle = '#e8e8dc'; x.beginPath(); x.ellipse(cx + s * ex, ey, er, er * .8, 0, 0, 7); x.fill(); x.fillStyle = '#400'; x.fillRect(cx + s * ex - 1, ey - 1, 2, 2); }
      else { x.fillStyle = '#000'; x.beginPath(); x.ellipse(cx + s * ex, ey, er * .6, er * .6, 0, 0, 7); x.fill(); }
      if (o.tears) { x.fillStyle = 'rgba(130,0,0,.9)'; x.fillRect(cx + s * ex - 1, ey + er, 2, R(h * .12, h * .3)); }
    });
    x.strokeStyle = 'rgba(0,0,0,.6)'; x.lineWidth = 1; x.beginPath(); x.moveTo(cx, ey + er); x.lineTo(cx - 2, h * .5); x.stroke();   // nose
    if (o.mouth === 'grin') {
      x.strokeStyle = '#100'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - w * .12, h * .52); x.quadraticCurveTo(cx, h * .62, cx + w * .12, h * .52); x.stroke();
      x.strokeStyle = '#ddd'; x.lineWidth = .8;
      for (let i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(cx + i * w * .026, h * .54 + Math.abs(i) * .4); x.lineTo(cx + i * w * .026, h * .575 - Math.abs(i) * .4); x.stroke(); }
    } else { x.fillStyle = '#2a0808'; x.fillRect(cx - w * .06, h * .53, w * .12, 2); }
    if (o.scratch) { x.strokeStyle = '#050505'; x.lineWidth = 3; for (let i = 0; i < 26; i++) { x.beginPath(); x.moveTo(cx + R(-w * .2, w * .2), h * R(.24, .56)); x.lineTo(cx + R(-w * .2, w * .2), h * R(.24, .56)); x.stroke(); } }
    if (o.ribbon) { x.fillStyle = '#b01818'; x.fillRect(cx - w * .16, h * .2, w * .32, 4); x.fillRect(cx - w * .2, h * .17, 8, 10); x.fillRect(cx + w * .13, h * .17, 8, 10); }
    x.fillStyle = 'rgba(70,45,15,.28)'; x.fillRect(0, 0, w, h);                              // old brown stain
    for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(40,25,5,${R(.08, .2)})`; x.beginPath(); x.ellipse(R(0, w), R(0, h), R(4, 14), R(4, 14), 0, 0, 7); x.fill(); }
    if (o.cracks) { x.strokeStyle = 'rgba(0,0,0,.75)'; x.lineWidth = 1; for (let k = 0; k < 3; k++) { let px2 = R(0, w), py2 = 0; x.beginPath(); x.moveTo(px2, py2); for (let i = 0; i < 8; i++) { px2 += R(-9, 9); py2 += h / 8; x.lineTo(px2, py2); } x.stroke(); } }
    if (o.blood) { x.fillStyle = 'rgba(120,0,0,.85)'; for (let i = 0; i < 5; i++) x.fillRect(R(6, w - 6), 0, R(1, 3), R(h * .1, h * .5)); }
    const vg = x.createRadialGradient(cx, h * .5, h * .25, cx, h * .5, h * .78);              // dark corners
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.7)'); x.fillStyle = vg; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2a1c10'; x.fillRect(w * .16, h * .895, w * .68, h * .065);                // brass name plate
    x.fillStyle = '#c9a54a'; x.font = `bold ${Math.round(h * .045)}px Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.name, cx, h * .928);
  });

  /* ---------- the drawn demon nun (shown until your picture loads, or if it is missing) ---------- */
  const demonNun = (name) => framed(96, 120, (x) => {
    const w = 96, h = 120, cx = 48;
    const bg = x.createRadialGradient(cx, 50, 4, cx, 50, 80);
    bg.addColorStop(0, '#34342b'); bg.addColorStop(1, '#040403');
    x.fillStyle = bg; x.fillRect(0, 0, w, h);

    // black habit (veil + shoulders)
    x.fillStyle = '#050505';
    x.beginPath(); x.moveTo(cx, 3); x.bezierCurveTo(6, 8, 8, 62, 0, h); x.lineTo(w, h); x.bezierCurveTo(88, 62, 90, 8, cx, 3); x.fill();

    // white wimple (frames the face) + bib
    x.fillStyle = '#cfcabb';
    x.beginPath(); x.ellipse(cx, 50, 21, 29, 0, 0, 7); x.fill();
    x.beginPath(); x.moveTo(24, 84); x.lineTo(72, 84); x.lineTo(80, h); x.lineTo(16, h); x.fill();
    x.fillStyle = '#050505'; x.beginPath(); x.moveTo(cx, 76); x.lineTo(60, h); x.lineTo(36, h); x.fill();   // black scapular

    // black veil covering the forehead
    x.fillStyle = '#050505';
    x.beginPath(); x.ellipse(cx, 24, 24, 15, 0, Math.PI, 0); x.fill();
    x.fillRect(24, 22, 48, 9);

    // gaunt, deathly pale face (long and narrow)
    const fg = x.createLinearGradient(0, 28, 0, 78);
    fg.addColorStop(0, '#a9a493'); fg.addColorStop(1, '#8b8676');
    x.fillStyle = fg; x.beginPath(); x.ellipse(cx, 52, 14.5, 22, 0, 0, 7); x.fill();

    // hollow cheeks + shadowed eye sockets
    [-1, 1].forEach((s) => {
      const ch = x.createRadialGradient(cx + s * 11, 60, 1, cx + s * 11, 60, 11);
      ch.addColorStop(0, 'rgba(0,0,0,.6)'); ch.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = ch; x.fillRect(cx + s * 11 - 12, 48, 24, 24);
      x.fillStyle = 'rgba(0,0,0,.85)';
      x.beginPath(); x.ellipse(cx + s * 6.5, 44, 5.5, 4.6, s * 0.2, 0, 7); x.fill();
      x.fillStyle = '#d6b522'; x.beginPath(); x.ellipse(cx + s * 6.5, 44.5, 1.5, 1.9, 0, 0, 7); x.fill();   // yellow glint
      x.fillStyle = '#000'; x.fillRect(cx + s * 6.5 - .5, 43.5, 1, 2);
      x.strokeStyle = '#0a0806'; x.lineWidth = 2;                                                           // heavy angry brow
      x.beginPath(); x.moveTo(cx + s * 2, 39.5); x.lineTo(cx + s * 12, 36.5); x.stroke();
    });

    // thin sharp nose
    x.strokeStyle = 'rgba(0,0,0,.65)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(cx, 46); x.lineTo(cx - 1.5, 57); x.lineTo(cx + 1.5, 58); x.stroke();

    // dark, too-wide mouth with jagged teeth
    x.fillStyle = '#1a0505';
    x.beginPath(); x.moveTo(cx - 8, 66); x.quadraticCurveTo(cx, 71, cx + 8, 66); x.quadraticCurveTo(cx, 64, cx - 8, 66); x.fill();
    x.fillStyle = '#d9d4c0';
    for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(cx + i * 2.2 - 1, 66.3); x.lineTo(cx + i * 2.2, 69 - Math.abs(i) * 0.3); x.lineTo(cx + i * 2.2 + 1, 66.3); x.fill(); }

    // old stains, cracks and vignette
    x.fillStyle = 'rgba(70,45,15,.25)'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(0,0,0,.6)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(70, 0); x.lineTo(66, 30); x.lineTo(72, 60); x.lineTo(68, 90); x.stroke();
    const vg = x.createRadialGradient(cx, 55, 22, cx, 55, 78);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.75)');
    x.fillStyle = vg; x.fillRect(0, 0, w, h);

    // name plate
    x.fillStyle = '#2a1c10'; x.fillRect(w * .16, h * .895, w * .68, h * .065);
    x.fillStyle = '#c9a54a'; x.font = `bold ${Math.round(h * .045)}px Georgia, serif`;
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, cx, h * .928);
  });

  /* ---------- the nun portrait: your own picture inside the frame ---------- */
  // These three MUST be declared before buildFamilyGallery() runs (below).
  const NUN_SRC = ['picture/valakpic1.gif', 'picture/valakpic1.png'];   // .gif first, .png if the gif is missing
  let nunTex = null, nunPaint = null;       // nunTex = the frame texture, nunPaint(glow) = repaints it (glow 0..1 = how close you are)
  const nunSpots = [];                      // where nun frames hang: { f, x, y }
  const valakPortrait = (name) => {
    const w = 96, h = 120;
    const c = demonNun(name);               // the drawn nun shows until your picture loads
    const x = c.getContext('2d');
    let img = null, tries = 0;
    const paint = (glow = 0) => {
      if (!img) return;
      x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
      const s = Math.max(w / img.width, h / img.height), dw = img.width * s, dh = img.height * s;
      const jx = glow > 0.3 ? (Math.random() - 0.5) * glow * 3 : 0, jy = glow > 0.3 ? (Math.random() - 0.5) * glow * 2 : 0;
      const ox = (w - dw) / 2 + jx, oy = -(dh - h) * 0.2 + jy;      // keep the TOP (face + eyes), crop the bottom
      x.drawImage(img, ox, oy, dw, dh);
      if (glow > 0.01) {                                             // the yellow eyes burn brighter
        const pulse = 0.75 + 0.25 * Math.sin(performance.now() / 90);
        [0.475, 0.70].forEach((ex) => {
          const cx = ox + ex * dw, cy = oy + 0.241 * dh, r = 10 + glow * 10;
          const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
          gr.addColorStop(0, `rgba(255,235,90,${Math.min(1, glow * pulse * 1.1)})`);
          gr.addColorStop(0.5, `rgba(255,170,0,${0.45 * glow * pulse})`);
          gr.addColorStop(1, 'rgba(255,120,0,0)');
          x.fillStyle = gr; x.fillRect(cx - r, cy - r, r * 2, r * 2);
        });
      }
      const vg = x.createRadialGradient(w / 2, h * .4, h * .25, w / 2, h * .4, h * .8);   // dark corners (darker when near)
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${0.6 + glow * 0.3})`);
      x.fillStyle = vg; x.fillRect(0, 0, w, h);
      if (glow > 0.5) { x.fillStyle = `rgba(120,0,0,${(glow - 0.5) * 0.25})`; x.fillRect(0, 0, w, h); }   // red tint when very close
      x.strokeStyle = '#8a6a2a'; x.lineWidth = 5; x.strokeRect(2.5, 2.5, w - 5, h - 5);    // gold frame
      x.strokeStyle = '#2b1a0e'; x.lineWidth = 2; x.strokeRect(1, 1, w - 2, h - 2);
      x.fillStyle = '#2a1c10'; x.fillRect(w * .16, h * .895, w * .68, h * .065);           // name plate
      x.fillStyle = '#c9a54a'; x.font = `bold ${Math.round(h * .045)}px Georgia, serif`;
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, w / 2, h * .928);
    };
    const load = () => {
      const im = new Image();
      im.onload = () => { img = im; paint(0); };
      im.onerror = () => { if (++tries < NUN_SRC.length) load(); };
      im.src = NUN_SRC[tries];
    };
    load();
    nunPaint = paint;
    return c;
  };
  const groupPortrait = framed(128, 88, (x) => {                                          // the whole family, all wrong
    const bg = x.createRadialGradient(64, 36, 4, 64, 36, 90); bg.addColorStop(0, '#4d4a3e'); bg.addColorStop(1, '#0b0a08'); x.fillStyle = bg; x.fillRect(0, 0, 128, 88);
    [[30, 50, '#2a2a30', '#b9a78c', 0], [58, 60, '#d8d4c8', '#cfcbc0', 1], [86, 58, '#6b3030', '#d0c4b0', 2], [105, 66, '#d8d0c0', '#e0d2bc', 3]].forEach(([fx, fy, cl, sk, n]) => {
      x.fillStyle = cl; x.fillRect(fx - 10, fy, 20, 88 - fy);
      x.fillStyle = n === 1 ? '#050404' : '#1a120c'; x.beginPath(); x.ellipse(fx, fy - 12, 11, 13, 0, 0, 7); x.fill();
      x.fillStyle = sk; x.beginPath(); x.ellipse(fx, fy - 10, 8, 10, 0, 0, 7); x.fill();
      if (n === 2) { x.fillStyle = '#000'; x.fillRect(fx - 9, fy - 20, 18, 20); }            // face blacked out
      else { x.fillStyle = '#000'; x.beginPath(); x.ellipse(fx - 3, fy - 11, 2, 3, 0, 0, 7); x.ellipse(fx + 3, fy - 11, 2, 3, 0, 0, 7); x.fill(); }
    });
    x.fillStyle = 'rgba(70,45,15,.3)'; x.fillRect(0, 0, 128, 88);
    x.fillStyle = 'rgba(160,10,10,.9)'; x.font = 'bold 11px cursive'; x.textAlign = 'center'; x.fillText('SHE SEES YOU', 64, 82);
    const vg = x.createRadialGradient(64, 44, 20, 64, 44, 80); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)'); x.fillStyle = vg; x.fillRect(0, 0, 128, 88);
  });

  (function buildFamilyGallery() {
    const forest = ART[3], house = ART[4];                                                  // keep the tall faceless man + the house
    ART.length = 0;
    const P = (o) => ({ land: false, t: portrait(96, 120, o) });
    const slendrina = P({ name: 'SLENDRINA', bg: ['#4a4a40', '#0c0c0a'], cloth: '#d8d4c8', skin: '#cfcbc0', hair: '#050404', long: true, eyes: 'hollow', tears: true, cracks: true });
    const nun = { land: false, t: valakPortrait('THE NUN') };
    nunTex = nun.t;                                                                         // remember the nun frame (for the sound + glow)
    ART.push(slendrina, slendrina,                                                          // she appears more often
      P({ name: 'THE FATHER', bg: ['#5a4630', '#120c06'], cloth: '#2a2a30', skin: '#b9a78c', hair: '#1a120c', eyes: 'white', mouth: 'grin' }),
      nun, nun,                                                                             // the nun appears more often too
      P({ name: 'GRANDMA', bg: ['#6b5a40', '#18120c'], cloth: '#1b2a3a', skin: '#d8c9b0', hair: '#9a9a96', eyes: 'white', cracks: true }),
      P({ name: 'UNKNOWN', bg: ['#3a3a44', '#08080c'], cloth: '#4a1519', skin: '#c8bca8', hair: '#0c0a08', scratch: true, eyes: 'hollow', blood: true }),
      { land: true, t: groupPortrait }, forest, house);
  })();
  /* Slendrea: a whole person who walks, wearing the face from picture/slendreapic.jpg.
     If the face looks off-center, change these numbers (a box around her face, in picture pixels). */
  const FACE = { x: 300, y: 450, w: 560, h: 740 };
  let faceImg = null;

  function drawFace(x) {                                  // the drawn face, used until the picture loads
    x.fillStyle = '#e9e7df'; x.fillRect(44, 16, 40, 54);
    x.fillStyle = '#000';
    x.beginPath(); x.ellipse(56, 38, 4.5, 6, 0, 0, 7); x.ellipse(72, 38, 4.5, 6, 0, 0, 7); x.fill();
    x.beginPath(); x.ellipse(64, 56, 4, 7, 0, 0, 7); x.fill();
    x.fillStyle = '#f22'; x.beginPath(); x.arc(56, 39, 1.8, 0, 7); x.arc(72, 39, 1.8, 0, 7); x.fill();
  }

  // one picture of her body. step: -1, 0 or 1 = which foot is lifted
  function person(step, sway) {
    return tex(128, 256, (x) => {
      const limb = (pts, w, col) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); };
      const skin = '#b9b4ab', lift = (side) => (step === side ? 14 : 0);
      x.fillStyle = 'rgba(0,0,0,.55)'; x.beginPath(); x.ellipse(64, 250, 30, 5, 0, 0, 7); x.fill();   // shadow on the floor
      [-1, 1].forEach((side) => {                                                                  // legs and bare feet
        const up = lift(side), hipX = 64 + side * 9 + sway;
        limb([[hipX, 170], [64 + side * 11 + (up ? side * 5 : 0), 212 - up * 0.6], [64 + side * 10, 245 - up]], 9, skin);
        x.fillStyle = skin; x.beginPath(); x.ellipse(64 + side * 12, 247 - up, 8, 4, 0, 0, 7); x.fill();
      });
      x.save(); x.translate(sway, step ? -2 : 0);
      x.fillStyle = '#080606';                                                                     // long hair behind
      x.beginPath(); x.moveTo(64, 6); x.bezierCurveTo(30, 6, 36, 60, 30, 122); x.lineTo(98, 122); x.bezierCurveTo(92, 60, 98, 6, 64, 6); x.fill();
      const dress = x.createLinearGradient(30, 0, 98, 0);
      dress.addColorStop(0, '#6f6b64'); dress.addColorStop(0.5, '#d6d2c8'); dress.addColorStop(1, '#6f6b64');
      x.fillStyle = dress;                                                                         // the dress, hem moves when she steps
      x.beginPath(); x.moveTo(52, 70); x.lineTo(76, 70); x.quadraticCurveTo(88, 76, 84, 110); x.lineTo(98 + step * 4, 200);
      [86, 74, 64, 52, 42].forEach((hx, i) => x.lineTo(hx + step * 3, i % 2 ? 203 : 192));
      x.lineTo(30 + step * 4, 200); x.lineTo(44, 110); x.quadraticCurveTo(40, 76, 52, 70); x.fill();
      x.fillStyle = 'rgba(70,0,0,.55)'; x.beginPath(); x.ellipse(57, 128, 5, 13, 0.4, 0, 7); x.ellipse(74, 168, 3, 9, -0.2, 0, 7); x.fill();
      [-1, 1].forEach((side) => {                                                                  // arms swing
        const sw = step * side * 7;
        limb([[64 + side * 16, 80], [64 + side * 27, 122 - Math.abs(sw) * 0.3], [64 + side * 26 + sw, 160 - sw * 0.5]], 8, skin);
        [-3, 0, 3].forEach((f) => limb([[64 + side * 26 + sw, 160 - sw * 0.5], [64 + side * 26 + sw + f, 174 - sw * 0.5]], 2, skin));
      });
      x.fillStyle = skin; x.fillRect(59, 62, 10, 12);                                              // neck
      x.save(); x.beginPath(); x.ellipse(64, 40, 21, 28, 0, 0, 7); x.clip();                       // her face, oval, no frame
      if (faceImg) x.drawImage(faceImg, FACE.x, FACE.y, FACE.w, FACE.h, 43, 12, 42, 56); else drawFace(x);
      const edge = x.createRadialGradient(64, 40, 14, 64, 40, 29);
      edge.addColorStop(0, 'rgba(8,6,6,0)'); edge.addColorStop(1, 'rgba(8,6,6,.95)');
      x.fillStyle = edge; x.fillRect(40, 8, 48, 64);
      x.restore();
      x.fillStyle = '#080606';                                                                     // hair falling beside the face
      [-1, 1].forEach((side) => { x.beginPath(); x.moveTo(64, 8); x.quadraticCurveTo(64 + side * 28, 10, 64 + side * 22, 52); x.lineTo(64 + side * 26, 100); x.lineTo(64 + side * 17, 60); x.quadraticCurveTo(64 + side * 20, 20, 64, 14); x.fill(); });
      x.restore();
    });
  }
  const makeFrames = () => [person(0, 0), person(-1, -2), person(0, 0), person(1, 2)];
  let walk = makeFrames();                                // 4 pictures of one walking cycle
  let ghostT = walk[0];
  const ghostImg = new Image();
  ghostImg.onload = () => { faceImg = ghostImg; walk = makeFrames(); ghostT = walk[0]; };
  ghostImg.src = 'picture/slendreapic.jpg';

  // the jump scare shows the WHOLE picture
  const gimg = $('hz-gimg');
  gimg.onerror = () => { gimg.onerror = null; faceImg = null; gimg.src = person(0, 0).toDataURL(); };
  gimg.src = 'picture/slendreapic.jpg';

  // glowing letter tiles
  const letterT = {};
  [...new Set(WORD)].forEach((ch) => {
    letterT[ch] = tex(32, 32, (x) => {
      x.shadowColor = '#ffd45a'; x.shadowBlur = 8;
      x.fillStyle = '#e8d29a'; x.fillRect(5, 5, 22, 22);
      x.shadowBlur = 0; x.strokeStyle = '#8a6a2a'; x.lineWidth = 2; x.strokeRect(5, 5, 22, 22);
      x.fillStyle = '#7a1010'; x.font = 'bold 20px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 16, 17);
    });
  });

  // the golden key
  const keyT = tex(32, 32, (x) => {
    x.shadowColor = '#ffd45a'; x.shadowBlur = 8;
    x.strokeStyle = '#ffd45a'; x.fillStyle = '#ffd45a'; x.lineWidth = 3;
    x.beginPath(); x.arc(16, 9, 5, 0, 7); x.stroke();      // ring
    x.fillRect(15, 14, 3, 14);                              // shaft
    x.fillRect(18, 22, 5, 3); x.fillRect(18, 26, 4, 3);     // teeth
  });

  /* ---------- state ---------- */
  // everything that belongs to a floor lives in an array with 2 entries (0 = ground floor, 1 = 2nd floor)
  let maps = [], floorMaps = [], wstF = [], decalsF = [], propsF = [], doorsF = [], doorAmtF = [], doorGoF = [], ROOMS = [];
  let fl = 0;                                             // the floor you are on
  let map, wst, decals, doors = [], props = [];           // the data of the floor you are on
  let px, py, pa, items = [], gh, state = 'menu', t0, grace, toastT = 0, lastDoorMsg = 0, found = [], scares = 0;
  let running = false, raf = 0, onDone = null;
  let keyItem = null, hasKey = false, doorOpen = 0, doorOpening = false;   // the golden key + the opening green door
  let pitch = 0;                    // -1 = looking at the floor, 1 = looking at the ceiling
  let walked = 0, lastWarn = 0;
  let lastPull = 0;                 // when the "she is pulling you" warning was last shown
  let doorAmt = {}, doorGo = {}, stepAcc = 0, stepAlt = false;   // how open each wooden door is (0..1), footstep counter
  let ghAcc = 0;                    // distance Slendrea walked since her last step
  let fading = false;               // true while you climb the stairs (screen goes dark while the floors swap)
  const TILT = 170;                 // how far the view moves up / down
  let camBob = 0, bobT = 0, climb = null;      // head bob + stairs climb state
  const horizon = () => H / 2 + pitch * TILT + camBob;
  let prints = [], hintTarget = null, hintT = 0, nextStep = 0;
  const door = { x: MW - 1, y: 10 };   // the green exit door (east end of the GROUND FLOOR hallway)
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.random() * a.length | 0];

  // ---- wall decorations ----
  function addD(f, cx, cy, face, u0, u1, v0, v1, t) {
    const k = cy * MW + cx, m = decalsF[f];
    if (!m.has(k)) m.set(k, []);
    m.get(k).push({ face, u0, u1, v0, v1, t });
    if (t === nunTex) nunSpots.push({ f, x: cx + 0.5, y: cy + 0.5 });      // remember where the nun hangs (for the sound + glow)
  }
  function frameD(f, cx, cy, face) {                       // a random painting
    const a = pick(ART), r = a.land ? [0.2, 0.8, 0.2, 0.62] : [0.33, 0.67, 0.18, 0.6];
    addD(f, cx, cy, face, r[0], r[1], r[2], r[3], a.t);
  }
  function furnish(f, R) {
    (FURN[R.kind] || []).forEach(([c, r, key]) => {
      const P = PROPT[key];
      propsF[f].push({ x: R.x0 + c + 0.5, y: (R.north ? R.y0 + r : R.y1 - r) + 0.5, t: P.t, s: P.s, r: P.r, prop: true });
    });
  }
  function decorate(f, R) {
    const by = R.north ? R.y0 - 1 : R.y1 + 1, bf = R.north ? 'S' : 'N';
    const sy = (r) => (R.north ? R.y0 + r : R.y1 - r);
    const back = (c, u0, u1, v0, v1, t) => addD(f, R.x0 + c, by, bf, u0, u1, v0, v1, t);
    const used = new Set(), k = R.kind;
    if (WINDOWS.includes(k)) (k === 'classroom' ? [0, 5] : [1, 4]).forEach((c) => { back(c, 0.12, 0.88, 0.14, 0.62, windowT); used.add(c); });
    if (k === 'classroom') { back(2, 0.02, 1, 0.2, 0.7, chalkL); back(3, 0, 0.98, 0.2, 0.7, chalkR); used.add(2); used.add(3); }
    if (k === 'bath') { back(3, 0.26, 0.74, 0.2, 0.62, mirrorT); used.add(3); }
    if (k === 'cr') { back(5, 0.26, 0.74, 0.2, 0.62, mirrorT); used.add(5); }
    const slots = [];
    for (let c = 0; c < 6; c++) if (!used.has(c)) slots.push(['b', c]);
    for (let r = 1; r <= 5; r++) { slots.push(['w', r]); slots.push(['e', r]); }
    const NF = { store: 0, attic: 0, cr: 0, bath: 0, classroom: 1 };
    const n = k === 'gallery' ? 99 : (k in NF ? NF[k] : 2);     // the gallery is full of pictures
    shuffle(slots).slice(0, n).forEach(([w, i]) => {
      if (w === 'b') frameD(f, R.x0 + i, by, bf);
      else if (w === 'w') frameD(f, R.x0 - 1, sy(i), 'E');
      else frameD(f, R.x1 + 1, sy(i), 'W');
    });
    addD(f, R.dx, R.north ? 8 : 12, R.north ? 'S' : 'N', 0.04, 0.96, 0.05, 0.19, signTex(R.name));   // the name above the door
  }
  function decorateHall(f) {
    const m = maps[f], cand = [];
    for (let x = 1; x <= MW - 2; x++) {
      if (x === 14) continue;
      if (m[8 * MW + x] === 1) cand.push([x, 8, 'S']);
      if (m[12 * MW + x] === 1) cand.push([x, 12, 'N']);
    }
    shuffle(cand).slice(0, 11).forEach(([x, y, face], i) => {
      if (i === 0) addD(f, x, y, face, 0.3, 0.7, 0.2, 0.6, clockT);
      else if (i === 1 || i === 2) addD(f, x, y, face, 0.33, 0.67, 0.18, 0.6, nunTex);   // the nun ALWAYS hangs in the hallway
      else frameD(f, x, y, face);
    });
    frameD(f, 0, 10, 'E');                                 // the far ends of the hallway
    if (f === 1) frameD(f, MW - 1, 10, 'W');
  }

  // a free spot in a room for a letter or the key (not inside the furniture, not in front of the door)
  function spot(R, f, taken) {
    const cells = [], inFront = R.north ? R.y1 : R.y0;
    for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) {
      if (x === R.dx && y === inFront) continue;
      const cx = x + 0.5, cy = y + 0.5;
      if (propsF[f].some((p) => Math.hypot(p.x - cx, p.y - cy) < p.r + 0.45)) continue;
      if (taken.some((t) => Math.hypot(t[0] - cx, t[1] - cy) < 1)) continue;
      cells.push([cx, cy]);
    }
    return cells.length ? pick(cells) : [(R.x0 + R.x1 + 1) / 2, (R.y0 + R.y1 + 1) / 2];
  }

  function gen() {
    nunSpots.length = 0;                                   // forget the nun frames of the old house
    maps = []; floorMaps = []; wstF = []; decalsF = []; propsF = []; doorsF = []; doorAmtF = []; doorGoF = []; ROOMS = [];
    for (let f = 0; f < 2; f++) {
      const m = new Array(MW * MH).fill(1), fm = new Uint8Array(MW * MH), ws = new Uint8Array(MW * MH);
      maps.push(m); floorMaps.push(fm); wstF.push(ws); decalsF.push(new Map()); propsF.push([]); doorsF.push([]); doorAmtF.push({}); doorGoF.push({}); ROOMS.push([]);
      for (let y = 9; y <= 11; y++) for (let x = 1; x <= MW - 2; x++) m[y * MW + x] = 0;      // the hallway
      [[true, 0, 1, 7], [false, 4, 13, 19]].forEach(([north, base, y0, y1]) => {
        COLS.forEach(([x0, x1], i) => {
          const idx = base + i, kind = KINDS[f][idx], R = { x0, x1, y0, y1, north, kind, name: NAMES[f][idx], f };
          const [fi, wi] = KSTYLE[kind], hallRow = north ? y1 + 1 : y0 - 1;
          for (let y = y0 - 1; y <= y1 + 1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) {
            if (x >= x0 && x <= x1 && y >= y0 && y <= y1) { m[y * MW + x] = 0; fm[y * MW + x] = fi; }
            else if (y !== hallRow) ws[y * MW + x] = wi;                                   // painted walls (the hall side keeps the hall paper)
          }
          R.dx = x0 + 1 + Math.floor(Math.random() * (x1 - x0 - 1));
          const dy = north ? 8 : 12;
          m[dy * MW + R.dx] = 3; doorsF[f].push({ x: R.dx, y: dy });
          ROOMS[f].push(R);
        });
      });
      if (f === 0) { m[8 * MW + 14] = 4; m[door.y * MW + door.x] = 2; }                    // stairs UP in the middle of the hallway + the green door
      else m[12 * MW + 14] = 5;                                                           // stairs DOWN
      ROOMS[f].forEach((R) => { furnish(f, R); decorate(f, R); });
      decorateHall(f);
    }
    // the 10 letters: half on each floor, in random rooms, random order
    const letters = shuffle(WORD.split('')), per = [Math.ceil(WORD.length / 2), Math.floor(WORD.length / 2)];
    items = []; let li = 0;
    [0, 1].forEach((f) => shuffle(ROOMS[f].slice()).slice(0, per[f]).forEach((R) => {
      const c = spot(R, f, []);
      items.push({ x: c[0], y: c[1], f, t: letterT[letters[li]], ch: letters[li], s: 0.5, got: false });
      li++;
    }));
    const far = ROOMS[0].filter((R) => R.x0 >= 15), R = pick(far);
    gh = { x: R.x0 + 1 + Math.random() * (R.x1 - R.x0 - 1), y: R.y0 + 1 + Math.random() * (R.y1 - R.y0 - 1), t: ghostT, s: 0.95, ghost: true };
    gh.x = (gh.x | 0) + 0.5; gh.y = (gh.y | 0) + 0.5;
  }

  // switch to a floor (instant: the climb is done by useStairs / climbUpdate)
  function setFloor(f) {
    fl = f; map = maps[f]; wst = wstF[f]; decals = decalsF[f]; doors = doorsF[f]; props = propsF[f]; doorAmt = doorAmtF[f]; doorGo = doorGoF[f];
    $('hz-floor').textContent = f ? '2ND FLOOR' : 'GROUND FLOOR';
  }

  // the key appears in a room UPSTAIRS
  function spawnKey() {
    const R = pick(ROOMS[1]);
    const c = spot(R, 1, items.filter((b) => b.f === 1).map((b) => [b.x, b.y]));
    keyItem = { x: c[0], y: c[1], f: 1, t: keyT, key: true, s: 0.4, got: false, item: true };
    items.push(keyItem);
  }

  function hud() {
    $('hz-bk').innerHTML = Array.from({ length: WORD.length }, (_, i) => found[i] ? `<b>${found[i]}</b>` : '<b class="e">?</b>').join('');
  }
  function toast(m, ms = 2400) { const e = $('hz-toast'); e.textContent = m; e.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => e.style.opacity = 0, ms); }

  /* ==========================================================
     FULL SCREEN while the game is going
     - asked on the passcode tap (script.js calls window.horrorFullscreen)
     - asked again on ENTER
     - asked again on the next tap / key if the browser left full screen
     ========================================================== */
  const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement;
  function goFullscreen() {
    if (fsElement()) return;
    const e = document.documentElement;
    const f = e.requestFullscreen || e.webkitRequestFullscreen || e.msRequestFullscreen;
    if (!f) return;                                   // (iPhone Safari has no full screen: the game still fills the whole window)
    try {
      const p = f.call(e, { navigationUI: 'hide' });
      if (p && p.catch) p.catch(() => {});
    } catch (x) {}
  }
  window.horrorFullscreen = goFullscreen;

  // EVERY slide is full screen: any tap or key goes (back) to full screen
  // (not on a text box, so the phone keyboard is not disturbed)
  document.addEventListener('click', (e) => { if (!e.target.closest('input, video')) goFullscreen(); }, true);
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape' && !e.repeat) goFullscreen(); }, true);

  const backToFull = () => { if (running && !fsElement()) goFullscreen(); };
  root.addEventListener('pointerdown', backToFull);
  root.addEventListener('pointerup', backToFull);
  ['fullscreenchange', 'webkitfullscreenchange'].forEach((n) => document.addEventListener(n, () => {
    if (running && !fsElement() && state !== 'menu') toast('Tap the screen to go full screen again', 3500);
  }));

  function begin() {
    if (state === 'play') return;
    goFullscreen();                      // ENTER is a tap, so the browser allows full screen
    gen(); setFloor(0);
    hasKey = false; keyItem = null; doorOpen = 0; doorOpening = false; fading = false; $('hz-fade').style.opacity = 0;
    climb = null; camBob = 0;
    px = 1.5; py = 10.5; pa = 0; pitch = 0; walked = 0; stepAcc = 0; ghAcc = 0; found = []; scares = 0; t0 = performance.now(); grace = 7; state = 'play';
    $('hz-menu').classList.add('hz-hide'); hud();
    hp = 100; drawHp(); prints = []; hintTarget = null; hintT = 0; nextStep = 0;
    toast('NEVER look at her face! The stairs are in the middle of the hallway.', 4500);
    audioInit();
    slendreaSong.currentTime = 0;
    slendreaSong.play().catch(() => {});
  }

  /* ==========================================================
     CREEPY MUSIC (all generated, no file needed)
     drone + dissonant ghost choir + broken music box + creaks +
     breathing + whispers + reversed swells + far away screams,
     all moving around your head (stereo)
     ========================================================== */
  let ac = null, master, comp, musicBus, shriek, subG, muted = false, nextBeat = 0, noiseB = null, audioId = 0;
  const noise = () => noiseB || (noiseB = (() => { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; })());
  const rnd = (a, b) => a + Math.random() * (b - a);
  function out(pan) {                              // a sound that comes from the left or the right
    if (!ac.createStereoPanner) return musicBus;
    const p = ac.createStereoPanner(); p.pan.value = pan; p.connect(musicBus); return p;
  }

  function audioInit() {
    if (ac) { ac.resume(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const id = ++audioId;
      comp = ac.createDynamicsCompressor(); master = ac.createGain(); master.gain.value = muted ? 0 : 1;
      master.connect(comp); comp.connect(ac.destination);
      // big dark echo
      const dl = ac.createDelay(2), fb = ac.createGain(), lp = ac.createBiquadFilter();
      dl.delayTime.value = 0.62; fb.gain.value = 0.66; lp.type = 'lowpass'; lp.frequency.value = 1400;
      dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(master);
      musicBus = ac.createGain(); musicBus.connect(master); musicBus.connect(dl);

      // 1) sub rumble: two close sines beat like a heartbeat in the chest
      subG = ac.createGain(); subG.gain.value = 0.35; subG.connect(master);
      [31, 33.2].forEach((f) => { const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.connect(subG); o.start(); });

      // 2) dissonant cluster with a breathing filter
      const pf = ac.createBiquadFilter(), pg = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
      pf.type = 'lowpass'; pf.frequency.value = 300; pf.Q.value = 6; pg.gain.value = 0.07;
      lfo.frequency.value = 0.09; lg.gain.value = 220; lfo.connect(lg); lg.connect(pf.frequency); lfo.start();
      pf.connect(pg); pg.connect(master); pg.connect(dl);
      [55, 58.27, 77.78, 82.41, 116.5, 123.5].forEach((f, i) => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * (1 + (Math.random() - 0.5) * 0.01); o.detune.value = i * 7; o.connect(pf); o.start(); });

      // 3) ghost choir: out of tune voices singing a vowel, slowly trembling in and out
      const cg = ac.createGain(); cg.gain.value = 0.05; cg.connect(master); cg.connect(dl);
      const tr = ac.createOscillator(), tg = ac.createGain(); tr.frequency.value = 0.11; tg.gain.value = 0.045; tr.connect(tg); tg.connect(cg.gain); tr.start();
      [196, 207.65, 277.18, 293.66].forEach((f, i) => {
        const o = ac.createOscillator(), v = ac.createOscillator(), vg = ac.createGain();
        o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = (i - 1.5) * 11;
        v.frequency.value = 4.6 + i * 0.35; vg.gain.value = 5; v.connect(vg); vg.connect(o.frequency); v.start();
        [[420, 8], [900, 10]].forEach(([ff, q]) => { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = ff; b.Q.value = q; o.connect(b); b.connect(cg); });
        o.start();
      });

      // 4) shrieking strings: louder when she is near
      shriek = ac.createGain(); shriek.gain.value = 0.0; shriek.connect(master); shriek.connect(dl);
      const vib = ac.createOscillator(), vg2 = ac.createGain(); vib.frequency.value = 5.5; vg2.gain.value = 18; vib.start();
      [1760, 1864, 2489].forEach((f) => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; vib.connect(vg2); vg2.connect(o.frequency); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 14; o.connect(bp); bp.connect(shriek); o.start(); });

      // 5) wind howl
      const ns = ac.createBufferSource(), nf = ac.createBiquadFilter(), ng = ac.createGain(), nl = ac.createOscillator(), nlg = ac.createGain();
      ns.buffer = noise(); ns.loop = true; nf.type = 'bandpass'; nf.Q.value = 5; nf.frequency.value = 500; ng.gain.value = 0.09;
      nl.frequency.value = 0.13; nlg.gain.value = 300; nl.connect(nlg); nlg.connect(nf.frequency); nl.start();
      ns.connect(nf); nf.connect(ng); ng.connect(master); ng.connect(dl); ns.start();

      scheduler(id);
    } catch (e) { ac = null; }
  }

  function burst(dur, vol, f0, f1, q, bus) {   // filtered noise hit / scrape / whisper / breath
    const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
    s.buffer = noise(); f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + dur * 0.35); v.gain.linearRampToValueAtTime(0, t + dur);
    s.connect(f); f.connect(v); v.connect(bus || musicBus); s.start(t); s.stop(t + dur + 0.1);
  }
  function screech(vol, bus) {                  // violin-like scream sweep
    const t = ac.currentTime, o = ac.createOscillator(), o2 = ac.createOscillator(), v = ac.createGain(), d = rnd(1.2, 2.4), f = rnd(700, 1600);
    o.type = o2.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rnd(1.6, 2.6), t + d * 0.7); o.frequency.exponentialRampToValueAtTime(f * 0.5, t + d);
    o2.frequency.setValueAtTime(f * 1.06, t); o2.frequency.exponentialRampToValueAtTime(f * 1.06 * 1.9, t + d * 0.7); o2.frequency.exponentialRampToValueAtTime(f * 0.53, t + d);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + d * 0.3); v.gain.linearRampToValueAtTime(0, t + d);
    o.connect(v); o2.connect(v); v.connect(bus || musicBus); o.start(t); o2.start(t); o.stop(t + d + 0.1); o2.stop(t + d + 0.1);
  }
  function bellPair(f, vol, bus) {              // two bells a semitone apart (wrong, sick sound)
    [f, f * 1.0595].forEach((ff) => {
      const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain();
      o.type = 'triangle'; o.frequency.value = ff; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + 0.05); v.gain.exponentialRampToValueAtTime(0.0008, t + 5);
      o.connect(v); v.connect(bus || musicBus); o.start(t); o.stop(t + 5.1);
    });
  }
  function musicBox(bus) {                      // a broken lullaby that slows down and goes out of tune
    const scale = [659.25, 783.99, 987.77, 880, 783.99, 659.25, 587.33, 659.25];
    const n = 6 + (Math.random() * 5 | 0); let t = ac.currentTime + 0.05, gap = 0.42;
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      const f = pick(scale) * (1 + (Math.random() - 0.5) * 0.035) * (1 - i * 0.006) * (last ? 0.94 : 1);
      [[f, 0.09], [f * 2.01, 0.035]].forEach(([ff, vol]) => {
        const o = ac.createOscillator(), v = ac.createGain();
        o.type = 'sine'; o.frequency.value = ff;
        v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + 0.01); v.gain.exponentialRampToValueAtTime(0.0008, t + (last ? 3 : 1.3));
        o.connect(v); v.connect(bus || musicBus); o.start(t); o.stop(t + (last ? 3.1 : 1.4));
      });
      t += gap; gap *= 1.13;
    }
  }
  function creak(bus, vol) {                    // old wooden door / floor
    if (!ac) return;
    const t = ac.currentTime, d = rnd(0.9, 1.7), o = ac.createOscillator(), f = ac.createBiquadFilter(), v = ac.createGain(), lf = ac.createOscillator(), lg = ac.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(rnd(70, 95), t); o.frequency.linearRampToValueAtTime(rnd(120, 170), t + d);
    lf.frequency.value = rnd(18, 32); lg.gain.value = 14; lf.connect(lg); lg.connect(o.frequency);
    f.type = 'bandpass'; f.Q.value = 9; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(rnd(900, 1400), t + d);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol || 0.16, t + d * 0.25); v.gain.linearRampToValueAtTime(0, t + d);
    o.connect(f); f.connect(v); v.connect(bus || musicBus); o.start(t); lf.start(t); o.stop(t + d + 0.1); lf.stop(t + d + 0.1);
  }
  function breath(bus) { const d = rnd(1.6, 2.4); burst(d, 0.13, 900, 350, 0.9, bus); setTimeout(() => { if (ac) burst(d * 1.2, 0.1, 500, 250, 0.9, bus); }, d * 900); }
  function swell() {                            // reversed-cymbal rise, then a dead silence and a thud
    const d = rnd(3, 4.5), t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
    s.buffer = noise(); s.loop = true; f.type = 'bandpass'; f.Q.value = 3;
    f.frequency.setValueAtTime(200, t); f.frequency.exponentialRampToValueAtTime(3500, t + d);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.22, t + d); v.gain.setValueAtTime(0, t + d + 0.02);
    s.connect(f); f.connect(v); v.connect(musicBus); s.start(t); s.stop(t + d + 0.1);
    setTimeout(() => { if (ac) { tone(48, 24, 1.4, 0.6, 'sine'); burst(0.5, 0.3, 150, 60, 2, master); } }, (d + 0.05) * 1000);
  }
  function knock() { for (let i = 0; i < 3; i++) setTimeout(() => { if (ac) tone(rnd(70, 110), 40, 0.12, 0.5, 'square'); }, i * 260); }
  function whisper(bus) { const d = rnd(1.5, 3); burst(d, 0.16, 1800, 900, 9, bus); burst(d, 0.12, 700, 1300, 7, bus); }
  function scheduler(id) {
    if (!ac || id !== audioId) return;
    const r = Math.random(), bus = out(rnd(-1, 1));
    if (r < 0.13) screech(rnd(0.05, 0.12), bus);
    else if (r < 0.26) whisper(bus);
    else if (r < 0.36) burst(rnd(1.2, 2.5), 0.12, rnd(2500, 4000), rnd(300, 600), 12, bus);   // metal scrape
    else if (r < 0.47) bellPair(pick([220, 233, 349, 466]), 0.09, bus);
    else if (r < 0.58) knock();
    else if (r < 0.72) musicBox(bus);
    else if (r < 0.83) creak(bus, 0.16);
    else if (r < 0.92) breath(bus);
    else swell();
    setTimeout(() => scheduler(id), rnd(1100, 3200));
  }
  function tone(f0, f1, d, vol, type = 'sine') {
    if (!ac) return; const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + d);
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(v); v.connect(master); o.start(); o.stop(t + d);
  }
  function scream() {                           // jump scare sound: very loud
    if (!ac) return;
    tone(900, 2400, 0.35, 0.7, 'sawtooth'); tone(1500, 300, 1.2, 0.7, 'sawtooth'); tone(80, 20, 1.4, 0.9, 'square');
    burst(1.6, 0.9, 3000, 500, 1.5, master);
  }

  /* ---------- DOOR SOUNDS ---------- */
  function doorSound() {                        // latch click + long creak of an old door
    if (!ac) return;
    burst(0.06, 0.4, 1500, 500, 3, master);                         // latch click
    creak(master, 0.26);                                            // the hinges
    setTimeout(() => { if (ac) creak(master, 0.18); }, 380);        // second, higher creak
  }
  function doorThud() { if (ac) tone(70, 35, 0.22, 0.22, 'sine'); } // the door reaches the wall

  /* ---------- FOOTSTEPS: yours AND Slendrea's (loud enough to hear on a phone) ---------- */
  function stepSound(vol, pan, heavy) {
    if (!ac || muted || vol <= 0.01) return;
    let bus = master;
    if (ac.createStereoPanner) {                // the sound comes from the left or the right
      const p = ac.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      p.connect(master);
      bus = p;
    }
    const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain();
    o.type = 'sine';                            // the thump of the foot
    o.frequency.setValueAtTime(heavy ? 150 : 190, t);
    o.frequency.exponentialRampToValueAtTime(heavy ? 55 : 80, t + 0.14);
    v.gain.setValueAtTime(vol * 0.8, t);
    v.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    o.connect(v); v.connect(bus); o.start(t); o.stop(t + 0.2);
    burst(0.09, vol * 1.1, heavy ? 1100 : 1500, 350, 0.9, bus);   // the body of the step (middle sounds: small speakers play these)
    burst(0.035, vol * 0.7, 3200, 1200, 1.5, bus);                // the scuff on the wood
    if (Math.random() < 0.2) creak(bus, vol * 0.3);               // sometimes the board creaks
  }
  function footstep() {                         // YOUR step on the wooden floor
    stepAlt = !stepAlt;
    stepSound(0.55, stepAlt ? -0.25 : 0.25, false);               // left and right foot
  }
  function ghostStep(dist, pan) {               // HER step: louder when she is close, from her side
    const vol = 0.08 + 0.95 * Math.pow(Math.max(0, 1 - dist / 14), 1.3);
    stepSound(vol, pan * 0.9, true);
  }

  function stopAudio() {
    audioId++;
    if (!ac) return;
    const a = ac; ac = null;
    try { master.gain.setTargetAtTime(0, a.currentTime, 0.25); } catch (e) {}
    setTimeout(() => { try { a.close(); } catch (e) {} }, 1200);
  }
  $('hz-mute').addEventListener('click', () => { muted = !muted; $('hz-mute').textContent = muted ? '🔇' : '🔊'; slendreaSong.muted = muted; valakSound.muted = muted; if (master) master.gain.value = muted ? 0 : 1; });

  /* ---------- input ---------- */
  const keys = {}, mv = { x: 0, y: 0 }; let lookD = 0, lookV = 0;
  const kd = (e) => { backToFull(); keys[e.code] = 1; if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); };
  const ku = (e) => { keys[e.code] = 0; };
  function pad(zone, stick, onMove, onEnd) {
    let id = null, ox = 0, oy = 0; const knob = stick.firstElementChild;
    zone.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; zone.setPointerCapture(id); ox = e.clientX; oy = e.clientY; stick.style.display = 'block'; stick.style.left = ox + 'px'; stick.style.top = oy + 'px'; knob.style.transform = ''; });
    zone.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; let dx = e.clientX - ox, dy = e.clientY - oy; const m = Math.hypot(dx, dy), L = 45; if (m > L) { dx *= L / m; dy *= L / m; } knob.style.transform = `translate(${dx}px,${dy}px)`; onMove(dx / L, dy / L); });
    const up = (e) => { if (e.pointerId !== id) return; id = null; stick.style.display = 'none'; onEnd(); };
    zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up);
  }
  pad($('hz-zl'), $('hz-sl'), (x, y) => { mv.x = x; mv.y = y; }, () => { mv.x = mv.y = 0; });
  pad($('hz-zr'), $('hz-sr'), (x, y) => { lookD = Math.abs(x) > 0.25 ? x : 0; lookV = Math.abs(y) > 0.25 ? -y : 0; }, () => { lookD = lookV = 0; });
  $('hz-retry').addEventListener('click', retry);
  $('hz-go').addEventListener('click', begin);

  /* ---------- logic ---------- */
  // floor = 0. A wooden door (3) can be walked through once it is (almost) fully open.
  // The green door (2) can be walked through once it is fully open. Stairs (4, 5) are walls: you use them by walking into them.
  const free = (x, y) => {
    const k = (y | 0) * MW + (x | 0), v = map[k];
    return v === 0 || (v === 2 && doorOpen >= 1) || (v === 3 && (doorAmt[k] || 0) >= 0.8);
  };
  const canStand = (x, y, r = 0.22) =>
    free(x - r, y - r) && free(x + r, y - r) && free(x - r, y + r) && free(x + r, y + r) &&
    !props.some((p) => Math.hypot(p.x - x, p.y - y) < p.r + r);

  // shortest way between two cells (doors count as open for her and for the hint): list of cell centers
  function route(sx, sy, tx, ty) {
    const st = sy * MW + sx, T = ty * MW + tx, prev = new Int16Array(MW * MH).fill(-1), q = [st]; prev[st] = st;
    for (let i = 0; i < q.length && prev[T] < 0; i++) {
      const c = q[i], cx = c % MW, cy = (c / MW) | 0;
      for (const [ax, ay] of DIRS) {
        const nx = cx + ax, ny = cy + ay;
        if (nx < 0 || ny < 0 || nx >= MW || ny >= MH) continue;
        const n = ny * MW + nx;
        if (prev[n] < 0 && passable(map[n])) { prev[n] = c; q.push(n); }
      }
    }
    if (prev[T] < 0) return null;
    const p = []; for (let c = T; c !== st; c = prev[c]) p.push([c % MW + 0.5, ((c / MW) | 0) + 0.5]);
    return p.reverse();
  }

  /* ---------- auto hint: glowing footprints + arrow to the nearest letter on this floor,
     then to the stairs if what you need is on the other floor, then the key, then the green door ---------- */
  function updateHint() {
    const stairsGoal = fl ? { x: 14.5, y: 11.5, st: 1 } : { x: 14.5, y: 9.5, st: 1 };
    const here = items.filter((b) => !b.got && b.f === fl);
    const elsewhere = items.some((b) => !b.got && b.f !== fl);
    let goals;
    if (hasKey) goals = fl === 0 ? [{ x: MW - 1.5, y: 10.5 }] : [stairsGoal];
    else goals = here.length ? here : (elsewhere ? [stairsGoal] : []);
    let best = null;
    for (const b of goals) {
      const p = route(px | 0, py | 0, b.x | 0, b.y | 0);
      if (p && (!best || p.length < best.p.length)) best = { p, b };
    }
    prints = []; hintTarget = best ? best.b : null;
    if (!best) return;
    $('hz-arrow').lastChild.textContent = (best.b.st ? 'stairs ' : '') + best.p.length + ' m';
    const poly = [[px, py], ...best.p, [best.b.x, best.b.y]], SP = 0.8, MAXP = 14;
    let acc = 0, n = 0;
    for (let i = 1; i < poly.length && n < MAXP; i++) {
      const [x0, y0] = poly[i - 1], [x1, y1] = poly[i], L = Math.hypot(x1 - x0, y1 - y0);
      if (!L) continue;
      const a = Math.atan2(y1 - y0, x1 - x0); let pos = 0;
      while (pos + (SP - acc) <= L && n < MAXP) {
        pos += SP - acc; acc = 0;
        const side = n % 2 ? 1 : -1;
        prints.push({ x: x0 + Math.cos(a) * pos - Math.sin(a) * 0.11 * side, y: y0 + Math.sin(a) * pos + Math.cos(a) * 0.11 * side, a, side });
        n++;
      }
      acc += L - pos;
    }
  }

  // wooden doors SWING OPEN (about 0.7 seconds, with a creak) when you or she come close
  function openDoors(dt) {
    for (const d of doors) {
      const k = d.y * MW + d.x, cx = d.x + 0.5, cy = d.y + 0.5;
      if (doorGo[k]) {                                              // already opening: keep going until it is fully open
        if ((doorAmt[k] || 0) < 1) {
          doorAmt[k] = Math.min(1, (doorAmt[k] || 0) + dt / 0.7);
          if (doorAmt[k] >= 1) doorThud();
        }
        continue;
      }
      if (Math.hypot(cx - px, cy - py) < 1.7 || Math.hypot(cx - gh.x, cy - gh.y) < 1.7) {
        doorGo[k] = true; doorAmt[k] = 0.001; doorSound();
      }
    }
  }

  // she goes to a room far away from you (on the floor you are on)
  function hideGhost() {
    for (let i = 0; i < 80; i++) {
      const R = pick(ROOMS[fl]), x = R.x0 + 0.5 + (Math.random() * (R.x1 - R.x0 + 1) | 0), y = R.y0 + 0.5 + (Math.random() * (R.y1 - R.y0 + 1) | 0);
      if (Math.hypot(x - px, y - py) > 10) { gh.x = x; gh.y = y; break; }
    }
  }

  // is her FACE on your screen right now? (close enough, in front, no wall in between, not above / below the view)
  function seesFace() {
    const ex = gh.x - px, ey = gh.y - py, d = Math.hypot(ex, ey);
    const front = ex * Math.cos(pa) + ey * Math.sin(pa), side = -ex * Math.sin(pa) + ey * Math.cos(pa);
    if (d > 8 || front < 0.1 || Math.abs(side / (front * plane)) > 0.85) return false;
    const faceY = horizon() + H / front * (0.5 - gh.s * 0.84);
    if (faceY < 2 || faceY > H - 4) return false;
    for (let t = 0.2; t < d; t += 0.15) {
      const k = (py + ey / d * t | 0) * MW + (px + ex / d * t | 0), v = map[k];
      if (v !== 0 && !(v === 3 && (doorAmt[k] || 0) > 0.5)) return false;   // an open door does not hide her
    }
    return true;
  }

  // jump scare; if it kills you, the YOU DIED screen follows
  function scare(kill) {
    scares++; state = 'scare';
    if (!kill) { hp = Math.max(0, hp - 45); kill = hp <= 0; }
    if (kill) hp = 0;
    drawHp();
    $('hz-fear').style.opacity = 0;
    const sc = $('hz-scare'); sc.classList.remove('hz-hide'); sc.classList.add('flash');
    scream(); if (navigator.vibrate) navigator.vibrate([200, 80, 300, 80, 200]);
    setTimeout(() => {
      sc.classList.add('hz-hide'); sc.classList.remove('flash');
      if (!running) return;
      hideGhost();
      if (kill) { state = 'dead'; $('hz-dead').classList.remove('hz-hide'); return; }
      grace = 6; state = 'play';
      toast('She got you from behind… keep walking to heal.', 3200);
    }, 1900);
  }

  function retry() {                       // start again at the beginning (ground floor), keeping the letters (and the key)
    if (state !== 'dead') return;
    $('hz-dead').classList.add('hz-hide');
    setFloor(0);
    camBob = 0; climb = null; fading = false;
    px = 1.5; py = 10.5; pa = 0; pitch = 0; walked = 0; stepAcc = 0; ghAcc = 0; hp = 100; drawHp(); hideGhost(); grace = 7; hintT = 0; state = 'play';
  }

  /* ---------- WALKABLE STAIRS ----------
     You walk up to the stairs, then climb them: the view tilts up (or down),
     the camera bobs with every step, heavy footsteps and creaks play.
     The screen goes dark only while the floors swap, then you walk out onto the landing. */
  function useStairs() {
    if (fading) return;
    fading = true; state = 'climb';
    const up = fl === 0;
    climb = {
      t: 0, up, to: up ? 1 : 0, swapped: false, acc: 0, fadeIn: false, fadeOut: false,
      a0: pa, aT: up ? -Math.PI / 2 : Math.PI / 2,        // face the stairs
      x0: px, y0: py, xT: 14.5, yT: up ? 9.3 : 10.7,      // walk up to the first step
    };
    $('hz-fear').style.opacity = 0;
  }

  function climbUpdate(dt) {
    const c = climb; if (!c) { state = 'play'; fading = false; return; }
    c.t += dt;
    const T = 4.4, u = Math.min(1, c.t / T), dir = c.up ? 1 : -1;     // T = how many seconds the climb takes
    const ease = (x) => x * x * (3 - 2 * x);

    if (u < 0.18) {                                        // 1) walk to the stairs and turn toward them
      const k = ease(u / 0.18);
      px = c.x0 + (c.xT - c.x0) * k; py = c.y0 + (c.yT - c.y0) * k;
      let d = c.aT - c.a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      pa = c.a0 + d * k;
      pitch *= 0.9;
    } else if (u < 0.58) {                                 // 2) climbing: look up/down the stairs, bob with every step
      const k = (u - 0.18) / 0.4;
      pitch = dir * 0.32 * ease(Math.min(1, k * 1.6));
      camBob = Math.sin(c.t * 10) * 5 + k * dir * -10;
    } else {                                               // 3) arrive on the other floor
      if (!c.swapped) {
        c.swapped = true;
        setFloor(c.to);
        px = 14.5; py = c.up ? 11.0 : 9.0;
        pa = c.up ? -Math.PI / 2 : Math.PI / 2;
        hideGhost(); prints = []; hintT = 0;
        toast(c.up ? 'You climbed up to the 2ND FLOOR…' : 'You went down to the GROUND FLOOR…', 2800);
      }
      const k = (u - 0.58) / 0.42, start = c.up ? 11.0 : 9.0;
      py = start + (10.5 - start) * ease(k);
      pitch = dir * 0.32 * (1 - ease(k));
      camBob = Math.sin(c.t * 10) * 5 * (1 - k);
    }

    // black screen only while the floors swap
    if (!c.fadeIn && u > 0.40) { c.fadeIn = true; $('hz-fade').style.opacity = 1; }
    if (!c.fadeOut && u > 0.66) { c.fadeOut = true; $('hz-fade').style.opacity = 0; }

    // heavy footsteps + creaks on every stair
    c.acc += dt;
    if (c.acc > 0.3 && u > 0.12 && u < 0.85) {
      c.acc = 0; stepAlt = !stepAlt;
      stepSound(0.6, stepAlt ? -0.3 : 0.3, true);
      if (Math.random() < 0.3) creak(master, 0.18);
    }

    if (u >= 1) {
      pitch = 0; camBob = 0; climb = null; fading = false;
      grace = 5; state = 'play';
      $('hz-fade').style.opacity = 0;
    }
  }

  function update(dt) {
    const dx = Math.cos(pa), dy = Math.sin(pa);
    let f = -mv.y, s = mv.x;
    if (keys.KeyW) f = 1; if (keys.KeyS) f = -1;
    if (keys.KeyD) s = 1; if (keys.KeyA) s = -1;
    let tr = lookD * 2.4; if (keys.ArrowLeft) tr = -2.2; if (keys.ArrowRight) tr = 2.2;
    pa += tr * dt;
    let tv = lookV; if (keys.ArrowUp) tv = 1; if (keys.ArrowDown) tv = -1;       // look at the ceiling / floor
    pitch = Math.max(-1, Math.min(1, pitch + tv * 2.2 * dt));
    // SLENDREA PULLS YOUR HEAD toward her face. Hold ↑ or ↓ (right stick up/down on a phone) to resist.
    if (grace <= 0) {
      const gx = gh.x - px, gy = gh.y - py, gd0 = Math.hypot(gx, gy);
      if (gd0 < 7 && gd0 > 0.3) {                                   // she pulls from up to 7 cells away
        let clear = true;                                           // only if there is no wall between you
        for (let t = 0.3; t < gd0; t += 0.2) {
          const k = (py + gy / gd0 * t | 0) * MW + (px + gx / gd0 * t | 0), v = map[k];
          if (v !== 0 && !(v === 3 && (doorAmt[k] || 0) > 0.5)) { clear = false; break; }
        }
        if (clear) {
          const s = 1 - gd0 / 7;                                    // 0 = far, 1 = right next to you
          let da = Math.atan2(gy, gx) - pa;                         // turn toward her
          while (da > Math.PI) da -= 2 * Math.PI;
          while (da < -Math.PI) da += 2 * Math.PI;
          const turn = (0.5 + 1.5 * s) * dt;
          pa += Math.max(-turn, Math.min(turn, da));
          const lift = (0.6 + 1.4 * s) * dt;                        // pull the view back to face level
          pitch += pitch > 0 ? -Math.min(pitch, lift) : Math.min(-pitch, lift);
          if (performance.now() - lastPull > 2500) {
            lastPull = performance.now();
            toast('SHE IS PULLING YOUR HEAD! HOLD ↑ or ↓ !', 1800);
            tone(160, 70, 0.4, 0.3, 'sawtooth');
            if (navigator.vibrate) navigator.vibrate([80, 40, 80]);
          }
        }
      }
    }
    const ox = px, oy = py;
    const sp = 2.3 * dt, vx = (dx * f - dy * s) * sp, vy = (dy * f + dx * s) * sp;
    openDoors(dt);
    if (canStand(px + vx, py)) px += vx; if (canStand(px, py + vy)) py += vy;
    // the stairs: walk toward them
    const stx = 14.5, sty = fl ? 12.5 : 8.5, sdx = stx - px, sdy = sty - py, sdd = Math.hypot(sdx, sdy) || 1;
    if (f > 0.2 && sdd < 1.2 && (sdx * dx + sdy * dy) / sdd > 0.55) { useStairs(); return; }
    // footsteps: one every ~1.1 steps of walking (nothing when you stand still or push against a wall)
    const moved = Math.hypot(px - ox, py - oy);
    bobT += moved * 5.2;                                                         // head bob while walking
    camBob = moved > dt * 0.3 ? Math.sin(bobT) * 3.2 : camBob * 0.85;
    if (moved < dt * 0.3) stepAcc = 0.5;                  // standing still: the first step comes quickly when you start again
    else { stepAcc += moved; if (stepAcc >= 1.1) { stepAcc = 0; footstep(); } }
    // hint (footprints + arrow)
    hintT -= dt; if (hintT <= 0) { hintT = 0.35; updateHint(); }
    if (hintTarget) { const a = prints[0] || hintTarget; $('hz-arrow').firstChild.style.transform = `rotate(${Math.atan2(a.y - py, a.x - px) - pa}rad)`; }
    // letters and the key
    for (const b of items.slice()) if (!b.got && b.f === fl && Math.hypot(b.x - px, b.y - py) < 0.6) {
      b.got = true; hintT = 0;
      if (b.key) {
        hasKey = true; tone(700, 1500, 0.5, 0.2);
        toast('You have the golden key! Go back DOWN to the green door.', 4200);
        continue;
      }
      found.push(b.ch); hud(); tone(500, 900, 0.3, 0.15);
      if (found.length >= WORD.length) { spawnKey(); toast('All letters found! A golden key appeared UPSTAIRS…', 5200); }
      else toast('Letter found… she heard that.');
    }
    // exit door (ground floor only): with the key it opens BY ITSELF (slides open sideways) when you come close
    const dd = fl === 0 ? Math.hypot(door.x + 0.5 - px, door.y + 0.5 - py) : 99;
    if (hasKey && !doorOpening && dd < 4.5) {
      doorOpening = true; doorOpen = 0;
      toast('The key turns… the green door opens!', 3000);
      doorSound();
      tone(120, 60, 0.6, 0.2, 'square');
    }
    if (doorOpening && doorOpen < 1) doorOpen = Math.min(1, doorOpen + dt / 1.8);
    if (doorOpen >= 1 && dd < 0.9) return end();                  // you walked into the open door
    if (!hasKey && dd < 1.1 && performance.now() - lastDoorMsg > 2500) {
      lastDoorMsg = performance.now();
      toast(found.length >= WORD.length ? 'Locked. Find the golden key upstairs!' : `Locked. ${WORD.length - found.length} letter(s) missing.`);
      tone(90, 60, 0.25, 0.1, 'square');
    }
    // walking without stopping slowly heals you
    walked = Math.hypot(px - ox, py - oy) > dt * 0.8 ? walked + dt : 0;
    if (walked > 1) { hp = Math.min(100, hp + 4 * dt); drawHp(); }
    // ghost
    grace -= dt;
    let gd = Math.hypot(gh.x - px, gh.y - py);
    if (grace <= 0) {
      const r = route(gh.x | 0, gh.y | 0, px | 0, py | 0), tg = r && r.length ? r[0] : [px, py];
      const v = (1.35 + 0.08 * found.length) * dt, aa = Math.atan2(tg[1] - gh.y, tg[0] - gh.x);
      gh.x += Math.cos(aa) * v; gh.y += Math.sin(aa) * v;
      gd = Math.hypot(gh.x - px, gh.y - py);
      ghAcc += v;                               // one step every 0.55 of walking
      if (ghAcc >= 0.55) { ghAcc = 0; ghostStep(gd, (dx * (gh.y - py) - dy * (gh.x - px)) / (gd || 1)); }
    }
    // looking at her face kills you (about 1 second at full HP)
    const staring = seesFace();
    if (staring) {
      hp -= 85 * dt; drawHp();
      if (performance.now() - lastWarn > 900) { lastWarn = performance.now(); toast("DON'T LOOK AT HER FACE!", 900); tone(1200, 300, 0.3, 0.3, 'sawtooth'); }
      if (hp <= 0) return scare(true);
    }
    // she reaches you
    if (gd < 0.55 && grace <= 0) {
      if (Math.abs(pitch) >= 0.55) {                 // you are not looking: she passes and vanishes
        hideGhost(); grace = 6; breath(master); toast('She passed by… you did not look at her.', 2600); return;
      }
      const facing = (gh.x - px) * Math.cos(pa) + (gh.y - py) * Math.sin(pa) > 0;
      return scare(facing);
    }
    // fear: red edges, heartbeat, louder screaming strings, camera shake, colors drain
    const fear = Math.max(0, 1 - gd / 6), now = performance.now();
    camBob += (Math.random() - 0.5) * fear * 7;
    cv.style.filter = fear > 0.15 ? `saturate(${(1 - fear * 0.65).toFixed(2)}) contrast(${(1 + fear * 0.3).toFixed(2)}) brightness(${(1 - fear * 0.15).toFixed(2)})` : '';
    $('hz-fear').style.opacity = staring ? 1 : fear * (0.6 + 0.4 * Math.sin(now / (260 - 120 * fear)));
    if (ac && shriek) {
      shriek.gain.setTargetAtTime(fear * fear * 0.22, ac.currentTime, 0.3);
      subG.gain.setTargetAtTime(0.35 + fear * 0.5, ac.currentTime, 0.3);
      if (fear > 0 && now > nextBeat) { nextBeat = now + 700 - 450 * fear; tone(70, 35, 0.18, 0.35 * fear + 0.05); setTimeout(() => tone(60, 30, 0.16, 0.25 * fear), 170); }
    }
  }
  function end() {
    state = 'win'; $('hz-fear').style.opacity = 0; cv.style.filter = '';
    $('hz-wt').textContent = `The letters you found: ${found.join(' ')}. The door slams shut behind you…`;
    $('hz-win').classList.remove('hz-hide'); tone(300, 600, 0.8, 0.15);
  }

  /* ---------- render ---------- */
  // floor (wood, tiles, carpet or school floor, depending on the room) + plaster ceiling,
  // drawn per pixel, with darkness far away
  function castFloor(dx, dy, plx, ply, lit) {
    const half = H / 2, hor = horizon(), dx0 = dx - plx, dy0 = dy - ply, ddx = 2 * plx / W, ddy = 2 * ply / W, fm = floorMaps[fl];
    for (let y = 0; y < H; y++) {
      const gap = y + 0.5 - hor, rd = half / Math.abs(gap), b = 1 - rd * rd / lit, o = y * W;
      if (!(b > 0)) { buf.fill(0xff000000, o, o + W); continue; }
      const down = gap > 0;
      let fx = px + rd * dx0, fy = py + rd * dy0;
      const sx = rd * ddx, sy = rd * ddy;
      for (let x = 0; x < W; x++) {
        let T = ceilTex;
        if (down) {
          const ix = fx | 0, iy = fy | 0;
          T = FT[(fx >= 0 && fy >= 0 && ix < MW && iy < MH) ? fm[iy * MW + ix] : 0];
        }
        const t = (((fy * 64) & 63) * 64 + ((fx * 64) & 63)) * 4;
        buf[o + x] = 0xff000000 | ((T[t + 2] * b) << 16) | ((T[t + 1] * b) << 8) | (T[t] * b);
        fx += sx; fy += sy;
      }
    }
    g.putImageData(imgD, 0, 0);
  }

  function render() {
    const flick = 0.92 + Math.random() * 0.08, lit = LIGHT[fl] * flick;
    const dx = Math.cos(pa), dy = Math.sin(pa), plx = -dy * plane, ply = dx * plane;
    castFloor(dx, dy, plx, ply, lit);
    zb.length = W;
    for (let x = 0; x < W; x++) {
      const cx = 2 * x / W - 1, rx = dx + plx * cx, ry = dy + ply * cx;
      let mx = px | 0, my = py | 0; const ddx = Math.abs(1 / rx), ddy = Math.abs(1 / ry);
      let sx, sy, sdx, sdy;
      if (rx < 0) { sx = -1; sdx = (px - mx) * ddx; } else { sx = 1; sdx = (mx + 1 - px) * ddx; }
      if (ry < 0) { sy = -1; sdy = (py - my) * ddy; } else { sy = 1; sdy = (my + 1 - py) * ddy; }
      let side = 0, hit = 0;
      for (let i = 0; i < 48 && !hit; i++) {
        if (sdx < sdy) { sdx += ddx; mx += sx; side = 0; } else { sdy += ddy; my += sy; side = 1; }
        if (mx < 0 || my < 0 || mx >= MW || my >= MH) { hit = 1; break; }
        hit = map[my * MW + mx];
        if (hit === 3) {                                   // a door that is opening: the ray passes through the gap
          const am = doorAmt[my * MW + mx] || 0;
          if (am > 0) {
            const dd = side ? sdy - ddy : sdx - ddx;
            let u = side ? px + dd * rx : py + dd * ry; u -= Math.floor(u);
            if (u > 1 - am) hit = 0;
          }
        }
      }
      const d = Math.max(0.05, side ? sdy - ddy : sdx - ddx); zb[x] = d;
      let wx = side ? px + d * rx : py + d * ry; wx -= Math.floor(wx);
      const dAm = hit === 3 ? (doorAmt[my * MW + mx] || 0) : 0;               // how far the door has slid away
      const tx = Math.min(63, (wx + dAm) * 64 | 0), lh = H / d, top = horizon() - lh / 2;
      if (hit === 2) {
        const o = Math.min(1, doorOpen);
        g.fillStyle = 'rgb(140,255,170)';                          // bright green light behind the door
        g.fillRect(x, top, 1, lh + 0.5);
        if (wx <= 1 - o) g.drawImage(exitT, Math.min(63, (wx + o) * 64 | 0), 0, 1, 64, x, top, 1, lh);   // the door slides open sideways
      } else if (hit === 4) g.drawImage(stairsUpT, tx, 0, 1, 64, x, top, 1, lh);
      else if (hit === 5) g.drawImage(stairsDownT, tx, 0, 1, 64, x, top, 1, lh);
      else g.drawImage(hit === 3 ? woodDoorT : WT[wst[my * MW + mx] || 0], tx, 0, 1, 64, x, top, 1, lh);
      // things hung ON the wall: name signs, windows, paintings, mirrors, the blackboard, the clock
      if (hit === 1 || (hit === 3 && dAm < 0.02)) {
        const dl = decals.get(my * MW + mx);
        if (dl) {
          const face = side ? (ry > 0 ? 'N' : 'S') : (rx > 0 ? 'W' : 'E');          // which side of the wall cell you see
          const u = (face === 'N' || face === 'E') ? 1 - wx : wx;                  // so the pictures are never mirrored
          for (const c of dl) if (c.face === face && u >= c.u0 && u < c.u1) {
            g.drawImage(c.t, Math.min(c.t.width - 1, (u - c.u0) / (c.u1 - c.u0) * c.t.width | 0), 0, 1, c.t.height, x, top + lh * c.v0, 1, lh * (c.v1 - c.v0));
          }
        }
      }
      // flashlight-style darkness: brighter in the middle of your view, dark fog far away
      const cone = 1 - 0.32 * Math.max(0, 1 - Math.abs(cx) * 1.3);
      g.fillStyle = `rgba(5,2,8,${Math.min(1, d * d / lit * cone + (side ? 0.2 : 0))})`; g.fillRect(x, top, 1, lh + 0.5);
    }
    const inv = 1 / (plx * dy - dx * ply), bob = Math.sin(performance.now() / 300) * 0.04;
    // a point on the floor -> screen [x, y, depth]
    const proj = (wx, wy) => {
      const ex = wx - px, ey = wy - py, tx = inv * (dy * ex - dx * ey), ty = inv * (-ply * ex + plx * ey);
      return ty > 0.14 ? [W / 2 * (1 + tx / ty), horizon() + H / (2 * ty), ty] : null;
    };

    // glowing bare footprints on the floor: right shape, turned the way you must walk, pulsing toward the target
    const tnow = performance.now();
    g.save();
    g.shadowColor = 'rgba(255,190,80,.95)'; g.shadowBlur = 7;
    prints.forEach((f, i) => {
      const c = proj(f.x, f.y);
      if (!c) return;
      const col = Math.floor(c[0]);
      if (col < 0 || col >= W || zb[col] < c[2]) return;
      const al = Math.max(0, Math.min(0.9, 1.5 - c[2] / 8)) * (0.3 + 0.7 * Math.max(0, Math.sin(tnow / 280 - i * 0.65)));
      if (al < 0.03) return;
      const ca = Math.cos(f.a), sa = Math.sin(f.a);
      const at = (u, v) => proj(f.x + ca * u - sa * v, f.y + sa * u + ca * v);
      const sole = [];
      for (let k = 0; k < 14; k++) {                                   // sole: wide at the ball, narrow at the arch
        const th = k / 14 * 6.2832, cu = Math.cos(th);
        const p = at(cu * 0.1 + 0.02, Math.sin(th) * 0.048 * (cu < -0.2 ? 0.72 : 1));
        if (!p) return;
        sole.push(p);
      }
      g.fillStyle = `rgba(255,226,150,${al})`;
      g.beginPath(); sole.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
      const ellipse = (u, v, r) => {                                   // heel and toes: small ellipses lying on the floor
        const p = at(u, v); if (!p) return;
        g.beginPath(); g.ellipse(p[0], p[1], Math.max(0.6, r * W / (2 * p[2] * plane)), Math.max(0.4, r * H / (2 * p[2] * p[2])), 0, 0, 7); g.fill();
      };
      ellipse(-0.14, 0, 0.04);                                         // heel
      for (let t = 0; t < 5; t++) ellipse(0.145 + (t ? 0.012 - t * 0.003 : 0.03), -f.side * (0.04 - t * 0.02), t ? 0.016 : 0.024);   // 5 toes, the big one on the inside
    });
    g.restore();
    g.globalAlpha = 1;

    // things standing in the house (letters, key, furniture, her), far to near. Only the ones on THIS floor.
    // she walks while she is hunting you, and stands still while resting
    gh.t = state === 'play' && grace <= 0 ? walk[(performance.now() / 180 | 0) % 4] : walk[0];
    const sp = items.filter((b) => !b.got && b.f === fl).concat(props); sp.push(gh);
    for (const s of sp) s.d = (s.x - px) ** 2 + (s.y - py) ** 2;
    sp.sort((a, b) => b.d - a.d);
    for (const s of sp) {
      const ex = s.x - px, ey = s.y - py, tx = inv * (dy * ex - dx * ey), ty = inv * (-ply * ex + plx * ey);
      if (ty < 0.15) continue;
      const sxp = W / 2 * (1 + tx / ty), h = H / ty * s.s, w = h * (s.t.width / s.t.height),
        bot = horizon() + H / ty / 2 + (s.item ? -bob * H / ty : 0), topy = bot - h;
      g.globalAlpha = s.ghost
        ? Math.max(0, Math.min(1, 2.4 - ty / 5)) * (0.92 + 0.08 * Math.sin(performance.now() / 150))
        : s.prop ? Math.max(0, Math.min(1, 1.5 - ty / 8)) : Math.max(0, Math.min(1, 1.5 - ty / 9));
      if (s.ghost && zb[Math.max(0, Math.min(W - 1, sxp | 0))] >= ty) {          // red aura behind Slendrea
        const gy = topy + h * 0.3, gr = g.createRadialGradient(sxp, gy, 2, sxp, gy, h * 0.6);
        gr.addColorStop(0, 'rgba(170,0,0,.3)'); gr.addColorStop(1, 'rgba(170,0,0,0)');
        g.fillStyle = gr; g.fillRect(sxp - h * 0.6, gy - h * 0.6, h * 1.2, h * 1.2);
      }
      const tw = s.t.width, x0 = Math.floor(sxp - w / 2), x1 = Math.floor(sxp + w / 2);
      for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) {
        if (zb[x] < ty) continue;
        g.drawImage(s.t, Math.min(tw - 1, (x - x0) / w * tw | 0), 0, 1, s.t.height, x, topy, 1, h);
      }
      g.globalAlpha = 1;
    }
  }

  /* ---------- loop + start / finish ---------- */
  let last = performance.now();
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (state === 'play') update(dt); else if (state === 'climb') climbUpdate(dt);
    valakNear(dt);                                   // nun frame: sound + glowing eyes when you are close
    if (state !== 'menu') render(); else { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
    raf = requestAnimationFrame(loop);
  }

  function finish() {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    stopAudio();
    slendreaSong.pause(); slendreaSong.currentTime = 0;
    valakSound.pause(); valakSound.currentTime = 0; valakVol = 0; if (nunPaint) nunPaint(0);
    removeEventListener('keydown', kd); removeEventListener('keyup', ku);
    fading = false; climb = null; camBob = 0; cv.style.filter = ''; $('hz-fade').style.opacity = 0;
    root.hidden = true;
    const cb = onDone; onDone = null;
    if (cb) cb();
  }
  $('hz-next').addEventListener('click', finish);

  function startHorror(done) {
    onDone = done;
    state = 'menu'; gen(); setFloor(0);
    px = 1.5; py = 10.5; pa = 0; pitch = 0;
    hasKey = false; keyItem = null; doorOpen = 0; doorOpening = false; fading = false; climb = null; camBob = 0;
    ['hz-scare', 'hz-win', 'hz-dead'].forEach((i) => $(i).classList.add('hz-hide'));
    $('hz-menu').classList.remove('hz-hide');
    found = []; hud();
    resize(); root.hidden = false; running = true; last = performance.now();
    goFullscreen();                      // already requested on the passcode tap; this is a second try
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    raf = requestAnimationFrame(loop);
  }

  /* ---------- connect: after the correct passcode, play this first ----------
     house game (full screen)
       -> the owl brings a BLANK envelope (nothing is written on it)
       -> she taps it -> she types the word CALCULATOR (in script.js)
       -> "I MADE A CALCULATOR FOR MY BABY"
       -> 3D loading -> the calculator slide (numbers come from the left, calculator from the right) */
  let horrorDone = false;
  const baseShow = showSlide, baseLoad = startLoading;

  function guessCalculator() {
    window.guessGame({
      word: WORD,                                                      // CALCULATOR
      title: 'GUESS THE WORD',
      msg: 'Type the word you can make with these letters. Stuck? Tap Shuffle for a hint (as many times as you like).',
      hints: [
        'It has 10 letters.',
        'It starts with C and ends with R.',
        'It has + − × ÷ keys.',
        'You use it to do math.',
        'It is something I made for you.',
      ],
      final: 'I MADE A CALCULATOR FOR MY BABY',
      onDone: () => { horrorDone = true; baseShow('slide-load'); baseLoad(); },
    });
  }

  // reminder after the Slendrea game, then the next courier (Dementor) comes
  function showTwistReminder(next) {
    if (!document.getElementById('hz-twist-css')) {
      const st = document.createElement('style');
      st.id = 'hz-twist-css';
      st.textContent = `
#hz-twist { position: fixed; inset: 0; z-index: 90; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6vh; padding: 6vw; text-align: center;
  background: radial-gradient(ellipse at 50% 30%, rgba(255,255,255,.45), transparent 60%), linear-gradient(160deg, var(--parchment), var(--parchment-2)); animation: fadeIn .6s both; }
#hz-twist .tw-text { margin: 0; max-width: 1000px; font-family: var(--font-body); font-weight: 800; font-size: clamp(1.8rem, 5.4vw, 4rem); line-height: 1.35; color: var(--crimson-deep); }
#hz-twist .tw-btn { padding: 14px 46px; font-family: var(--font-display); font-weight: 700; font-size: clamp(1.2rem, 3vw, 2rem); color: var(--gold); background: var(--crimson); border: 2px solid var(--gold); border-radius: 999px; cursor: pointer; }`;
      document.head.appendChild(st);
    }
    const o = document.createElement('div');
    o.id = 'hz-twist';
    o.innerHTML = '<p class="tw-text">I made this gaming app with a twist, but you\'ll have to find out what it is. 😉</p>'
      + '<button type="button" class="tw-btn">Continue ▶</button>';
    document.body.appendChild(o);
    let done = false;
    o.querySelector('.tw-btn').addEventListener('click', () => { if (done) return; done = true; o.remove(); next(); });
  }

  // reminder after the Slendrea game, then the next courier (Dementor) comes
  function showTwistReminder(next) {
    if (!document.getElementById('hz-twist-css')) {
      const st = document.createElement('style');
      st.id = 'hz-twist-css';
      st.textContent = `
#hz-twist { position: fixed; inset: 0; z-index: 90; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6vh; padding: 6vw; text-align: center;
  background: radial-gradient(ellipse at 50% 30%, rgba(255,255,255,.45), transparent 60%), linear-gradient(160deg, var(--parchment), var(--parchment-2)); animation: fadeIn .6s both; }
#hz-twist .tw-text { margin: 0; max-width: 1000px; font-family: var(--font-body); font-weight: 800; font-size: clamp(1.8rem, 5.4vw, 4rem); line-height: 1.35; color: var(--crimson-deep); }
#hz-twist .tw-btn { padding: 14px 46px; font-family: var(--font-display); font-weight: 700; font-size: clamp(1.2rem, 3vw, 2rem); color: var(--gold); background: var(--crimson); border: 2px solid var(--gold); border-radius: 999px; cursor: pointer; }`;
      document.head.appendChild(st);
    }
    const o = document.createElement('div');
    o.id = 'hz-twist';
    o.innerHTML = '<p class="tw-text">I made this gaming app with a twist, but you\'ll have to find out what it is. 😉</p>'
      + '<button type="button" class="tw-btn">Continue ▶</button>';
    document.body.appendChild(o);
    let done = false;
    o.querySelector('.tw-btn').addEventListener('click', () => { if (done) return; done = true; o.remove(); next(); });
  }

  showSlide = function (id) {
    if (id === 'slide-load' && !horrorDone) {
      baseShow('slide-load');                                          // hides the passcode slide
      startHorror(() => showTwistReminder(() => window.startOwl('blank', guessCalculator)));    // owl + blank envelope, then the typing game
      return;
    }
    baseShow(id);
  };
  startLoading = function () { if (horrorDone) baseLoad(); };          // loading waits until the game is finished
})();